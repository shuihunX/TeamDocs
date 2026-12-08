// 开发态 AI 搜索：服务端检索文档并调用 DeepSeek，Key 不进浏览器
import fs from "node:fs"
import path from "node:path"
import { loadEnv } from "vite"
import { MATERIAL_NAME, PROJECT_MATERIAL_NAME } from "../constants.js"

const SITE_BASE = "/TeamDocs/"
const SKIP_DIR = new Set(["node_modules", ".vitepress", "dist", "public", "_file"])
const CHUNK_SIZE = 1200
// 候选池大小：召回宁多勿漏，真正挑相关性交给模型
const CANDIDATES = 18
// 同一组里的说法指同一类功能，检索和回答都按同义词处理（组内任意一个命中即算命中）
const SAME_TERMS = [
  ["系统管理", "系统设置", "后台管理", "后台设置", "后台地址"],
  ["登录", "登入", "登陆"],
]
// 问句里的虚词/疑问词，只在查询分词后按整词丢弃，不再对字符串做字符级删除
const STOP_WORDS = new Set([
  "的",
  "地",
  "得",
  "了",
  "着",
  "过",
  "吗",
  "呢",
  "吧",
  "啊",
  "呀",
  "么",
  "嘛",
  "是",
  "有",
  "没有",
  "没",
  "在",
  "和",
  "与",
  "及",
  "或",
  "也",
  "就",
  "都",
  "还",
  "又",
  "而",
  "但",
  "并且",
  "以及",
  "这个",
  "那个",
  "这些",
  "那些",
  "它",
  "他",
  "她",
  "我",
  "我们",
  "你",
  "你们",
  "咱",
  "请问",
  "请",
  "帮我",
  "麻烦",
  "想",
  "想要",
  "知道",
  "一下",
  "一些",
  "是否",
  "是不是",
  "有没有",
  "什么",
  "哪些",
  "哪个",
  "哪里",
  "哪",
  "怎么",
  "怎样",
  "怎么样",
  "如何",
  "为什么",
  "为啥",
  "多少",
  "几",
  "几个",
  // 疑问动词：用户问的是「有没有这个功能」，不是问「支持」这两个字
  "支持",
  "可以",
  "能",
  "能够",
  "会",
  "需要",
  "要不要",
  "允许",
  "存在",
  "具备",
])

const SEGMENTER = (() => {
  try {
    return new Intl.Segmenter("zh", { granularity: "word" })
  } catch {
    return null
  }
})()

const TERM_GROUP = new Map()
for (const group of SAME_TERMS) for (const term of group) TERM_GROUP.set(term, group)

function isCjk(token) {
  return /[\u3400-\u9fff]/.test(token)
}

const SINGLE_CJK = /^[\u3400-\u9fff]$/

export function tokenize(text) {
  const source = String(text || "").toLowerCase()
  if (!source) return []
  const words = []
  if (SEGMENTER) {
    for (const part of SEGMENTER.segment(source)) {
      if (!part.isWordLike) continue
      const token = part.segment.trim()
      if (!token) continue
      // 英文/数字至少要 2 个字符，单个汉字保留（"井"这类单字词有意义）
      if (!isCjk(token) && token.length < 2) continue
      words.push(token)
    }
    return withCharPairs(words)
  }
  // 兜底：没有分词器就用二元组
  const compact = source.replace(/\s+/g, "")
  const tokens = []
  for (let i = 0; i < compact.length - 1; i++) tokens.push(compact.slice(i, i + 2))
  return tokens
}

function walkMarkdown(dir, list = []) {
  let names = []
  try {
    names = fs.readdirSync(dir)
  } catch {
    return list
  }
  for (const name of names) {
    if (SKIP_DIR.has(name) || name.startsWith(".")) continue
    const full = path.join(dir, name)
    let stat
    try {
      stat = fs.statSync(full)
    } catch {
      continue
    }
    if (stat.isDirectory()) walkMarkdown(full, list)
    else if (name.endsWith(".md")) {
      // 项目文档里的源码页不进 AI 搜索；文档资料、各项目「其它资料」的预览页要进
      const inMaterial = full.split(path.sep).includes(MATERIAL_NAME)
      if (name.endsWith(".source.md") && !inMaterial && !isProjectMaterialSource(full)) continue
      list.push(full)
    }
  }
  return list
}

function isProjectMaterialSource(full) {
  const parts = full.split(path.sep)
  const at = parts.indexOf("各项目仓库")
  return at >= 0 && parts[at + 2] === PROJECT_MATERIAL_NAME
}

function toUrl(root, file) {
  let rel = path.relative(root, file).split(path.sep).join("/")
  rel = rel.replace(/\.md$/, "")
  if (rel === "index") rel = ""
  else if (rel.endsWith("/index")) rel = rel.slice(0, -"index".length)
  return SITE_BASE + rel
}

function displayRel(rel) {
  return rel.replace(/\.source\.md$/i, "").replace(/\.md$/i, "")
}

function buildCrumbs(rel) {
  const parts = displayRel(rel).split("/")
  if (parts[parts.length - 1] === "index") parts.pop()
  const skip = new Set(["项目资料", "各项目仓库", "前端仓库文档"])
  return parts.filter((part) => part && !skip.has(part))
}

function stripFrontmatter(text) {
  if (!text.startsWith("---")) return text
  const end = text.indexOf("\n---", 3)
  if (end === -1) return text
  return text.slice(end + 4)
}

function splitSections(text) {
  const parts = []
  let buf = []
  let inFence = false
  for (const line of text.split("\n")) {
    if (line.startsWith("```")) inFence = !inFence
    if (!inFence && /^#{1,6}\s/.test(line) && buf.some((item) => item.trim())) {
      parts.push(buf.join("\n"))
      buf = []
    }
    buf.push(line)
  }
  if (buf.length) parts.push(buf.join("\n"))
  return parts
}

function buildChunks(root) {
  const chunks = []
  for (const file of walkMarkdown(root)) {
    let raw = ""
    try {
      raw = fs.readFileSync(file, "utf8")
    } catch {
      continue
    }
    const url = toUrl(root, file)
    const rel = path.relative(root, file).split(path.sep).join("/")
    const where = displayRel(rel).replaceAll("/", " / ")
    const crumbs = buildCrumbs(rel)
    const fallbackTitle = path.basename(rel).replace(/\.source\.md$/i, "").replace(/\.md$/i, "")
    for (const part of splitSections(stripFrontmatter(raw))) {
      const text = part.trim()
      if (text.length < 20) continue
      const heading = (text.match(/^#{1,6}\s+(.+)$/m) || [])[1]
      const title = (heading || fallbackTitle).trim()
      for (let i = 0; i < text.length; i += CHUNK_SIZE) {
        chunks.push({
          title,
          url,
          where,
          crumbs,
          text: text.slice(i, i + CHUNK_SIZE),
        })
      }
    }
  }
  return chunks
}

function countTerms(tokens) {
  const map = new Map()
  for (const token of tokens) map.set(token, (map.get(token) || 0) + 1)
  return map
}

// 字段权重：标题最可信，路径次之，正文再次
const W_TITLE = 3
const W_WHERE = 1.5
const W_BODY = 1
const K1 = 1.2
const B = 0.75

let indexCache = { builtAt: 0, index: null }

function newestMtime(root) {
  let newest = 0
  for (const file of walkMarkdown(root)) {
    try {
      newest = Math.max(newest, fs.statSync(file).mtimeMs)
    } catch {
      // 文件刚好被删掉，忽略
    }
  }
  return newest
}

// 建索引：分词 + 词频 + 文档频率。文档变动后自动重建，开发时不重启也能生效
export function getIndex(root) {
  const newest = newestMtime(root)
  if (indexCache.index && newest <= indexCache.builtAt) return indexCache.index

  const chunks = []
  for (const chunk of buildChunks(root)) {
    const titleTerms = countTerms(tokenize(chunk.title))
    const whereTerms = countTerms(tokenize(chunk.where))
    const bodyTerms = countTerms(tokenize(chunk.text))
    const length = W_TITLE * sumCounts(titleTerms) + W_WHERE * sumCounts(whereTerms) + W_BODY * sumCounts(bodyTerms)
    chunks.push({ ...chunk, titleTerms, whereTerms, bodyTerms, length })
  }

  const df = new Map()
  for (const chunk of chunks) {
    const seen = new Set([...chunk.titleTerms.keys(), ...chunk.whereTerms.keys(), ...chunk.bodyTerms.keys()])
    for (const term of seen) df.set(term, (df.get(term) || 0) + 1)
  }

  const n = chunks.length || 1
  const avgLength = chunks.reduce((sum, chunk) => sum + chunk.length, 0) / n || 1
  const idf = new Map()
  for (const [term, freq] of df) idf.set(term, Math.log(1 + (n - freq + 0.5) / (freq + 0.5)))

  indexCache = { builtAt: newest, index: { chunks, idf, avgLength } }
  return indexCache.index
}

function sumCounts(map) {
  let total = 0
  for (const value of map.values()) total += value
  return total
}

function termScore(term, chunk, index) {
  const weight =
    W_TITLE * (chunk.titleTerms.get(term) || 0) +
    W_WHERE * (chunk.whereTerms.get(term) || 0) +
    W_BODY * (chunk.bodyTerms.get(term) || 0)
  if (!weight) return 0
  const idf = index.idf.get(term) || Math.log(1 + (index.chunks.length + 0.5) / 0.5)
  const norm = K1 * (1 - B + (B * chunk.length) / index.avgLength)
  return (idf * weight * (K1 + 1)) / (weight + norm)
}

// 分词器对「微信 / 定时 / 绑定」这类组合词会拆成单字，单字文档频率高、几乎没有区分度。
// 把连续单字补成二元组一起入索引：单字靠 IDF 自然降到近乎无权重，二元组负责精度。
function withCharPairs(words) {
  const tokens = []
  let run = []
  const flush = () => {
    for (let i = 0; i < run.length - 1; i++) tokens.push(run[i] + run[i + 1])
    run = []
  }
  for (const word of words) {
    tokens.push(word)
    if (SINGLE_CJK.test(word)) run.push(word)
    else flush()
  }
  flush()
  return tokens
}

// 查询拆成「概念」：同义词折叠成一个概念，组内任意一个词命中都算这个概念命中
function queryTokens(text) {
  const words = []
  const source = String(text || "").toLowerCase()
  if (SEGMENTER) {
    for (const part of SEGMENTER.segment(source)) {
      if (!part.isWordLike) continue
      const token = part.segment.trim()
      if (!token || STOP_WORDS.has(token)) continue
      if (!isCjk(token) && token.length < 2) continue
      words.push(token)
    }
  } else {
    return tokenize(text).filter((token) => !STOP_WORDS.has(token))
  }
  const tokens = withCharPairs(words)
  const hasWord = tokens.some((token) => token.length > 1 || !isCjk(token))
  // 有整词时就不要单字了：「定 / 时 / 微 / 信」这类单字只会把不相关的片段顶上来
  return tokens.filter((token) => !(hasWord && SINGLE_CJK.test(token)))
}

export function toConcepts(query) {
  const concepts = []
  const seenTerms = new Set()
  const usedGroups = new Set()
  for (const token of queryTokens(query)) {
    const group = TERM_GROUP.get(token)
    if (group) {
      if (usedGroups.has(group)) continue
      usedGroups.add(group)
      for (const term of group) seenTerms.add(term)
      concepts.push({ terms: group, synonym: true })
      continue
    }
    if (seenTerms.has(token)) continue
    seenTerms.add(token)
    concepts.push({ terms: [token], synonym: false })
  }
  return concepts
}

export function scoreChunk(concepts, chunk, index) {
  if (!concepts.length) return { score: 0, covered: 0 }
  let score = 0
  let covered = 0
  for (const concept of concepts) {
    let best = 0
    for (const term of concept.terms) {
      const value = termScore(term, chunk, index)
      if (value > best) best = value
    }
    if (best > 0) covered += 1
    score += best
  }
  const coverage = covered / concepts.length
  // 命中概念越多越可信：只命中一个词的片段不该压过命中全部关键词的片段
  score *= 1 + 0.8 * coverage
  if (covered === concepts.length) score *= 1.25

  // 每个概念都落在标题里，基本就是这一节
  let inTitle = 0
  let missing = 0
  for (const concept of concepts) {
    if (concept.terms.some((term) => chunk.titleTerms.has(term))) inTitle += 1
    else missing += 1
  }
  if (!missing) score *= 1.35
  else score *= 1 + 0.15 * (inTitle / concepts.length)
  return { score, covered }
}

export function rankChunks(query, index) {
  const concepts = toConcepts(query)
  if (!concepts.length) return { ranked: [], concepts }
  const ranked = index.chunks
    .map((chunk) => {
      const { score, covered } = scoreChunk(concepts, chunk, index)
      return { ...chunk, score, covered }
    })
    .filter((chunk) => chunk.score > 0)
    .sort((a, b) => b.score - a.score)
  return { ranked, concepts }
}

function synonymHint(concepts) {
  const lines = new Set()
  for (const concept of concepts) {
    if (!concept.synonym) continue
    lines.add(`「${concept.terms.join("、")}」在文档里指同一类功能。按文档里的原词回答，不要因为用词不同就当成没找到。`)
  }
  return [...lines].join("\n")
}

function trimText(text, limit) {
  const clean = text.replace(/\n{3,}/g, "\n\n").trim()
  return clean.length > limit ? `${clean.slice(0, limit)}…` : clean
}

// 给检索兜底用：把 markdown 噪点洗掉，留一句人能读的摘要
function snippetOf(text, limit = 140) {
  const clean = String(text || "")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/^\s{0,3}#{1,6}\s+/gm, "")
    .replace(/^\s*(?:[-*+]|\d+\.)\s+/gm, "")
    .replace(/^\s*\|.*$/gm, " ")
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\|/g, " ")
    .replace(/\s+/g, " ")
    .trim()
  return clean.length > limit ? `${clean.slice(0, limit)}…` : clean
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const buf = []
    let size = 0
    let settled = false
    const finish = (fn, value) => {
      if (settled) return
      settled = true
      fn(value)
    }
    req.on("data", (chunk) => {
      size += chunk.length
      if (size > 65536) {
        finish(reject, new Error("问题过长"))
        req.destroy()
        return
      }
      buf.push(chunk)
    })
    req.on("end", () => finish(resolve, Buffer.concat(buf).toString("utf8")))
    req.on("error", () => finish(reject, new Error("请求中断")))
  })
}

const HISTORY_LIMIT = 4
const HISTORY_ANSWER = 800

function readHistory(raw) {
  if (!Array.isArray(raw)) return []
  const items = []
  for (const item of raw) {
    const query = String(item?.query || "")
      .trim()
      .slice(0, 500)
    const answer = String(item?.answer || "")
      .trim()
      .slice(0, HISTORY_ANSWER)
    if (!query || !answer) continue
    items.push({ query, answer })
  }
  return items.slice(-HISTORY_LIMIT)
}

function sendJson(res, status, data) {
  res.statusCode = status
  res.setHeader("Content-Type", "application/json; charset=utf-8")
  res.setHeader("Cache-Control", "no-store")
  res.end(JSON.stringify(data))
}

export function aiSearchPlugin(root) {
  const attach = (server) => {
    const env = loadEnv(server.config.mode, root, "")
    const apiKey = env.DEEPSEEK_API_KEY || ""

    server.middlewares.use(async (req, res, next) => {
      const pathname = (req.url || "").split("?")[0]
      if (pathname !== "/__ai_search") return next()
      if (req.method !== "POST") {
        sendJson(res, 405, { error: "请使用 POST" })
        return
      }

      try {
        let body = {}
        try {
          body = JSON.parse((await readBody(req)) || "{}")
        } catch {
          sendJson(res, 400, { error: "请求格式不正确" })
          return
        }

        const query = String(body.query || "")
          .trim()
          .slice(0, 500)
        if (!query) {
          sendJson(res, 400, { error: "请输入问题" })
          return
        }
        const history = readHistory(body.history)
        // 追问往往很短，检索时带上上一问，避免丢掉正在讨论的文档
        const prevQuery = history.length ? history[history.length - 1].query : ""
        const searchText = prevQuery ? `${prevQuery} ${query}` : query

        const index = getIndex(root)
        const { ranked, concepts } = rankChunks(searchText, index)

        // 同一个页面最多带两段进上下文，避免一个文件把候选池占满
        const links = []
        const byUrl = new Map()
        for (const item of ranked) {
          const bucket = byUrl.get(item.url)
          if (bucket) {
            if (bucket.texts.length < 2) bucket.texts.push(trimText(item.text, 700))
            continue
          }
          if (links.length >= CANDIDATES) break
          const row = {
            index: links.length + 1,
            title: item.title,
            url: item.url,
            crumbs: item.crumbs || [],
            where: item.where,
            score: item.score,
            texts: [trimText(item.text, 900)],
            snippet: snippetOf(item.text),
          }
          byUrl.set(item.url, row)
          links.push(row)
        }
        const top = ranked

        const sources = links.map(({ index, title, url, crumbs, snippet }) => ({
          index,
          title,
          url,
          crumbs,
          snippet,
        }))
        // 模型用不了时退回纯检索：至少把相关文档列出来，别让人以为搜索坏了
        // 兜底是给人看的，比喂给模型时少一些，10 条够判断了
        const retrievalOnly = (notice) =>
          sendJson(res, 200, {
            answer: "",
            mode: "retrieval",
            notice,
            sources: sources.slice(0, 10),
          })

        if (!apiKey) {
          retrievalOnly("未配置 DEEPSEEK_API_KEY，暂时只列出检索到的相关文档")
          return
        }
        if (!links.length && !history.length) {
          sendJson(res, 200, {
            answer: "",
            mode: "retrieval",
            notice: "没有检索到相关文档，换个说法试试",
            sources: [],
          })
          return
        }

        const context = links
          .map(
            (item) =>
              `[${item.index}] ${item.title}\n位置：${item.where}\n链接：${item.url}\n${item.texts.join("\n\n")}`,
          )
          .join("\n\n")

        // 关键词没全命中时，补一份命中过的页面清单，让模型能答「没直接写 X，但相关的是 Y」
        const topCoverage = top.length ? top[0].covered / Math.max(concepts.length, 1) : 0
        let outline = ""
        if (concepts.length >= 2 && topCoverage < 1) {
          const titles = []
          const seen = new Set()
          for (const item of top) {
            const label = `${item.crumbs.slice(-2).join(" / ")} / ${item.title}`
            if (seen.has(label)) continue
            seen.add(label)
            titles.push(label)
            if (titles.length >= 15) break
          }
          if (titles.length) {
            outline = `\n\n文档里搜索「${query}」命中的相关页面（不代表都直接回答了问题）：\n${titles
              .map((title) => `- ${title}`)
              .join("\n")}`
          }
        }

        const hint = synonymHint(concepts)
        let upstream = null
        try {
          upstream = await fetch("https://api.deepseek.com/chat/completions", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${apiKey}`,
            },
            signal: AbortSignal.timeout(45000),
            body: JSON.stringify({
              model: "deepseek-chat",
              temperature: 0.2,
              messages: [
                {
                  role: "system",
                  content:
                    "你是 TeamDocs 文档助手。只根据给定片段回答，使用简体中文。片段是按关键词召回的可能不完全相关，与问题无关的片段可以忽略。没有依据就说明文档里没找到，不要编造。引用出处时使用片段开头的编号，写成 [1] 这种形式，编号与依据列表一致。若上面已有先前问答，追问沿用该上下文；先前回答里的编号只对那一次有效，本次只能引用下面这次文档片段的编号。",
                },
                ...history.flatMap((item) => [
                  { role: "user", content: item.query },
                  { role: "assistant", content: item.answer },
                ]),
                {
                  role: "user",
                  content: `文档片段：\n${context || "（本轮没有新的文档片段）"}${outline}\n\n${hint ? `${hint}\n` : ""}问题：${query}`,
                },
              ],
            }),
          })
        } catch {
          retrievalOnly("AI 回答超时了，以下是检索到的相关文档")
          return
        }

        let data = {}
        try {
          data = await upstream.json()
        } catch {
          data = {}
        }
        if (!upstream.ok) {
          retrievalOnly("AI 回答暂时不可用，以下是检索到的相关文档")
          return
        }

        const answer = String(data.choices?.[0]?.message?.content || "")
        if (!answer.trim()) {
          retrievalOnly("AI 没给出回答，以下是检索到的相关文档")
          return
        }

        sendJson(res, 200, {
          answer,
          mode: "answer",
          sources,
        })
      } catch {
        if (!res.writableEnded) sendJson(res, 500, { error: "AI 搜索失败" })
      }
    })
  }

  return {
    name: "teamdocs-ai-search",
    configureServer: attach,
    configurePreviewServer: attach,
  }
}
