// 词云数据写在 词云/wordcloud.json。页面只读这份文件，文档变更后运行 npm run wordcloud 再统计
import { execFileSync } from "node:child_process"
import fs from "node:fs"
import path from "node:path"
import { createRequire } from "node:module"
import { fileURLToPath, pathToFileURL } from "node:url"
import { MATERIAL_GROUP, MATERIAL_NAME, PROJECT_MATERIAL_NAME } from "../.vitepress/constants.js"
import { hasSearchBody, readSearchText } from "../.vitepress/materialText.js"
import { MATERIAL_SOURCE_DIR } from "../.vitepress/materialSource.js"
import { projectMaterialPageLinkFromRoot } from "../.vitepress/projectMaterials.js"

const require = createRequire(import.meta.url)

const VIRTUAL_ID = "virtual:wordcloud"
const RESOLVED_ID = "\0virtual:wordcloud"
const WORD_CLOUD_FILE = "词云/wordcloud.json"
const EMPTY_WORD_CLOUD = { project: [], material: [] }
const SKIP_DIR = new Set(["node_modules", ".vitepress", "dist", "public", ".git", "词云", MATERIAL_NAME])
const MATERIAL_SKIP_DIR = new Set([".git", "__MACOSX", "images", "plugins", "resources"])
const WORD_LIMIT = 90
// 项目资料里单独出现没有指向的词。更长的词里仍可包含它们
const PROJECT_ALONE = new Set(["接口", "其它说明文档", "相关文件", "已用扩展", "情况", "中心"])
const BODY_LIMIT = 12 * 1024 * 1024
const TEXT_LIMIT = 80000
const MATERIAL_NOISE = new Set([
  "矩形",
  "图片",
  "组合",
  "形状",
  "线段",
  "未命名",
  "热区",
  "动态面板",
  "中继器",
  "下拉列表",
  "文本框",
  "水平线",
  "垂直线",
  "复选框",
  "单选按钮",
  "文本段落",
  "pageref",
  "林欢",
  "中的",
])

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
  "一个",
  "一种",
  "一些",
  "一下",
  "它",
  "他",
  "她",
  "我",
  "我们",
  "你",
  "你们",
  "他们",
  "它们",
  "自己",
  "请问",
  "请",
  "帮我",
  "麻烦",
  "想",
  "想要",
  "知道",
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
  "几个",
  "可以",
  "能够",
  "需要",
  "要不要",
  "不是",
  "不会",
  "不能",
  "不要",
  "如果",
  "但是",
  "然后",
  "因为",
  "所以",
  "因此",
  "由于",
  "为了",
  "通过",
  "进行",
  "使用",
  "根据",
  "按照",
  "关于",
  "对于",
  "其中",
  "其他",
  "其它",
  "时候",
  "现在",
  "目前",
  "直接",
  "主要",
  "包括",
  "如下",
  "以下",
  "以上",
  "之间",
  "之后",
  "之前",
  "这里",
  "那里",
  "或者",
  "而且",
  "不过",
  "只有",
  "还有",
  "所有",
  "每个",
  "各种",
  "一定",
  "一起",
  "一般",
  "基本",
  "具体",
  "相关",
  "对应",
  "已经",
  "就是",
  "还是",
  "可能",
  "应该",
  "当前",
  "默认",
  "本地",
  "文档",
  "项目",
  "说明",
  "内容",
  "文件",
  "目录",
  "代码",
  "页面",
  "功能",
  "配置",
  "处理",
  "返回",
  "请求",
  "数据",
  "信息",
  "更新",
  "日期",
  "参考",
  "实际",
  "如下",
  "详见",
  "参见",
  "例如",
  "比如",
  "以及",
  "同时",
  "分别",
  "统一",
  "用于",
  "作为",
  "进入",
  "打开",
  "点击",
  "查看",
  "新增",
  "修改",
  "删除",
  "保存",
  "提交",
  "完成",
  "开始",
  "结束",
  "参数",
  "字段",
  "类型",
  "名称",
  "必须",
  "是否",
  "响应",
  "状态",
  "示例",
  "地址",
  "方式",
  "描述",
  "结构",
  "列表",
  "时间",
  "路径",
  "环境",
  "详情",
  "确认",
  "组件",
  "仓库",
  "入口",
  "模块",
  "展示",
  "开发",
  "逻辑",
  "梳理",
  "统计",
  "记录",
  "系统",
  "管理",
  "平台",
  "服务",
  "程序",
  "用户",
  "业务",
  "前端",
  "后端",
  "本机",
  "正式",
  "扩展",
  "技术",
  "版本",
  "成功",
  "查询",
  "自动",
  "整体",
  "公共",
  "专业",
  "频次",
  "切换",
  "可用",
  "接口地址",
  "请求方式",
  "请求参数",
  "响应参数",
  "响应状态",
  "数据类型",
  "参数名称",
  "参数说明",
  "为空",
  "来源",
  "一致",
  "关系",
  "工作",
  "显示",
  "注释",
  "按钮",
  "循环",
  "最新",
  "公司",
  "发起",
  "逻辑梳理",
  "易忘",
  "踩坑",
])

const LATIN_STOP = new Set([
  "src",
  "vue",
  "index",
  "readme",
  "md",
  "js",
  "ts",
  "css",
  "html",
  "json",
  "png",
  "jpg",
  "svg",
  "gif",
  "webp",
  "true",
  "false",
  "null",
  "undefined",
  "function",
  "return",
  "const",
  "import",
  "export",
  "from",
  "this",
  "that",
  "with",
  "for",
  "the",
  "and",
  "http",
  "https",
  "www",
  "com",
  "git",
  "copy",
  "mock",
  "data",
  "components",
  "tabs",
  "div",
  "span",
  "class",
  "style",
  "type",
  "name",
  "item",
  "list",
  "text",
  "value",
  "props",
  "emit",
  "ref",
  "string",
  "integer",
  "number",
  "boolean",
  "object",
  "array",
  "schema",
  "body",
  "query",
  "header",
  "quot",
  "post",
  "get",
  "put",
  "int",
  "long",
  "float",
  "double",
  "byte",
  "date",
  "datetime",
  "void",
  "any",
  "emsp",
  "nbsp",
])

const SEGMENTER = (() => {
  try {
    return new Intl.Segmenter("zh", { granularity: "word" })
  } catch {
    return null
  }
})()

const SINGLE_CJK = /^[\u3400-\u9fff]$/

let xlsxLib = null

function wordCloudPath(root) {
  return path.join(root, WORD_CLOUD_FILE)
}

function readWordCloud(root) {
  try {
    const saved = JSON.parse(fs.readFileSync(wordCloudPath(root), "utf8"))
    if (!Array.isArray(saved?.project) || !Array.isArray(saved?.material)) return null
    return saved
  } catch {
    return null
  }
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
    else if (name.endsWith(".md") && !name.endsWith(".source.md")) list.push(full)
  }
  return list
}

function toLink(root, file) {
  let rel = path.relative(root, file).split(path.sep).join("/")
  rel = rel.replace(/\.md$/, "")
  if (rel === "index") return "/"
  if (rel.endsWith("/index")) rel = rel.slice(0, -"/index".length)
  return `/${rel}`
}

function docTitle(file) {
  return path.basename(file, ".md").replace(/^\d+-/, "")
}

function stripFrontmatter(text) {
  if (!text.startsWith("---")) return text
  const end = text.indexOf("\n---", 3)
  if (end === -1) return text
  return text.slice(end + 4)
}

function plainLine(line) {
  return line
    .replace(/!\[[^\]]*]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)]\([^)]*\)/g, "$1")
    .replace(/`[^`]+`/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/https?:\/\/\S+/g, " ")
    .replace(/&(?:#\d+|#x[\da-f]+|[a-z]+);/gi, " ")
    .replace(/^#{1,6}\s+/, "")
    .replace(/[*_~>|\\]/g, " ")
}

function accept(token, allowLatin) {
  if (!token || STOP_WORDS.has(token)) return false
  if (/^[\u3400-\u9fff]{2,8}$/.test(token)) return true
  if (!allowLatin) return false
  const latin = token.toLowerCase()
  if (/^[a-z][a-z0-9-]{2,16}$/.test(latin) && !LATIN_STOP.has(latin)) return true
  return false
}

function gramsOf(chars) {
  const text = chars.join("")
  if (text.length < 2) return []
  const maxN = text.length <= 6 ? 4 : 2
  const out = []
  for (let n = 2; n <= Math.min(maxN, text.length); n++) {
    for (let i = 0; i <= text.length - n; i++) out.push(text.slice(i, i + n))
  }
  return out
}

function segment(text) {
  const source = String(text || "")
  if (!source.trim()) return []
  if (!SEGMENTER) {
    const chunks = source.match(/[\u3400-\u9fff]{2,4}|[A-Za-z][A-Za-z0-9-]{2,20}/g) || []
    return chunks
  }
  const tokens = []
  let run = []
  const flush = () => {
    tokens.push(...gramsOf(run))
    run = []
  }
  for (const part of SEGMENTER.segment(source)) {
    if (!part.isWordLike) {
      flush()
      continue
    }
    const token = part.segment.trim()
    if (!token) continue
    if (SINGLE_CJK.test(token)) {
      if (STOP_WORDS.has(token)) flush()
      else run.push(token)
      continue
    }
    flush()
    tokens.push(token)
  }
  flush()
  return tokens
}

function tokenKey(token) {
  return /[A-Za-z]/.test(token) ? token.toLowerCase() : token
}

function docWhere(rel, title) {
  const parts = rel.replace(/\.md$/, "").split("/")
  if (parts[parts.length - 1] === "index") parts.pop()
  const skip = new Set(["项目资料", "各项目仓库", "前端仓库文档"])
  const shown = parts
    .filter((part) => part && !skip.has(part))
    .map((part) => part.replace(/^\d+-/, "").replace(/^Z-/, ""))
  if (!shown.length) return title
  return shown.join(" / ")
}

function addToken(bucket, token, weight, link, title, where, allowLatin, hit, noise) {
  const key = tokenKey(token)
  if (!accept(key, allowLatin)) return
  if (noise && MATERIAL_NOISE.has(key)) return
  let item = bucket.get(key)
  if (!item) {
    item = { text: key, weight: 0, count: 0, docs: new Map() }
    bucket.set(key, item)
  }
  item.weight += weight
  item.count += hit
  const doc = item.docs.get(link) || { weight: 0, title, where, count: 0 }
  doc.weight += weight
  doc.count += hit
  item.docs.set(link, doc)
}

function feed(bucket, text, weight, link, title, where, withPhrase, noise) {
  const seen = new Set()
  for (const token of segment(text)) {
    addToken(bucket, token, weight, link, title, where, withPhrase, 1, noise)
    seen.add(tokenKey(token))
  }
  if (!withPhrase) return
  const phrases = text.match(/[\u3400-\u9fff]+/g) || []
  for (const phrase of phrases) {
    if (phrase.length < 2 || phrase.length > 8) continue
    const boost = phrase.length >= 3 ? weight * 2 : weight
    addToken(bucket, phrase, boost, link, title, where, false, seen.has(phrase) ? 0 : 1, noise)
  }
}

function projectName(rel) {
  const matched = rel.match(/^项目资料\/各项目仓库\/([^/]+)\//)
  if (!matched) return ""
  return matched[1].replace(/^\d+-/, "")
}

function readFileWords(root, file, bucket) {
  let raw = ""
  try {
    raw = fs.readFileSync(file, "utf8")
  } catch {
    return
  }
  const link = toLink(root, file)
  const title = docTitle(file)
  const rel = path.relative(root, file).split(path.sep).join("/")
  const where = docWhere(rel, title)
  feed(bucket, title, 6, link, title, where, true)
  const project = projectName(rel)
  if (project) feed(bucket, project, 4, link, title, where, true)

  let inFence = false
  for (const line of stripFrontmatter(raw).split("\n")) {
    if (line.startsWith("```")) {
      inFence = !inFence
      continue
    }
    if (inFence) continue
    const heading = /^#{1,6}\s+/.test(line)
    const text = plainLine(line)
    if (!text.trim()) continue
    feed(bucket, text, heading ? 5 : 1, link, title, where, heading)
  }
}

function subsumed(entries) {
  const drop = new Set()
  for (const [short, left] of entries) {
    if (short.length >= 4) continue
    for (const [long, right] of entries) {
      if (long.length <= short.length || !long.includes(short)) continue
      if (right.weight >= left.weight * 0.75) {
        drop.add(short)
        break
      }
    }
  }
  return drop
}

function extOf(file) {
  const name = path.basename(file)
  const index = name.lastIndexOf(".")
  if (index <= 0) return ""
  return name.slice(index + 1).toLowerCase()
}

function cleanName(name, isFile) {
  const base = isFile ? name.replace(/\.[^.]+$/, "") : name
  return base.replace(/^\d+-/, "").replace(/^Z-/, "")
}

function materialRootOf() {
  return MATERIAL_SOURCE_DIR
}

function encodeRel(rel) {
  return rel
    .split("/")
    .map((part) => encodeURIComponent(part))
    .join("/")
}

function materialLink(rel, isDir) {
  const encoded = encodeRel(rel)
  const base = `/${MATERIAL_GROUP}/${MATERIAL_NAME}`
  return isDir ? `${base}/${encoded}/` : `${base}/${encoded}.source`
}

function materialWhere(rel, isDir) {
  const parts = rel.split("/").filter(Boolean)
  if (!isDir && parts.length) parts[parts.length - 1] = cleanName(parts[parts.length - 1], true)
  const shown = parts.map((part) => cleanName(part, false)).filter(Boolean)
  return shown.join(" / ") || MATERIAL_NAME
}

function prototypeStartName(absDir) {
  if (fs.existsSync(path.join(absDir, "start_with_pages.html"))) return "start_with_pages.html"
  if (fs.existsSync(path.join(absDir, "start.html")) && fs.existsSync(path.join(absDir, "data"))) return "start.html"
  return ""
}

function readZipEntry(file, entry) {
  try {
    return execFileSync("unzip", ["-p", file, entry], { encoding: "utf8", maxBuffer: BODY_LIMIT })
  } catch {
    return ""
  }
}

function tidyText(text) {
  return String(text || "")
    .replace(/&(?:quot|apos|amp|lt|gt|nbsp);/gi, " ")
    .replace(/&#\d+;/g, " ")
    .replace(/&#x[\da-f]+;/gi, " ")
}

function xmlText(xml) {
  return tidyText(
    String(xml || "")
      .replace(/<w:tab\/>/g, " ")
      .replace(/<w:br\/>/g, "\n")
      .replace(/<a:br\/>/g, "\n")
      .replace(/<[^>]+>/g, " "),
  )
}

function pptxText(file) {
  let list = ""
  try {
    list = execFileSync("unzip", ["-Z1", file], { encoding: "utf8", maxBuffer: 1024 * 1024 })
  } catch {
    return ""
  }
  const names = list.split("\n").filter((name) => /^ppt\/slides\/slide\d+\.xml$/.test(name))
  return names.map((name) => xmlText(readZipEntry(file, name))).join("\n")
}

function sheetText(file) {
  try {
    if (!xlsxLib) xlsxLib = require("xlsx")
    const book = xlsxLib.readFile(file, { cellDates: false })
    const parts = []
    for (const name of book.SheetNames) {
      parts.push(name)
      const rows = xlsxLib.utils.sheet_to_json(book.Sheets[name], { header: 1, raw: false, defval: "" })
      for (const row of rows) {
        if (!Array.isArray(row)) continue
        const line = row
          .map((cell) => String(cell || "").trim())
          .filter(Boolean)
          .join(" ")
        if (line) parts.push(line)
      }
    }
    return parts.join("\n")
  } catch {
    return ""
  }
}

function readMaterialBody(file) {
  let size = 0
  try {
    size = fs.statSync(file).size
  } catch {
    return ""
  }
  if (!size || size > BODY_LIMIT) return ""
  const ext = extOf(file)
  try {
    if (ext === "md" || ext === "txt") return fs.readFileSync(file, "utf8")
    if (ext === "docx") return xmlText(readZipEntry(file, "word/document.xml"))
    if (ext === "pptx") return pptxText(file)
    if (ext === "xlsx" || ext === "xls") return sheetText(file)
    if (ext === "html" || ext === "htm") {
      const matched = fs.readFileSync(file, "utf8").match(/<title>([^<]*)<\/title>/i)
      return matched ? matched[1].trim() : ""
    }
  } catch {
    return ""
  }
  return ""
}

function clipText(text) {
  const value = tidyText(text)
  if (value.length <= TEXT_LIMIT) return value
  return value.slice(0, TEXT_LIMIT)
}

function boostMaterialPath(bucket, rel, link, title, where, isDir) {
  const parts = rel.split("/").filter(Boolean)
  const leaf = parts[parts.length - 1] || title
  const name = cleanName(leaf, !isDir)
  feed(bucket, name, 6, link, title, where, true, true)
  for (const part of parts.slice(0, -1)) feed(bucket, cleanName(part, false), 4, link, title, where, true, true)
}

function collectPrototypeText(absDir, list = []) {
  let names = []
  try {
    names = fs.readdirSync(absDir)
  } catch {
    return list
  }
  for (const name of names) {
    if (name.startsWith(".") || MATERIAL_SKIP_DIR.has(name)) continue
    const full = path.join(absDir, name)
    let stat
    try {
      stat = fs.statSync(full)
    } catch {
      continue
    }
    if (stat.isDirectory()) {
      collectPrototypeText(full, list)
      continue
    }
    const ext = extOf(name)
    if (ext === "html" || ext === "htm") list.push(full)
  }
  return list
}

function listMaterial(root) {
  const sourceDir = materialRootOf(root)
  const pages = []
  const prototypes = []
  const visit = (absDir, relDir) => {
    if (relDir && prototypeStartName(absDir)) {
      prototypes.push({ absDir, rel: relDir })
      return
    }
    let names = []
    try {
      names = fs.readdirSync(absDir)
    } catch {
      return
    }
    for (const name of names) {
      if (name.startsWith(".") || MATERIAL_SKIP_DIR.has(name)) continue
      const full = path.join(absDir, name)
      const rel = relDir ? `${relDir}/${name}` : name
      let stat
      try {
        stat = fs.statSync(full)
      } catch {
        continue
      }
      if (stat.isDirectory()) {
        visit(full, rel)
        continue
      }
      const ext = extOf(name)
      if (["md", "txt", "docx", "pptx", "xlsx", "xls", "pdf", "html", "htm"].includes(ext))
        pages.push({ file: full, rel })
    }
  }
  if (fs.existsSync(sourceDir)) visit(sourceDir, "")
  return { pages, prototypes }
}

function wordsFromBucket(bucket, dropAlone) {
  const entries = [...bucket.entries()].filter(([, item]) => item.weight >= 6 || item.docs.size >= 2)
  const drop = subsumed(entries)
  return entries
    .filter(([key]) => !drop.has(key) && !dropAlone?.has(key))
    .map(([, item]) => ({
      text: item.text,
      weight: Math.round(item.weight),
      count: item.count,
      docs: [...item.docs.entries()]
        .map(([link, doc]) => ({
          link,
          title: doc.title,
          where: doc.where,
          count: doc.count,
        }))
        .filter((doc) => doc.count > 0)
        .sort((a, b) => b.count - a.count || a.where.localeCompare(b.where, "zh")),
    }))
    .sort((a, b) => b.weight - a.weight || b.count - a.count || a.text.localeCompare(b.text, "zh"))
    .slice(0, WORD_LIMIT)
}

function projectMaterialWhere(rel, title) {
  const parts = rel.split("/")
  const skip = new Set(["项目资料", "各项目仓库"])
  const shown = parts.filter((part) => part && !skip.has(part))
  shown[shown.length - 1] = title
  return shown.map((part) => part.replace(/^\d+-/, "").replace(/^Z-/, "")).join(" / ")
}

function listProjectMaterialFiles(root) {
  const base = path.join(root, "项目资料", "各项目仓库")
  const files = []
  if (!fs.existsSync(base)) return files
  const visit = (dir) => {
    let names = []
    try {
      names = fs.readdirSync(dir)
    } catch {
      return
    }
    for (const name of names) {
      if (name.startsWith(".") || name === "_file" || name.endsWith(".source.md")) continue
      const full = path.join(dir, name)
      let stat
      try {
        stat = fs.statSync(full)
      } catch {
        continue
      }
      if (stat.isDirectory()) visit(full)
      else if (hasSearchBody(name)) files.push(full)
    }
  }
  for (const name of fs.readdirSync(base)) {
    if (name.startsWith(".")) continue
    const dir = path.join(base, name, PROJECT_MATERIAL_NAME)
    if (!fs.existsSync(dir)) continue
    visit(dir)
  }
  return files
}

async function readProjectMaterialWords(root, file, bucket) {
  const rel = path.relative(root, file).split(path.sep).join("/")
  const link = projectMaterialPageLinkFromRoot(rel)
  if (!link) return
  const title = path.basename(file).replace(/\.[^.]+$/, "")
  const where = projectMaterialWhere(rel, title)
  feed(bucket, title, 6, link, title, where, true)
  const project = projectName(rel)
  if (project) feed(bucket, project, 4, link, title, where, true)
  const body = await readSearchText(file, TEXT_LIMIT)
  if (body.trim()) feed(bucket, body, 1, link, title, where, true, true)
}

async function buildProjectWords(root) {
  const bucket = new Map()
  const files = walkMarkdown(path.join(root, "项目资料"))
  for (const file of files) readFileWords(root, file, bucket)
  for (const file of listProjectMaterialFiles(root)) await readProjectMaterialWords(root, file, bucket)
  return wordsFromBucket(bucket, PROJECT_ALONE)
}

function buildMaterialWords(root) {
  const bucket = new Map()
  const { pages, prototypes } = listMaterial(root)
  for (const page of pages) {
    const title = cleanName(path.basename(page.rel), true)
    const where = materialWhere(page.rel, false)
    const link = materialLink(page.rel, false)
    boostMaterialPath(bucket, page.rel, link, title, where, false)
    const body = clipText(readMaterialBody(page.file))
    if (body.trim()) feed(bucket, body, 1, link, title, where, true, true)
  }
  for (const item of prototypes) {
    const title = cleanName(path.basename(item.rel), false)
    const where = materialWhere(item.rel, true)
    const link = materialLink(item.rel, true)
    boostMaterialPath(bucket, item.rel, link, title, where, true)
    const inner = collectPrototypeText(item.absDir)
    for (const file of inner) {
      const pageName = cleanName(path.basename(file), true)
      if (!pageName || /^(start|start_with_pages|start_c_\d+|index|reload|expand)$/i.test(pageName)) continue
      feed(bucket, pageName, 3, link, title, where, true, true)
    }
  }
  return wordsFromBucket(bucket)
}

export async function buildWordCloud(root) {
  const data = { project: await buildProjectWords(root), material: buildMaterialWords(root) }
  fs.writeFileSync(wordCloudPath(root), JSON.stringify(data))
  return data
}

export function wordCloudPlugin(root) {
  return {
    name: "teamdocs-wordcloud",
    resolveId(id) {
      if (id === VIRTUAL_ID) return RESOLVED_ID
    },
    load(id) {
      if (id !== RESOLVED_ID) return null
      return `export default ${JSON.stringify(readWordCloud(root) || EMPTY_WORD_CLOUD)}`
    },
    config() {
      return {
        optimizeDeps: {
          exclude: [VIRTUAL_ID],
        },
      }
    },
    configureServer(server) {
      const file = wordCloudPath(root)
      if (!fs.existsSync(file)) {
        server.config.logger.warn("未找到 词云/wordcloud.json，请先运行 npm run wordcloud")
      }
      const reload = (changed) => {
        if (path.resolve(changed) !== path.resolve(file)) return
        const mod = server.moduleGraph.getModuleById(RESOLVED_ID)
        if (mod) server.moduleGraph.invalidateModule(mod)
        server.ws.send({ type: "full-reload" })
      }
      server.watcher.add(file)
      server.watcher.on("change", reload)
      server.watcher.on("add", reload)
    },
  }
}

const repoRoot = fileURLToPath(new URL("..", import.meta.url))
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const started = Date.now()
  const data = await buildWordCloud(repoRoot)
  console.log(
    `词云已写入 ${WORD_CLOUD_FILE}，项目资料 ${data.project.length} 个词，文档资料 ${data.material.length} 个词，用时 ${Date.now() - started}ms`,
  )
}
