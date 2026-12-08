// .vitepress/config.js
import { defineConfig } from "file:///Users/xpj/Downloads/work/01/TeamDocs/node_modules/vitepress/dist/node/index.js";
import fs9 from "node:fs";
import path10 from "node:path";
import { fileURLToPath as fileURLToPath3 } from "node:url";

// .vitepress/constants.js
var GIT_BASE = "http://192.168.3.203:3000";
var MATERIAL_GROUP = "\u5176\u5B83\u8D44\u6599";
var MATERIAL_NAME = "202412-\u6587\u6863\u8D44\u6599";
var PROJECT_MATERIAL_NAME = "\u5176\u5B83\u8D44\u6599";

// .vitepress/plugins/gitLastUpdatedDev.js
import { spawn } from "node:child_process";
import path from "node:path";
import fs from "node:fs";
function getGitTimestampMs(filePath) {
  return new Promise((resolve) => {
    if (!fs.existsSync(filePath)) {
      resolve(0);
      return;
    }
    const child = spawn(
      "git",
      ["log", "-1", "--pretty=%at", "--", path.basename(filePath)],
      { cwd: path.dirname(filePath) }
    );
    let output = "";
    child.stdout.on("data", (d) => {
      output += String(d);
    });
    child.on("close", () => {
      const sec = Number.parseInt(output.trim(), 10);
      resolve(sec > 0 ? sec * 1e3 : 0);
    });
    child.on("error", () => resolve(0));
  });
}
function gitLastUpdatedDevPlugin(root2) {
  return {
    name: "teamdocs-git-last-updated-dev",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url?.startsWith("/__last_updated")) return next();
        const url = new URL(req.url, "http://127.0.0.1");
        const rel = url.searchParams.get("path") || "";
        if (!rel || rel.includes("..") || path.isAbsolute(rel)) {
          res.statusCode = 400;
          res.end(JSON.stringify({ lastUpdated: 0 }));
          return;
        }
        const filePath = path.resolve(root2, rel);
        if (!filePath.startsWith(path.resolve(root2))) {
          res.statusCode = 400;
          res.end(JSON.stringify({ lastUpdated: 0 }));
          return;
        }
        const lastUpdated = await getGitTimestampMs(filePath);
        res.setHeader("Content-Type", "application/json");
        res.setHeader("Cache-Control", "no-store");
        res.end(JSON.stringify({ lastUpdated }));
      });
    }
  };
}

// .vitepress/plugins/docHtml.js
import fs2 from "node:fs";
import path2 from "node:path";
var SITE_BASE = "/TeamDocs/";
function resolveHtmlFile(root2, url) {
  const pathname = decodeURIComponent((url || "").split("?")[0]);
  let rel = pathname;
  if (rel.startsWith(SITE_BASE)) rel = rel.slice(SITE_BASE.length);
  rel = rel.replace(/^\/+/, "");
  if (!rel.endsWith(".html") || rel.includes("..") || path2.basename(rel).toLowerCase().includes("copy")) return "";
  if (rel.startsWith("node_modules/") || rel.startsWith(".vitepress/")) return "";
  const rootDir = path2.resolve(root2);
  const file = path2.resolve(rootDir, rel);
  if (file !== rootDir && !file.startsWith(rootDir + path2.sep)) return "";
  if (!fs2.existsSync(file) || !fs2.statSync(file).isFile()) return "";
  return file;
}
function sendHtml(root2) {
  return (req, res, next) => {
    const file = resolveHtmlFile(root2, req.url);
    if (!file) return next();
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    fs2.createReadStream(file).pipe(res);
  };
}
function collectHtmlFiles(dir, list) {
  if (!fs2.existsSync(dir)) return;
  for (const name of fs2.readdirSync(dir)) {
    if (name === "node_modules" || name === ".vitepress" || name.startsWith(".")) continue;
    const abs = path2.join(dir, name);
    const stat = fs2.statSync(abs);
    if (stat.isDirectory()) collectHtmlFiles(abs, list);
    else if (name.endsWith(".html") && !name.toLowerCase().includes("copy")) list.push(abs);
  }
}
function docHtmlPlugin(root2) {
  let outDir = "";
  const serve = sendHtml(root2);
  return {
    name: "teamdocs-doc-html",
    enforce: "pre",
    configResolved(config) {
      outDir = config.build.outDir;
    },
    configureServer(server) {
      server.middlewares.use(serve);
    },
    configurePreviewServer(server) {
      server.middlewares.use(serve);
    },
    closeBundle() {
      if (!outDir) return;
      const files = [];
      collectHtmlFiles(path2.join(root2, "project"), files);
      for (const file of files) {
        const dest = path2.join(outDir, path2.relative(root2, file));
        fs2.mkdirSync(path2.dirname(dest), { recursive: true });
        fs2.copyFileSync(file, dest);
      }
    }
  };
}

// .vitepress/plugins/aiSearch.js
import fs3 from "node:fs";
import path3 from "node:path";
import { loadEnv } from "file:///Users/xpj/Downloads/work/01/TeamDocs/node_modules/vite/dist/node/index.js";
var SITE_BASE2 = "/TeamDocs/";
var SKIP_DIR = /* @__PURE__ */ new Set(["node_modules", ".vitepress", "dist", "public", "_file"]);
var CHUNK_SIZE = 1200;
var CANDIDATES = 18;
var SAME_TERMS = [
  ["\u7CFB\u7EDF\u7BA1\u7406", "\u7CFB\u7EDF\u8BBE\u7F6E", "\u540E\u53F0\u7BA1\u7406", "\u540E\u53F0\u8BBE\u7F6E", "\u540E\u53F0\u5730\u5740"],
  ["\u767B\u5F55", "\u767B\u5165", "\u767B\u9646"]
];
var STOP_WORDS = /* @__PURE__ */ new Set([
  "\u7684",
  "\u5730",
  "\u5F97",
  "\u4E86",
  "\u7740",
  "\u8FC7",
  "\u5417",
  "\u5462",
  "\u5427",
  "\u554A",
  "\u5440",
  "\u4E48",
  "\u561B",
  "\u662F",
  "\u6709",
  "\u6CA1\u6709",
  "\u6CA1",
  "\u5728",
  "\u548C",
  "\u4E0E",
  "\u53CA",
  "\u6216",
  "\u4E5F",
  "\u5C31",
  "\u90FD",
  "\u8FD8",
  "\u53C8",
  "\u800C",
  "\u4F46",
  "\u5E76\u4E14",
  "\u4EE5\u53CA",
  "\u8FD9\u4E2A",
  "\u90A3\u4E2A",
  "\u8FD9\u4E9B",
  "\u90A3\u4E9B",
  "\u5B83",
  "\u4ED6",
  "\u5979",
  "\u6211",
  "\u6211\u4EEC",
  "\u4F60",
  "\u4F60\u4EEC",
  "\u54B1",
  "\u8BF7\u95EE",
  "\u8BF7",
  "\u5E2E\u6211",
  "\u9EBB\u70E6",
  "\u60F3",
  "\u60F3\u8981",
  "\u77E5\u9053",
  "\u4E00\u4E0B",
  "\u4E00\u4E9B",
  "\u662F\u5426",
  "\u662F\u4E0D\u662F",
  "\u6709\u6CA1\u6709",
  "\u4EC0\u4E48",
  "\u54EA\u4E9B",
  "\u54EA\u4E2A",
  "\u54EA\u91CC",
  "\u54EA",
  "\u600E\u4E48",
  "\u600E\u6837",
  "\u600E\u4E48\u6837",
  "\u5982\u4F55",
  "\u4E3A\u4EC0\u4E48",
  "\u4E3A\u5565",
  "\u591A\u5C11",
  "\u51E0",
  "\u51E0\u4E2A",
  // 疑问动词：用户问的是「有没有这个功能」，不是问「支持」这两个字
  "\u652F\u6301",
  "\u53EF\u4EE5",
  "\u80FD",
  "\u80FD\u591F",
  "\u4F1A",
  "\u9700\u8981",
  "\u8981\u4E0D\u8981",
  "\u5141\u8BB8",
  "\u5B58\u5728",
  "\u5177\u5907"
]);
var SEGMENTER = (() => {
  try {
    return new Intl.Segmenter("zh", { granularity: "word" });
  } catch {
    return null;
  }
})();
var TERM_GROUP = /* @__PURE__ */ new Map();
for (const group of SAME_TERMS) for (const term of group) TERM_GROUP.set(term, group);
function isCjk(token) {
  return /[\u3400-\u9fff]/.test(token);
}
var SINGLE_CJK = /^[\u3400-\u9fff]$/;
function tokenize(text) {
  const source = String(text || "").toLowerCase();
  if (!source) return [];
  const words = [];
  if (SEGMENTER) {
    for (const part of SEGMENTER.segment(source)) {
      if (!part.isWordLike) continue;
      const token = part.segment.trim();
      if (!token) continue;
      if (!isCjk(token) && token.length < 2) continue;
      words.push(token);
    }
    return withCharPairs(words);
  }
  const compact = source.replace(/\s+/g, "");
  const tokens = [];
  for (let i = 0; i < compact.length - 1; i++) tokens.push(compact.slice(i, i + 2));
  return tokens;
}
function walkMarkdown(dir, list = []) {
  let names = [];
  try {
    names = fs3.readdirSync(dir);
  } catch {
    return list;
  }
  for (const name of names) {
    if (SKIP_DIR.has(name) || name.startsWith(".")) continue;
    const full = path3.join(dir, name);
    let stat;
    try {
      stat = fs3.statSync(full);
    } catch {
      continue;
    }
    if (stat.isDirectory()) walkMarkdown(full, list);
    else if (name.endsWith(".md")) {
      const inMaterial = full.split(path3.sep).includes(MATERIAL_NAME);
      if (name.endsWith(".source.md") && !inMaterial && !isProjectMaterialSource(full)) continue;
      list.push(full);
    }
  }
  return list;
}
function isProjectMaterialSource(full) {
  const parts = full.split(path3.sep);
  const at = parts.indexOf("\u5404\u9879\u76EE\u4ED3\u5E93");
  return at >= 0 && parts[at + 2] === PROJECT_MATERIAL_NAME;
}
function toUrl(root2, file) {
  let rel = path3.relative(root2, file).split(path3.sep).join("/");
  rel = rel.replace(/\.md$/, "");
  if (rel === "index") rel = "";
  else if (rel.endsWith("/index")) rel = rel.slice(0, -"index".length);
  return SITE_BASE2 + rel;
}
function displayRel(rel) {
  return rel.replace(/\.source\.md$/i, "").replace(/\.md$/i, "");
}
function buildCrumbs(rel) {
  const parts = displayRel(rel).split("/");
  if (parts[parts.length - 1] === "index") parts.pop();
  const skip = /* @__PURE__ */ new Set(["project", "\u5404\u9879\u76EE\u4ED3\u5E93", "\u524D\u7AEF\u4ED3\u5E93\u6587\u6863"]);
  return parts.filter((part) => part && !skip.has(part));
}
function stripFrontmatter(text) {
  if (!text.startsWith("---")) return text;
  const end = text.indexOf("\n---", 3);
  if (end === -1) return text;
  return text.slice(end + 4);
}
function splitSections(text) {
  const parts = [];
  let buf = [];
  let inFence = false;
  for (const line of text.split("\n")) {
    if (line.startsWith("```")) inFence = !inFence;
    if (!inFence && /^#{1,6}\s/.test(line) && buf.some((item) => item.trim())) {
      parts.push(buf.join("\n"));
      buf = [];
    }
    buf.push(line);
  }
  if (buf.length) parts.push(buf.join("\n"));
  return parts;
}
function buildChunks(root2) {
  const chunks = [];
  for (const file of walkMarkdown(root2)) {
    let raw = "";
    try {
      raw = fs3.readFileSync(file, "utf8");
    } catch {
      continue;
    }
    const url = toUrl(root2, file);
    const rel = path3.relative(root2, file).split(path3.sep).join("/");
    const where = displayRel(rel).replaceAll("/", " / ");
    const crumbs = buildCrumbs(rel);
    const fallbackTitle = path3.basename(rel).replace(/\.source\.md$/i, "").replace(/\.md$/i, "");
    for (const part of splitSections(stripFrontmatter(raw))) {
      const text = part.trim();
      if (text.length < 20) continue;
      const heading = (text.match(/^#{1,6}\s+(.+)$/m) || [])[1];
      const title = (heading || fallbackTitle).trim();
      for (let i = 0; i < text.length; i += CHUNK_SIZE) {
        chunks.push({
          title,
          url,
          where,
          crumbs,
          text: text.slice(i, i + CHUNK_SIZE)
        });
      }
    }
  }
  return chunks;
}
function countTerms(tokens) {
  const map = /* @__PURE__ */ new Map();
  for (const token of tokens) map.set(token, (map.get(token) || 0) + 1);
  return map;
}
var W_TITLE = 3;
var W_WHERE = 1.5;
var W_BODY = 1;
var K1 = 1.2;
var B = 0.75;
var indexCache = { builtAt: 0, index: null };
function newestMtime(root2) {
  let newest = 0;
  for (const file of walkMarkdown(root2)) {
    try {
      newest = Math.max(newest, fs3.statSync(file).mtimeMs);
    } catch {
    }
  }
  return newest;
}
function getIndex(root2) {
  const newest = newestMtime(root2);
  if (indexCache.index && newest <= indexCache.builtAt) return indexCache.index;
  const chunks = [];
  for (const chunk of buildChunks(root2)) {
    const titleTerms = countTerms(tokenize(chunk.title));
    const whereTerms = countTerms(tokenize(chunk.where));
    const bodyTerms = countTerms(tokenize(chunk.text));
    const length = W_TITLE * sumCounts(titleTerms) + W_WHERE * sumCounts(whereTerms) + W_BODY * sumCounts(bodyTerms);
    chunks.push({ ...chunk, titleTerms, whereTerms, bodyTerms, length });
  }
  const df = /* @__PURE__ */ new Map();
  for (const chunk of chunks) {
    const seen = /* @__PURE__ */ new Set([...chunk.titleTerms.keys(), ...chunk.whereTerms.keys(), ...chunk.bodyTerms.keys()]);
    for (const term of seen) df.set(term, (df.get(term) || 0) + 1);
  }
  const n = chunks.length || 1;
  const avgLength = chunks.reduce((sum, chunk) => sum + chunk.length, 0) / n || 1;
  const idf = /* @__PURE__ */ new Map();
  for (const [term, freq] of df) idf.set(term, Math.log(1 + (n - freq + 0.5) / (freq + 0.5)));
  indexCache = { builtAt: newest, index: { chunks, idf, avgLength } };
  return indexCache.index;
}
function sumCounts(map) {
  let total = 0;
  for (const value of map.values()) total += value;
  return total;
}
function termScore(term, chunk, index) {
  const weight = W_TITLE * (chunk.titleTerms.get(term) || 0) + W_WHERE * (chunk.whereTerms.get(term) || 0) + W_BODY * (chunk.bodyTerms.get(term) || 0);
  if (!weight) return 0;
  const idf = index.idf.get(term) || Math.log(1 + (index.chunks.length + 0.5) / 0.5);
  const norm = K1 * (1 - B + B * chunk.length / index.avgLength);
  return idf * weight * (K1 + 1) / (weight + norm);
}
function withCharPairs(words) {
  const tokens = [];
  let run = [];
  const flush = () => {
    for (let i = 0; i < run.length - 1; i++) tokens.push(run[i] + run[i + 1]);
    run = [];
  };
  for (const word of words) {
    tokens.push(word);
    if (SINGLE_CJK.test(word)) run.push(word);
    else flush();
  }
  flush();
  return tokens;
}
function queryTokens(text) {
  const words = [];
  const source = String(text || "").toLowerCase();
  if (SEGMENTER) {
    for (const part of SEGMENTER.segment(source)) {
      if (!part.isWordLike) continue;
      const token = part.segment.trim();
      if (!token || STOP_WORDS.has(token)) continue;
      if (!isCjk(token) && token.length < 2) continue;
      words.push(token);
    }
  } else {
    return tokenize(text).filter((token) => !STOP_WORDS.has(token));
  }
  const tokens = withCharPairs(words);
  const hasWord = tokens.some((token) => token.length > 1 || !isCjk(token));
  return tokens.filter((token) => !(hasWord && SINGLE_CJK.test(token)));
}
function toConcepts(query) {
  const concepts = [];
  const seenTerms = /* @__PURE__ */ new Set();
  const usedGroups = /* @__PURE__ */ new Set();
  for (const token of queryTokens(query)) {
    const group = TERM_GROUP.get(token);
    if (group) {
      if (usedGroups.has(group)) continue;
      usedGroups.add(group);
      for (const term of group) seenTerms.add(term);
      concepts.push({ terms: group, synonym: true });
      continue;
    }
    if (seenTerms.has(token)) continue;
    seenTerms.add(token);
    concepts.push({ terms: [token], synonym: false });
  }
  return concepts;
}
function scoreChunk(concepts, chunk, index) {
  if (!concepts.length) return { score: 0, covered: 0 };
  let score = 0;
  let covered = 0;
  for (const concept of concepts) {
    let best = 0;
    for (const term of concept.terms) {
      const value = termScore(term, chunk, index);
      if (value > best) best = value;
    }
    if (best > 0) covered += 1;
    score += best;
  }
  const coverage = covered / concepts.length;
  score *= 1 + 0.8 * coverage;
  if (covered === concepts.length) score *= 1.25;
  let inTitle = 0;
  let missing = 0;
  for (const concept of concepts) {
    if (concept.terms.some((term) => chunk.titleTerms.has(term))) inTitle += 1;
    else missing += 1;
  }
  if (!missing) score *= 1.35;
  else score *= 1 + 0.15 * (inTitle / concepts.length);
  return { score, covered };
}
function rankChunks(query, index) {
  const concepts = toConcepts(query);
  if (!concepts.length) return { ranked: [], concepts };
  const ranked = index.chunks.map((chunk) => {
    const { score, covered } = scoreChunk(concepts, chunk, index);
    return { ...chunk, score, covered };
  }).filter((chunk) => chunk.score > 0).sort((a, b) => b.score - a.score);
  return { ranked, concepts };
}
function synonymHint(concepts) {
  const lines = /* @__PURE__ */ new Set();
  for (const concept of concepts) {
    if (!concept.synonym) continue;
    lines.add(`\u300C${concept.terms.join("\u3001")}\u300D\u5728\u6587\u6863\u91CC\u6307\u540C\u4E00\u7C7B\u529F\u80FD\u3002\u6309\u6587\u6863\u91CC\u7684\u539F\u8BCD\u56DE\u7B54\uFF0C\u4E0D\u8981\u56E0\u4E3A\u7528\u8BCD\u4E0D\u540C\u5C31\u5F53\u6210\u6CA1\u627E\u5230\u3002`);
  }
  return [...lines].join("\n");
}
function trimText(text, limit) {
  const clean = text.replace(/\n{3,}/g, "\n\n").trim();
  return clean.length > limit ? `${clean.slice(0, limit)}\u2026` : clean;
}
function snippetOf(text, limit = 140) {
  const clean = String(text || "").replace(/```[\s\S]*?```/g, " ").replace(/^\s{0,3}#{1,6}\s+/gm, "").replace(/^\s*(?:[-*+]|\d+\.)\s+/gm, "").replace(/^\s*\|.*$/gm, " ").replace(/\*\*(.+?)\*\*/g, "$1").replace(/`([^`]+)`/g, "$1").replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/\|/g, " ").replace(/\s+/g, " ").trim();
  return clean.length > limit ? `${clean.slice(0, limit)}\u2026` : clean;
}
function readBody(req) {
  return new Promise((resolve, reject) => {
    const buf = [];
    let size = 0;
    let settled = false;
    const finish = (fn, value) => {
      if (settled) return;
      settled = true;
      fn(value);
    };
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > 65536) {
        finish(reject, new Error("\u95EE\u9898\u8FC7\u957F"));
        req.destroy();
        return;
      }
      buf.push(chunk);
    });
    req.on("end", () => finish(resolve, Buffer.concat(buf).toString("utf8")));
    req.on("error", () => finish(reject, new Error("\u8BF7\u6C42\u4E2D\u65AD")));
  });
}
var HISTORY_LIMIT = 4;
var HISTORY_ANSWER = 800;
function readHistory(raw) {
  if (!Array.isArray(raw)) return [];
  const items = [];
  for (const item of raw) {
    const query = String(item?.query || "").trim().slice(0, 500);
    const answer = String(item?.answer || "").trim().slice(0, HISTORY_ANSWER);
    if (!query || !answer) continue;
    items.push({ query, answer });
  }
  return items.slice(-HISTORY_LIMIT);
}
function sendJson(res, status, data) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(data));
}
function aiSearchPlugin(root2) {
  const attach = (server) => {
    const env = loadEnv(server.config.mode, root2, "");
    const apiKey = env.DEEPSEEK_API_KEY || "";
    server.middlewares.use(async (req, res, next) => {
      const pathname = (req.url || "").split("?")[0];
      if (pathname !== "/__ai_search") return next();
      if (req.method !== "POST") {
        sendJson(res, 405, { error: "\u8BF7\u4F7F\u7528 POST" });
        return;
      }
      try {
        let body = {};
        try {
          body = JSON.parse(await readBody(req) || "{}");
        } catch {
          sendJson(res, 400, { error: "\u8BF7\u6C42\u683C\u5F0F\u4E0D\u6B63\u786E" });
          return;
        }
        const query = String(body.query || "").trim().slice(0, 500);
        if (!query) {
          sendJson(res, 400, { error: "\u8BF7\u8F93\u5165\u95EE\u9898" });
          return;
        }
        const history = readHistory(body.history);
        const prevQuery = history.length ? history[history.length - 1].query : "";
        const searchText = prevQuery ? `${prevQuery} ${query}` : query;
        const index = getIndex(root2);
        const { ranked, concepts } = rankChunks(searchText, index);
        const links = [];
        const byUrl = /* @__PURE__ */ new Map();
        for (const item of ranked) {
          const bucket = byUrl.get(item.url);
          if (bucket) {
            if (bucket.texts.length < 2) bucket.texts.push(trimText(item.text, 700));
            continue;
          }
          if (links.length >= CANDIDATES) break;
          const row = {
            index: links.length + 1,
            title: item.title,
            url: item.url,
            crumbs: item.crumbs || [],
            where: item.where,
            score: item.score,
            texts: [trimText(item.text, 900)],
            snippet: snippetOf(item.text)
          };
          byUrl.set(item.url, row);
          links.push(row);
        }
        const top = ranked;
        const sources = links.map(({ index: index2, title, url, crumbs, snippet }) => ({
          index: index2,
          title,
          url,
          crumbs,
          snippet
        }));
        const retrievalOnly = (notice) => sendJson(res, 200, {
          answer: "",
          mode: "retrieval",
          notice,
          sources: sources.slice(0, 10)
        });
        if (!apiKey) {
          retrievalOnly("\u672A\u914D\u7F6E DEEPSEEK_API_KEY\uFF0C\u6682\u65F6\u53EA\u5217\u51FA\u68C0\u7D22\u5230\u7684\u76F8\u5173\u6587\u6863");
          return;
        }
        if (!links.length && !history.length) {
          sendJson(res, 200, {
            answer: "",
            mode: "retrieval",
            notice: "\u6CA1\u6709\u68C0\u7D22\u5230\u76F8\u5173\u6587\u6863\uFF0C\u6362\u4E2A\u8BF4\u6CD5\u8BD5\u8BD5",
            sources: []
          });
          return;
        }
        const context = links.map(
          (item) => `[${item.index}] ${item.title}
\u4F4D\u7F6E\uFF1A${item.where}
\u94FE\u63A5\uFF1A${item.url}
${item.texts.join("\n\n")}`
        ).join("\n\n");
        const topCoverage = top.length ? top[0].covered / Math.max(concepts.length, 1) : 0;
        let outline = "";
        if (concepts.length >= 2 && topCoverage < 1) {
          const titles = [];
          const seen = /* @__PURE__ */ new Set();
          for (const item of top) {
            const label = `${item.crumbs.slice(-2).join(" / ")} / ${item.title}`;
            if (seen.has(label)) continue;
            seen.add(label);
            titles.push(label);
            if (titles.length >= 15) break;
          }
          if (titles.length) {
            outline = `

\u6587\u6863\u91CC\u641C\u7D22\u300C${query}\u300D\u547D\u4E2D\u7684\u76F8\u5173\u9875\u9762\uFF08\u4E0D\u4EE3\u8868\u90FD\u76F4\u63A5\u56DE\u7B54\u4E86\u95EE\u9898\uFF09\uFF1A
${titles.map((title) => `- ${title}`).join("\n")}`;
          }
        }
        const hint = synonymHint(concepts);
        let upstream = null;
        try {
          upstream = await fetch("https://api.deepseek.com/chat/completions", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${apiKey}`
            },
            signal: AbortSignal.timeout(45e3),
            body: JSON.stringify({
              model: "deepseek-chat",
              temperature: 0.2,
              messages: [
                {
                  role: "system",
                  content: "\u4F60\u662F TeamDocs \u6587\u6863\u52A9\u624B\u3002\u53EA\u6839\u636E\u7ED9\u5B9A\u7247\u6BB5\u56DE\u7B54\uFF0C\u4F7F\u7528\u7B80\u4F53\u4E2D\u6587\u3002\u7247\u6BB5\u662F\u6309\u5173\u952E\u8BCD\u53EC\u56DE\u7684\u53EF\u80FD\u4E0D\u5B8C\u5168\u76F8\u5173\uFF0C\u4E0E\u95EE\u9898\u65E0\u5173\u7684\u7247\u6BB5\u53EF\u4EE5\u5FFD\u7565\u3002\u6CA1\u6709\u4F9D\u636E\u5C31\u8BF4\u660E\u6587\u6863\u91CC\u6CA1\u627E\u5230\uFF0C\u4E0D\u8981\u7F16\u9020\u3002\u5F15\u7528\u51FA\u5904\u65F6\u4F7F\u7528\u7247\u6BB5\u5F00\u5934\u7684\u7F16\u53F7\uFF0C\u5199\u6210 [1] \u8FD9\u79CD\u5F62\u5F0F\uFF0C\u7F16\u53F7\u4E0E\u4F9D\u636E\u5217\u8868\u4E00\u81F4\u3002\u82E5\u4E0A\u9762\u5DF2\u6709\u5148\u524D\u95EE\u7B54\uFF0C\u8FFD\u95EE\u6CBF\u7528\u8BE5\u4E0A\u4E0B\u6587\uFF1B\u5148\u524D\u56DE\u7B54\u91CC\u7684\u7F16\u53F7\u53EA\u5BF9\u90A3\u4E00\u6B21\u6709\u6548\uFF0C\u672C\u6B21\u53EA\u80FD\u5F15\u7528\u4E0B\u9762\u8FD9\u6B21\u6587\u6863\u7247\u6BB5\u7684\u7F16\u53F7\u3002"
                },
                ...history.flatMap((item) => [
                  { role: "user", content: item.query },
                  { role: "assistant", content: item.answer }
                ]),
                {
                  role: "user",
                  content: `\u6587\u6863\u7247\u6BB5\uFF1A
${context || "\uFF08\u672C\u8F6E\u6CA1\u6709\u65B0\u7684\u6587\u6863\u7247\u6BB5\uFF09"}${outline}

${hint ? `${hint}
` : ""}\u95EE\u9898\uFF1A${query}`
                }
              ]
            })
          });
        } catch {
          retrievalOnly("AI \u56DE\u7B54\u8D85\u65F6\u4E86\uFF0C\u4EE5\u4E0B\u662F\u68C0\u7D22\u5230\u7684\u76F8\u5173\u6587\u6863");
          return;
        }
        let data = {};
        try {
          data = await upstream.json();
        } catch {
          data = {};
        }
        if (!upstream.ok) {
          retrievalOnly("AI \u56DE\u7B54\u6682\u65F6\u4E0D\u53EF\u7528\uFF0C\u4EE5\u4E0B\u662F\u68C0\u7D22\u5230\u7684\u76F8\u5173\u6587\u6863");
          return;
        }
        const answer = String(data.choices?.[0]?.message?.content || "");
        if (!answer.trim()) {
          retrievalOnly("AI \u6CA1\u7ED9\u51FA\u56DE\u7B54\uFF0C\u4EE5\u4E0B\u662F\u68C0\u7D22\u5230\u7684\u76F8\u5173\u6587\u6863");
          return;
        }
        sendJson(res, 200, {
          answer,
          mode: "answer",
          sources
        });
      } catch {
        if (!res.writableEnded) sendJson(res, 500, { error: "AI \u641C\u7D22\u5931\u8D25" });
      }
    });
  };
  return {
    name: "teamdocs-ai-search",
    configureServer: attach,
    configurePreviewServer: attach
  };
}

// wordcloud/wordCloud.js
import { execFileSync as execFileSync2 } from "node:child_process";
import fs7 from "node:fs";
import path8 from "node:path";
import { createRequire as createRequire2 } from "node:module";
import { fileURLToPath as fileURLToPath2, pathToFileURL as pathToFileURL2 } from "node:url";

// .vitepress/materialText.js
import { execFileSync } from "node:child_process";
import fs4 from "node:fs";
import path4 from "node:path";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
var __vite_injected_original_import_meta_url = "file:///Users/xpj/Downloads/work/01/TeamDocs/.vitepress/materialText.js";
var require2 = createRequire(__vite_injected_original_import_meta_url);
var pdfjs = null;
async function loadPdfjs() {
  if (pdfjs) return pdfjs;
  const warn = console.warn;
  console.warn = () => {
  };
  try {
    pdfjs = await import("file:///Users/xpj/Downloads/work/01/TeamDocs/node_modules/pdfjs-dist/legacy/build/pdf.mjs");
    const worker = require2.resolve("pdfjs-dist/legacy/build/pdf.worker.mjs");
    pdfjs.GlobalWorkerOptions.workerSrc = pathToFileURL(worker).href;
    return pdfjs;
  } finally {
    console.warn = warn;
  }
}
var TEXT_LIMIT = 4e4;
var BODY_LIMIT = 80 * 1024 * 1024;
var ZIP_LIMIT = 512 * 1024 * 1024;
var PDF_PAGE_LIMIT = 40;
var SEARCH_EXT = /* @__PURE__ */ new Set(["doc", "docx", "xls", "xlsx", "xlsm", "pdf", "pptx"]);
var xlsxLib = null;
function extOf(file) {
  return path4.extname(file).slice(1).toLowerCase();
}
function hasSearchBody(name) {
  return SEARCH_EXT.has(extOf(name));
}
function clipText(text, limit = TEXT_LIMIT) {
  const value = String(text || "").replace(/\u0000/g, "").replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
  if (value.length <= limit) return value;
  return value.slice(0, limit);
}
function readZipEntry(file, entry) {
  try {
    return execFileSync("unzip", ["-p", file, entry], { encoding: "utf8", maxBuffer: BODY_LIMIT });
  } catch {
    return "";
  }
}
function xmlText(xml) {
  return String(xml || "").replace(/<w:tab\/>/g, " ").replace(/<w:br\/>/g, "\n").replace(/<a:tab\/>/g, " ").replace(/<a:br\/>/g, "\n").replace(/<[^>]+>/g, " ").replace(/&(?:quot|apos|amp|lt|gt|nbsp);/gi, " ");
}
function pptxText(file) {
  let list = "";
  try {
    list = execFileSync("unzip", ["-Z1", file], { encoding: "utf8", maxBuffer: 8 * 1024 * 1024 });
  } catch {
    return "";
  }
  const names = list.split("\n").map((name) => name.trim()).filter((name) => /^ppt\/slides\/slide\d+\.xml$/.test(name));
  names.sort((a, b) => Number(a.match(/slide(\d+)\.xml$/)[1]) - Number(b.match(/slide(\d+)\.xml$/)[1]));
  return names.map((name) => xmlText(readZipEntry(file, name))).join("\n");
}
function sheetText(file) {
  try {
    if (!xlsxLib) xlsxLib = require2("xlsx");
    const book = xlsxLib.readFile(file, { cellDates: false });
    const parts = [];
    for (const name of book.SheetNames) {
      parts.push(name);
      const rows = xlsxLib.utils.sheet_to_json(book.Sheets[name], { header: 1, raw: false, defval: "" });
      for (const row of rows) {
        if (!Array.isArray(row)) continue;
        const line = row.map((cell) => String(cell || "").trim()).filter(Boolean).join(" ");
        if (line) parts.push(line);
      }
    }
    return parts.join("\n");
  } catch {
    return "";
  }
}
function docText(file) {
  try {
    return execFileSync("textutil", ["-convert", "txt", "-stdout", file], {
      encoding: "utf8",
      maxBuffer: BODY_LIMIT,
      stdio: ["ignore", "pipe", "ignore"]
    });
  } catch {
    return "";
  }
}
async function pdfText(file) {
  const warn = console.warn;
  console.warn = () => {
  };
  try {
    const { getDocument } = await loadPdfjs();
    const data = new Uint8Array(fs4.readFileSync(file));
    const doc = await getDocument({ data, verbosity: 0, isEvalSupported: false, disableFontFace: true }).promise;
    const parts = [];
    let size = 0;
    const pages = Math.min(doc.numPages, PDF_PAGE_LIMIT);
    for (let i = 1; i <= pages; i++) {
      const page = await doc.getPage(i);
      const content = await page.getTextContent();
      const line = content.items.map((item) => item.str || "").join(" ");
      if (line.trim()) parts.push(line);
      size += line.length;
      if (size >= TEXT_LIMIT) break;
    }
    return parts.join("\n");
  } catch {
    return "";
  } finally {
    console.warn = warn;
  }
}
function fileSize(file) {
  try {
    return fs4.statSync(file).size;
  } catch {
    return 0;
  }
}
async function readSearchText(file, limit = TEXT_LIMIT) {
  const size = fileSize(file);
  if (!size) return "";
  const ext = extOf(file);
  const fromZip = ext === "docx" || ext === "pptx";
  if (size > (fromZip ? ZIP_LIMIT : BODY_LIMIT)) return "";
  try {
    if (ext === "docx") return clipText(xmlText(readZipEntry(file, "word/document.xml")), limit);
    if (ext === "pptx") return clipText(pptxText(file), limit);
    if (ext === "doc") return clipText(docText(file), limit);
    if (ext === "xlsx" || ext === "xls" || ext === "xlsm") return clipText(sheetText(file), limit);
    if (ext === "pdf") return clipText(await pdfText(file), limit);
  } catch {
    return "";
  }
  return "";
}

// .vitepress/materialSource.js
import path5 from "node:path";
import { fileURLToPath } from "node:url";
import { loadEnv as loadEnv2 } from "file:///Users/xpj/Downloads/work/01/TeamDocs/node_modules/vite/dist/node/index.js";
var __vite_injected_original_import_meta_url2 = "file:///Users/xpj/Downloads/work/01/TeamDocs/.vitepress/materialSource.js";
var MATERIAL_SOURCE_ENV = "TEAMDOCS_MATERIAL_DIR";
var repoRoot = fileURLToPath(new URL("..", __vite_injected_original_import_meta_url2));
var defaultDir = path5.resolve(repoRoot, "..", MATERIAL_NAME);
function resolveMaterialSourceDir() {
  const mode = process.env.NODE_ENV === "production" ? "production" : "development";
  const fileEnv = loadEnv2(mode, repoRoot, "");
  const custom = process.env[MATERIAL_SOURCE_ENV] || fileEnv[MATERIAL_SOURCE_ENV];
  if (custom && custom.trim()) return path5.resolve(custom.trim());
  return defaultDir;
}
var MATERIAL_SOURCE_DIR = resolveMaterialSourceDir();

// .vitepress/projectMaterials.js
import fs6 from "node:fs";
import path7 from "node:path";

// .vitepress/docMaterials.js
import fs5 from "node:fs";
import path6 from "node:path";
import { spawn as spawn2 } from "node:child_process";
var MATERIAL_BASE = `${MATERIAL_GROUP}/${MATERIAL_NAME}`;
var FILE_DIR = "_file";
var SITE_BASE3 = "/TeamDocs/";
var SKIP_DIR2 = /* @__PURE__ */ new Set([".git", "__MACOSX", "images", "plugins", "resources", "files", "data"]);
var SKIP_EXT = /* @__PURE__ */ new Set(["js", "css", "map", "woff", "woff2", "ttf", "eot", "ico", "cur", "crx", "tmp"]);
var MIME = {
  html: "text/html; charset=utf-8",
  htm: "text/html; charset=utf-8",
  css: "text/css; charset=utf-8",
  js: "text/javascript; charset=utf-8",
  mjs: "text/javascript; charset=utf-8",
  json: "application/json; charset=utf-8",
  txt: "text/plain; charset=utf-8",
  md: "text/markdown; charset=utf-8",
  svg: "image/svg+xml",
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  gif: "image/gif",
  webp: "image/webp",
  bmp: "image/bmp",
  ico: "image/x-icon",
  pdf: "application/pdf",
  woff: "font/woff",
  woff2: "font/woff2",
  ttf: "font/ttf",
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  xls: "application/vnd.ms-excel",
  xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  xlsm: "application/vnd.ms-excel.sheet.macroEnabled.12",
  ppt: "application/vnd.ms-powerpoint",
  pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation"
};
function sourceDirOf() {
  return MATERIAL_SOURCE_DIR;
}
function pagesDirOf(root2) {
  return path6.join(root2, MATERIAL_GROUP, MATERIAL_NAME);
}
function extOf2(name) {
  const index = name.lastIndexOf(".");
  if (index <= 0) return "";
  return name.slice(index + 1).toLowerCase();
}
function compareEntry(a, b) {
  if (a.isDir !== b.isDir) return a.isDir ? -1 : 1;
  return a.name.localeCompare(b.name, "zh-CN", { numeric: true });
}
function prototypeStartName(absDir) {
  if (fs5.existsSync(path6.join(absDir, "start_with_pages.html"))) return "start_with_pages.html";
  if (fs5.existsSync(path6.join(absDir, "start.html")) && fs5.existsSync(path6.join(absDir, "data"))) return "start.html";
  return "";
}
function listEntries(absDir, relDir) {
  let names = [];
  try {
    names = fs5.readdirSync(absDir);
  } catch {
    return [];
  }
  const entries = [];
  for (const name of names) {
    if (name === ".DS_Store" || name.startsWith(".")) continue;
    const abs = path6.join(absDir, name);
    let stat;
    try {
      stat = fs5.statSync(abs);
    } catch {
      continue;
    }
    const rel = relDir ? `${relDir}/${name}` : name;
    if (stat.isDirectory()) {
      if (SKIP_DIR2.has(name.toLowerCase())) continue;
      const startName = prototypeStartName(abs);
      if (startName) {
        entries.push({ name, rel, isDir: true, isPrototype: true, startName, children: [] });
        continue;
      }
      const children = listEntries(abs, rel);
      if (!children.length) continue;
      entries.push({ name, rel, isDir: true, children });
      continue;
    }
    if (!stat.isFile() || SKIP_EXT.has(extOf2(name))) continue;
    entries.push({ name, rel, isDir: false });
  }
  entries.sort(compareEntry);
  return entries;
}
function absFromRel(rootDir, rel) {
  return path6.join(rootDir, ...rel.split("/"));
}
function fileSrc(rel) {
  const encoded = rel.split("/").map((part) => encodeURIComponent(part)).join("/");
  return `/${MATERIAL_BASE}/${FILE_DIR}/${encoded}`;
}
function headingText(name) {
  return name.replaceAll("<", "&lt;").replaceAll("\r", "").replaceAll("\n", "");
}
function searchBlock(text) {
  const body = escapeHtml(text);
  if (!body) return "";
  return `

<pre class="search_only" aria-hidden="true">
${body}
</pre>
`;
}
async function pageBody(entry, sourceAbs) {
  if (extOf2(entry.name) === "md") {
    let raw = "";
    try {
      raw = fs5.readFileSync(sourceAbs, "utf8");
    } catch {
      raw = "";
    }
    return raw.replace(/^\uFEFF/, "");
  }
  const hidden = hasSearchBody(entry.name) ? searchBlock(await readSearchText(sourceAbs)) : "";
  return `---
aside: false
---

# ${headingText(entry.name)}

<FilePreview src="${fileSrc(entry.rel)}" />${hidden}`;
}
function escapeHtml(text) {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}
function entryHref(entry) {
  const encoded = entry.rel.split("/").map((part) => encodeURIComponent(part)).join("/");
  const route = entry.isDir ? `/${MATERIAL_BASE}/${encoded}/` : `/${MATERIAL_BASE}/${encoded}.source`;
  return `${SITE_BASE3}${route}`.replace(/([^:])\/{2,}/g, "$1/");
}
function withSite(route) {
  const pathPart = route.startsWith("/") ? route : `/${route}`;
  return `${SITE_BASE3}${pathPart}`.replace(/([^:])\/{2,}/g, "$1/");
}
function encodedRel(rel) {
  return rel.split("/").map((part) => encodeURIComponent(part)).join("/");
}
function prototypeOpenHref(entry) {
  return withSite(fileSrc(`${entry.rel}/${entry.startName}`));
}
function prototypeZipHref(entry) {
  return withSite(`/${MATERIAL_BASE}/_zip/${encodedRel(entry.rel)}.zip`);
}
function prototypeActionLinks(entry) {
  const openHref = escapeHtml(prototypeOpenHref(entry));
  const zipHref = escapeHtml(prototypeZipHref(entry));
  const fileName = escapeHtml(`${entry.name}.zip`);
  return `<a class="doc_catalog_action" href="${openHref}" target="_blank" rel="noreferrer">Axure\u539F\u578B\u9884\u89C8</a> <a class="doc_catalog_action" href="${zipHref}" download="${fileName}">Axure\u539F\u578B\u4E0B\u8F7D</a>`;
}
function catalogHtml(entries, depth, state) {
  const lines = [];
  const level = Math.min(depth + 3, 6);
  for (const entry of entries) {
    const id = `doc-catalog-${state.n++}`;
    if (entry.isPrototype) {
      lines.push(
        `<h${level} id="${id}" class="doc_catalog_item">${escapeHtml(entry.name)}<span class="ignore-header">\uFF1A${escapeHtml(entry.startName)} ${prototypeActionLinks(entry)}</span></h${level}>`
      );
      continue;
    }
    const inner = `<a href="${escapeHtml(entryHref(entry))}">${escapeHtml(entry.name)}</a>`;
    lines.push(`<h${level} id="${id}" class="doc_catalog_item">${inner}</h${level}>`);
    if (entry.isDir && entry.children?.length) lines.push(...catalogHtml(entry.children, depth + 1, state));
  }
  return lines;
}
function folderPageBody(entry) {
  if (entry.isPrototype) {
    return `---
aside: false
---

# ${headingText(entry.name)}

<p class="doc_catalog_item">${escapeHtml(entry.startName)} ${prototypeActionLinks(entry)}</p>
`;
  }
  const catalog = catalogHtml(entry.children, 0, { n: 1 }).join("\n");
  return `# ${headingText(entry.name)}

${catalog}
`;
}
function writeIfChanged(dest, body) {
  if (fs5.existsSync(dest) && fs5.readFileSync(dest, "utf8") === body) return;
  fs5.mkdirSync(path6.dirname(dest), { recursive: true });
  fs5.writeFileSync(dest, body);
}
async function writePages(sourceDir, pagesDir, entries) {
  const visit = async (list) => {
    for (const entry of list) {
      if (entry.isDir) {
        writeIfChanged(absFromRel(pagesDir, `${entry.rel}/index.md`), folderPageBody(entry));
        await visit(entry.children);
        continue;
      }
      const dest = absFromRel(pagesDir, `${entry.rel}.source.md`);
      const body = await pageBody(entry, absFromRel(sourceDir, entry.rel));
      writeIfChanged(dest, body);
    }
  };
  await visit(entries);
}
function removeEmptyDirs(dir, rootDir) {
  if (!fs5.existsSync(dir)) return;
  for (const name of fs5.readdirSync(dir)) {
    const abs = path6.join(dir, name);
    if (fs5.statSync(abs).isDirectory()) removeEmptyDirs(abs, rootDir);
  }
  if (dir !== rootDir && fs5.readdirSync(dir).length === 0) fs5.rmdirSync(dir);
}
function removeStalePages(sourceDir, pagesDir) {
  if (!fs5.existsSync(pagesDir)) return;
  const visit = (dir) => {
    for (const name of fs5.readdirSync(dir)) {
      const abs = path6.join(dir, name);
      if (fs5.statSync(abs).isDirectory()) {
        if (name === FILE_DIR && dir === pagesDir) continue;
        visit(abs);
        continue;
      }
      if (!name.endsWith(".md")) continue;
      const rel = path6.relative(pagesDir, abs).split(path6.sep).join("/");
      if (rel === "index.md") continue;
      if (hasPrototypeAncestor(sourceDir, rel)) {
        fs5.rmSync(abs);
        continue;
      }
      if (rel.endsWith("/index.md")) {
        const sourceRel2 = rel.slice(0, -"/index.md".length);
        const sourceAbs2 = absFromRel(sourceDir, sourceRel2);
        let keep2 = false;
        try {
          keep2 = fs5.statSync(sourceAbs2).isDirectory();
        } catch {
          keep2 = false;
        }
        if (!keep2) fs5.rmSync(abs);
        continue;
      }
      const sourceRel = rel.endsWith(".source.md") ? rel.slice(0, -".source.md".length) : "";
      const sourceAbs = sourceRel ? absFromRel(sourceDir, sourceRel) : "";
      const keep = sourceAbs && fs5.existsSync(sourceAbs) && fs5.statSync(sourceAbs).isFile();
      if (!keep) fs5.rmSync(abs);
    }
  };
  visit(pagesDir);
  removeEmptyDirs(pagesDir, pagesDir);
}
function toSidebar(entries) {
  return entries.map((entry) => {
    const encoded = entry.rel.split("/").map((part) => encodeURIComponent(part)).join("/");
    if (entry.isDir) {
      if (entry.isPrototype) {
        return {
          text: entry.name,
          link: `/${MATERIAL_BASE}/${encoded}/`
        };
      }
      return {
        text: entry.name,
        // 点文件夹名进入该目录页，右侧按标题列出其中的文件
        link: `/${MATERIAL_BASE}/${encoded}/`,
        collapsed: true,
        items: toSidebar(entry.children)
      };
    }
    return {
      text: entry.name,
      link: `/${MATERIAL_BASE}/${encoded}.source`
    };
  });
}
async function loadMaterialSidebar(root2) {
  const sourceDir = sourceDirOf(root2);
  const pagesDir = pagesDirOf(root2);
  if (!fs5.existsSync(sourceDir)) {
    console.warn(
      `[TeamDocs] \u672A\u627E\u5230\u6587\u6863\u8D44\u6599\u539F\u4EF6 ${sourceDir}\u3002\u53EF\u653E\u5230\u4ED3\u5E93\u4E0A\u4E00\u7EA7\u7684 ${MATERIAL_NAME}\uFF0C\u6216\u5728 .env.local \u4E2D\u8BBE\u7F6E ${MATERIAL_SOURCE_ENV}\u3002\u5176\u5B83\u8D44\u6599\u53EA\u4FDD\u7559\u6982\u89C8`
    );
    removeStalePages(sourceDir, pagesDir);
    return [];
  }
  const entries = listEntries(sourceDir, "");
  fs5.mkdirSync(pagesDir, { recursive: true });
  await writePages(sourceDir, pagesDir, entries);
  removeStalePages(sourceDir, pagesDir);
  return toSidebar(entries);
}
function hasPrototypeAncestor(sourceDir, rel) {
  const parts = rel.split("/").filter(Boolean);
  const stop = parts[parts.length - 1] === "index.md" ? parts.length - 1 : parts.length;
  for (let i = 1; i < stop; i += 1) {
    const abs = absFromRel(sourceDir, parts.slice(0, i).join("/"));
    if (prototypeStartName(abs)) return true;
  }
  return false;
}
function resolveMaterialZip(root2, url) {
  const pathname = decodeURIComponent((url || "").split("?")[0]);
  let rel = pathname;
  if (rel.startsWith(SITE_BASE3)) rel = rel.slice(SITE_BASE3.length);
  rel = rel.replace(/^\/+/, "");
  const marker = `${MATERIAL_BASE}/_zip/`;
  if (!rel.startsWith(marker) || !rel.endsWith(".zip")) return "";
  rel = rel.slice(marker.length, -".zip".length);
  if (!rel || rel.includes("..") || rel.split("/").includes(".git")) return "";
  const sourceDir = path6.resolve(sourceDirOf(root2));
  const dir = path6.resolve(sourceDir, rel);
  if (dir === sourceDir || !dir.startsWith(sourceDir + path6.sep)) return "";
  if (!fs5.existsSync(dir) || !fs5.statSync(dir).isDirectory()) return "";
  if (!prototypeStartName(dir)) return "";
  return dir;
}
function sendZip(res, dir) {
  const folderName = path6.basename(dir);
  const encoded = encodeURIComponent(`${folderName}.zip`);
  const child = spawn2("zip", ["-r", "-q", "-", folderName, "-x", "*.DS_Store", "-x", "*/.DS_Store", "-x", "*/.git/*"], {
    cwd: path6.dirname(dir)
  });
  let started = false;
  const fail = () => {
    if (res.writableEnded) return;
    if (!started) {
      res.statusCode = 500;
      res.end("\u65E0\u6CD5\u6253\u5305\u8BE5\u539F\u578B");
      return;
    }
    res.end();
  };
  child.stdout.on("data", (chunk) => {
    if (!started) {
      started = true;
      res.statusCode = 200;
      res.setHeader("Content-Type", "application/zip");
      res.setHeader("Content-Disposition", `attachment; filename*=UTF-8''${encoded}`);
      res.setHeader("Cache-Control", "no-cache");
    }
    res.write(chunk);
  });
  child.stdout.on("end", () => {
    if (started) res.end();
  });
  child.on("error", fail);
  child.on("close", (code) => {
    if (code !== 0) fail();
    else if (!started) fail();
  });
  res.on("close", () => {
    if (child.exitCode == null) child.kill();
  });
}
function resolveMaterialFile(root2, url) {
  const pathname = decodeURIComponent((url || "").split("?")[0]);
  let rel = pathname;
  if (rel.startsWith(SITE_BASE3)) rel = rel.slice(SITE_BASE3.length);
  rel = rel.replace(/^\/+/, "");
  const marker = `${MATERIAL_BASE}/${FILE_DIR}/`;
  if (!rel.startsWith(marker)) return "";
  rel = rel.slice(marker.length);
  if (!rel || rel.includes("..") || rel.split("/").includes(".git")) return "";
  const sourceDir = path6.resolve(sourceDirOf(root2));
  const file = path6.resolve(sourceDir, rel);
  if (file !== sourceDir && !file.startsWith(sourceDir + path6.sep)) return "";
  if (!fs5.existsSync(file) || !fs5.statSync(file).isFile()) return "";
  return file;
}
function contentDisposition(file, download) {
  const encoded = encodeURIComponent(path6.basename(file));
  const kind = download ? "attachment" : "inline";
  return `${kind}; filename*=UTF-8''${encoded}`;
}
function sendStaticFile(req, res, file) {
  sendFile(req, res, file);
}
function sendFile(req, res, file) {
  const type = MIME[extOf2(path6.basename(file))] || "application/octet-stream";
  const download = new URLSearchParams((req.url || "").split("?")[1] || "").get("download") === "1";
  const total = fs5.statSync(file).size;
  res.setHeader("Content-Type", type);
  res.setHeader("Content-Disposition", contentDisposition(file, download));
  res.setHeader("Accept-Ranges", "bytes");
  res.setHeader("Cache-Control", "no-cache");
  const range = req.headers.range;
  const matched = range && /bytes=(\d*)-(\d*)/.exec(range);
  if (matched) {
    const start = matched[1] ? Number(matched[1]) : 0;
    const end = matched[2] ? Number(matched[2]) : total - 1;
    if (!Number.isFinite(start) || !Number.isFinite(end) || start > end || start >= total) {
      res.statusCode = 416;
      res.setHeader("Content-Range", `bytes */${total}`);
      res.end();
      return;
    }
    const last = Math.min(end, total - 1);
    res.statusCode = 206;
    res.setHeader("Content-Range", `bytes ${start}-${last}/${total}`);
    res.setHeader("Content-Length", String(last - start + 1));
    fs5.createReadStream(file, { start, end: last }).pipe(res);
    return;
  }
  res.setHeader("Content-Length", String(total));
  fs5.createReadStream(file).pipe(res);
}
function shouldCopy(src) {
  const name = path6.basename(src);
  return name !== ".git" && name !== ".DS_Store";
}
function docMaterialsPlugin(root2) {
  let outDir = "";
  const serve = (req, res, next) => {
    const zipDir = resolveMaterialZip(root2, req.url);
    if (zipDir) return sendZip(res, zipDir);
    const file = resolveMaterialFile(root2, req.url);
    if (!file) return next();
    sendFile(req, res, file);
  };
  return {
    name: "teamdocs-doc-materials",
    enforce: "pre",
    config() {
      return {
        optimizeDeps: {
          include: ["docx-preview", "xlsx", "pptx-preview"]
        }
      };
    },
    configResolved(config) {
      outDir = config.build.outDir;
    },
    configureServer(server) {
      server.middlewares.use(serve);
    },
    configurePreviewServer(server) {
      server.middlewares.use(serve);
    },
    closeBundle() {
      if (!outDir) return;
      const sourceDir = sourceDirOf(root2);
      if (!fs5.existsSync(sourceDir)) return;
      const dest = path6.join(outDir, MATERIAL_GROUP, MATERIAL_NAME, FILE_DIR);
      fs5.cpSync(sourceDir, dest, { recursive: true, filter: shouldCopy });
    }
  };
}

// .vitepress/projectMaterials.js
var FILE_DIR2 = "_file";
var SITE_BASE4 = "/TeamDocs/";
var cache = /* @__PURE__ */ new Map();
function materialDir(root2, projectName2) {
  return path7.join(root2, "project", "\u5404\u9879\u76EE\u4ED3\u5E93", projectName2, PROJECT_MATERIAL_NAME);
}
function absFromRel2(rootDir, rel) {
  return path7.join(rootDir, ...rel.split("/"));
}
function encodeRel(rel) {
  return rel.split("/").map((part) => encodeURIComponent(part)).join("/");
}
function pagePrefix(projectName2) {
  return `/project/\u5404\u9879\u76EE\u4ED3\u5E93/${projectName2}/${PROJECT_MATERIAL_NAME}`;
}
function projectMaterialPageLink(projectName2, rel) {
  return `${pagePrefix(projectName2)}/${encodeRel(rel)}.source`;
}
function projectMaterialPageLinkFromRoot(rel) {
  const prefix = "project/\u5404\u9879\u76EE\u4ED3\u5E93/";
  const marker = `/${PROJECT_MATERIAL_NAME}/`;
  if (!rel.startsWith(prefix)) return "";
  const rest = rel.slice(prefix.length);
  const index = rest.indexOf(marker);
  if (index <= 0) return "";
  const projectName2 = rest.slice(0, index);
  if (!projectName2 || projectName2.includes("/")) return "";
  return projectMaterialPageLink(projectName2, rest.slice(index + marker.length));
}
function fileSrc2(projectName2, rel) {
  return `${pagePrefix(projectName2)}/${FILE_DIR2}/${encodeRel(rel)}`;
}
function isMarkdown(name) {
  return name.toLowerCase().endsWith(".md");
}
function compareEntry2(a, b) {
  if (a.isDir !== b.isDir) return a.isDir ? -1 : 1;
  return a.name.localeCompare(b.name, "zh-CN", { numeric: true });
}
function listEntries2(absDir, relDir) {
  let names = [];
  try {
    names = fs6.readdirSync(absDir);
  } catch {
    return [];
  }
  const entries = [];
  for (const name of names) {
    if (name === ".DS_Store" || name.startsWith(".") || name === FILE_DIR2 || name.endsWith(".source.md")) continue;
    const abs = path7.join(absDir, name);
    let stat;
    try {
      stat = fs6.statSync(abs);
    } catch {
      continue;
    }
    const rel = relDir ? `${relDir}/${name}` : name;
    if (stat.isDirectory()) {
      const children = listEntries2(abs, rel);
      if (!children.length) continue;
      entries.push({ name, rel, isDir: true, children });
      continue;
    }
    if (!stat.isFile()) continue;
    entries.push({ name, rel, isDir: false, isMd: isMarkdown(name) });
  }
  entries.sort(compareEntry2);
  return entries;
}
function headingText2(name) {
  return name.replaceAll("<", "&lt;").replaceAll("\r", "").replaceAll("\n", "");
}
function escapeHtml2(text) {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}
function searchBlock2(text) {
  const body = escapeHtml2(text);
  if (!body) return "";
  return `

<pre class="search_only" aria-hidden="true">
${body}
</pre>
`;
}
async function pageBody2(entry, sourceAbs, projectName2) {
  const hidden = hasSearchBody(entry.name) ? searchBlock2(await readSearchText(sourceAbs)) : "";
  return `---
aside: false
---

# ${headingText2(entry.name)}

<FilePreview src="${fileSrc2(projectName2, entry.rel)}" />${hidden}`;
}
function writeIfChanged2(dest, body) {
  if (fs6.existsSync(dest) && fs6.readFileSync(dest, "utf8") === body) return;
  fs6.mkdirSync(path7.dirname(dest), { recursive: true });
  fs6.writeFileSync(dest, body);
}
async function writePages2(dir, entries, projectName2) {
  for (const entry of entries) {
    if (entry.isDir) {
      await writePages2(dir, entry.children, projectName2);
      continue;
    }
    if (entry.isMd) continue;
    const body = await pageBody2(entry, absFromRel2(dir, entry.rel), projectName2);
    writeIfChanged2(absFromRel2(dir, `${entry.rel}.source.md`), body);
  }
}
function removeStalePages2(dir) {
  if (!fs6.existsSync(dir)) return;
  const visit = (current) => {
    for (const name of fs6.readdirSync(current)) {
      const abs = path7.join(current, name);
      if (fs6.statSync(abs).isDirectory()) {
        visit(abs);
        continue;
      }
      if (!name.endsWith(".source.md")) continue;
      const sourceName = name.slice(0, -".source.md".length);
      const source = path7.join(current, sourceName);
      let keep = false;
      try {
        keep = fs6.statSync(source).isFile() && !isMarkdown(sourceName);
      } catch {
        keep = false;
      }
      if (!keep) fs6.rmSync(abs);
    }
  };
  visit(dir);
}
function mdLink(projectName2, rel) {
  const parts = rel.split("/");
  const file = parts.pop();
  const text = file.replace(/\.md$/i, "");
  const encodedDir = parts.map((part) => encodeURIComponent(part)).join("/");
  const prefix = encodedDir ? `${pagePrefix(projectName2)}/${encodedDir}` : pagePrefix(projectName2);
  if (/^index$/i.test(text)) return `${prefix}/`;
  return `${prefix}/${encodeURIComponent(text)}`;
}
function toSidebar2(entries, projectName2) {
  return entries.map((entry) => {
    if (entry.isDir) {
      return {
        text: entry.name,
        collapsed: true,
        items: toSidebar2(entry.children, projectName2)
      };
    }
    if (entry.isMd) {
      return {
        text: entry.name.replace(/\.md$/i, ""),
        link: mdLink(projectName2, entry.rel)
      };
    }
    return {
      text: entry.name,
      link: projectMaterialPageLink(projectName2, entry.rel)
    };
  });
}
function catalogLines(items, depth, base, state) {
  const lines = [];
  const level = Math.min(depth + 3, 6);
  for (const item of items) {
    const id = `project-material-${state.n++}`;
    let inner = escapeHtml2(item.text);
    if (item.link) {
      const href = `${base}${item.link}`.replace(/\/{2,}/g, "/");
      inner = `<a href="${escapeHtml2(href)}">${inner}</a>`;
    }
    lines.push(`<h${level} id="${id}" class="doc_catalog_item">${inner}</h${level}>`);
    if (item.items?.length) lines.push(...catalogLines(item.items, depth + 1, base, state));
  }
  return lines;
}
async function loadProjectMaterialSidebar(root2, projectName2) {
  if (cache.has(projectName2)) return cache.get(projectName2);
  const dir = materialDir(root2, projectName2);
  if (!fs6.existsSync(dir)) {
    cache.set(projectName2, []);
    return [];
  }
  const entries = listEntries2(dir, "");
  await writePages2(dir, entries, projectName2);
  removeStalePages2(dir);
  const items = toSidebar2(entries, projectName2);
  cache.set(projectName2, items);
  return items;
}
function projectMaterialCatalog(projectName2, base) {
  const items = cache.get(projectName2) || [];
  if (!items.length) return "";
  return ["## \u5176\u5B83\u8D44\u6599", "", ...catalogLines(items, 0, base, { n: 1 }), ""].join("\n");
}
function resolveProjectMaterialFile(root2, url) {
  const pathname = decodeURIComponent((url || "").split("?")[0]);
  let rel = pathname;
  if (rel.startsWith(SITE_BASE4)) rel = rel.slice(SITE_BASE4.length);
  rel = rel.replace(/^\/+/, "");
  const prefix = "project/\u5404\u9879\u76EE\u4ED3\u5E93/";
  const marker = `/${PROJECT_MATERIAL_NAME}/${FILE_DIR2}/`;
  if (!rel.startsWith(prefix)) return "";
  const rest = rel.slice(prefix.length);
  const index = rest.indexOf(marker);
  if (index <= 0) return "";
  const projectName2 = rest.slice(0, index);
  const fileRel = rest.slice(index + marker.length);
  if (!projectName2 || projectName2.includes("/") || projectName2.includes("..")) return "";
  if (!fileRel || fileRel.includes("..") || fileRel.split("/").includes(".git")) return "";
  const sourceDir = path7.resolve(materialDir(root2, projectName2));
  const file = path7.resolve(sourceDir, fileRel);
  if (file !== sourceDir && !file.startsWith(sourceDir + path7.sep)) return "";
  if (!fs6.existsSync(file) || !fs6.statSync(file).isFile()) return "";
  return file;
}
function shouldCopy2(src) {
  const name = path7.basename(src);
  if (name === ".DS_Store" || name === ".git" || name.endsWith(".source.md")) return false;
  return true;
}
function projectMaterialsPlugin(root2) {
  let outDir = "";
  const serve = (req, res, next) => {
    const file = resolveProjectMaterialFile(root2, req.url);
    if (!file) return next();
    sendStaticFile(req, res, file);
  };
  return {
    name: "teamdocs-project-materials",
    configResolved(config) {
      outDir = config.build.outDir;
    },
    configureServer(server) {
      server.middlewares.use(serve);
    },
    configurePreviewServer(server) {
      server.middlewares.use(serve);
    },
    closeBundle() {
      if (!outDir) return;
      const projectsDir2 = path7.join(root2, "project", "\u5404\u9879\u76EE\u4ED3\u5E93");
      if (!fs6.existsSync(projectsDir2)) return;
      for (const name of fs6.readdirSync(projectsDir2)) {
        const sourceDir = materialDir(root2, name);
        if (!fs6.existsSync(sourceDir)) continue;
        const dest = path7.join(outDir, "project", "\u5404\u9879\u76EE\u4ED3\u5E93", name, PROJECT_MATERIAL_NAME, FILE_DIR2);
        fs6.cpSync(sourceDir, dest, { recursive: true, filter: shouldCopy2 });
      }
    }
  };
}

// wordcloud/wordCloud.js
var __vite_injected_original_import_meta_url3 = "file:///Users/xpj/Downloads/work/01/TeamDocs/wordcloud/wordCloud.js";
var require3 = createRequire2(__vite_injected_original_import_meta_url3);
var VIRTUAL_ID = "virtual:wordcloud";
var RESOLVED_ID = "\0virtual:wordcloud";
var WORD_CLOUD_FILE = "wordcloud/wordcloud.json";
var EMPTY_WORD_CLOUD = { project: [], material: [] };
var SKIP_DIR3 = /* @__PURE__ */ new Set(["node_modules", ".vitepress", "dist", "public", ".git", "wordcloud", MATERIAL_NAME]);
var MATERIAL_SKIP_DIR = /* @__PURE__ */ new Set([".git", "__MACOSX", "images", "plugins", "resources"]);
var WORD_LIMIT = 90;
var BODY_LIMIT2 = 12 * 1024 * 1024;
var TEXT_LIMIT2 = 8e4;
var MATERIAL_NOISE = /* @__PURE__ */ new Set([
  "\u77E9\u5F62",
  "\u56FE\u7247",
  "\u7EC4\u5408",
  "\u5F62\u72B6",
  "\u7EBF\u6BB5",
  "\u672A\u547D\u540D",
  "\u70ED\u533A",
  "\u52A8\u6001\u9762\u677F",
  "\u4E2D\u7EE7\u5668",
  "\u4E0B\u62C9\u5217\u8868",
  "\u6587\u672C\u6846",
  "\u6C34\u5E73\u7EBF",
  "\u5782\u76F4\u7EBF",
  "\u590D\u9009\u6846",
  "\u5355\u9009\u6309\u94AE",
  "\u6587\u672C\u6BB5\u843D",
  "pageref",
  "\u6797\u6B22",
  "\u4E2D\u7684"
]);
var STOP_WORDS2 = /* @__PURE__ */ new Set([
  "\u7684",
  "\u5730",
  "\u5F97",
  "\u4E86",
  "\u7740",
  "\u8FC7",
  "\u5417",
  "\u5462",
  "\u5427",
  "\u554A",
  "\u5440",
  "\u4E48",
  "\u561B",
  "\u662F",
  "\u6709",
  "\u6CA1\u6709",
  "\u6CA1",
  "\u5728",
  "\u548C",
  "\u4E0E",
  "\u53CA",
  "\u6216",
  "\u4E5F",
  "\u5C31",
  "\u90FD",
  "\u8FD8",
  "\u53C8",
  "\u800C",
  "\u4F46",
  "\u5E76\u4E14",
  "\u4EE5\u53CA",
  "\u8FD9\u4E2A",
  "\u90A3\u4E2A",
  "\u8FD9\u4E9B",
  "\u90A3\u4E9B",
  "\u4E00\u4E2A",
  "\u4E00\u79CD",
  "\u4E00\u4E9B",
  "\u4E00\u4E0B",
  "\u5B83",
  "\u4ED6",
  "\u5979",
  "\u6211",
  "\u6211\u4EEC",
  "\u4F60",
  "\u4F60\u4EEC",
  "\u4ED6\u4EEC",
  "\u5B83\u4EEC",
  "\u81EA\u5DF1",
  "\u8BF7\u95EE",
  "\u8BF7",
  "\u5E2E\u6211",
  "\u9EBB\u70E6",
  "\u60F3",
  "\u60F3\u8981",
  "\u77E5\u9053",
  "\u662F\u5426",
  "\u662F\u4E0D\u662F",
  "\u6709\u6CA1\u6709",
  "\u4EC0\u4E48",
  "\u54EA\u4E9B",
  "\u54EA\u4E2A",
  "\u54EA\u91CC",
  "\u54EA",
  "\u600E\u4E48",
  "\u600E\u6837",
  "\u600E\u4E48\u6837",
  "\u5982\u4F55",
  "\u4E3A\u4EC0\u4E48",
  "\u4E3A\u5565",
  "\u591A\u5C11",
  "\u51E0\u4E2A",
  "\u53EF\u4EE5",
  "\u80FD\u591F",
  "\u9700\u8981",
  "\u8981\u4E0D\u8981",
  "\u4E0D\u662F",
  "\u4E0D\u4F1A",
  "\u4E0D\u80FD",
  "\u4E0D\u8981",
  "\u5982\u679C",
  "\u4F46\u662F",
  "\u7136\u540E",
  "\u56E0\u4E3A",
  "\u6240\u4EE5",
  "\u56E0\u6B64",
  "\u7531\u4E8E",
  "\u4E3A\u4E86",
  "\u901A\u8FC7",
  "\u8FDB\u884C",
  "\u4F7F\u7528",
  "\u6839\u636E",
  "\u6309\u7167",
  "\u5173\u4E8E",
  "\u5BF9\u4E8E",
  "\u5176\u4E2D",
  "\u5176\u4ED6",
  "\u5176\u5B83",
  "\u65F6\u5019",
  "\u73B0\u5728",
  "\u76EE\u524D",
  "\u76F4\u63A5",
  "\u4E3B\u8981",
  "\u5305\u62EC",
  "\u5982\u4E0B",
  "\u4EE5\u4E0B",
  "\u4EE5\u4E0A",
  "\u4E4B\u95F4",
  "\u4E4B\u540E",
  "\u4E4B\u524D",
  "\u8FD9\u91CC",
  "\u90A3\u91CC",
  "\u6216\u8005",
  "\u800C\u4E14",
  "\u4E0D\u8FC7",
  "\u53EA\u6709",
  "\u8FD8\u6709",
  "\u6240\u6709",
  "\u6BCF\u4E2A",
  "\u5404\u79CD",
  "\u4E00\u5B9A",
  "\u4E00\u8D77",
  "\u4E00\u822C",
  "\u57FA\u672C",
  "\u5177\u4F53",
  "\u76F8\u5173",
  "\u5BF9\u5E94",
  "\u5DF2\u7ECF",
  "\u5C31\u662F",
  "\u8FD8\u662F",
  "\u53EF\u80FD",
  "\u5E94\u8BE5",
  "\u5F53\u524D",
  "\u9ED8\u8BA4",
  "\u672C\u5730",
  "\u6587\u6863",
  "\u9879\u76EE",
  "\u8BF4\u660E",
  "\u5185\u5BB9",
  "\u6587\u4EF6",
  "\u76EE\u5F55",
  "\u4EE3\u7801",
  "\u9875\u9762",
  "\u529F\u80FD",
  "\u914D\u7F6E",
  "\u5904\u7406",
  "\u8FD4\u56DE",
  "\u8BF7\u6C42",
  "\u6570\u636E",
  "\u4FE1\u606F",
  "\u66F4\u65B0",
  "\u65E5\u671F",
  "\u53C2\u8003",
  "\u5B9E\u9645",
  "\u5982\u4E0B",
  "\u8BE6\u89C1",
  "\u53C2\u89C1",
  "\u4F8B\u5982",
  "\u6BD4\u5982",
  "\u4EE5\u53CA",
  "\u540C\u65F6",
  "\u5206\u522B",
  "\u7EDF\u4E00",
  "\u7528\u4E8E",
  "\u4F5C\u4E3A",
  "\u8FDB\u5165",
  "\u6253\u5F00",
  "\u70B9\u51FB",
  "\u67E5\u770B",
  "\u65B0\u589E",
  "\u4FEE\u6539",
  "\u5220\u9664",
  "\u4FDD\u5B58",
  "\u63D0\u4EA4",
  "\u5B8C\u6210",
  "\u5F00\u59CB",
  "\u7ED3\u675F",
  "\u53C2\u6570",
  "\u5B57\u6BB5",
  "\u7C7B\u578B",
  "\u540D\u79F0",
  "\u5FC5\u987B",
  "\u662F\u5426",
  "\u54CD\u5E94",
  "\u72B6\u6001",
  "\u793A\u4F8B",
  "\u5730\u5740",
  "\u65B9\u5F0F",
  "\u63CF\u8FF0",
  "\u7ED3\u6784",
  "\u5217\u8868",
  "\u65F6\u95F4",
  "\u8DEF\u5F84",
  "\u73AF\u5883",
  "\u8BE6\u60C5",
  "\u786E\u8BA4",
  "\u7EC4\u4EF6",
  "\u4ED3\u5E93",
  "\u5165\u53E3",
  "\u6A21\u5757",
  "\u5C55\u793A",
  "\u5F00\u53D1",
  "\u903B\u8F91",
  "\u68B3\u7406",
  "\u7EDF\u8BA1",
  "\u8BB0\u5F55",
  "\u7CFB\u7EDF",
  "\u7BA1\u7406",
  "\u5E73\u53F0",
  "\u670D\u52A1",
  "\u7A0B\u5E8F",
  "\u7528\u6237",
  "\u4E1A\u52A1",
  "\u524D\u7AEF",
  "\u540E\u7AEF",
  "\u672C\u673A",
  "\u6B63\u5F0F",
  "\u6269\u5C55",
  "\u6280\u672F",
  "\u7248\u672C",
  "\u6210\u529F",
  "\u67E5\u8BE2",
  "\u81EA\u52A8",
  "\u6574\u4F53",
  "\u516C\u5171",
  "\u4E13\u4E1A",
  "\u9891\u6B21",
  "\u5207\u6362",
  "\u53EF\u7528",
  "\u63A5\u53E3\u5730\u5740",
  "\u8BF7\u6C42\u65B9\u5F0F",
  "\u8BF7\u6C42\u53C2\u6570",
  "\u54CD\u5E94\u53C2\u6570",
  "\u54CD\u5E94\u72B6\u6001",
  "\u6570\u636E\u7C7B\u578B",
  "\u53C2\u6570\u540D\u79F0",
  "\u53C2\u6570\u8BF4\u660E",
  "\u4E3A\u7A7A",
  "\u6765\u6E90",
  "\u4E00\u81F4",
  "\u5173\u7CFB",
  "\u5DE5\u4F5C",
  "\u663E\u793A",
  "\u6CE8\u91CA",
  "\u6309\u94AE",
  "\u5FAA\u73AF",
  "\u6700\u65B0",
  "\u516C\u53F8",
  "\u53D1\u8D77",
  "\u903B\u8F91\u68B3\u7406",
  "\u6613\u5FD8",
  "\u8E29\u5751"
]);
var LATIN_STOP = /* @__PURE__ */ new Set([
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
  "nbsp"
]);
var SEGMENTER2 = (() => {
  try {
    return new Intl.Segmenter("zh", { granularity: "word" });
  } catch {
    return null;
  }
})();
var SINGLE_CJK2 = /^[\u3400-\u9fff]$/;
var xlsxLib2 = null;
function wordCloudPath(root2) {
  return path8.join(root2, WORD_CLOUD_FILE);
}
function readWordCloud(root2) {
  try {
    const saved = JSON.parse(fs7.readFileSync(wordCloudPath(root2), "utf8"));
    if (!Array.isArray(saved?.project) || !Array.isArray(saved?.material)) return null;
    return saved;
  } catch {
    return null;
  }
}
function walkMarkdown2(dir, list = []) {
  let names = [];
  try {
    names = fs7.readdirSync(dir);
  } catch {
    return list;
  }
  for (const name of names) {
    if (SKIP_DIR3.has(name) || name.startsWith(".")) continue;
    const full = path8.join(dir, name);
    let stat;
    try {
      stat = fs7.statSync(full);
    } catch {
      continue;
    }
    if (stat.isDirectory()) walkMarkdown2(full, list);
    else if (name.endsWith(".md") && !name.endsWith(".source.md")) list.push(full);
  }
  return list;
}
function toLink(root2, file) {
  let rel = path8.relative(root2, file).split(path8.sep).join("/");
  rel = rel.replace(/\.md$/, "");
  if (rel === "index") return "/";
  if (rel.endsWith("/index")) rel = rel.slice(0, -"/index".length);
  return `/${rel}`;
}
function docTitle(file) {
  return path8.basename(file, ".md").replace(/^\d+-/, "");
}
function stripFrontmatter2(text) {
  if (!text.startsWith("---")) return text;
  const end = text.indexOf("\n---", 3);
  if (end === -1) return text;
  return text.slice(end + 4);
}
function plainLine(line) {
  return line.replace(/!\[[^\]]*]\([^)]*\)/g, " ").replace(/\[([^\]]*)]\([^)]*\)/g, "$1").replace(/`[^`]+`/g, " ").replace(/<[^>]+>/g, " ").replace(/https?:\/\/\S+/g, " ").replace(/&(?:#\d+|#x[\da-f]+|[a-z]+);/gi, " ").replace(/^#{1,6}\s+/, "").replace(/[*_~>|\\]/g, " ");
}
function accept(token, allowLatin) {
  if (!token || STOP_WORDS2.has(token)) return false;
  if (/^[\u3400-\u9fff]{2,8}$/.test(token)) return true;
  if (!allowLatin) return false;
  const latin = token.toLowerCase();
  if (/^[a-z][a-z0-9-]{2,16}$/.test(latin) && !LATIN_STOP.has(latin)) return true;
  return false;
}
function gramsOf(chars) {
  const text = chars.join("");
  if (text.length < 2) return [];
  const maxN = text.length <= 6 ? 4 : 2;
  const out = [];
  for (let n = 2; n <= Math.min(maxN, text.length); n++) {
    for (let i = 0; i <= text.length - n; i++) out.push(text.slice(i, i + n));
  }
  return out;
}
function segment(text) {
  const source = String(text || "");
  if (!source.trim()) return [];
  if (!SEGMENTER2) {
    const chunks = source.match(/[\u3400-\u9fff]{2,4}|[A-Za-z][A-Za-z0-9-]{2,20}/g) || [];
    return chunks;
  }
  const tokens = [];
  let run = [];
  const flush = () => {
    tokens.push(...gramsOf(run));
    run = [];
  };
  for (const part of SEGMENTER2.segment(source)) {
    if (!part.isWordLike) {
      flush();
      continue;
    }
    const token = part.segment.trim();
    if (!token) continue;
    if (SINGLE_CJK2.test(token)) {
      if (STOP_WORDS2.has(token)) flush();
      else run.push(token);
      continue;
    }
    flush();
    tokens.push(token);
  }
  flush();
  return tokens;
}
function tokenKey(token) {
  return /[A-Za-z]/.test(token) ? token.toLowerCase() : token;
}
function docWhere(rel, title) {
  const parts = rel.replace(/\.md$/, "").split("/");
  if (parts[parts.length - 1] === "index") parts.pop();
  const skip = /* @__PURE__ */ new Set(["project", "\u5404\u9879\u76EE\u4ED3\u5E93", "\u524D\u7AEF\u4ED3\u5E93\u6587\u6863"]);
  const shown = parts.filter((part) => part && !skip.has(part)).map((part) => part.replace(/^\d+-/, "").replace(/^Z-/, ""));
  if (!shown.length) return title;
  return shown.join(" / ");
}
function addToken(bucket, token, weight, link, title, where, allowLatin, hit, noise) {
  const key = tokenKey(token);
  if (!accept(key, allowLatin)) return;
  if (noise && MATERIAL_NOISE.has(key)) return;
  let item = bucket.get(key);
  if (!item) {
    item = { text: key, weight: 0, count: 0, docs: /* @__PURE__ */ new Map() };
    bucket.set(key, item);
  }
  item.weight += weight;
  item.count += hit;
  const doc = item.docs.get(link) || { weight: 0, title, where, count: 0 };
  doc.weight += weight;
  doc.count += hit;
  item.docs.set(link, doc);
}
function feed(bucket, text, weight, link, title, where, withPhrase, noise) {
  const seen = /* @__PURE__ */ new Set();
  for (const token of segment(text)) {
    addToken(bucket, token, weight, link, title, where, withPhrase, 1, noise);
    seen.add(tokenKey(token));
  }
  if (!withPhrase) return;
  const phrases = text.match(/[\u3400-\u9fff]+/g) || [];
  for (const phrase of phrases) {
    if (phrase.length < 2 || phrase.length > 8) continue;
    const boost = phrase.length >= 3 ? weight * 2 : weight;
    addToken(bucket, phrase, boost, link, title, where, false, seen.has(phrase) ? 0 : 1, noise);
  }
}
function projectName(rel) {
  const matched = rel.match(/^project\/各项目仓库\/([^/]+)\//);
  if (!matched) return "";
  return matched[1].replace(/^\d+-/, "");
}
function readFileWords(root2, file, bucket) {
  let raw = "";
  try {
    raw = fs7.readFileSync(file, "utf8");
  } catch {
    return;
  }
  const link = toLink(root2, file);
  const title = docTitle(file);
  const rel = path8.relative(root2, file).split(path8.sep).join("/");
  const where = docWhere(rel, title);
  feed(bucket, title, 6, link, title, where, true);
  const project = projectName(rel);
  if (project) feed(bucket, project, 4, link, title, where, true);
  let inFence = false;
  for (const line of stripFrontmatter2(raw).split("\n")) {
    if (line.startsWith("```")) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    const heading = /^#{1,6}\s+/.test(line);
    const text = plainLine(line);
    if (!text.trim()) continue;
    feed(bucket, text, heading ? 5 : 1, link, title, where, heading);
  }
}
function subsumed(entries) {
  const drop = /* @__PURE__ */ new Set();
  for (const [short, left] of entries) {
    if (short.length >= 4) continue;
    for (const [long, right] of entries) {
      if (long.length <= short.length || !long.includes(short)) continue;
      if (right.weight >= left.weight * 0.75) {
        drop.add(short);
        break;
      }
    }
  }
  return drop;
}
function extOf3(file) {
  const name = path8.basename(file);
  const index = name.lastIndexOf(".");
  if (index <= 0) return "";
  return name.slice(index + 1).toLowerCase();
}
function cleanName(name, isFile) {
  const base = isFile ? name.replace(/\.[^.]+$/, "") : name;
  return base.replace(/^\d+-/, "").replace(/^Z-/, "");
}
function materialRootOf() {
  return MATERIAL_SOURCE_DIR;
}
function encodeRel2(rel) {
  return rel.split("/").map((part) => encodeURIComponent(part)).join("/");
}
function materialLink(rel, isDir) {
  const encoded = encodeRel2(rel);
  const base = `/${MATERIAL_GROUP}/${MATERIAL_NAME}`;
  return isDir ? `${base}/${encoded}/` : `${base}/${encoded}.source`;
}
function materialWhere(rel, isDir) {
  const parts = rel.split("/").filter(Boolean);
  if (!isDir && parts.length) parts[parts.length - 1] = cleanName(parts[parts.length - 1], true);
  const shown = parts.map((part) => cleanName(part, false)).filter(Boolean);
  return shown.join(" / ") || MATERIAL_NAME;
}
function prototypeStartName2(absDir) {
  if (fs7.existsSync(path8.join(absDir, "start_with_pages.html"))) return "start_with_pages.html";
  if (fs7.existsSync(path8.join(absDir, "start.html")) && fs7.existsSync(path8.join(absDir, "data"))) return "start.html";
  return "";
}
function readZipEntry2(file, entry) {
  try {
    return execFileSync2("unzip", ["-p", file, entry], { encoding: "utf8", maxBuffer: BODY_LIMIT2 });
  } catch {
    return "";
  }
}
function tidyText(text) {
  return String(text || "").replace(/&(?:quot|apos|amp|lt|gt|nbsp);/gi, " ").replace(/&#\d+;/g, " ").replace(/&#x[\da-f]+;/gi, " ");
}
function xmlText2(xml) {
  return tidyText(
    String(xml || "").replace(/<w:tab\/>/g, " ").replace(/<w:br\/>/g, "\n").replace(/<a:br\/>/g, "\n").replace(/<[^>]+>/g, " ")
  );
}
function pptxText2(file) {
  let list = "";
  try {
    list = execFileSync2("unzip", ["-Z1", file], { encoding: "utf8", maxBuffer: 1024 * 1024 });
  } catch {
    return "";
  }
  const names = list.split("\n").filter((name) => /^ppt\/slides\/slide\d+\.xml$/.test(name));
  return names.map((name) => xmlText2(readZipEntry2(file, name))).join("\n");
}
function sheetText2(file) {
  try {
    if (!xlsxLib2) xlsxLib2 = require3("xlsx");
    const book = xlsxLib2.readFile(file, { cellDates: false });
    const parts = [];
    for (const name of book.SheetNames) {
      parts.push(name);
      const rows = xlsxLib2.utils.sheet_to_json(book.Sheets[name], { header: 1, raw: false, defval: "" });
      for (const row of rows) {
        if (!Array.isArray(row)) continue;
        const line = row.map((cell) => String(cell || "").trim()).filter(Boolean).join(" ");
        if (line) parts.push(line);
      }
    }
    return parts.join("\n");
  } catch {
    return "";
  }
}
function readMaterialBody(file) {
  let size = 0;
  try {
    size = fs7.statSync(file).size;
  } catch {
    return "";
  }
  if (!size || size > BODY_LIMIT2) return "";
  const ext = extOf3(file);
  try {
    if (ext === "md" || ext === "txt") return fs7.readFileSync(file, "utf8");
    if (ext === "docx") return xmlText2(readZipEntry2(file, "word/document.xml"));
    if (ext === "pptx") return pptxText2(file);
    if (ext === "xlsx" || ext === "xls") return sheetText2(file);
    if (ext === "html" || ext === "htm") {
      const matched = fs7.readFileSync(file, "utf8").match(/<title>([^<]*)<\/title>/i);
      return matched ? matched[1].trim() : "";
    }
  } catch {
    return "";
  }
  return "";
}
function clipText2(text) {
  const value = tidyText(text);
  if (value.length <= TEXT_LIMIT2) return value;
  return value.slice(0, TEXT_LIMIT2);
}
function boostMaterialPath(bucket, rel, link, title, where, isDir) {
  const parts = rel.split("/").filter(Boolean);
  const leaf = parts[parts.length - 1] || title;
  const name = cleanName(leaf, !isDir);
  feed(bucket, name, 6, link, title, where, true, true);
  for (const part of parts.slice(0, -1)) feed(bucket, cleanName(part, false), 4, link, title, where, true, true);
}
function collectPrototypeText(absDir, list = []) {
  let names = [];
  try {
    names = fs7.readdirSync(absDir);
  } catch {
    return list;
  }
  for (const name of names) {
    if (name.startsWith(".") || MATERIAL_SKIP_DIR.has(name)) continue;
    const full = path8.join(absDir, name);
    let stat;
    try {
      stat = fs7.statSync(full);
    } catch {
      continue;
    }
    if (stat.isDirectory()) {
      collectPrototypeText(full, list);
      continue;
    }
    const ext = extOf3(name);
    if (ext === "html" || ext === "htm") list.push(full);
  }
  return list;
}
function listMaterial(root2) {
  const sourceDir = materialRootOf(root2);
  const pages = [];
  const prototypes = [];
  const visit = (absDir, relDir) => {
    if (relDir && prototypeStartName2(absDir)) {
      prototypes.push({ absDir, rel: relDir });
      return;
    }
    let names = [];
    try {
      names = fs7.readdirSync(absDir);
    } catch {
      return;
    }
    for (const name of names) {
      if (name.startsWith(".") || MATERIAL_SKIP_DIR.has(name)) continue;
      const full = path8.join(absDir, name);
      const rel = relDir ? `${relDir}/${name}` : name;
      let stat;
      try {
        stat = fs7.statSync(full);
      } catch {
        continue;
      }
      if (stat.isDirectory()) {
        visit(full, rel);
        continue;
      }
      const ext = extOf3(name);
      if (["md", "txt", "docx", "pptx", "xlsx", "xls", "pdf", "html", "htm"].includes(ext))
        pages.push({ file: full, rel });
    }
  };
  if (fs7.existsSync(sourceDir)) visit(sourceDir, "");
  return { pages, prototypes };
}
function wordsFromBucket(bucket) {
  const entries = [...bucket.entries()].filter(([, item]) => item.weight >= 6 || item.docs.size >= 2);
  const drop = subsumed(entries);
  return entries.filter(([key]) => !drop.has(key)).map(([, item]) => ({
    text: item.text,
    weight: Math.round(item.weight),
    count: item.count,
    docs: [...item.docs.entries()].map(([link, doc]) => ({
      link,
      title: doc.title,
      where: doc.where,
      count: doc.count
    })).filter((doc) => doc.count > 0).sort((a, b) => b.count - a.count || a.where.localeCompare(b.where, "zh"))
  })).sort((a, b) => b.weight - a.weight || b.count - a.count || a.text.localeCompare(b.text, "zh")).slice(0, WORD_LIMIT);
}
function projectMaterialWhere(rel, title) {
  const parts = rel.split("/");
  const skip = /* @__PURE__ */ new Set(["project", "\u5404\u9879\u76EE\u4ED3\u5E93"]);
  const shown = parts.filter((part) => part && !skip.has(part));
  shown[shown.length - 1] = title;
  return shown.map((part) => part.replace(/^\d+-/, "").replace(/^Z-/, "")).join(" / ");
}
function listProjectMaterialFiles(root2) {
  const base = path8.join(root2, "project", "\u5404\u9879\u76EE\u4ED3\u5E93");
  const files = [];
  if (!fs7.existsSync(base)) return files;
  const visit = (dir) => {
    let names = [];
    try {
      names = fs7.readdirSync(dir);
    } catch {
      return;
    }
    for (const name of names) {
      if (name.startsWith(".") || name === "_file" || name.endsWith(".source.md")) continue;
      const full = path8.join(dir, name);
      let stat;
      try {
        stat = fs7.statSync(full);
      } catch {
        continue;
      }
      if (stat.isDirectory()) visit(full);
      else if (hasSearchBody(name)) files.push(full);
    }
  };
  for (const name of fs7.readdirSync(base)) {
    if (name.startsWith(".")) continue;
    const dir = path8.join(base, name, PROJECT_MATERIAL_NAME);
    if (!fs7.existsSync(dir)) continue;
    visit(dir);
  }
  return files;
}
async function readProjectMaterialWords(root2, file, bucket) {
  const rel = path8.relative(root2, file).split(path8.sep).join("/");
  const link = projectMaterialPageLinkFromRoot(rel);
  if (!link) return;
  const title = path8.basename(file).replace(/\.[^.]+$/, "");
  const where = projectMaterialWhere(rel, title);
  feed(bucket, title, 6, link, title, where, true);
  const project = projectName(rel);
  if (project) feed(bucket, project, 4, link, title, where, true);
  const body = await readSearchText(file, TEXT_LIMIT2);
  if (body.trim()) feed(bucket, body, 1, link, title, where, true, true);
}
async function buildProjectWords(root2) {
  const bucket = /* @__PURE__ */ new Map();
  const files = walkMarkdown2(path8.join(root2, "project"));
  for (const file of files) readFileWords(root2, file, bucket);
  for (const file of listProjectMaterialFiles(root2)) await readProjectMaterialWords(root2, file, bucket);
  return wordsFromBucket(bucket);
}
function buildMaterialWords(root2) {
  const bucket = /* @__PURE__ */ new Map();
  const { pages, prototypes } = listMaterial(root2);
  for (const page of pages) {
    const title = cleanName(path8.basename(page.rel), true);
    const where = materialWhere(page.rel, false);
    const link = materialLink(page.rel, false);
    boostMaterialPath(bucket, page.rel, link, title, where, false);
    const body = clipText2(readMaterialBody(page.file));
    if (body.trim()) feed(bucket, body, 1, link, title, where, true, true);
  }
  for (const item of prototypes) {
    const title = cleanName(path8.basename(item.rel), false);
    const where = materialWhere(item.rel, true);
    const link = materialLink(item.rel, true);
    boostMaterialPath(bucket, item.rel, link, title, where, true);
    const inner = collectPrototypeText(item.absDir);
    for (const file of inner) {
      const pageName = cleanName(path8.basename(file), true);
      if (!pageName || /^(start|start_with_pages|start_c_\d+|index|reload|expand)$/i.test(pageName)) continue;
      feed(bucket, pageName, 3, link, title, where, true, true);
    }
  }
  return wordsFromBucket(bucket);
}
async function buildWordCloud(root2) {
  const data = { project: await buildProjectWords(root2), material: buildMaterialWords(root2) };
  fs7.writeFileSync(wordCloudPath(root2), JSON.stringify(data));
  return data;
}
function wordCloudPlugin(root2) {
  return {
    name: "teamdocs-wordcloud",
    resolveId(id) {
      if (id === VIRTUAL_ID) return RESOLVED_ID;
    },
    load(id) {
      if (id !== RESOLVED_ID) return null;
      return `export default ${JSON.stringify(readWordCloud(root2) || EMPTY_WORD_CLOUD)}`;
    },
    config() {
      return {
        optimizeDeps: {
          exclude: [VIRTUAL_ID]
        }
      };
    },
    configureServer(server) {
      const file = wordCloudPath(root2);
      if (!fs7.existsSync(file)) {
        server.config.logger.warn("\u672A\u627E\u5230 wordcloud/wordcloud.json\uFF0C\u8BF7\u5148\u8FD0\u884C npm run wordcloud");
      }
      const reload = (changed) => {
        if (path8.resolve(changed) !== path8.resolve(file)) return;
        const mod = server.moduleGraph.getModuleById(RESOLVED_ID);
        if (mod) server.moduleGraph.invalidateModule(mod);
        server.ws.send({ type: "full-reload" });
      };
      server.watcher.add(file);
      server.watcher.on("change", reload);
      server.watcher.on("add", reload);
    }
  };
}
var repoRoot2 = fileURLToPath2(new URL("..", __vite_injected_original_import_meta_url3));
if (process.argv[1] && __vite_injected_original_import_meta_url3 === pathToFileURL2(process.argv[1]).href) {
  const started = Date.now();
  const data = await buildWordCloud(repoRoot2);
  console.log(
    `\u8BCD\u4E91\u5DF2\u5199\u5165 ${WORD_CLOUD_FILE}\uFF0C\u9879\u76EE\u8D44\u6599 ${data.project.length} \u4E2A\u8BCD\uFF0C\u6587\u6863\u8D44\u6599 ${data.material.length} \u4E2A\u8BCD\uFF0C\u7528\u65F6 ${Date.now() - started}ms`
  );
}

// .vitepress/docSidebar.js
import fs8 from "node:fs";
import path9 from "node:path";
function opensInNewWindow(absPath) {
  return absPath.split(path9.sep).some((part) => part.toLowerCase().includes("archify\u56FE"));
}
var DOC_ROOT_ORDER = ["readme.md", "z-archify\u56FE", "z-\u9879\u76EE\u68B3\u7406", "z-\u63A5\u53E3\u8BF4\u660E"];
function compareName(a, b) {
  if (a.name === "README.md") return -1;
  if (b.name === "README.md") return 1;
  return a.name.localeCompare(b.name, "zh-CN");
}
function compareDocRoot(a, b) {
  const rank = (name) => {
    const index = DOC_ROOT_ORDER.indexOf(name.toLowerCase());
    return index === -1 ? DOC_ROOT_ORDER.length : index;
  };
  const diff = rank(a.name) - rank(b.name);
  if (diff !== 0) return diff;
  return a.name.localeCompare(b.name, "zh-CN");
}
function isSourceHtml(name) {
  return name.toLowerCase().endsWith(".html") && name.toLowerCase().includes("copy");
}
function showsAsSource(name) {
  if (name.endsWith(".md")) return false;
  if (name.toLowerCase().endsWith(".html")) return isSourceHtml(name);
  return true;
}
var IMAGE_EXT = /* @__PURE__ */ new Set(["png", "jpg", "jpeg", "gif", "webp", "svg", "bmp", "ico"]);
function isImageFile(name) {
  return IMAGE_EXT.has(path9.extname(name).slice(1).toLowerCase());
}
function sourcePageName(name) {
  if (isSourceHtml(name)) return name.replace(/\.html$/i, ".source.md");
  return `${name}.source.md`;
}
function imagePageBody(fileName) {
  const alt = fileName.replaceAll("[", "\\[").replaceAll("]", "\\]");
  return `# ${fileName}

![${alt}](<./${fileName}>)
`;
}
function codeFence(code, lang) {
  const runs = code.match(/`+/g) || [];
  const size = runs.reduce((max, run) => Math.max(max, run.length), 2) + 1;
  const tick = "`".repeat(size);
  return `${tick}${lang}
${code.replace(/\s+$/, "")}
${tick}
`;
}
function sourcePageBody(fileName, code) {
  const lang = path9.extname(fileName).slice(1).toLowerCase() || "text";
  const note = fileName.toLowerCase().endsWith(".html") ? "\u4EE5\u4E0B\u4E3A\u6E90\u7801\uFF0C\u9875\u9762\u91CC\u7684\u811A\u672C\u4E0D\u4F1A\u6267\u884C\u3002" : "\u4EE5\u4E0B\u4E3A\u6E90\u7801\u3002";
  return `# ${fileName}

${note}

${codeFence(code, lang)}`;
}
function writeSourcePage(file) {
  const fileName = path9.basename(file);
  const dest = path9.join(path9.dirname(file), sourcePageName(fileName));
  const body = isImageFile(fileName) ? imagePageBody(fileName) : sourcePageBody(fileName, fs8.readFileSync(file, "utf8"));
  if (fs8.existsSync(dest) && fs8.readFileSync(dest, "utf8") === body) return;
  fs8.writeFileSync(dest, body);
}
function removeStaleSourcePages(dir) {
  for (const name of fs8.readdirSync(dir)) {
    const abs = path9.join(dir, name);
    if (fs8.statSync(abs).isDirectory()) {
      removeStaleSourcePages(abs);
      continue;
    }
    if (!name.endsWith(".source.md")) continue;
    const base = name.slice(0, -".source.md".length);
    const direct = path9.join(dir, base);
    const htmlFile = path9.join(dir, `${base}.html`);
    const keepDirect = fs8.existsSync(direct) && fs8.statSync(direct).isFile() && showsAsSource(base);
    const keepHtml = fs8.existsSync(htmlFile) && isSourceHtml(path9.basename(htmlFile));
    if (!keepDirect && !keepHtml) fs8.rmSync(abs);
  }
}
function writeHtmlSourcePages(absDir) {
  if (!fs8.existsSync(absDir)) return;
  const visit = (dir) => {
    for (const name of fs8.readdirSync(dir)) {
      if (name === ".DS_Store" || name.startsWith(".")) continue;
      const abs = path9.join(dir, name);
      if (fs8.statSync(abs).isDirectory()) {
        visit(abs);
        continue;
      }
      if (showsAsSource(name)) writeSourcePage(abs);
    }
  };
  visit(absDir);
  removeStaleSourcePages(absDir);
}
function buildDocSidebar(absDir, linkPrefix) {
  if (!fs8.existsSync(absDir)) return [];
  const entries = fs8.readdirSync(absDir).filter((name) => name !== ".DS_Store" && !name.startsWith(".") && !name.endsWith(".source.md")).map((name) => ({
    name,
    abs: path9.join(absDir, name),
    isDir: fs8.statSync(path9.join(absDir, name)).isDirectory()
  })).sort(path9.basename(absDir) === "\u524D\u7AEF\u4ED3\u5E93\u6587\u6863" ? compareDocRoot : compareName);
  const items = [];
  for (const entry of entries) {
    if (entry.isDir) {
      items.push({
        text: entry.name,
        collapsed: true,
        items: buildDocSidebar(entry.abs, `${linkPrefix}/${entry.name}`)
      });
      continue;
    }
    const target = opensInNewWindow(absDir) ? "_blank" : void 0;
    if (showsAsSource(entry.name)) {
      items.push({
        text: entry.name,
        link: `${linkPrefix}/${sourcePageName(entry.name).replace(/\.md$/i, "")}`,
        target
      });
      continue;
    }
    if (entry.name.endsWith(".html")) {
      items.push({
        text: entry.name,
        link: `${linkPrefix}/${entry.name}`,
        target: target || "_self"
      });
      continue;
    }
    if (!entry.name.endsWith(".md")) continue;
    const text = entry.name.replace(/\.md$/i, "");
    items.push({
      text,
      link: /^index$/i.test(text) ? `${linkPrefix}/` : `${linkPrefix}/${text}`,
      target
    });
  }
  return items;
}
function escapeHtml3(text) {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}
function catalogLines2(items, depth, base, state) {
  const lines = [];
  const level = Math.min(depth + 3, 6);
  for (const item of items) {
    const id = `doc-catalog-${state.n++}`;
    let inner = escapeHtml3(item.text);
    if (item.link) {
      const href = `${base}${item.link}`.replace(/\/{2,}/g, "/");
      const target = item.target ? ` target="${item.target}"` : "";
      const rel = item.target === "_blank" ? ` rel="noreferrer"` : "";
      inner = `<a href="${escapeHtml3(href)}"${target}${rel}>${inner}</a>`;
    }
    lines.push(`<h${level} id="${id}" class="doc_catalog_item">${inner}</h${level}>`);
    if (item.items?.length) lines.push(...catalogLines2(item.items, depth + 1, base, state));
  }
  return lines;
}
function buildDocCatalog(absDir, linkPrefix, base) {
  const items = buildDocSidebar(absDir, linkPrefix);
  if (!items.length) return "";
  return ["## \u524D\u7AEF\u4ED3\u5E93\u6587\u6863", "", "\u4ECE\u672C\u673A\u524D\u7AEF\u4EE3\u7801\u4ED3\u5E93\u81EA\u52A8\u540C\u6B65\uFF0C\u8BF7\u5728\u6E90\u4ED3\u5E93\u4FEE\u6539\u3002", "", ...catalogLines2(items, 0, base, { n: 1 }), ""].join("\n");
}

// .vitepress/config.js
var __vite_injected_original_import_meta_url4 = "file:///Users/xpj/Downloads/work/01/TeamDocs/.vitepress/config.js";
var root = fileURLToPath3(new URL("..", __vite_injected_original_import_meta_url4));
var projectsDir = fileURLToPath3(new URL("../project/\u5404\u9879\u76EE\u4ED3\u5E93", __vite_injected_original_import_meta_url4));
var siteBase = "/TeamDocs/";
var materialBase = `/${MATERIAL_GROUP}/${MATERIAL_NAME}`;
var materialItems = await loadMaterialSidebar(root);
async function projectSidebarItem(name) {
  const link = `/project/\u5404\u9879\u76EE\u4ED3\u5E93/${name}/`;
  const item = { text: name, link };
  const groups = [];
  const docDir = path10.join(projectsDir, name, "\u524D\u7AEF\u4ED3\u5E93\u6587\u6863");
  if (fs9.existsSync(docDir)) {
    writeHtmlSourcePages(docDir);
    const docs = buildDocSidebar(docDir, `/project/\u5404\u9879\u76EE\u4ED3\u5E93/${name}/\u524D\u7AEF\u4ED3\u5E93\u6587\u6863`);
    if (docs.length) {
      groups.push({
        text: "\u524D\u7AEF\u4ED3\u5E93\u6587\u6863",
        collapsed: true,
        items: docs
      });
    }
  }
  const materials = await loadProjectMaterialSidebar(root, name);
  if (materials.length) {
    groups.push({
      text: PROJECT_MATERIAL_NAME,
      collapsed: true,
      items: materials
    });
  }
  if (!groups.length) return item;
  item.collapsed = true;
  item.items = groups;
  return item;
}
var projectNames = [
  "2021-\u7EC8\u7AEF\u7535\u5546",
  "202203-\u8FD0\u67B6\u6881",
  "202302-\u7EFC\u5408\u5C55\u793A",
  "202307-\u76FE\u6784\u65BD\u5DE5",
  "202403-\u4EBA\u5458\u8003\u8BD5",
  "202403-\u6784\u4EF6\u5382",
  "202409-\u8C03\u5EA6\u62A5\u8868",
  "202504-\u6F33\u6C552\u6807",
  "202505-\u8003\u8BD5\u670D\u52A1",
  "202508-\u7269\u8D44\u7BA1\u7406",
  "202510-\u667A\u80FD\u5EFA\u9020\u5E73\u53F0",
  "202606-\u5FAE\u4FE1\u5C0F\u7A0B\u5E8F"
];
var projectSidebarItems = [{ text: "\u6982\u89C8", link: "/project/\u5404\u9879\u76EE\u4ED3\u5E93/" }];
for (const name of projectNames) projectSidebarItems.push(await projectSidebarItem(name));
var config_default = defineConfig({
  // 开发与构建都挂在 /TeamDocs/ 下
  base: siteBase,
  title: "TeamDocs",
  description: "\u7814\u53D1\u7EC4\u77E5\u8BC6\u5E93 / \u56E2\u961F\u6587\u6863",
  lang: "zh-CN",
  cleanUrls: true,
  srcExclude: ["\u5176\u5B83\u8D44\u6599/202412-\u6587\u6863\u8D44\u6599/_file/**"],
  lastUpdated: true,
  head: [["link", { rel: "icon", href: "/favicon.svg" }]],
  vite: {
    plugins: [
      gitLastUpdatedDevPlugin(root),
      docHtmlPlugin(root),
      docMaterialsPlugin(root),
      projectMaterialsPlugin(root),
      aiSearchPlugin(root),
      wordCloudPlugin(root)
    ],
    // host: true 监听 0.0.0.0，启动时打印局域网 IP
    server: {
      host: true
    },
    preview: {
      host: true
    }
  },
  // 文档中写 {{GIT_BASE}}，构建时替换为 constants.js 中的地址
  markdown: {
    config(md) {
      const render = md.render.bind(md);
      md.render = (src, env) => {
        let content = src.replaceAll("{{GIT_BASE}}", GIT_BASE);
        const rel = (env?.relativePath || "").replaceAll("\\", "/");
        if (rel === `${MATERIAL_GROUP}/${MATERIAL_NAME}/index.md` && !fs9.existsSync(MATERIAL_SOURCE_DIR)) {
          const note = `> \u672C\u673A\u672A\u627E\u5230\u539F\u4EF6\uFF0C\u9884\u89C8\u3001\u8BCD\u4E91\u548C\u6B63\u6587\u641C\u7D22\u6682\u4E0D\u53EF\u7528\u3002\u8BF7\u628A\u6587\u4EF6\u5939\u653E\u5728\u4ED3\u5E93\u4E0A\u4E00\u7EA7\u7684 \`${MATERIAL_NAME}\`\uFF0C\u6216\u5728\u9879\u76EE\u6839\u76EE\u5F55 \`.env.local\` \u4E2D\u8BBE\u7F6E \`${MATERIAL_SOURCE_ENV}\`\u3002\u5F53\u524D\u67E5\u627E\u7684\u662F \`${MATERIAL_SOURCE_DIR}\`\u3002`;
          content = content.replace("\u6253\u5F00\u7AD9\u70B9\u65F6\u6309\u8FD9\u4E9B\u6587\u4EF6\u751F\u6210\u9884\u89C8\u9875\u3002", `\u6253\u5F00\u7AD9\u70B9\u65F6\u6309\u8FD9\u4E9B\u6587\u4EF6\u751F\u6210\u9884\u89C8\u9875\u3002

${note}`);
        }
        const matched = rel.match(/^project\/各项目仓库\/([^/]+)\/index\.md$/);
        if (matched) {
          const name = matched[1];
          const parts = [];
          const catalog = buildDocCatalog(
            path10.join(projectsDir, name, "\u524D\u7AEF\u4ED3\u5E93\u6587\u6863"),
            `/project/\u5404\u9879\u76EE\u4ED3\u5E93/${name}/\u524D\u7AEF\u4ED3\u5E93\u6587\u6863`,
            siteBase
          );
          if (catalog) parts.push(catalog);
          const materials = projectMaterialCatalog(name, siteBase);
          if (materials) parts.push(materials);
          if (parts.length) content = `${content.replace(/\s+$/, "")}

${parts.join("\n\n")}`;
        }
        return render(content, env);
      };
    }
  },
  themeConfig: {
    logo: "/logo.svg",
    siteTitle: "TeamDocs",
    nav: [
      { text: "\u9879\u76EE\u8D44\u6599", link: "/project/\u516C\u5171\u5165\u53E3" },
      {
        text: MATERIAL_GROUP,
        activeMatch: `${materialBase}/`,
        items: [{ text: MATERIAL_NAME, link: `${materialBase}/` }]
      },
      { text: "\u8BCD\u4E91", link: "/wordcloud/", activeMatch: "^/wordcloud/" },
      { text: "\u5F00\u53D1\u7EA6\u5B9A", link: "/convention/\u53C2\u8003\u5185\u5BB9" },
      { text: "\u5F00\u59CB\u4F7F\u7528", link: "/start/" }
    ],
    sidebar: {
      "/wordcloud/": [
        {
          text: "\u8BCD\u4E91",
          collapsed: false,
          items: [
            { text: "\u9879\u76EE\u8D44\u6599", link: "/wordcloud/" },
            { text: MATERIAL_NAME, link: "/wordcloud/202412-\u6587\u6863\u8D44\u6599" }
          ]
        }
      ],
      [`${materialBase}/`]: [
        {
          text: MATERIAL_NAME,
          collapsed: false,
          items: [{ text: "\u6982\u89C8", link: `${materialBase}/` }, ...materialItems]
        }
      ],
      "/project/": [
        {
          text: "\u9879\u76EE\u8D44\u6599",
          collapsed: false,
          items: [
            { text: "\u516C\u5171\u5165\u53E3", link: "/project/\u516C\u5171\u5165\u53E3" },
            { text: "\u5404\u6587\u6863\u7C7B\u4ED3\u5E93", link: "/project/\u5404\u6587\u6863\u7C7B\u4ED3\u5E93/" }
          ]
        },
        {
          text: "\u5404\u9879\u76EE\u4ED3\u5E93",
          collapsed: false,
          items: projectSidebarItems
        }
      ],
      "/convention/": [
        {
          text: "\u5F00\u53D1\u7EA6\u5B9A",
          collapsed: false,
          items: [
            { text: "\u6982\u89C8", link: "/convention/" },
            { text: "\u53C2\u8003\u5185\u5BB9", link: "/convention/\u53C2\u8003\u5185\u5BB9" }
          ]
        }
      ],
      "/start/": [
        {
          text: "\u5F00\u59CB\u4F7F\u7528",
          collapsed: false,
          items: [
            { text: "\u6982\u89C8", link: "/start/" },
            { text: "\u672C\u5730\u8FD0\u884C", link: "/start/\u672C\u5730\u8FD0\u884C" },
            { text: "\u540C\u6B65\u6587\u6863", link: "/start/\u540C\u6B65\u6587\u6863" },
            { text: "\u641C\u7D22\u4E0E\u8BCD\u4E91", link: "/start/\u641C\u7D22\u4E0E\u8BCD\u4E91" },
            { text: "\u5176\u5B83\u8D44\u6599", link: "/start/\u5176\u5B83\u8D44\u6599" },
            { text: "\u5404\u7C7B\u6587\u6863", link: "/start/\u5404\u7C7B\u6587\u6863" },
            { text: "\u4FA7\u8FB9\u680F\u4E0E\u9875\u9762\u5BFC\u822A", link: "/start/\u4FA7\u8FB9\u680F\u4E0E\u9875\u9762\u5BFC\u822A" },
            { text: "\u5982\u4F55\u8D21\u732E", link: "/start/\u5982\u4F55\u8D21\u732E" }
          ]
        }
      ]
    },
    // 本地全文搜索（构建时索引，无需 Algolia）
    search: {
      provider: "local",
      options: {
        translations: {
          button: {
            buttonText: "\u641C\u7D22",
            buttonAriaLabel: "\u641C\u7D22\u6587\u6863"
          },
          modal: {
            displayDetails: "\u663E\u793A\u8BE6\u7EC6\u5217\u8868",
            noResultsText: "\u65E0\u6CD5\u627E\u5230\u76F8\u5173\u7ED3\u679C",
            resetButtonTitle: "\u6E05\u9664\u67E5\u8BE2\u6761\u4EF6",
            footer: {
              selectText: "\u9009\u62E9",
              navigateText: "\u5207\u6362",
              closeText: "\u5173\u95ED"
            }
          }
        }
      }
    },
    outline: {
      level: "deep",
      label: "\u9875\u9762\u5BFC\u822A"
    },
    docFooter: {
      prev: "\u4E0A\u4E00\u9875",
      next: "\u4E0B\u4E00\u9875"
    },
    lastUpdated: {
      text: "\u66F4\u65B0\u65E5\u671F",
      formatOptions: {
        forceLocale: true,
        dateStyle: "long"
      }
    },
    socialLinks: [],
    footer: {
      message: "\u4EC5\u4F9B\u53C2\u8003\uFF0C\u4EE5\u5B9E\u9645\u4E3A\u51C6\u3002"
    }
  }
});
export {
  config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLnZpdGVwcmVzcy9jb25maWcuanMiLCAiLnZpdGVwcmVzcy9jb25zdGFudHMuanMiLCAiLnZpdGVwcmVzcy9wbHVnaW5zL2dpdExhc3RVcGRhdGVkRGV2LmpzIiwgIi52aXRlcHJlc3MvcGx1Z2lucy9kb2NIdG1sLmpzIiwgIi52aXRlcHJlc3MvcGx1Z2lucy9haVNlYXJjaC5qcyIsICJ3b3JkY2xvdWQvd29yZENsb3VkLmpzIiwgIi52aXRlcHJlc3MvbWF0ZXJpYWxUZXh0LmpzIiwgIi52aXRlcHJlc3MvbWF0ZXJpYWxTb3VyY2UuanMiLCAiLnZpdGVwcmVzcy9wcm9qZWN0TWF0ZXJpYWxzLmpzIiwgIi52aXRlcHJlc3MvZG9jTWF0ZXJpYWxzLmpzIiwgIi52aXRlcHJlc3MvZG9jU2lkZWJhci5qcyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsiY29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2Rpcm5hbWUgPSBcIi9Vc2Vycy94cGovRG93bmxvYWRzL3dvcmsvMDEvVGVhbURvY3MvLnZpdGVwcmVzc1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9maWxlbmFtZSA9IFwiL1VzZXJzL3hwai9Eb3dubG9hZHMvd29yay8wMS9UZWFtRG9jcy8udml0ZXByZXNzL2NvbmZpZy5qc1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9pbXBvcnRfbWV0YV91cmwgPSBcImZpbGU6Ly8vVXNlcnMveHBqL0Rvd25sb2Fkcy93b3JrLzAxL1RlYW1Eb2NzLy52aXRlcHJlc3MvY29uZmlnLmpzXCI7aW1wb3J0IHsgZGVmaW5lQ29uZmlnIH0gZnJvbSBcInZpdGVwcmVzc1wiXG5pbXBvcnQgZnMgZnJvbSBcIm5vZGU6ZnNcIlxuaW1wb3J0IHBhdGggZnJvbSBcIm5vZGU6cGF0aFwiXG5pbXBvcnQgeyBmaWxlVVJMVG9QYXRoIH0gZnJvbSBcIm5vZGU6dXJsXCJcbmltcG9ydCB7IEdJVF9CQVNFLCBNQVRFUklBTF9HUk9VUCwgTUFURVJJQUxfTkFNRSwgUFJPSkVDVF9NQVRFUklBTF9OQU1FIH0gZnJvbSBcIi4vY29uc3RhbnRzLmpzXCJcbmltcG9ydCB7IGdpdExhc3RVcGRhdGVkRGV2UGx1Z2luIH0gZnJvbSBcIi4vcGx1Z2lucy9naXRMYXN0VXBkYXRlZERldi5qc1wiXG5pbXBvcnQgeyBkb2NIdG1sUGx1Z2luIH0gZnJvbSBcIi4vcGx1Z2lucy9kb2NIdG1sLmpzXCJcbmltcG9ydCB7IGFpU2VhcmNoUGx1Z2luIH0gZnJvbSBcIi4vcGx1Z2lucy9haVNlYXJjaC5qc1wiXG5pbXBvcnQgeyB3b3JkQ2xvdWRQbHVnaW4gfSBmcm9tIFwiLi4vd29yZGNsb3VkL3dvcmRDbG91ZC5qc1wiXG5pbXBvcnQgeyBidWlsZERvY1NpZGViYXIsIGJ1aWxkRG9jQ2F0YWxvZywgd3JpdGVIdG1sU291cmNlUGFnZXMgfSBmcm9tIFwiLi9kb2NTaWRlYmFyLmpzXCJcbmltcG9ydCB7IGRvY01hdGVyaWFsc1BsdWdpbiwgbG9hZE1hdGVyaWFsU2lkZWJhciB9IGZyb20gXCIuL2RvY01hdGVyaWFscy5qc1wiXG5pbXBvcnQgeyBsb2FkUHJvamVjdE1hdGVyaWFsU2lkZWJhciwgcHJvamVjdE1hdGVyaWFsQ2F0YWxvZywgcHJvamVjdE1hdGVyaWFsc1BsdWdpbiB9IGZyb20gXCIuL3Byb2plY3RNYXRlcmlhbHMuanNcIlxuaW1wb3J0IHsgTUFURVJJQUxfU09VUkNFX0RJUiwgTUFURVJJQUxfU09VUkNFX0VOViB9IGZyb20gXCIuL21hdGVyaWFsU291cmNlLmpzXCJcblxuY29uc3Qgcm9vdCA9IGZpbGVVUkxUb1BhdGgobmV3IFVSTChcIi4uXCIsIGltcG9ydC5tZXRhLnVybCkpXG5jb25zdCBwcm9qZWN0c0RpciA9IGZpbGVVUkxUb1BhdGgobmV3IFVSTChcIi4uL3Byb2plY3QvXHU1NDA0XHU5ODc5XHU3NkVFXHU0RUQzXHU1RTkzXCIsIGltcG9ydC5tZXRhLnVybCkpXG5jb25zdCBzaXRlQmFzZSA9IFwiL1RlYW1Eb2NzL1wiXG5jb25zdCBtYXRlcmlhbEJhc2UgPSBgLyR7TUFURVJJQUxfR1JPVVB9LyR7TUFURVJJQUxfTkFNRX1gXG5jb25zdCBtYXRlcmlhbEl0ZW1zID0gYXdhaXQgbG9hZE1hdGVyaWFsU2lkZWJhcihyb290KVxuXG5hc3luYyBmdW5jdGlvbiBwcm9qZWN0U2lkZWJhckl0ZW0obmFtZSkge1xuICBjb25zdCBsaW5rID0gYC9wcm9qZWN0L1x1NTQwNFx1OTg3OVx1NzZFRVx1NEVEM1x1NUU5My8ke25hbWV9L2BcbiAgY29uc3QgaXRlbSA9IHsgdGV4dDogbmFtZSwgbGluayB9XG4gIGNvbnN0IGdyb3VwcyA9IFtdXG5cbiAgY29uc3QgZG9jRGlyID0gcGF0aC5qb2luKHByb2plY3RzRGlyLCBuYW1lLCBcIlx1NTI0RFx1N0FFRlx1NEVEM1x1NUU5M1x1NjU4N1x1Njg2M1wiKVxuICBpZiAoZnMuZXhpc3RzU3luYyhkb2NEaXIpKSB7XG4gICAgd3JpdGVIdG1sU291cmNlUGFnZXMoZG9jRGlyKVxuICAgIGNvbnN0IGRvY3MgPSBidWlsZERvY1NpZGViYXIoZG9jRGlyLCBgL3Byb2plY3QvXHU1NDA0XHU5ODc5XHU3NkVFXHU0RUQzXHU1RTkzLyR7bmFtZX0vXHU1MjREXHU3QUVGXHU0RUQzXHU1RTkzXHU2NTg3XHU2ODYzYClcbiAgICBpZiAoZG9jcy5sZW5ndGgpIHtcbiAgICAgIGdyb3Vwcy5wdXNoKHtcbiAgICAgICAgdGV4dDogXCJcdTUyNERcdTdBRUZcdTRFRDNcdTVFOTNcdTY1ODdcdTY4NjNcIixcbiAgICAgICAgY29sbGFwc2VkOiB0cnVlLFxuICAgICAgICBpdGVtczogZG9jcyxcbiAgICAgIH0pXG4gICAgfVxuICB9XG5cbiAgLy8gXHU5ODc5XHU3NkVFXHU0RTBCXHU2NzA5XHUzMDBDXHU1MTc2XHU1QjgzXHU4RDQ0XHU2NTk5XHUzMDBEXHU2NUY2XHVGRjBDXHU1NDhDXHU1MjREXHU3QUVGXHU0RUQzXHU1RTkzXHU2NTg3XHU2ODYzXHU0RTAwXHU2ODM3XHU1MjE3XHU1MTY1XHU1REU2XHU0RkE3XHU4M0RDXHU1MzU1XG4gIGNvbnN0IG1hdGVyaWFscyA9IGF3YWl0IGxvYWRQcm9qZWN0TWF0ZXJpYWxTaWRlYmFyKHJvb3QsIG5hbWUpXG4gIGlmIChtYXRlcmlhbHMubGVuZ3RoKSB7XG4gICAgZ3JvdXBzLnB1c2goe1xuICAgICAgdGV4dDogUFJPSkVDVF9NQVRFUklBTF9OQU1FLFxuICAgICAgY29sbGFwc2VkOiB0cnVlLFxuICAgICAgaXRlbXM6IG1hdGVyaWFscyxcbiAgICB9KVxuICB9XG5cbiAgaWYgKCFncm91cHMubGVuZ3RoKSByZXR1cm4gaXRlbVxuICBpdGVtLmNvbGxhcHNlZCA9IHRydWVcbiAgaXRlbS5pdGVtcyA9IGdyb3Vwc1xuICByZXR1cm4gaXRlbVxufVxuXG5jb25zdCBwcm9qZWN0TmFtZXMgPSBbXG4gIFwiMjAyMS1cdTdFQzhcdTdBRUZcdTc1MzVcdTU1NDZcIixcbiAgXCIyMDIyMDMtXHU4RkQwXHU2N0I2XHU2ODgxXCIsXG4gIFwiMjAyMzAyLVx1N0VGQ1x1NTQwOFx1NUM1NVx1NzkzQVwiLFxuICBcIjIwMjMwNy1cdTc2RkVcdTY3ODRcdTY1QkRcdTVERTVcIixcbiAgXCIyMDI0MDMtXHU0RUJBXHU1NDU4XHU4MDAzXHU4QkQ1XCIsXG4gIFwiMjAyNDAzLVx1Njc4NFx1NEVGNlx1NTM4MlwiLFxuICBcIjIwMjQwOS1cdThDMDNcdTVFQTZcdTYyQTVcdTg4NjhcIixcbiAgXCIyMDI1MDQtXHU2RjMzXHU2QzU1Mlx1NjgwN1wiLFxuICBcIjIwMjUwNS1cdTgwMDNcdThCRDVcdTY3MERcdTUyQTFcIixcbiAgXCIyMDI1MDgtXHU3MjY5XHU4RDQ0XHU3QkExXHU3NDA2XCIsXG4gIFwiMjAyNTEwLVx1NjY3QVx1ODBGRFx1NUVGQVx1OTAyMFx1NUU3M1x1NTNGMFwiLFxuICBcIjIwMjYwNi1cdTVGQUVcdTRGRTFcdTVDMEZcdTdBMEJcdTVFOEZcIixcbl1cbmNvbnN0IHByb2plY3RTaWRlYmFySXRlbXMgPSBbeyB0ZXh0OiBcIlx1Njk4Mlx1ODlDOFwiLCBsaW5rOiBcIi9wcm9qZWN0L1x1NTQwNFx1OTg3OVx1NzZFRVx1NEVEM1x1NUU5My9cIiB9XVxuZm9yIChjb25zdCBuYW1lIG9mIHByb2plY3ROYW1lcykgcHJvamVjdFNpZGViYXJJdGVtcy5wdXNoKGF3YWl0IHByb2plY3RTaWRlYmFySXRlbShuYW1lKSlcblxuZXhwb3J0IGRlZmF1bHQgZGVmaW5lQ29uZmlnKHtcbiAgLy8gXHU1RjAwXHU1M0QxXHU0RTBFXHU2Nzg0XHU1RUZBXHU5MEZEXHU2MzAyXHU1NzI4IC9UZWFtRG9jcy8gXHU0RTBCXG4gIGJhc2U6IHNpdGVCYXNlLFxuICB0aXRsZTogXCJUZWFtRG9jc1wiLFxuICBkZXNjcmlwdGlvbjogXCJcdTc4MTRcdTUzRDFcdTdFQzRcdTc3RTVcdThCQzZcdTVFOTMgLyBcdTU2RTJcdTk2MUZcdTY1ODdcdTY4NjNcIixcbiAgbGFuZzogXCJ6aC1DTlwiLFxuICBjbGVhblVybHM6IHRydWUsXG4gIHNyY0V4Y2x1ZGU6IFtcIlx1NTE3Nlx1NUI4M1x1OEQ0NFx1NjU5OS8yMDI0MTItXHU2NTg3XHU2ODYzXHU4RDQ0XHU2NTk5L19maWxlLyoqXCJdLFxuICBsYXN0VXBkYXRlZDogdHJ1ZSxcbiAgaGVhZDogW1tcImxpbmtcIiwgeyByZWw6IFwiaWNvblwiLCBocmVmOiBcIi9mYXZpY29uLnN2Z1wiIH1dXSxcbiAgdml0ZToge1xuICAgIHBsdWdpbnM6IFtcbiAgICAgIGdpdExhc3RVcGRhdGVkRGV2UGx1Z2luKHJvb3QpLFxuICAgICAgZG9jSHRtbFBsdWdpbihyb290KSxcbiAgICAgIGRvY01hdGVyaWFsc1BsdWdpbihyb290KSxcbiAgICAgIHByb2plY3RNYXRlcmlhbHNQbHVnaW4ocm9vdCksXG4gICAgICBhaVNlYXJjaFBsdWdpbihyb290KSxcbiAgICAgIHdvcmRDbG91ZFBsdWdpbihyb290KSxcbiAgICBdLFxuICAgIC8vIGhvc3Q6IHRydWUgXHU3NkQxXHU1NDJDIDAuMC4wLjBcdUZGMENcdTU0MkZcdTUyQThcdTY1RjZcdTYyNTNcdTUzNzBcdTVDNDBcdTU3REZcdTdGNTEgSVBcbiAgICBzZXJ2ZXI6IHtcbiAgICAgIGhvc3Q6IHRydWUsXG4gICAgfSxcbiAgICBwcmV2aWV3OiB7XG4gICAgICBob3N0OiB0cnVlLFxuICAgIH0sXG4gIH0sXG4gIC8vIFx1NjU4N1x1Njg2M1x1NEUyRFx1NTE5OSB7e0dJVF9CQVNFfX1cdUZGMENcdTY3ODRcdTVFRkFcdTY1RjZcdTY2RkZcdTYzNjJcdTRFM0EgY29uc3RhbnRzLmpzIFx1NEUyRFx1NzY4NFx1NTczMFx1NTc0MFxuICBtYXJrZG93bjoge1xuICAgIGNvbmZpZyhtZCkge1xuICAgICAgY29uc3QgcmVuZGVyID0gbWQucmVuZGVyLmJpbmQobWQpXG4gICAgICBtZC5yZW5kZXIgPSAoc3JjLCBlbnYpID0+IHtcbiAgICAgICAgbGV0IGNvbnRlbnQgPSBzcmMucmVwbGFjZUFsbChcInt7R0lUX0JBU0V9fVwiLCBHSVRfQkFTRSlcbiAgICAgICAgY29uc3QgcmVsID0gKGVudj8ucmVsYXRpdmVQYXRoIHx8IFwiXCIpLnJlcGxhY2VBbGwoXCJcXFxcXCIsIFwiL1wiKVxuICAgICAgICBpZiAocmVsID09PSBgJHtNQVRFUklBTF9HUk9VUH0vJHtNQVRFUklBTF9OQU1FfS9pbmRleC5tZGAgJiYgIWZzLmV4aXN0c1N5bmMoTUFURVJJQUxfU09VUkNFX0RJUikpIHtcbiAgICAgICAgICBjb25zdCBub3RlID0gYD4gXHU2NzJDXHU2NzNBXHU2NzJBXHU2MjdFXHU1MjMwXHU1MzlGXHU0RUY2XHVGRjBDXHU5ODg0XHU4OUM4XHUzMDAxXHU4QkNEXHU0RTkxXHU1NDhDXHU2QjYzXHU2NTg3XHU2NDFDXHU3RDIyXHU2NjgyXHU0RTBEXHU1M0VGXHU3NTI4XHUzMDAyXHU4QkY3XHU2MjhBXHU2NTg3XHU0RUY2XHU1OTM5XHU2NTNFXHU1NzI4XHU0RUQzXHU1RTkzXHU0RTBBXHU0RTAwXHU3RUE3XHU3Njg0IFxcYCR7TUFURVJJQUxfTkFNRX1cXGBcdUZGMENcdTYyMTZcdTU3MjhcdTk4NzlcdTc2RUVcdTY4MzlcdTc2RUVcdTVGNTUgXFxgLmVudi5sb2NhbFxcYCBcdTRFMkRcdThCQkVcdTdGNkUgXFxgJHtNQVRFUklBTF9TT1VSQ0VfRU5WfVxcYFx1MzAwMlx1NUY1M1x1NTI0RFx1NjdFNVx1NjI3RVx1NzY4NFx1NjYyRiBcXGAke01BVEVSSUFMX1NPVVJDRV9ESVJ9XFxgXHUzMDAyYFxuICAgICAgICAgIGNvbnRlbnQgPSBjb250ZW50LnJlcGxhY2UoXCJcdTYyNTNcdTVGMDBcdTdBRDlcdTcwQjlcdTY1RjZcdTYzMDlcdThGRDlcdTRFOUJcdTY1ODdcdTRFRjZcdTc1MUZcdTYyMTBcdTk4ODRcdTg5QzhcdTk4NzVcdTMwMDJcIiwgYFx1NjI1M1x1NUYwMFx1N0FEOVx1NzBCOVx1NjVGNlx1NjMwOVx1OEZEOVx1NEU5Qlx1NjU4N1x1NEVGNlx1NzUxRlx1NjIxMFx1OTg4NFx1ODlDOFx1OTg3NVx1MzAwMlxcblxcbiR7bm90ZX1gKVxuICAgICAgICB9XG4gICAgICAgIGNvbnN0IG1hdGNoZWQgPSByZWwubWF0Y2goL15wcm9qZWN0XFwvXHU1NDA0XHU5ODc5XHU3NkVFXHU0RUQzXHU1RTkzXFwvKFteL10rKVxcL2luZGV4XFwubWQkLylcbiAgICAgICAgaWYgKG1hdGNoZWQpIHtcbiAgICAgICAgICBjb25zdCBuYW1lID0gbWF0Y2hlZFsxXVxuICAgICAgICAgIGNvbnN0IHBhcnRzID0gW11cbiAgICAgICAgICBjb25zdCBjYXRhbG9nID0gYnVpbGREb2NDYXRhbG9nKFxuICAgICAgICAgICAgcGF0aC5qb2luKHByb2plY3RzRGlyLCBuYW1lLCBcIlx1NTI0RFx1N0FFRlx1NEVEM1x1NUU5M1x1NjU4N1x1Njg2M1wiKSxcbiAgICAgICAgICAgIGAvcHJvamVjdC9cdTU0MDRcdTk4NzlcdTc2RUVcdTRFRDNcdTVFOTMvJHtuYW1lfS9cdTUyNERcdTdBRUZcdTRFRDNcdTVFOTNcdTY1ODdcdTY4NjNgLFxuICAgICAgICAgICAgc2l0ZUJhc2UsXG4gICAgICAgICAgKVxuICAgICAgICAgIGlmIChjYXRhbG9nKSBwYXJ0cy5wdXNoKGNhdGFsb2cpXG4gICAgICAgICAgY29uc3QgbWF0ZXJpYWxzID0gcHJvamVjdE1hdGVyaWFsQ2F0YWxvZyhuYW1lLCBzaXRlQmFzZSlcbiAgICAgICAgICBpZiAobWF0ZXJpYWxzKSBwYXJ0cy5wdXNoKG1hdGVyaWFscylcbiAgICAgICAgICBpZiAocGFydHMubGVuZ3RoKSBjb250ZW50ID0gYCR7Y29udGVudC5yZXBsYWNlKC9cXHMrJC8sIFwiXCIpfVxcblxcbiR7cGFydHMuam9pbihcIlxcblxcblwiKX1gXG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHJlbmRlcihjb250ZW50LCBlbnYpXG4gICAgICB9XG4gICAgfSxcbiAgfSxcbiAgdGhlbWVDb25maWc6IHtcbiAgICBsb2dvOiBcIi9sb2dvLnN2Z1wiLFxuICAgIHNpdGVUaXRsZTogXCJUZWFtRG9jc1wiLFxuICAgIG5hdjogW1xuICAgICAgeyB0ZXh0OiBcIlx1OTg3OVx1NzZFRVx1OEQ0NFx1NjU5OVwiLCBsaW5rOiBcIi9wcm9qZWN0L1x1NTE2Q1x1NTE3MVx1NTE2NVx1NTNFM1wiIH0sXG4gICAgICB7XG4gICAgICAgIHRleHQ6IE1BVEVSSUFMX0dST1VQLFxuICAgICAgICBhY3RpdmVNYXRjaDogYCR7bWF0ZXJpYWxCYXNlfS9gLFxuICAgICAgICBpdGVtczogW3sgdGV4dDogTUFURVJJQUxfTkFNRSwgbGluazogYCR7bWF0ZXJpYWxCYXNlfS9gIH1dLFxuICAgICAgfSxcbiAgICAgIHsgdGV4dDogXCJcdThCQ0RcdTRFOTFcIiwgbGluazogXCIvd29yZGNsb3VkL1wiLCBhY3RpdmVNYXRjaDogXCJeL3dvcmRjbG91ZC9cIiB9LFxuICAgICAgeyB0ZXh0OiBcIlx1NUYwMFx1NTNEMVx1N0VBNlx1NUI5QVwiLCBsaW5rOiBcIi9jb252ZW50aW9uL1x1NTNDMlx1ODAwM1x1NTE4NVx1NUJCOVwiIH0sXG4gICAgICB7IHRleHQ6IFwiXHU1RjAwXHU1OUNCXHU0RjdGXHU3NTI4XCIsIGxpbms6IFwiL3N0YXJ0L1wiIH0sXG4gICAgXSxcbiAgICBzaWRlYmFyOiB7XG4gICAgICBcIi93b3JkY2xvdWQvXCI6IFtcbiAgICAgICAge1xuICAgICAgICAgIHRleHQ6IFwiXHU4QkNEXHU0RTkxXCIsXG4gICAgICAgICAgY29sbGFwc2VkOiBmYWxzZSxcbiAgICAgICAgICBpdGVtczogW1xuICAgICAgICAgICAgeyB0ZXh0OiBcIlx1OTg3OVx1NzZFRVx1OEQ0NFx1NjU5OVwiLCBsaW5rOiBcIi93b3JkY2xvdWQvXCIgfSxcbiAgICAgICAgICAgIHsgdGV4dDogTUFURVJJQUxfTkFNRSwgbGluazogXCIvd29yZGNsb3VkLzIwMjQxMi1cdTY1ODdcdTY4NjNcdThENDRcdTY1OTlcIiB9LFxuICAgICAgICAgIF0sXG4gICAgICAgIH0sXG4gICAgICBdLFxuICAgICAgW2Ake21hdGVyaWFsQmFzZX0vYF06IFtcbiAgICAgICAge1xuICAgICAgICAgIHRleHQ6IE1BVEVSSUFMX05BTUUsXG4gICAgICAgICAgY29sbGFwc2VkOiBmYWxzZSxcbiAgICAgICAgICBpdGVtczogW3sgdGV4dDogXCJcdTY5ODJcdTg5QzhcIiwgbGluazogYCR7bWF0ZXJpYWxCYXNlfS9gIH0sIC4uLm1hdGVyaWFsSXRlbXNdLFxuICAgICAgICB9LFxuICAgICAgXSxcbiAgICAgIFwiL3Byb2plY3QvXCI6IFtcbiAgICAgICAge1xuICAgICAgICAgIHRleHQ6IFwiXHU5ODc5XHU3NkVFXHU4RDQ0XHU2NTk5XCIsXG4gICAgICAgICAgY29sbGFwc2VkOiBmYWxzZSxcbiAgICAgICAgICBpdGVtczogW1xuICAgICAgICAgICAgeyB0ZXh0OiBcIlx1NTE2Q1x1NTE3MVx1NTE2NVx1NTNFM1wiLCBsaW5rOiBcIi9wcm9qZWN0L1x1NTE2Q1x1NTE3MVx1NTE2NVx1NTNFM1wiIH0sXG4gICAgICAgICAgICB7IHRleHQ6IFwiXHU1NDA0XHU2NTg3XHU2ODYzXHU3QzdCXHU0RUQzXHU1RTkzXCIsIGxpbms6IFwiL3Byb2plY3QvXHU1NDA0XHU2NTg3XHU2ODYzXHU3QzdCXHU0RUQzXHU1RTkzL1wiIH0sXG4gICAgICAgICAgXSxcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIHRleHQ6IFwiXHU1NDA0XHU5ODc5XHU3NkVFXHU0RUQzXHU1RTkzXCIsXG4gICAgICAgICAgY29sbGFwc2VkOiBmYWxzZSxcbiAgICAgICAgICBpdGVtczogcHJvamVjdFNpZGViYXJJdGVtcyxcbiAgICAgICAgfSxcbiAgICAgIF0sXG4gICAgICBcIi9jb252ZW50aW9uL1wiOiBbXG4gICAgICAgIHtcbiAgICAgICAgICB0ZXh0OiBcIlx1NUYwMFx1NTNEMVx1N0VBNlx1NUI5QVwiLFxuICAgICAgICAgIGNvbGxhcHNlZDogZmFsc2UsXG4gICAgICAgICAgaXRlbXM6IFtcbiAgICAgICAgICAgIHsgdGV4dDogXCJcdTY5ODJcdTg5QzhcIiwgbGluazogXCIvY29udmVudGlvbi9cIiB9LFxuICAgICAgICAgICAgeyB0ZXh0OiBcIlx1NTNDMlx1ODAwM1x1NTE4NVx1NUJCOVwiLCBsaW5rOiBcIi9jb252ZW50aW9uL1x1NTNDMlx1ODAwM1x1NTE4NVx1NUJCOVwiIH0sXG4gICAgICAgICAgXSxcbiAgICAgICAgfSxcbiAgICAgIF0sXG4gICAgICBcIi9zdGFydC9cIjogW1xuICAgICAgICB7XG4gICAgICAgICAgdGV4dDogXCJcdTVGMDBcdTU5Q0JcdTRGN0ZcdTc1MjhcIixcbiAgICAgICAgICBjb2xsYXBzZWQ6IGZhbHNlLFxuICAgICAgICAgIGl0ZW1zOiBbXG4gICAgICAgICAgICB7IHRleHQ6IFwiXHU2OTgyXHU4OUM4XCIsIGxpbms6IFwiL3N0YXJ0L1wiIH0sXG4gICAgICAgICAgICB7IHRleHQ6IFwiXHU2NzJDXHU1NzMwXHU4RkQwXHU4ODRDXCIsIGxpbms6IFwiL3N0YXJ0L1x1NjcyQ1x1NTczMFx1OEZEMFx1ODg0Q1wiIH0sXG4gICAgICAgICAgICB7IHRleHQ6IFwiXHU1NDBDXHU2QjY1XHU2NTg3XHU2ODYzXCIsIGxpbms6IFwiL3N0YXJ0L1x1NTQwQ1x1NkI2NVx1NjU4N1x1Njg2M1wiIH0sXG4gICAgICAgICAgICB7IHRleHQ6IFwiXHU2NDFDXHU3RDIyXHU0RTBFXHU4QkNEXHU0RTkxXCIsIGxpbms6IFwiL3N0YXJ0L1x1NjQxQ1x1N0QyMlx1NEUwRVx1OEJDRFx1NEU5MVwiIH0sXG4gICAgICAgICAgICB7IHRleHQ6IFwiXHU1MTc2XHU1QjgzXHU4RDQ0XHU2NTk5XCIsIGxpbms6IFwiL3N0YXJ0L1x1NTE3Nlx1NUI4M1x1OEQ0NFx1NjU5OVwiIH0sXG4gICAgICAgICAgICB7IHRleHQ6IFwiXHU1NDA0XHU3QzdCXHU2NTg3XHU2ODYzXCIsIGxpbms6IFwiL3N0YXJ0L1x1NTQwNFx1N0M3Qlx1NjU4N1x1Njg2M1wiIH0sXG4gICAgICAgICAgICB7IHRleHQ6IFwiXHU0RkE3XHU4RkI5XHU2ODBGXHU0RTBFXHU5ODc1XHU5NzYyXHU1QkZDXHU4MjJBXCIsIGxpbms6IFwiL3N0YXJ0L1x1NEZBN1x1OEZCOVx1NjgwRlx1NEUwRVx1OTg3NVx1OTc2Mlx1NUJGQ1x1ODIyQVwiIH0sXG4gICAgICAgICAgICB7IHRleHQ6IFwiXHU1OTgyXHU0RjU1XHU4RDIxXHU3MzJFXCIsIGxpbms6IFwiL3N0YXJ0L1x1NTk4Mlx1NEY1NVx1OEQyMVx1NzMyRVwiIH0sXG4gICAgICAgICAgXSxcbiAgICAgICAgfSxcbiAgICAgIF0sXG4gICAgfSxcbiAgICAvLyBcdTY3MkNcdTU3MzBcdTUxNjhcdTY1ODdcdTY0MUNcdTdEMjJcdUZGMDhcdTY3ODRcdTVFRkFcdTY1RjZcdTdEMjJcdTVGMTVcdUZGMENcdTY1RTBcdTk3MDAgQWxnb2xpYVx1RkYwOVxuICAgIHNlYXJjaDoge1xuICAgICAgcHJvdmlkZXI6IFwibG9jYWxcIixcbiAgICAgIG9wdGlvbnM6IHtcbiAgICAgICAgdHJhbnNsYXRpb25zOiB7XG4gICAgICAgICAgYnV0dG9uOiB7XG4gICAgICAgICAgICBidXR0b25UZXh0OiBcIlx1NjQxQ1x1N0QyMlwiLFxuICAgICAgICAgICAgYnV0dG9uQXJpYUxhYmVsOiBcIlx1NjQxQ1x1N0QyMlx1NjU4N1x1Njg2M1wiLFxuICAgICAgICAgIH0sXG4gICAgICAgICAgbW9kYWw6IHtcbiAgICAgICAgICAgIGRpc3BsYXlEZXRhaWxzOiBcIlx1NjYzRVx1NzkzQVx1OEJFNlx1N0VDNlx1NTIxN1x1ODg2OFwiLFxuICAgICAgICAgICAgbm9SZXN1bHRzVGV4dDogXCJcdTY1RTBcdTZDRDVcdTYyN0VcdTUyMzBcdTc2RjhcdTUxNzNcdTdFRDNcdTY3OUNcIixcbiAgICAgICAgICAgIHJlc2V0QnV0dG9uVGl0bGU6IFwiXHU2RTA1XHU5NjY0XHU2N0U1XHU4QkUyXHU2NzYxXHU0RUY2XCIsXG4gICAgICAgICAgICBmb290ZXI6IHtcbiAgICAgICAgICAgICAgc2VsZWN0VGV4dDogXCJcdTkwMDlcdTYyRTlcIixcbiAgICAgICAgICAgICAgbmF2aWdhdGVUZXh0OiBcIlx1NTIwN1x1NjM2MlwiLFxuICAgICAgICAgICAgICBjbG9zZVRleHQ6IFwiXHU1MTczXHU5NUVEXCIsXG4gICAgICAgICAgICB9LFxuICAgICAgICAgIH0sXG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgIH0sXG4gICAgb3V0bGluZToge1xuICAgICAgbGV2ZWw6IFwiZGVlcFwiLFxuICAgICAgbGFiZWw6IFwiXHU5ODc1XHU5NzYyXHU1QkZDXHU4MjJBXCIsXG4gICAgfSxcbiAgICBkb2NGb290ZXI6IHtcbiAgICAgIHByZXY6IFwiXHU0RTBBXHU0RTAwXHU5ODc1XCIsXG4gICAgICBuZXh0OiBcIlx1NEUwQlx1NEUwMFx1OTg3NVwiLFxuICAgIH0sXG4gICAgbGFzdFVwZGF0ZWQ6IHtcbiAgICAgIHRleHQ6IFwiXHU2NkY0XHU2NUIwXHU2NUU1XHU2NzFGXCIsXG4gICAgICBmb3JtYXRPcHRpb25zOiB7XG4gICAgICAgIGZvcmNlTG9jYWxlOiB0cnVlLFxuICAgICAgICBkYXRlU3R5bGU6IFwibG9uZ1wiLFxuICAgICAgfSxcbiAgICB9LFxuICAgIHNvY2lhbExpbmtzOiBbXSxcbiAgICBmb290ZXI6IHtcbiAgICAgIG1lc3NhZ2U6IFwiXHU0RUM1XHU0RjlCXHU1M0MyXHU4MDAzXHVGRjBDXHU0RUU1XHU1QjlFXHU5NjQ1XHU0RTNBXHU1MUM2XHUzMDAyXCIsXG4gICAgfSxcbiAgfSxcbn0pXG4iLCAiY29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2Rpcm5hbWUgPSBcIi9Vc2Vycy94cGovRG93bmxvYWRzL3dvcmsvMDEvVGVhbURvY3MvLnZpdGVwcmVzc1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9maWxlbmFtZSA9IFwiL1VzZXJzL3hwai9Eb3dubG9hZHMvd29yay8wMS9UZWFtRG9jcy8udml0ZXByZXNzL2NvbnN0YW50cy5qc1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9pbXBvcnRfbWV0YV91cmwgPSBcImZpbGU6Ly8vVXNlcnMveHBqL0Rvd25sb2Fkcy93b3JrLzAxL1RlYW1Eb2NzLy52aXRlcHJlc3MvY29uc3RhbnRzLmpzXCI7LyogXHU1MTY4XHU1QzQwXHU1RTM4XHU5MUNGXHUzMDAyXHU5ODc1XHU5NzYyXHU0RTVGXHU0RjFBXHU1RjE1XHU3NTI4XHU2NzJDXHU2NTg3XHU0RUY2XHVGRjBDXHU0RTBEXHU4OTgxXHU1NzI4XHU4RkQ5XHU5MUNDXHU0RjdGXHU3NTI4IE5vZGUgXHU2QTIxXHU1NzU3ICovXG4vLyBcdTUxNkNcdTUzRjggR2l0IFx1NTczMFx1NTc0MFxuZXhwb3J0IGNvbnN0IEdJVF9CQVNFID0gXCJodHRwOi8vMTkyLjE2OC4zLjIwMzozMDAwXCJcblxuLy8gXHU3QUQ5XHU3MEI5XHU5MUNDXHU0RTBEXHU1OTdEXHU1RjUyXHU3QzdCXHU3Njg0XHU4RDQ0XHU2NTk5XHU5MEZEXHU2NTNFXHU1NzI4XHU4RkQ5XHU0RTAwXHU1QzQyXHVGRjBDXHU1QkZDXHU4MjJBXHUzMDBDXHU1MTc2XHU1QjgzXHU4RDQ0XHU2NTk5XHUzMDBEXHU1QkY5XHU1RTk0XHU4QkU1XHU3NkVFXHU1RjU1XG5leHBvcnQgY29uc3QgTUFURVJJQUxfR1JPVVAgPSBcIlx1NTE3Nlx1NUI4M1x1OEQ0NFx1NjU5OVwiXG5cbi8vIFx1NTM4Nlx1NTNGMlx1NjU4N1x1Njg2M1x1OEQ0NFx1NjU5OVx1MzAwMlx1NTM5Rlx1NEVGNlx1NzZFRVx1NUY1NVx1ODlDMSBtYXRlcmlhbFNvdXJjZS5qc1x1RkYwQ1x1NEUwRFx1OEZEQlx1NEVEM1x1NUU5M1xuZXhwb3J0IGNvbnN0IE1BVEVSSUFMX05BTUUgPSBcIjIwMjQxMi1cdTY1ODdcdTY4NjNcdThENDRcdTY1OTlcIlxuXG4vLyBcdTU0MDRcdTk4NzlcdTc2RUVcdTRFRDNcdTVFOTNcdTkxQ0NcdTc2ODRcdThENDRcdTY1OTlcdTY1ODdcdTRFRjZcdTU5MzlcdTMwMDJcdTY3RDBcdTRFMkFcdTk4NzlcdTc2RUVcdTRFMEJcdTY3MDlcdThGRDlcdTRFMkFcdTc2RUVcdTVGNTVcdTY1RjZcdUZGMENcdTUyMTdcdTUxNjVcdThCRTVcdTk4NzlcdTc2RUVcdTc2ODRcdTVERTZcdTRGQTdcdTgzRENcdTUzNTVcbmV4cG9ydCBjb25zdCBQUk9KRUNUX01BVEVSSUFMX05BTUUgPSBcIlx1NTE3Nlx1NUI4M1x1OEQ0NFx1NjU5OVwiXG4iLCAiY29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2Rpcm5hbWUgPSBcIi9Vc2Vycy94cGovRG93bmxvYWRzL3dvcmsvMDEvVGVhbURvY3MvLnZpdGVwcmVzcy9wbHVnaW5zXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ZpbGVuYW1lID0gXCIvVXNlcnMveHBqL0Rvd25sb2Fkcy93b3JrLzAxL1RlYW1Eb2NzLy52aXRlcHJlc3MvcGx1Z2lucy9naXRMYXN0VXBkYXRlZERldi5qc1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9pbXBvcnRfbWV0YV91cmwgPSBcImZpbGU6Ly8vVXNlcnMveHBqL0Rvd25sb2Fkcy93b3JrLzAxL1RlYW1Eb2NzLy52aXRlcHJlc3MvcGx1Z2lucy9naXRMYXN0VXBkYXRlZERldi5qc1wiOy8vIFx1NUYwMFx1NTNEMVx1NjAwMVx1RkYxQVx1NUI5RVx1NjVGNlx1NjdFNSBHaXQgXHU2M0QwXHU0RUE0XHU2NUY2XHU5NUY0XHVGRjBDXHU5MDdGXHU1MTREIFZpdGVQcmVzcyBcdTdGMTNcdTVCNThcdTVCRkNcdTgxRjRcdTYzRDBcdTRFQTRcdTU0MEVcdTk3MDBcdTkxQ0RcdTU0MkZcdTYyNERcdTY2M0VcdTc5M0FcdTY2RjRcdTY1QjBcdTY1RTVcdTY3MUZcbmltcG9ydCB7IHNwYXduIH0gZnJvbSBcIm5vZGU6Y2hpbGRfcHJvY2Vzc1wiXG5pbXBvcnQgcGF0aCBmcm9tIFwibm9kZTpwYXRoXCJcbmltcG9ydCBmcyBmcm9tIFwibm9kZTpmc1wiXG5cbmZ1bmN0aW9uIGdldEdpdFRpbWVzdGFtcE1zKGZpbGVQYXRoKSB7XG4gIHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSkgPT4ge1xuICAgIGlmICghZnMuZXhpc3RzU3luYyhmaWxlUGF0aCkpIHtcbiAgICAgIHJlc29sdmUoMClcbiAgICAgIHJldHVyblxuICAgIH1cbiAgICBjb25zdCBjaGlsZCA9IHNwYXduKFxuICAgICAgXCJnaXRcIixcbiAgICAgIFtcImxvZ1wiLCBcIi0xXCIsIFwiLS1wcmV0dHk9JWF0XCIsIFwiLS1cIiwgcGF0aC5iYXNlbmFtZShmaWxlUGF0aCldLFxuICAgICAgeyBjd2Q6IHBhdGguZGlybmFtZShmaWxlUGF0aCkgfVxuICAgIClcbiAgICBsZXQgb3V0cHV0ID0gXCJcIlxuICAgIGNoaWxkLnN0ZG91dC5vbihcImRhdGFcIiwgKGQpID0+IHtcbiAgICAgIG91dHB1dCArPSBTdHJpbmcoZClcbiAgICB9KVxuICAgIGNoaWxkLm9uKFwiY2xvc2VcIiwgKCkgPT4ge1xuICAgICAgY29uc3Qgc2VjID0gTnVtYmVyLnBhcnNlSW50KG91dHB1dC50cmltKCksIDEwKVxuICAgICAgcmVzb2x2ZShzZWMgPiAwID8gc2VjICogMTAwMCA6IDApXG4gICAgfSlcbiAgICBjaGlsZC5vbihcImVycm9yXCIsICgpID0+IHJlc29sdmUoMCkpXG4gIH0pXG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnaXRMYXN0VXBkYXRlZERldlBsdWdpbihyb290KSB7XG4gIHJldHVybiB7XG4gICAgbmFtZTogXCJ0ZWFtZG9jcy1naXQtbGFzdC11cGRhdGVkLWRldlwiLFxuICAgIGNvbmZpZ3VyZVNlcnZlcihzZXJ2ZXIpIHtcbiAgICAgIHNlcnZlci5taWRkbGV3YXJlcy51c2UoYXN5bmMgKHJlcSwgcmVzLCBuZXh0KSA9PiB7XG4gICAgICAgIGlmICghcmVxLnVybD8uc3RhcnRzV2l0aChcIi9fX2xhc3RfdXBkYXRlZFwiKSkgcmV0dXJuIG5leHQoKVxuXG4gICAgICAgIGNvbnN0IHVybCA9IG5ldyBVUkwocmVxLnVybCwgXCJodHRwOi8vMTI3LjAuMC4xXCIpXG4gICAgICAgIGNvbnN0IHJlbCA9IHVybC5zZWFyY2hQYXJhbXMuZ2V0KFwicGF0aFwiKSB8fCBcIlwiXG4gICAgICAgIGlmICghcmVsIHx8IHJlbC5pbmNsdWRlcyhcIi4uXCIpIHx8IHBhdGguaXNBYnNvbHV0ZShyZWwpKSB7XG4gICAgICAgICAgcmVzLnN0YXR1c0NvZGUgPSA0MDBcbiAgICAgICAgICByZXMuZW5kKEpTT04uc3RyaW5naWZ5KHsgbGFzdFVwZGF0ZWQ6IDAgfSkpXG4gICAgICAgICAgcmV0dXJuXG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBmaWxlUGF0aCA9IHBhdGgucmVzb2x2ZShyb290LCByZWwpXG4gICAgICAgIGlmICghZmlsZVBhdGguc3RhcnRzV2l0aChwYXRoLnJlc29sdmUocm9vdCkpKSB7XG4gICAgICAgICAgcmVzLnN0YXR1c0NvZGUgPSA0MDBcbiAgICAgICAgICByZXMuZW5kKEpTT04uc3RyaW5naWZ5KHsgbGFzdFVwZGF0ZWQ6IDAgfSkpXG4gICAgICAgICAgcmV0dXJuXG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBsYXN0VXBkYXRlZCA9IGF3YWl0IGdldEdpdFRpbWVzdGFtcE1zKGZpbGVQYXRoKVxuICAgICAgICByZXMuc2V0SGVhZGVyKFwiQ29udGVudC1UeXBlXCIsIFwiYXBwbGljYXRpb24vanNvblwiKVxuICAgICAgICByZXMuc2V0SGVhZGVyKFwiQ2FjaGUtQ29udHJvbFwiLCBcIm5vLXN0b3JlXCIpXG4gICAgICAgIHJlcy5lbmQoSlNPTi5zdHJpbmdpZnkoeyBsYXN0VXBkYXRlZCB9KSlcbiAgICAgIH0pXG4gICAgfSxcbiAgfVxufVxuIiwgImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCIvVXNlcnMveHBqL0Rvd25sb2Fkcy93b3JrLzAxL1RlYW1Eb2NzLy52aXRlcHJlc3MvcGx1Z2luc1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9maWxlbmFtZSA9IFwiL1VzZXJzL3hwai9Eb3dubG9hZHMvd29yay8wMS9UZWFtRG9jcy8udml0ZXByZXNzL3BsdWdpbnMvZG9jSHRtbC5qc1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9pbXBvcnRfbWV0YV91cmwgPSBcImZpbGU6Ly8vVXNlcnMveHBqL0Rvd25sb2Fkcy93b3JrLzAxL1RlYW1Eb2NzLy52aXRlcHJlc3MvcGx1Z2lucy9kb2NIdG1sLmpzXCI7Ly8gXHU2MjhBXHU2NTg3XHU2ODYzXHU3NkVFXHU1RjU1XHU5MUNDXHU3Njg0IGh0bWwgXHU5ODc1XHU5NzYyXHU3NkY0XHU2M0E1XHU2M0QwXHU0RjlCXHU1MUZBXHU2NzY1XHVGRjBDXHU0RkE3XHU4RkI5XHU2ODBGXHU3MEI5XHU1RjAwXHU2NUY2XHU0RTBEXHU4RDcwIFZpdGVQcmVzcyBcdThERUZcdTc1MzFcbmltcG9ydCBmcyBmcm9tIFwibm9kZTpmc1wiXG5pbXBvcnQgcGF0aCBmcm9tIFwibm9kZTpwYXRoXCJcblxuY29uc3QgU0lURV9CQVNFID0gXCIvVGVhbURvY3MvXCJcblxuZnVuY3Rpb24gcmVzb2x2ZUh0bWxGaWxlKHJvb3QsIHVybCkge1xuICBjb25zdCBwYXRobmFtZSA9IGRlY29kZVVSSUNvbXBvbmVudCgodXJsIHx8IFwiXCIpLnNwbGl0KFwiP1wiKVswXSlcbiAgbGV0IHJlbCA9IHBhdGhuYW1lXG4gIGlmIChyZWwuc3RhcnRzV2l0aChTSVRFX0JBU0UpKSByZWwgPSByZWwuc2xpY2UoU0lURV9CQVNFLmxlbmd0aClcbiAgcmVsID0gcmVsLnJlcGxhY2UoL15cXC8rLywgXCJcIilcbiAgaWYgKCFyZWwuZW5kc1dpdGgoXCIuaHRtbFwiKSB8fCByZWwuaW5jbHVkZXMoXCIuLlwiKSB8fCBwYXRoLmJhc2VuYW1lKHJlbCkudG9Mb3dlckNhc2UoKS5pbmNsdWRlcyhcImNvcHlcIikpIHJldHVybiBcIlwiXG4gIGlmIChyZWwuc3RhcnRzV2l0aChcIm5vZGVfbW9kdWxlcy9cIikgfHwgcmVsLnN0YXJ0c1dpdGgoXCIudml0ZXByZXNzL1wiKSkgcmV0dXJuIFwiXCJcblxuICBjb25zdCByb290RGlyID0gcGF0aC5yZXNvbHZlKHJvb3QpXG4gIGNvbnN0IGZpbGUgPSBwYXRoLnJlc29sdmUocm9vdERpciwgcmVsKVxuICBpZiAoZmlsZSAhPT0gcm9vdERpciAmJiAhZmlsZS5zdGFydHNXaXRoKHJvb3REaXIgKyBwYXRoLnNlcCkpIHJldHVybiBcIlwiXG4gIGlmICghZnMuZXhpc3RzU3luYyhmaWxlKSB8fCAhZnMuc3RhdFN5bmMoZmlsZSkuaXNGaWxlKCkpIHJldHVybiBcIlwiXG4gIHJldHVybiBmaWxlXG59XG5cbmZ1bmN0aW9uIHNlbmRIdG1sKHJvb3QpIHtcbiAgcmV0dXJuIChyZXEsIHJlcywgbmV4dCkgPT4ge1xuICAgIGNvbnN0IGZpbGUgPSByZXNvbHZlSHRtbEZpbGUocm9vdCwgcmVxLnVybClcbiAgICBpZiAoIWZpbGUpIHJldHVybiBuZXh0KClcbiAgICByZXMuc2V0SGVhZGVyKFwiQ29udGVudC1UeXBlXCIsIFwidGV4dC9odG1sOyBjaGFyc2V0PXV0Zi04XCIpXG4gICAgZnMuY3JlYXRlUmVhZFN0cmVhbShmaWxlKS5waXBlKHJlcylcbiAgfVxufVxuXG5mdW5jdGlvbiBjb2xsZWN0SHRtbEZpbGVzKGRpciwgbGlzdCkge1xuICBpZiAoIWZzLmV4aXN0c1N5bmMoZGlyKSkgcmV0dXJuXG4gIGZvciAoY29uc3QgbmFtZSBvZiBmcy5yZWFkZGlyU3luYyhkaXIpKSB7XG4gICAgaWYgKG5hbWUgPT09IFwibm9kZV9tb2R1bGVzXCIgfHwgbmFtZSA9PT0gXCIudml0ZXByZXNzXCIgfHwgbmFtZS5zdGFydHNXaXRoKFwiLlwiKSkgY29udGludWVcbiAgICBjb25zdCBhYnMgPSBwYXRoLmpvaW4oZGlyLCBuYW1lKVxuICAgIGNvbnN0IHN0YXQgPSBmcy5zdGF0U3luYyhhYnMpXG4gICAgaWYgKHN0YXQuaXNEaXJlY3RvcnkoKSkgY29sbGVjdEh0bWxGaWxlcyhhYnMsIGxpc3QpXG4gICAgZWxzZSBpZiAobmFtZS5lbmRzV2l0aChcIi5odG1sXCIpICYmICFuYW1lLnRvTG93ZXJDYXNlKCkuaW5jbHVkZXMoXCJjb3B5XCIpKSBsaXN0LnB1c2goYWJzKVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBkb2NIdG1sUGx1Z2luKHJvb3QpIHtcbiAgbGV0IG91dERpciA9IFwiXCJcbiAgY29uc3Qgc2VydmUgPSBzZW5kSHRtbChyb290KVxuICByZXR1cm4ge1xuICAgIG5hbWU6IFwidGVhbWRvY3MtZG9jLWh0bWxcIixcbiAgICBlbmZvcmNlOiBcInByZVwiLFxuICAgIGNvbmZpZ1Jlc29sdmVkKGNvbmZpZykge1xuICAgICAgb3V0RGlyID0gY29uZmlnLmJ1aWxkLm91dERpclxuICAgIH0sXG4gICAgY29uZmlndXJlU2VydmVyKHNlcnZlcikge1xuICAgICAgc2VydmVyLm1pZGRsZXdhcmVzLnVzZShzZXJ2ZSlcbiAgICB9LFxuICAgIGNvbmZpZ3VyZVByZXZpZXdTZXJ2ZXIoc2VydmVyKSB7XG4gICAgICBzZXJ2ZXIubWlkZGxld2FyZXMudXNlKHNlcnZlKVxuICAgIH0sXG4gICAgY2xvc2VCdW5kbGUoKSB7XG4gICAgICBpZiAoIW91dERpcikgcmV0dXJuXG4gICAgICBjb25zdCBmaWxlcyA9IFtdXG4gICAgICBjb2xsZWN0SHRtbEZpbGVzKHBhdGguam9pbihyb290LCBcInByb2plY3RcIiksIGZpbGVzKVxuICAgICAgZm9yIChjb25zdCBmaWxlIG9mIGZpbGVzKSB7XG4gICAgICAgIGNvbnN0IGRlc3QgPSBwYXRoLmpvaW4ob3V0RGlyLCBwYXRoLnJlbGF0aXZlKHJvb3QsIGZpbGUpKVxuICAgICAgICBmcy5ta2RpclN5bmMocGF0aC5kaXJuYW1lKGRlc3QpLCB7IHJlY3Vyc2l2ZTogdHJ1ZSB9KVxuICAgICAgICBmcy5jb3B5RmlsZVN5bmMoZmlsZSwgZGVzdClcbiAgICAgIH1cbiAgICB9LFxuICB9XG59XG4iLCAiY29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2Rpcm5hbWUgPSBcIi9Vc2Vycy94cGovRG93bmxvYWRzL3dvcmsvMDEvVGVhbURvY3MvLnZpdGVwcmVzcy9wbHVnaW5zXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ZpbGVuYW1lID0gXCIvVXNlcnMveHBqL0Rvd25sb2Fkcy93b3JrLzAxL1RlYW1Eb2NzLy52aXRlcHJlc3MvcGx1Z2lucy9haVNlYXJjaC5qc1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9pbXBvcnRfbWV0YV91cmwgPSBcImZpbGU6Ly8vVXNlcnMveHBqL0Rvd25sb2Fkcy93b3JrLzAxL1RlYW1Eb2NzLy52aXRlcHJlc3MvcGx1Z2lucy9haVNlYXJjaC5qc1wiOy8vIFx1NUYwMFx1NTNEMVx1NjAwMSBBSSBcdTY0MUNcdTdEMjJcdUZGMUFcdTY3MERcdTUyQTFcdTdBRUZcdTY4QzBcdTdEMjJcdTY1ODdcdTY4NjNcdTVFNzZcdThDMDNcdTc1MjggRGVlcFNlZWtcdUZGMENLZXkgXHU0RTBEXHU4RkRCXHU2RDRGXHU4OUM4XHU1NjY4XG5pbXBvcnQgZnMgZnJvbSBcIm5vZGU6ZnNcIlxuaW1wb3J0IHBhdGggZnJvbSBcIm5vZGU6cGF0aFwiXG5pbXBvcnQgeyBsb2FkRW52IH0gZnJvbSBcInZpdGVcIlxuaW1wb3J0IHsgTUFURVJJQUxfTkFNRSwgUFJPSkVDVF9NQVRFUklBTF9OQU1FIH0gZnJvbSBcIi4uL2NvbnN0YW50cy5qc1wiXG5cbmNvbnN0IFNJVEVfQkFTRSA9IFwiL1RlYW1Eb2NzL1wiXG5jb25zdCBTS0lQX0RJUiA9IG5ldyBTZXQoW1wibm9kZV9tb2R1bGVzXCIsIFwiLnZpdGVwcmVzc1wiLCBcImRpc3RcIiwgXCJwdWJsaWNcIiwgXCJfZmlsZVwiXSlcbmNvbnN0IENIVU5LX1NJWkUgPSAxMjAwXG4vLyBcdTUwMTlcdTkwMDlcdTZDNjBcdTU5MjdcdTVDMEZcdUZGMUFcdTUzRUNcdTU2REVcdTVCODFcdTU5MUFcdTUyRkZcdTZGMEZcdUZGMENcdTc3MUZcdTZCNjNcdTYzMTFcdTc2RjhcdTUxNzNcdTYwMjdcdTRFQTRcdTdFRDlcdTZBMjFcdTU3OEJcbmNvbnN0IENBTkRJREFURVMgPSAxOFxuLy8gXHU1NDBDXHU0RTAwXHU3RUM0XHU5MUNDXHU3Njg0XHU4QkY0XHU2Q0Q1XHU2MzA3XHU1NDBDXHU0RTAwXHU3QzdCXHU1MjlGXHU4MEZEXHVGRjBDXHU2OEMwXHU3RDIyXHU1NDhDXHU1NkRFXHU3QjU0XHU5MEZEXHU2MzA5XHU1NDBDXHU0RTQ5XHU4QkNEXHU1OTA0XHU3NDA2XHVGRjA4XHU3RUM0XHU1MTg1XHU0RUZCXHU2MTBGXHU0RTAwXHU0RTJBXHU1NDdEXHU0RTJEXHU1MzczXHU3Qjk3XHU1NDdEXHU0RTJEXHVGRjA5XG5jb25zdCBTQU1FX1RFUk1TID0gW1xuICBbXCJcdTdDRkJcdTdFREZcdTdCQTFcdTc0MDZcIiwgXCJcdTdDRkJcdTdFREZcdThCQkVcdTdGNkVcIiwgXCJcdTU0MEVcdTUzRjBcdTdCQTFcdTc0MDZcIiwgXCJcdTU0MEVcdTUzRjBcdThCQkVcdTdGNkVcIiwgXCJcdTU0MEVcdTUzRjBcdTU3MzBcdTU3NDBcIl0sXG4gIFtcIlx1NzY3Qlx1NUY1NVwiLCBcIlx1NzY3Qlx1NTE2NVwiLCBcIlx1NzY3Qlx1OTY0NlwiXSxcbl1cbi8vIFx1OTVFRVx1NTNFNVx1OTFDQ1x1NzY4NFx1ODY1QVx1OEJDRC9cdTc1OTFcdTk1RUVcdThCQ0RcdUZGMENcdTUzRUFcdTU3MjhcdTY3RTVcdThCRTJcdTUyMDZcdThCQ0RcdTU0MEVcdTYzMDlcdTY1NzRcdThCQ0RcdTRFMjJcdTVGMDNcdUZGMENcdTRFMERcdTUxOERcdTVCRjlcdTVCNTdcdTdCMjZcdTRFMzJcdTUwNUFcdTVCNTdcdTdCMjZcdTdFQTdcdTUyMjBcdTk2NjRcbmNvbnN0IFNUT1BfV09SRFMgPSBuZXcgU2V0KFtcbiAgXCJcdTc2ODRcIixcbiAgXCJcdTU3MzBcIixcbiAgXCJcdTVGOTdcIixcbiAgXCJcdTRFODZcIixcbiAgXCJcdTc3NDBcIixcbiAgXCJcdThGQzdcIixcbiAgXCJcdTU0MTdcIixcbiAgXCJcdTU0NjJcIixcbiAgXCJcdTU0MjdcIixcbiAgXCJcdTU1NEFcIixcbiAgXCJcdTU0NDBcIixcbiAgXCJcdTRFNDhcIixcbiAgXCJcdTU2MUJcIixcbiAgXCJcdTY2MkZcIixcbiAgXCJcdTY3MDlcIixcbiAgXCJcdTZDQTFcdTY3MDlcIixcbiAgXCJcdTZDQTFcIixcbiAgXCJcdTU3MjhcIixcbiAgXCJcdTU0OENcIixcbiAgXCJcdTRFMEVcIixcbiAgXCJcdTUzQ0FcIixcbiAgXCJcdTYyMTZcIixcbiAgXCJcdTRFNUZcIixcbiAgXCJcdTVDMzFcIixcbiAgXCJcdTkwRkRcIixcbiAgXCJcdThGRDhcIixcbiAgXCJcdTUzQzhcIixcbiAgXCJcdTgwMENcIixcbiAgXCJcdTRGNDZcIixcbiAgXCJcdTVFNzZcdTRFMTRcIixcbiAgXCJcdTRFRTVcdTUzQ0FcIixcbiAgXCJcdThGRDlcdTRFMkFcIixcbiAgXCJcdTkwQTNcdTRFMkFcIixcbiAgXCJcdThGRDlcdTRFOUJcIixcbiAgXCJcdTkwQTNcdTRFOUJcIixcbiAgXCJcdTVCODNcIixcbiAgXCJcdTRFRDZcIixcbiAgXCJcdTU5NzlcIixcbiAgXCJcdTYyMTFcIixcbiAgXCJcdTYyMTFcdTRFRUNcIixcbiAgXCJcdTRGNjBcIixcbiAgXCJcdTRGNjBcdTRFRUNcIixcbiAgXCJcdTU0QjFcIixcbiAgXCJcdThCRjdcdTk1RUVcIixcbiAgXCJcdThCRjdcIixcbiAgXCJcdTVFMkVcdTYyMTFcIixcbiAgXCJcdTlFQkJcdTcwRTZcIixcbiAgXCJcdTYwRjNcIixcbiAgXCJcdTYwRjNcdTg5ODFcIixcbiAgXCJcdTc3RTVcdTkwNTNcIixcbiAgXCJcdTRFMDBcdTRFMEJcIixcbiAgXCJcdTRFMDBcdTRFOUJcIixcbiAgXCJcdTY2MkZcdTU0MjZcIixcbiAgXCJcdTY2MkZcdTRFMERcdTY2MkZcIixcbiAgXCJcdTY3MDlcdTZDQTFcdTY3MDlcIixcbiAgXCJcdTRFQzBcdTRFNDhcIixcbiAgXCJcdTU0RUFcdTRFOUJcIixcbiAgXCJcdTU0RUFcdTRFMkFcIixcbiAgXCJcdTU0RUFcdTkxQ0NcIixcbiAgXCJcdTU0RUFcIixcbiAgXCJcdTYwMEVcdTRFNDhcIixcbiAgXCJcdTYwMEVcdTY4MzdcIixcbiAgXCJcdTYwMEVcdTRFNDhcdTY4MzdcIixcbiAgXCJcdTU5ODJcdTRGNTVcIixcbiAgXCJcdTRFM0FcdTRFQzBcdTRFNDhcIixcbiAgXCJcdTRFM0FcdTU1NjVcIixcbiAgXCJcdTU5MUFcdTVDMTFcIixcbiAgXCJcdTUxRTBcIixcbiAgXCJcdTUxRTBcdTRFMkFcIixcbiAgLy8gXHU3NTkxXHU5NUVFXHU1MkE4XHU4QkNEXHVGRjFBXHU3NTI4XHU2MjM3XHU5NUVFXHU3Njg0XHU2NjJGXHUzMDBDXHU2NzA5XHU2Q0ExXHU2NzA5XHU4RkQ5XHU0RTJBXHU1MjlGXHU4MEZEXHUzMDBEXHVGRjBDXHU0RTBEXHU2NjJGXHU5NUVFXHUzMDBDXHU2NTJGXHU2MzAxXHUzMDBEXHU4RkQ5XHU0RTI0XHU0RTJBXHU1QjU3XG4gIFwiXHU2NTJGXHU2MzAxXCIsXG4gIFwiXHU1M0VGXHU0RUU1XCIsXG4gIFwiXHU4MEZEXCIsXG4gIFwiXHU4MEZEXHU1OTFGXCIsXG4gIFwiXHU0RjFBXCIsXG4gIFwiXHU5NzAwXHU4OTgxXCIsXG4gIFwiXHU4OTgxXHU0RTBEXHU4OTgxXCIsXG4gIFwiXHU1MTQxXHU4QkI4XCIsXG4gIFwiXHU1QjU4XHU1NzI4XCIsXG4gIFwiXHU1MTc3XHU1OTA3XCIsXG5dKVxuXG5jb25zdCBTRUdNRU5URVIgPSAoKCkgPT4ge1xuICB0cnkge1xuICAgIHJldHVybiBuZXcgSW50bC5TZWdtZW50ZXIoXCJ6aFwiLCB7IGdyYW51bGFyaXR5OiBcIndvcmRcIiB9KVxuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gbnVsbFxuICB9XG59KSgpXG5cbmNvbnN0IFRFUk1fR1JPVVAgPSBuZXcgTWFwKClcbmZvciAoY29uc3QgZ3JvdXAgb2YgU0FNRV9URVJNUykgZm9yIChjb25zdCB0ZXJtIG9mIGdyb3VwKSBURVJNX0dST1VQLnNldCh0ZXJtLCBncm91cClcblxuZnVuY3Rpb24gaXNDamsodG9rZW4pIHtcbiAgcmV0dXJuIC9bXFx1MzQwMC1cXHU5ZmZmXS8udGVzdCh0b2tlbilcbn1cblxuY29uc3QgU0lOR0xFX0NKSyA9IC9eW1xcdTM0MDAtXFx1OWZmZl0kL1xuXG5leHBvcnQgZnVuY3Rpb24gdG9rZW5pemUodGV4dCkge1xuICBjb25zdCBzb3VyY2UgPSBTdHJpbmcodGV4dCB8fCBcIlwiKS50b0xvd2VyQ2FzZSgpXG4gIGlmICghc291cmNlKSByZXR1cm4gW11cbiAgY29uc3Qgd29yZHMgPSBbXVxuICBpZiAoU0VHTUVOVEVSKSB7XG4gICAgZm9yIChjb25zdCBwYXJ0IG9mIFNFR01FTlRFUi5zZWdtZW50KHNvdXJjZSkpIHtcbiAgICAgIGlmICghcGFydC5pc1dvcmRMaWtlKSBjb250aW51ZVxuICAgICAgY29uc3QgdG9rZW4gPSBwYXJ0LnNlZ21lbnQudHJpbSgpXG4gICAgICBpZiAoIXRva2VuKSBjb250aW51ZVxuICAgICAgLy8gXHU4MkYxXHU2NTg3L1x1NjU3MFx1NUI1N1x1ODFGM1x1NUMxMVx1ODk4MSAyIFx1NEUyQVx1NUI1N1x1N0IyNlx1RkYwQ1x1NTM1NVx1NEUyQVx1NkM0OVx1NUI1N1x1NEZERFx1NzU1OVx1RkYwOFwiXHU0RTk1XCJcdThGRDlcdTdDN0JcdTUzNTVcdTVCNTdcdThCQ0RcdTY3MDlcdTYxMEZcdTRFNDlcdUZGMDlcbiAgICAgIGlmICghaXNDamsodG9rZW4pICYmIHRva2VuLmxlbmd0aCA8IDIpIGNvbnRpbnVlXG4gICAgICB3b3Jkcy5wdXNoKHRva2VuKVxuICAgIH1cbiAgICByZXR1cm4gd2l0aENoYXJQYWlycyh3b3JkcylcbiAgfVxuICAvLyBcdTUxNUNcdTVFOTVcdUZGMUFcdTZDQTFcdTY3MDlcdTUyMDZcdThCQ0RcdTU2NjhcdTVDMzFcdTc1MjhcdTRFOENcdTUxNDNcdTdFQzRcbiAgY29uc3QgY29tcGFjdCA9IHNvdXJjZS5yZXBsYWNlKC9cXHMrL2csIFwiXCIpXG4gIGNvbnN0IHRva2VucyA9IFtdXG4gIGZvciAobGV0IGkgPSAwOyBpIDwgY29tcGFjdC5sZW5ndGggLSAxOyBpKyspIHRva2Vucy5wdXNoKGNvbXBhY3Quc2xpY2UoaSwgaSArIDIpKVxuICByZXR1cm4gdG9rZW5zXG59XG5cbmZ1bmN0aW9uIHdhbGtNYXJrZG93bihkaXIsIGxpc3QgPSBbXSkge1xuICBsZXQgbmFtZXMgPSBbXVxuICB0cnkge1xuICAgIG5hbWVzID0gZnMucmVhZGRpclN5bmMoZGlyKVxuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gbGlzdFxuICB9XG4gIGZvciAoY29uc3QgbmFtZSBvZiBuYW1lcykge1xuICAgIGlmIChTS0lQX0RJUi5oYXMobmFtZSkgfHwgbmFtZS5zdGFydHNXaXRoKFwiLlwiKSkgY29udGludWVcbiAgICBjb25zdCBmdWxsID0gcGF0aC5qb2luKGRpciwgbmFtZSlcbiAgICBsZXQgc3RhdFxuICAgIHRyeSB7XG4gICAgICBzdGF0ID0gZnMuc3RhdFN5bmMoZnVsbClcbiAgICB9IGNhdGNoIHtcbiAgICAgIGNvbnRpbnVlXG4gICAgfVxuICAgIGlmIChzdGF0LmlzRGlyZWN0b3J5KCkpIHdhbGtNYXJrZG93bihmdWxsLCBsaXN0KVxuICAgIGVsc2UgaWYgKG5hbWUuZW5kc1dpdGgoXCIubWRcIikpIHtcbiAgICAgIC8vIFx1OTg3OVx1NzZFRVx1NjU4N1x1Njg2M1x1OTFDQ1x1NzY4NFx1NkU5MFx1NzgwMVx1OTg3NVx1NEUwRFx1OEZEQiBBSSBcdTY0MUNcdTdEMjJcdUZGMUJcdTY1ODdcdTY4NjNcdThENDRcdTY1OTlcdTMwMDFcdTU0MDRcdTk4NzlcdTc2RUVcdTMwMENcdTUxNzZcdTVCODNcdThENDRcdTY1OTlcdTMwMERcdTc2ODRcdTk4ODRcdTg5QzhcdTk4NzVcdTg5ODFcdThGREJcbiAgICAgIGNvbnN0IGluTWF0ZXJpYWwgPSBmdWxsLnNwbGl0KHBhdGguc2VwKS5pbmNsdWRlcyhNQVRFUklBTF9OQU1FKVxuICAgICAgaWYgKG5hbWUuZW5kc1dpdGgoXCIuc291cmNlLm1kXCIpICYmICFpbk1hdGVyaWFsICYmICFpc1Byb2plY3RNYXRlcmlhbFNvdXJjZShmdWxsKSkgY29udGludWVcbiAgICAgIGxpc3QucHVzaChmdWxsKVxuICAgIH1cbiAgfVxuICByZXR1cm4gbGlzdFxufVxuXG5mdW5jdGlvbiBpc1Byb2plY3RNYXRlcmlhbFNvdXJjZShmdWxsKSB7XG4gIGNvbnN0IHBhcnRzID0gZnVsbC5zcGxpdChwYXRoLnNlcClcbiAgY29uc3QgYXQgPSBwYXJ0cy5pbmRleE9mKFwiXHU1NDA0XHU5ODc5XHU3NkVFXHU0RUQzXHU1RTkzXCIpXG4gIHJldHVybiBhdCA+PSAwICYmIHBhcnRzW2F0ICsgMl0gPT09IFBST0pFQ1RfTUFURVJJQUxfTkFNRVxufVxuXG5mdW5jdGlvbiB0b1VybChyb290LCBmaWxlKSB7XG4gIGxldCByZWwgPSBwYXRoLnJlbGF0aXZlKHJvb3QsIGZpbGUpLnNwbGl0KHBhdGguc2VwKS5qb2luKFwiL1wiKVxuICByZWwgPSByZWwucmVwbGFjZSgvXFwubWQkLywgXCJcIilcbiAgaWYgKHJlbCA9PT0gXCJpbmRleFwiKSByZWwgPSBcIlwiXG4gIGVsc2UgaWYgKHJlbC5lbmRzV2l0aChcIi9pbmRleFwiKSkgcmVsID0gcmVsLnNsaWNlKDAsIC1cImluZGV4XCIubGVuZ3RoKVxuICByZXR1cm4gU0lURV9CQVNFICsgcmVsXG59XG5cbmZ1bmN0aW9uIGRpc3BsYXlSZWwocmVsKSB7XG4gIHJldHVybiByZWwucmVwbGFjZSgvXFwuc291cmNlXFwubWQkL2ksIFwiXCIpLnJlcGxhY2UoL1xcLm1kJC9pLCBcIlwiKVxufVxuXG5mdW5jdGlvbiBidWlsZENydW1icyhyZWwpIHtcbiAgY29uc3QgcGFydHMgPSBkaXNwbGF5UmVsKHJlbCkuc3BsaXQoXCIvXCIpXG4gIGlmIChwYXJ0c1twYXJ0cy5sZW5ndGggLSAxXSA9PT0gXCJpbmRleFwiKSBwYXJ0cy5wb3AoKVxuICBjb25zdCBza2lwID0gbmV3IFNldChbXCJwcm9qZWN0XCIsIFwiXHU1NDA0XHU5ODc5XHU3NkVFXHU0RUQzXHU1RTkzXCIsIFwiXHU1MjREXHU3QUVGXHU0RUQzXHU1RTkzXHU2NTg3XHU2ODYzXCJdKVxuICByZXR1cm4gcGFydHMuZmlsdGVyKChwYXJ0KSA9PiBwYXJ0ICYmICFza2lwLmhhcyhwYXJ0KSlcbn1cblxuZnVuY3Rpb24gc3RyaXBGcm9udG1hdHRlcih0ZXh0KSB7XG4gIGlmICghdGV4dC5zdGFydHNXaXRoKFwiLS0tXCIpKSByZXR1cm4gdGV4dFxuICBjb25zdCBlbmQgPSB0ZXh0LmluZGV4T2YoXCJcXG4tLS1cIiwgMylcbiAgaWYgKGVuZCA9PT0gLTEpIHJldHVybiB0ZXh0XG4gIHJldHVybiB0ZXh0LnNsaWNlKGVuZCArIDQpXG59XG5cbmZ1bmN0aW9uIHNwbGl0U2VjdGlvbnModGV4dCkge1xuICBjb25zdCBwYXJ0cyA9IFtdXG4gIGxldCBidWYgPSBbXVxuICBsZXQgaW5GZW5jZSA9IGZhbHNlXG4gIGZvciAoY29uc3QgbGluZSBvZiB0ZXh0LnNwbGl0KFwiXFxuXCIpKSB7XG4gICAgaWYgKGxpbmUuc3RhcnRzV2l0aChcImBgYFwiKSkgaW5GZW5jZSA9ICFpbkZlbmNlXG4gICAgaWYgKCFpbkZlbmNlICYmIC9eI3sxLDZ9XFxzLy50ZXN0KGxpbmUpICYmIGJ1Zi5zb21lKChpdGVtKSA9PiBpdGVtLnRyaW0oKSkpIHtcbiAgICAgIHBhcnRzLnB1c2goYnVmLmpvaW4oXCJcXG5cIikpXG4gICAgICBidWYgPSBbXVxuICAgIH1cbiAgICBidWYucHVzaChsaW5lKVxuICB9XG4gIGlmIChidWYubGVuZ3RoKSBwYXJ0cy5wdXNoKGJ1Zi5qb2luKFwiXFxuXCIpKVxuICByZXR1cm4gcGFydHNcbn1cblxuZnVuY3Rpb24gYnVpbGRDaHVua3Mocm9vdCkge1xuICBjb25zdCBjaHVua3MgPSBbXVxuICBmb3IgKGNvbnN0IGZpbGUgb2Ygd2Fsa01hcmtkb3duKHJvb3QpKSB7XG4gICAgbGV0IHJhdyA9IFwiXCJcbiAgICB0cnkge1xuICAgICAgcmF3ID0gZnMucmVhZEZpbGVTeW5jKGZpbGUsIFwidXRmOFwiKVxuICAgIH0gY2F0Y2gge1xuICAgICAgY29udGludWVcbiAgICB9XG4gICAgY29uc3QgdXJsID0gdG9Vcmwocm9vdCwgZmlsZSlcbiAgICBjb25zdCByZWwgPSBwYXRoLnJlbGF0aXZlKHJvb3QsIGZpbGUpLnNwbGl0KHBhdGguc2VwKS5qb2luKFwiL1wiKVxuICAgIGNvbnN0IHdoZXJlID0gZGlzcGxheVJlbChyZWwpLnJlcGxhY2VBbGwoXCIvXCIsIFwiIC8gXCIpXG4gICAgY29uc3QgY3J1bWJzID0gYnVpbGRDcnVtYnMocmVsKVxuICAgIGNvbnN0IGZhbGxiYWNrVGl0bGUgPSBwYXRoLmJhc2VuYW1lKHJlbCkucmVwbGFjZSgvXFwuc291cmNlXFwubWQkL2ksIFwiXCIpLnJlcGxhY2UoL1xcLm1kJC9pLCBcIlwiKVxuICAgIGZvciAoY29uc3QgcGFydCBvZiBzcGxpdFNlY3Rpb25zKHN0cmlwRnJvbnRtYXR0ZXIocmF3KSkpIHtcbiAgICAgIGNvbnN0IHRleHQgPSBwYXJ0LnRyaW0oKVxuICAgICAgaWYgKHRleHQubGVuZ3RoIDwgMjApIGNvbnRpbnVlXG4gICAgICBjb25zdCBoZWFkaW5nID0gKHRleHQubWF0Y2goL14jezEsNn1cXHMrKC4rKSQvbSkgfHwgW10pWzFdXG4gICAgICBjb25zdCB0aXRsZSA9IChoZWFkaW5nIHx8IGZhbGxiYWNrVGl0bGUpLnRyaW0oKVxuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0ZXh0Lmxlbmd0aDsgaSArPSBDSFVOS19TSVpFKSB7XG4gICAgICAgIGNodW5rcy5wdXNoKHtcbiAgICAgICAgICB0aXRsZSxcbiAgICAgICAgICB1cmwsXG4gICAgICAgICAgd2hlcmUsXG4gICAgICAgICAgY3J1bWJzLFxuICAgICAgICAgIHRleHQ6IHRleHQuc2xpY2UoaSwgaSArIENIVU5LX1NJWkUpLFxuICAgICAgICB9KVxuICAgICAgfVxuICAgIH1cbiAgfVxuICByZXR1cm4gY2h1bmtzXG59XG5cbmZ1bmN0aW9uIGNvdW50VGVybXModG9rZW5zKSB7XG4gIGNvbnN0IG1hcCA9IG5ldyBNYXAoKVxuICBmb3IgKGNvbnN0IHRva2VuIG9mIHRva2VucykgbWFwLnNldCh0b2tlbiwgKG1hcC5nZXQodG9rZW4pIHx8IDApICsgMSlcbiAgcmV0dXJuIG1hcFxufVxuXG4vLyBcdTVCNTdcdTZCQjVcdTY3NDNcdTkxQ0RcdUZGMUFcdTY4MDdcdTk4OThcdTY3MDBcdTUzRUZcdTRGRTFcdUZGMENcdThERUZcdTVGODRcdTZCMjFcdTRFNEJcdUZGMENcdTZCNjNcdTY1ODdcdTUxOERcdTZCMjFcbmNvbnN0IFdfVElUTEUgPSAzXG5jb25zdCBXX1dIRVJFID0gMS41XG5jb25zdCBXX0JPRFkgPSAxXG5jb25zdCBLMSA9IDEuMlxuY29uc3QgQiA9IDAuNzVcblxubGV0IGluZGV4Q2FjaGUgPSB7IGJ1aWx0QXQ6IDAsIGluZGV4OiBudWxsIH1cblxuZnVuY3Rpb24gbmV3ZXN0TXRpbWUocm9vdCkge1xuICBsZXQgbmV3ZXN0ID0gMFxuICBmb3IgKGNvbnN0IGZpbGUgb2Ygd2Fsa01hcmtkb3duKHJvb3QpKSB7XG4gICAgdHJ5IHtcbiAgICAgIG5ld2VzdCA9IE1hdGgubWF4KG5ld2VzdCwgZnMuc3RhdFN5bmMoZmlsZSkubXRpbWVNcylcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFx1NjU4N1x1NEVGNlx1NTIxQVx1NTk3RFx1ODhBQlx1NTIyMFx1NjM4OVx1RkYwQ1x1NUZGRFx1NzU2NVxuICAgIH1cbiAgfVxuICByZXR1cm4gbmV3ZXN0XG59XG5cbi8vIFx1NUVGQVx1N0QyMlx1NUYxNVx1RkYxQVx1NTIwNlx1OEJDRCArIFx1OEJDRFx1OTg5MSArIFx1NjU4N1x1Njg2M1x1OTg5MVx1NzM4N1x1MzAwMlx1NjU4N1x1Njg2M1x1NTNEOFx1NTJBOFx1NTQwRVx1ODFFQVx1NTJBOFx1OTFDRFx1NUVGQVx1RkYwQ1x1NUYwMFx1NTNEMVx1NjVGNlx1NEUwRFx1OTFDRFx1NTQyRlx1NEU1Rlx1ODBGRFx1NzUxRlx1NjU0OFxuZXhwb3J0IGZ1bmN0aW9uIGdldEluZGV4KHJvb3QpIHtcbiAgY29uc3QgbmV3ZXN0ID0gbmV3ZXN0TXRpbWUocm9vdClcbiAgaWYgKGluZGV4Q2FjaGUuaW5kZXggJiYgbmV3ZXN0IDw9IGluZGV4Q2FjaGUuYnVpbHRBdCkgcmV0dXJuIGluZGV4Q2FjaGUuaW5kZXhcblxuICBjb25zdCBjaHVua3MgPSBbXVxuICBmb3IgKGNvbnN0IGNodW5rIG9mIGJ1aWxkQ2h1bmtzKHJvb3QpKSB7XG4gICAgY29uc3QgdGl0bGVUZXJtcyA9IGNvdW50VGVybXModG9rZW5pemUoY2h1bmsudGl0bGUpKVxuICAgIGNvbnN0IHdoZXJlVGVybXMgPSBjb3VudFRlcm1zKHRva2VuaXplKGNodW5rLndoZXJlKSlcbiAgICBjb25zdCBib2R5VGVybXMgPSBjb3VudFRlcm1zKHRva2VuaXplKGNodW5rLnRleHQpKVxuICAgIGNvbnN0IGxlbmd0aCA9IFdfVElUTEUgKiBzdW1Db3VudHModGl0bGVUZXJtcykgKyBXX1dIRVJFICogc3VtQ291bnRzKHdoZXJlVGVybXMpICsgV19CT0RZICogc3VtQ291bnRzKGJvZHlUZXJtcylcbiAgICBjaHVua3MucHVzaCh7IC4uLmNodW5rLCB0aXRsZVRlcm1zLCB3aGVyZVRlcm1zLCBib2R5VGVybXMsIGxlbmd0aCB9KVxuICB9XG5cbiAgY29uc3QgZGYgPSBuZXcgTWFwKClcbiAgZm9yIChjb25zdCBjaHVuayBvZiBjaHVua3MpIHtcbiAgICBjb25zdCBzZWVuID0gbmV3IFNldChbLi4uY2h1bmsudGl0bGVUZXJtcy5rZXlzKCksIC4uLmNodW5rLndoZXJlVGVybXMua2V5cygpLCAuLi5jaHVuay5ib2R5VGVybXMua2V5cygpXSlcbiAgICBmb3IgKGNvbnN0IHRlcm0gb2Ygc2VlbikgZGYuc2V0KHRlcm0sIChkZi5nZXQodGVybSkgfHwgMCkgKyAxKVxuICB9XG5cbiAgY29uc3QgbiA9IGNodW5rcy5sZW5ndGggfHwgMVxuICBjb25zdCBhdmdMZW5ndGggPSBjaHVua3MucmVkdWNlKChzdW0sIGNodW5rKSA9PiBzdW0gKyBjaHVuay5sZW5ndGgsIDApIC8gbiB8fCAxXG4gIGNvbnN0IGlkZiA9IG5ldyBNYXAoKVxuICBmb3IgKGNvbnN0IFt0ZXJtLCBmcmVxXSBvZiBkZikgaWRmLnNldCh0ZXJtLCBNYXRoLmxvZygxICsgKG4gLSBmcmVxICsgMC41KSAvIChmcmVxICsgMC41KSkpXG5cbiAgaW5kZXhDYWNoZSA9IHsgYnVpbHRBdDogbmV3ZXN0LCBpbmRleDogeyBjaHVua3MsIGlkZiwgYXZnTGVuZ3RoIH0gfVxuICByZXR1cm4gaW5kZXhDYWNoZS5pbmRleFxufVxuXG5mdW5jdGlvbiBzdW1Db3VudHMobWFwKSB7XG4gIGxldCB0b3RhbCA9IDBcbiAgZm9yIChjb25zdCB2YWx1ZSBvZiBtYXAudmFsdWVzKCkpIHRvdGFsICs9IHZhbHVlXG4gIHJldHVybiB0b3RhbFxufVxuXG5mdW5jdGlvbiB0ZXJtU2NvcmUodGVybSwgY2h1bmssIGluZGV4KSB7XG4gIGNvbnN0IHdlaWdodCA9XG4gICAgV19USVRMRSAqIChjaHVuay50aXRsZVRlcm1zLmdldCh0ZXJtKSB8fCAwKSArXG4gICAgV19XSEVSRSAqIChjaHVuay53aGVyZVRlcm1zLmdldCh0ZXJtKSB8fCAwKSArXG4gICAgV19CT0RZICogKGNodW5rLmJvZHlUZXJtcy5nZXQodGVybSkgfHwgMClcbiAgaWYgKCF3ZWlnaHQpIHJldHVybiAwXG4gIGNvbnN0IGlkZiA9IGluZGV4LmlkZi5nZXQodGVybSkgfHwgTWF0aC5sb2coMSArIChpbmRleC5jaHVua3MubGVuZ3RoICsgMC41KSAvIDAuNSlcbiAgY29uc3Qgbm9ybSA9IEsxICogKDEgLSBCICsgKEIgKiBjaHVuay5sZW5ndGgpIC8gaW5kZXguYXZnTGVuZ3RoKVxuICByZXR1cm4gKGlkZiAqIHdlaWdodCAqIChLMSArIDEpKSAvICh3ZWlnaHQgKyBub3JtKVxufVxuXG4vLyBcdTUyMDZcdThCQ0RcdTU2NjhcdTVCRjlcdTMwMENcdTVGQUVcdTRGRTEgLyBcdTVCOUFcdTY1RjYgLyBcdTdFRDFcdTVCOUFcdTMwMERcdThGRDlcdTdDN0JcdTdFQzRcdTU0MDhcdThCQ0RcdTRGMUFcdTYyQzZcdTYyMTBcdTUzNTVcdTVCNTdcdUZGMENcdTUzNTVcdTVCNTdcdTY1ODdcdTY4NjNcdTk4OTFcdTczODdcdTlBRDhcdTMwMDFcdTUxRTBcdTRFNEVcdTZDQTFcdTY3MDlcdTUzM0FcdTUyMDZcdTVFQTZcdTMwMDJcbi8vIFx1NjI4QVx1OEZERVx1N0VFRFx1NTM1NVx1NUI1N1x1ODg2NVx1NjIxMFx1NEU4Q1x1NTE0M1x1N0VDNFx1NEUwMFx1OEQ3N1x1NTE2NVx1N0QyMlx1NUYxNVx1RkYxQVx1NTM1NVx1NUI1N1x1OTc2MCBJREYgXHU4MUVBXHU3MTM2XHU5NjREXHU1MjMwXHU4RkQxXHU0RTRFXHU2NUUwXHU2NzQzXHU5MUNEXHVGRjBDXHU0RThDXHU1MTQzXHU3RUM0XHU4RDFGXHU4RDIzXHU3Q0JFXHU1RUE2XHUzMDAyXG5mdW5jdGlvbiB3aXRoQ2hhclBhaXJzKHdvcmRzKSB7XG4gIGNvbnN0IHRva2VucyA9IFtdXG4gIGxldCBydW4gPSBbXVxuICBjb25zdCBmbHVzaCA9ICgpID0+IHtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHJ1bi5sZW5ndGggLSAxOyBpKyspIHRva2Vucy5wdXNoKHJ1bltpXSArIHJ1bltpICsgMV0pXG4gICAgcnVuID0gW11cbiAgfVxuICBmb3IgKGNvbnN0IHdvcmQgb2Ygd29yZHMpIHtcbiAgICB0b2tlbnMucHVzaCh3b3JkKVxuICAgIGlmIChTSU5HTEVfQ0pLLnRlc3Qod29yZCkpIHJ1bi5wdXNoKHdvcmQpXG4gICAgZWxzZSBmbHVzaCgpXG4gIH1cbiAgZmx1c2goKVxuICByZXR1cm4gdG9rZW5zXG59XG5cbi8vIFx1NjdFNVx1OEJFMlx1NjJDNlx1NjIxMFx1MzAwQ1x1Njk4Mlx1NUZGNVx1MzAwRFx1RkYxQVx1NTQwQ1x1NEU0OVx1OEJDRFx1NjI5OFx1NTNFMFx1NjIxMFx1NEUwMFx1NEUyQVx1Njk4Mlx1NUZGNVx1RkYwQ1x1N0VDNFx1NTE4NVx1NEVGQlx1NjEwRlx1NEUwMFx1NEUyQVx1OEJDRFx1NTQ3RFx1NEUyRFx1OTBGRFx1N0I5N1x1OEZEOVx1NEUyQVx1Njk4Mlx1NUZGNVx1NTQ3RFx1NEUyRFxuZnVuY3Rpb24gcXVlcnlUb2tlbnModGV4dCkge1xuICBjb25zdCB3b3JkcyA9IFtdXG4gIGNvbnN0IHNvdXJjZSA9IFN0cmluZyh0ZXh0IHx8IFwiXCIpLnRvTG93ZXJDYXNlKClcbiAgaWYgKFNFR01FTlRFUikge1xuICAgIGZvciAoY29uc3QgcGFydCBvZiBTRUdNRU5URVIuc2VnbWVudChzb3VyY2UpKSB7XG4gICAgICBpZiAoIXBhcnQuaXNXb3JkTGlrZSkgY29udGludWVcbiAgICAgIGNvbnN0IHRva2VuID0gcGFydC5zZWdtZW50LnRyaW0oKVxuICAgICAgaWYgKCF0b2tlbiB8fCBTVE9QX1dPUkRTLmhhcyh0b2tlbikpIGNvbnRpbnVlXG4gICAgICBpZiAoIWlzQ2prKHRva2VuKSAmJiB0b2tlbi5sZW5ndGggPCAyKSBjb250aW51ZVxuICAgICAgd29yZHMucHVzaCh0b2tlbilcbiAgICB9XG4gIH0gZWxzZSB7XG4gICAgcmV0dXJuIHRva2VuaXplKHRleHQpLmZpbHRlcigodG9rZW4pID0+ICFTVE9QX1dPUkRTLmhhcyh0b2tlbikpXG4gIH1cbiAgY29uc3QgdG9rZW5zID0gd2l0aENoYXJQYWlycyh3b3JkcylcbiAgY29uc3QgaGFzV29yZCA9IHRva2Vucy5zb21lKCh0b2tlbikgPT4gdG9rZW4ubGVuZ3RoID4gMSB8fCAhaXNDamsodG9rZW4pKVxuICAvLyBcdTY3MDlcdTY1NzRcdThCQ0RcdTY1RjZcdTVDMzFcdTRFMERcdTg5ODFcdTUzNTVcdTVCNTdcdTRFODZcdUZGMUFcdTMwMENcdTVCOUEgLyBcdTY1RjYgLyBcdTVGQUUgLyBcdTRGRTFcdTMwMERcdThGRDlcdTdDN0JcdTUzNTVcdTVCNTdcdTUzRUFcdTRGMUFcdTYyOEFcdTRFMERcdTc2RjhcdTUxNzNcdTc2ODRcdTcyNDdcdTZCQjVcdTk4NzZcdTRFMEFcdTY3NjVcbiAgcmV0dXJuIHRva2Vucy5maWx0ZXIoKHRva2VuKSA9PiAhKGhhc1dvcmQgJiYgU0lOR0xFX0NKSy50ZXN0KHRva2VuKSkpXG59XG5cbmV4cG9ydCBmdW5jdGlvbiB0b0NvbmNlcHRzKHF1ZXJ5KSB7XG4gIGNvbnN0IGNvbmNlcHRzID0gW11cbiAgY29uc3Qgc2VlblRlcm1zID0gbmV3IFNldCgpXG4gIGNvbnN0IHVzZWRHcm91cHMgPSBuZXcgU2V0KClcbiAgZm9yIChjb25zdCB0b2tlbiBvZiBxdWVyeVRva2VucyhxdWVyeSkpIHtcbiAgICBjb25zdCBncm91cCA9IFRFUk1fR1JPVVAuZ2V0KHRva2VuKVxuICAgIGlmIChncm91cCkge1xuICAgICAgaWYgKHVzZWRHcm91cHMuaGFzKGdyb3VwKSkgY29udGludWVcbiAgICAgIHVzZWRHcm91cHMuYWRkKGdyb3VwKVxuICAgICAgZm9yIChjb25zdCB0ZXJtIG9mIGdyb3VwKSBzZWVuVGVybXMuYWRkKHRlcm0pXG4gICAgICBjb25jZXB0cy5wdXNoKHsgdGVybXM6IGdyb3VwLCBzeW5vbnltOiB0cnVlIH0pXG4gICAgICBjb250aW51ZVxuICAgIH1cbiAgICBpZiAoc2VlblRlcm1zLmhhcyh0b2tlbikpIGNvbnRpbnVlXG4gICAgc2VlblRlcm1zLmFkZCh0b2tlbilcbiAgICBjb25jZXB0cy5wdXNoKHsgdGVybXM6IFt0b2tlbl0sIHN5bm9ueW06IGZhbHNlIH0pXG4gIH1cbiAgcmV0dXJuIGNvbmNlcHRzXG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzY29yZUNodW5rKGNvbmNlcHRzLCBjaHVuaywgaW5kZXgpIHtcbiAgaWYgKCFjb25jZXB0cy5sZW5ndGgpIHJldHVybiB7IHNjb3JlOiAwLCBjb3ZlcmVkOiAwIH1cbiAgbGV0IHNjb3JlID0gMFxuICBsZXQgY292ZXJlZCA9IDBcbiAgZm9yIChjb25zdCBjb25jZXB0IG9mIGNvbmNlcHRzKSB7XG4gICAgbGV0IGJlc3QgPSAwXG4gICAgZm9yIChjb25zdCB0ZXJtIG9mIGNvbmNlcHQudGVybXMpIHtcbiAgICAgIGNvbnN0IHZhbHVlID0gdGVybVNjb3JlKHRlcm0sIGNodW5rLCBpbmRleClcbiAgICAgIGlmICh2YWx1ZSA+IGJlc3QpIGJlc3QgPSB2YWx1ZVxuICAgIH1cbiAgICBpZiAoYmVzdCA+IDApIGNvdmVyZWQgKz0gMVxuICAgIHNjb3JlICs9IGJlc3RcbiAgfVxuICBjb25zdCBjb3ZlcmFnZSA9IGNvdmVyZWQgLyBjb25jZXB0cy5sZW5ndGhcbiAgLy8gXHU1NDdEXHU0RTJEXHU2OTgyXHU1RkY1XHU4RDhBXHU1OTFBXHU4RDhBXHU1M0VGXHU0RkUxXHVGRjFBXHU1M0VBXHU1NDdEXHU0RTJEXHU0RTAwXHU0RTJBXHU4QkNEXHU3Njg0XHU3MjQ3XHU2QkI1XHU0RTBEXHU4QkU1XHU1MzhCXHU4RkM3XHU1NDdEXHU0RTJEXHU1MTY4XHU5MEU4XHU1MTczXHU5NTJFXHU4QkNEXHU3Njg0XHU3MjQ3XHU2QkI1XG4gIHNjb3JlICo9IDEgKyAwLjggKiBjb3ZlcmFnZVxuICBpZiAoY292ZXJlZCA9PT0gY29uY2VwdHMubGVuZ3RoKSBzY29yZSAqPSAxLjI1XG5cbiAgLy8gXHU2QkNGXHU0RTJBXHU2OTgyXHU1RkY1XHU5MEZEXHU4NDNEXHU1NzI4XHU2ODA3XHU5ODk4XHU5MUNDXHVGRjBDXHU1N0ZBXHU2NzJDXHU1QzMxXHU2NjJGXHU4RkQ5XHU0RTAwXHU4MjgyXG4gIGxldCBpblRpdGxlID0gMFxuICBsZXQgbWlzc2luZyA9IDBcbiAgZm9yIChjb25zdCBjb25jZXB0IG9mIGNvbmNlcHRzKSB7XG4gICAgaWYgKGNvbmNlcHQudGVybXMuc29tZSgodGVybSkgPT4gY2h1bmsudGl0bGVUZXJtcy5oYXModGVybSkpKSBpblRpdGxlICs9IDFcbiAgICBlbHNlIG1pc3NpbmcgKz0gMVxuICB9XG4gIGlmICghbWlzc2luZykgc2NvcmUgKj0gMS4zNVxuICBlbHNlIHNjb3JlICo9IDEgKyAwLjE1ICogKGluVGl0bGUgLyBjb25jZXB0cy5sZW5ndGgpXG4gIHJldHVybiB7IHNjb3JlLCBjb3ZlcmVkIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJhbmtDaHVua3MocXVlcnksIGluZGV4KSB7XG4gIGNvbnN0IGNvbmNlcHRzID0gdG9Db25jZXB0cyhxdWVyeSlcbiAgaWYgKCFjb25jZXB0cy5sZW5ndGgpIHJldHVybiB7IHJhbmtlZDogW10sIGNvbmNlcHRzIH1cbiAgY29uc3QgcmFua2VkID0gaW5kZXguY2h1bmtzXG4gICAgLm1hcCgoY2h1bmspID0+IHtcbiAgICAgIGNvbnN0IHsgc2NvcmUsIGNvdmVyZWQgfSA9IHNjb3JlQ2h1bmsoY29uY2VwdHMsIGNodW5rLCBpbmRleClcbiAgICAgIHJldHVybiB7IC4uLmNodW5rLCBzY29yZSwgY292ZXJlZCB9XG4gICAgfSlcbiAgICAuZmlsdGVyKChjaHVuaykgPT4gY2h1bmsuc2NvcmUgPiAwKVxuICAgIC5zb3J0KChhLCBiKSA9PiBiLnNjb3JlIC0gYS5zY29yZSlcbiAgcmV0dXJuIHsgcmFua2VkLCBjb25jZXB0cyB9XG59XG5cbmZ1bmN0aW9uIHN5bm9ueW1IaW50KGNvbmNlcHRzKSB7XG4gIGNvbnN0IGxpbmVzID0gbmV3IFNldCgpXG4gIGZvciAoY29uc3QgY29uY2VwdCBvZiBjb25jZXB0cykge1xuICAgIGlmICghY29uY2VwdC5zeW5vbnltKSBjb250aW51ZVxuICAgIGxpbmVzLmFkZChgXHUzMDBDJHtjb25jZXB0LnRlcm1zLmpvaW4oXCJcdTMwMDFcIil9XHUzMDBEXHU1NzI4XHU2NTg3XHU2ODYzXHU5MUNDXHU2MzA3XHU1NDBDXHU0RTAwXHU3QzdCXHU1MjlGXHU4MEZEXHUzMDAyXHU2MzA5XHU2NTg3XHU2ODYzXHU5MUNDXHU3Njg0XHU1MzlGXHU4QkNEXHU1NkRFXHU3QjU0XHVGRjBDXHU0RTBEXHU4OTgxXHU1NkUwXHU0RTNBXHU3NTI4XHU4QkNEXHU0RTBEXHU1NDBDXHU1QzMxXHU1RjUzXHU2MjEwXHU2Q0ExXHU2MjdFXHU1MjMwXHUzMDAyYClcbiAgfVxuICByZXR1cm4gWy4uLmxpbmVzXS5qb2luKFwiXFxuXCIpXG59XG5cbmZ1bmN0aW9uIHRyaW1UZXh0KHRleHQsIGxpbWl0KSB7XG4gIGNvbnN0IGNsZWFuID0gdGV4dC5yZXBsYWNlKC9cXG57Myx9L2csIFwiXFxuXFxuXCIpLnRyaW0oKVxuICByZXR1cm4gY2xlYW4ubGVuZ3RoID4gbGltaXQgPyBgJHtjbGVhbi5zbGljZSgwLCBsaW1pdCl9XHUyMDI2YCA6IGNsZWFuXG59XG5cbi8vIFx1N0VEOVx1NjhDMFx1N0QyMlx1NTE1Q1x1NUU5NVx1NzUyOFx1RkYxQVx1NjI4QSBtYXJrZG93biBcdTU2NkFcdTcwQjlcdTZEMTdcdTYzODlcdUZGMENcdTc1NTlcdTRFMDBcdTUzRTVcdTRFQkFcdTgwRkRcdThCRkJcdTc2ODRcdTY0NThcdTg5ODFcbmZ1bmN0aW9uIHNuaXBwZXRPZih0ZXh0LCBsaW1pdCA9IDE0MCkge1xuICBjb25zdCBjbGVhbiA9IFN0cmluZyh0ZXh0IHx8IFwiXCIpXG4gICAgLnJlcGxhY2UoL2BgYFtcXHNcXFNdKj9gYGAvZywgXCIgXCIpXG4gICAgLnJlcGxhY2UoL15cXHN7MCwzfSN7MSw2fVxccysvZ20sIFwiXCIpXG4gICAgLnJlcGxhY2UoL15cXHMqKD86Wy0qK118XFxkK1xcLilcXHMrL2dtLCBcIlwiKVxuICAgIC5yZXBsYWNlKC9eXFxzKlxcfC4qJC9nbSwgXCIgXCIpXG4gICAgLnJlcGxhY2UoL1xcKlxcKiguKz8pXFwqXFwqL2csIFwiJDFcIilcbiAgICAucmVwbGFjZSgvYChbXmBdKylgL2csIFwiJDFcIilcbiAgICAucmVwbGFjZSgvIT9cXFsoW15cXF1dKilcXF1cXChbXildKlxcKS9nLCBcIiQxXCIpXG4gICAgLnJlcGxhY2UoL1xcfC9nLCBcIiBcIilcbiAgICAucmVwbGFjZSgvXFxzKy9nLCBcIiBcIilcbiAgICAudHJpbSgpXG4gIHJldHVybiBjbGVhbi5sZW5ndGggPiBsaW1pdCA/IGAke2NsZWFuLnNsaWNlKDAsIGxpbWl0KX1cdTIwMjZgIDogY2xlYW5cbn1cblxuZnVuY3Rpb24gcmVhZEJvZHkocmVxKSB7XG4gIHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgY29uc3QgYnVmID0gW11cbiAgICBsZXQgc2l6ZSA9IDBcbiAgICBsZXQgc2V0dGxlZCA9IGZhbHNlXG4gICAgY29uc3QgZmluaXNoID0gKGZuLCB2YWx1ZSkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVyblxuICAgICAgc2V0dGxlZCA9IHRydWVcbiAgICAgIGZuKHZhbHVlKVxuICAgIH1cbiAgICByZXEub24oXCJkYXRhXCIsIChjaHVuaykgPT4ge1xuICAgICAgc2l6ZSArPSBjaHVuay5sZW5ndGhcbiAgICAgIGlmIChzaXplID4gNjU1MzYpIHtcbiAgICAgICAgZmluaXNoKHJlamVjdCwgbmV3IEVycm9yKFwiXHU5NUVFXHU5ODk4XHU4RkM3XHU5NTdGXCIpKVxuICAgICAgICByZXEuZGVzdHJveSgpXG4gICAgICAgIHJldHVyblxuICAgICAgfVxuICAgICAgYnVmLnB1c2goY2h1bmspXG4gICAgfSlcbiAgICByZXEub24oXCJlbmRcIiwgKCkgPT4gZmluaXNoKHJlc29sdmUsIEJ1ZmZlci5jb25jYXQoYnVmKS50b1N0cmluZyhcInV0ZjhcIikpKVxuICAgIHJlcS5vbihcImVycm9yXCIsICgpID0+IGZpbmlzaChyZWplY3QsIG5ldyBFcnJvcihcIlx1OEJGN1x1NkM0Mlx1NEUyRFx1NjVBRFwiKSkpXG4gIH0pXG59XG5cbmNvbnN0IEhJU1RPUllfTElNSVQgPSA0XG5jb25zdCBISVNUT1JZX0FOU1dFUiA9IDgwMFxuXG5mdW5jdGlvbiByZWFkSGlzdG9yeShyYXcpIHtcbiAgaWYgKCFBcnJheS5pc0FycmF5KHJhdykpIHJldHVybiBbXVxuICBjb25zdCBpdGVtcyA9IFtdXG4gIGZvciAoY29uc3QgaXRlbSBvZiByYXcpIHtcbiAgICBjb25zdCBxdWVyeSA9IFN0cmluZyhpdGVtPy5xdWVyeSB8fCBcIlwiKVxuICAgICAgLnRyaW0oKVxuICAgICAgLnNsaWNlKDAsIDUwMClcbiAgICBjb25zdCBhbnN3ZXIgPSBTdHJpbmcoaXRlbT8uYW5zd2VyIHx8IFwiXCIpXG4gICAgICAudHJpbSgpXG4gICAgICAuc2xpY2UoMCwgSElTVE9SWV9BTlNXRVIpXG4gICAgaWYgKCFxdWVyeSB8fCAhYW5zd2VyKSBjb250aW51ZVxuICAgIGl0ZW1zLnB1c2goeyBxdWVyeSwgYW5zd2VyIH0pXG4gIH1cbiAgcmV0dXJuIGl0ZW1zLnNsaWNlKC1ISVNUT1JZX0xJTUlUKVxufVxuXG5mdW5jdGlvbiBzZW5kSnNvbihyZXMsIHN0YXR1cywgZGF0YSkge1xuICByZXMuc3RhdHVzQ29kZSA9IHN0YXR1c1xuICByZXMuc2V0SGVhZGVyKFwiQ29udGVudC1UeXBlXCIsIFwiYXBwbGljYXRpb24vanNvbjsgY2hhcnNldD11dGYtOFwiKVxuICByZXMuc2V0SGVhZGVyKFwiQ2FjaGUtQ29udHJvbFwiLCBcIm5vLXN0b3JlXCIpXG4gIHJlcy5lbmQoSlNPTi5zdHJpbmdpZnkoZGF0YSkpXG59XG5cbmV4cG9ydCBmdW5jdGlvbiBhaVNlYXJjaFBsdWdpbihyb290KSB7XG4gIGNvbnN0IGF0dGFjaCA9IChzZXJ2ZXIpID0+IHtcbiAgICBjb25zdCBlbnYgPSBsb2FkRW52KHNlcnZlci5jb25maWcubW9kZSwgcm9vdCwgXCJcIilcbiAgICBjb25zdCBhcGlLZXkgPSBlbnYuREVFUFNFRUtfQVBJX0tFWSB8fCBcIlwiXG5cbiAgICBzZXJ2ZXIubWlkZGxld2FyZXMudXNlKGFzeW5jIChyZXEsIHJlcywgbmV4dCkgPT4ge1xuICAgICAgY29uc3QgcGF0aG5hbWUgPSAocmVxLnVybCB8fCBcIlwiKS5zcGxpdChcIj9cIilbMF1cbiAgICAgIGlmIChwYXRobmFtZSAhPT0gXCIvX19haV9zZWFyY2hcIikgcmV0dXJuIG5leHQoKVxuICAgICAgaWYgKHJlcS5tZXRob2QgIT09IFwiUE9TVFwiKSB7XG4gICAgICAgIHNlbmRKc29uKHJlcywgNDA1LCB7IGVycm9yOiBcIlx1OEJGN1x1NEY3Rlx1NzUyOCBQT1NUXCIgfSlcbiAgICAgICAgcmV0dXJuXG4gICAgICB9XG5cbiAgICAgIHRyeSB7XG4gICAgICAgIGxldCBib2R5ID0ge31cbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBib2R5ID0gSlNPTi5wYXJzZSgoYXdhaXQgcmVhZEJvZHkocmVxKSkgfHwgXCJ7fVwiKVxuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICBzZW5kSnNvbihyZXMsIDQwMCwgeyBlcnJvcjogXCJcdThCRjdcdTZDNDJcdTY4M0NcdTVGMEZcdTRFMERcdTZCNjNcdTc4NkVcIiB9KVxuICAgICAgICAgIHJldHVyblxuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgcXVlcnkgPSBTdHJpbmcoYm9keS5xdWVyeSB8fCBcIlwiKVxuICAgICAgICAgIC50cmltKClcbiAgICAgICAgICAuc2xpY2UoMCwgNTAwKVxuICAgICAgICBpZiAoIXF1ZXJ5KSB7XG4gICAgICAgICAgc2VuZEpzb24ocmVzLCA0MDAsIHsgZXJyb3I6IFwiXHU4QkY3XHU4RjkzXHU1MTY1XHU5NUVFXHU5ODk4XCIgfSlcbiAgICAgICAgICByZXR1cm5cbiAgICAgICAgfVxuICAgICAgICBjb25zdCBoaXN0b3J5ID0gcmVhZEhpc3RvcnkoYm9keS5oaXN0b3J5KVxuICAgICAgICAvLyBcdThGRkRcdTk1RUVcdTVGODBcdTVGODBcdTVGODhcdTc3RURcdUZGMENcdTY4QzBcdTdEMjJcdTY1RjZcdTVFMjZcdTRFMEFcdTRFMEFcdTRFMDBcdTk1RUVcdUZGMENcdTkwN0ZcdTUxNERcdTRFMjJcdTYzODlcdTZCNjNcdTU3MjhcdThCQThcdThCQkFcdTc2ODRcdTY1ODdcdTY4NjNcbiAgICAgICAgY29uc3QgcHJldlF1ZXJ5ID0gaGlzdG9yeS5sZW5ndGggPyBoaXN0b3J5W2hpc3RvcnkubGVuZ3RoIC0gMV0ucXVlcnkgOiBcIlwiXG4gICAgICAgIGNvbnN0IHNlYXJjaFRleHQgPSBwcmV2UXVlcnkgPyBgJHtwcmV2UXVlcnl9ICR7cXVlcnl9YCA6IHF1ZXJ5XG5cbiAgICAgICAgY29uc3QgaW5kZXggPSBnZXRJbmRleChyb290KVxuICAgICAgICBjb25zdCB7IHJhbmtlZCwgY29uY2VwdHMgfSA9IHJhbmtDaHVua3Moc2VhcmNoVGV4dCwgaW5kZXgpXG5cbiAgICAgICAgLy8gXHU1NDBDXHU0RTAwXHU0RTJBXHU5ODc1XHU5NzYyXHU2NzAwXHU1OTFBXHU1RTI2XHU0RTI0XHU2QkI1XHU4RkRCXHU0RTBBXHU0RTBCXHU2NTg3XHVGRjBDXHU5MDdGXHU1MTREXHU0RTAwXHU0RTJBXHU2NTg3XHU0RUY2XHU2MjhBXHU1MDE5XHU5MDA5XHU2QzYwXHU1MzYwXHU2RUUxXG4gICAgICAgIGNvbnN0IGxpbmtzID0gW11cbiAgICAgICAgY29uc3QgYnlVcmwgPSBuZXcgTWFwKClcbiAgICAgICAgZm9yIChjb25zdCBpdGVtIG9mIHJhbmtlZCkge1xuICAgICAgICAgIGNvbnN0IGJ1Y2tldCA9IGJ5VXJsLmdldChpdGVtLnVybClcbiAgICAgICAgICBpZiAoYnVja2V0KSB7XG4gICAgICAgICAgICBpZiAoYnVja2V0LnRleHRzLmxlbmd0aCA8IDIpIGJ1Y2tldC50ZXh0cy5wdXNoKHRyaW1UZXh0KGl0ZW0udGV4dCwgNzAwKSlcbiAgICAgICAgICAgIGNvbnRpbnVlXG4gICAgICAgICAgfVxuICAgICAgICAgIGlmIChsaW5rcy5sZW5ndGggPj0gQ0FORElEQVRFUykgYnJlYWtcbiAgICAgICAgICBjb25zdCByb3cgPSB7XG4gICAgICAgICAgICBpbmRleDogbGlua3MubGVuZ3RoICsgMSxcbiAgICAgICAgICAgIHRpdGxlOiBpdGVtLnRpdGxlLFxuICAgICAgICAgICAgdXJsOiBpdGVtLnVybCxcbiAgICAgICAgICAgIGNydW1iczogaXRlbS5jcnVtYnMgfHwgW10sXG4gICAgICAgICAgICB3aGVyZTogaXRlbS53aGVyZSxcbiAgICAgICAgICAgIHNjb3JlOiBpdGVtLnNjb3JlLFxuICAgICAgICAgICAgdGV4dHM6IFt0cmltVGV4dChpdGVtLnRleHQsIDkwMCldLFxuICAgICAgICAgICAgc25pcHBldDogc25pcHBldE9mKGl0ZW0udGV4dCksXG4gICAgICAgICAgfVxuICAgICAgICAgIGJ5VXJsLnNldChpdGVtLnVybCwgcm93KVxuICAgICAgICAgIGxpbmtzLnB1c2gocm93KVxuICAgICAgICB9XG4gICAgICAgIGNvbnN0IHRvcCA9IHJhbmtlZFxuXG4gICAgICAgIGNvbnN0IHNvdXJjZXMgPSBsaW5rcy5tYXAoKHsgaW5kZXgsIHRpdGxlLCB1cmwsIGNydW1icywgc25pcHBldCB9KSA9PiAoe1xuICAgICAgICAgIGluZGV4LFxuICAgICAgICAgIHRpdGxlLFxuICAgICAgICAgIHVybCxcbiAgICAgICAgICBjcnVtYnMsXG4gICAgICAgICAgc25pcHBldCxcbiAgICAgICAgfSkpXG4gICAgICAgIC8vIFx1NkEyMVx1NTc4Qlx1NzUyOFx1NEUwRFx1NEU4Nlx1NjVGNlx1OTAwMFx1NTZERVx1N0VBRlx1NjhDMFx1N0QyMlx1RkYxQVx1ODFGM1x1NUMxMVx1NjI4QVx1NzZGOFx1NTE3M1x1NjU4N1x1Njg2M1x1NTIxN1x1NTFGQVx1Njc2NVx1RkYwQ1x1NTIyQlx1OEJBOVx1NEVCQVx1NEVFNVx1NEUzQVx1NjQxQ1x1N0QyMlx1NTc0Rlx1NEU4NlxuICAgICAgICAvLyBcdTUxNUNcdTVFOTVcdTY2MkZcdTdFRDlcdTRFQkFcdTc3MEJcdTc2ODRcdUZGMENcdTZCRDRcdTU1ODJcdTdFRDlcdTZBMjFcdTU3OEJcdTY1RjZcdTVDMTFcdTRFMDBcdTRFOUJcdUZGMEMxMCBcdTY3NjFcdTU5MUZcdTUyMjRcdTY1QURcdTRFODZcbiAgICAgICAgY29uc3QgcmV0cmlldmFsT25seSA9IChub3RpY2UpID0+XG4gICAgICAgICAgc2VuZEpzb24ocmVzLCAyMDAsIHtcbiAgICAgICAgICAgIGFuc3dlcjogXCJcIixcbiAgICAgICAgICAgIG1vZGU6IFwicmV0cmlldmFsXCIsXG4gICAgICAgICAgICBub3RpY2UsXG4gICAgICAgICAgICBzb3VyY2VzOiBzb3VyY2VzLnNsaWNlKDAsIDEwKSxcbiAgICAgICAgICB9KVxuXG4gICAgICAgIGlmICghYXBpS2V5KSB7XG4gICAgICAgICAgcmV0cmlldmFsT25seShcIlx1NjcyQVx1OTE0RFx1N0Y2RSBERUVQU0VFS19BUElfS0VZXHVGRjBDXHU2NjgyXHU2NUY2XHU1M0VBXHU1MjE3XHU1MUZBXHU2OEMwXHU3RDIyXHU1MjMwXHU3Njg0XHU3NkY4XHU1MTczXHU2NTg3XHU2ODYzXCIpXG4gICAgICAgICAgcmV0dXJuXG4gICAgICAgIH1cbiAgICAgICAgaWYgKCFsaW5rcy5sZW5ndGggJiYgIWhpc3RvcnkubGVuZ3RoKSB7XG4gICAgICAgICAgc2VuZEpzb24ocmVzLCAyMDAsIHtcbiAgICAgICAgICAgIGFuc3dlcjogXCJcIixcbiAgICAgICAgICAgIG1vZGU6IFwicmV0cmlldmFsXCIsXG4gICAgICAgICAgICBub3RpY2U6IFwiXHU2Q0ExXHU2NzA5XHU2OEMwXHU3RDIyXHU1MjMwXHU3NkY4XHU1MTczXHU2NTg3XHU2ODYzXHVGRjBDXHU2MzYyXHU0RTJBXHU4QkY0XHU2Q0Q1XHU4QkQ1XHU4QkQ1XCIsXG4gICAgICAgICAgICBzb3VyY2VzOiBbXSxcbiAgICAgICAgICB9KVxuICAgICAgICAgIHJldHVyblxuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgY29udGV4dCA9IGxpbmtzXG4gICAgICAgICAgLm1hcChcbiAgICAgICAgICAgIChpdGVtKSA9PlxuICAgICAgICAgICAgICBgWyR7aXRlbS5pbmRleH1dICR7aXRlbS50aXRsZX1cXG5cdTRGNERcdTdGNkVcdUZGMUEke2l0ZW0ud2hlcmV9XFxuXHU5NEZFXHU2M0E1XHVGRjFBJHtpdGVtLnVybH1cXG4ke2l0ZW0udGV4dHMuam9pbihcIlxcblxcblwiKX1gLFxuICAgICAgICAgIClcbiAgICAgICAgICAuam9pbihcIlxcblxcblwiKVxuXG4gICAgICAgIC8vIFx1NTE3M1x1OTUyRVx1OEJDRFx1NkNBMVx1NTE2OFx1NTQ3RFx1NEUyRFx1NjVGNlx1RkYwQ1x1ODg2NVx1NEUwMFx1NEVGRFx1NTQ3RFx1NEUyRFx1OEZDN1x1NzY4NFx1OTg3NVx1OTc2Mlx1NkUwNVx1NTM1NVx1RkYwQ1x1OEJBOVx1NkEyMVx1NTc4Qlx1ODBGRFx1N0I1NFx1MzAwQ1x1NkNBMVx1NzZGNFx1NjNBNVx1NTE5OSBYXHVGRjBDXHU0RjQ2XHU3NkY4XHU1MTczXHU3Njg0XHU2NjJGIFlcdTMwMERcbiAgICAgICAgY29uc3QgdG9wQ292ZXJhZ2UgPSB0b3AubGVuZ3RoID8gdG9wWzBdLmNvdmVyZWQgLyBNYXRoLm1heChjb25jZXB0cy5sZW5ndGgsIDEpIDogMFxuICAgICAgICBsZXQgb3V0bGluZSA9IFwiXCJcbiAgICAgICAgaWYgKGNvbmNlcHRzLmxlbmd0aCA+PSAyICYmIHRvcENvdmVyYWdlIDwgMSkge1xuICAgICAgICAgIGNvbnN0IHRpdGxlcyA9IFtdXG4gICAgICAgICAgY29uc3Qgc2VlbiA9IG5ldyBTZXQoKVxuICAgICAgICAgIGZvciAoY29uc3QgaXRlbSBvZiB0b3ApIHtcbiAgICAgICAgICAgIGNvbnN0IGxhYmVsID0gYCR7aXRlbS5jcnVtYnMuc2xpY2UoLTIpLmpvaW4oXCIgLyBcIil9IC8gJHtpdGVtLnRpdGxlfWBcbiAgICAgICAgICAgIGlmIChzZWVuLmhhcyhsYWJlbCkpIGNvbnRpbnVlXG4gICAgICAgICAgICBzZWVuLmFkZChsYWJlbClcbiAgICAgICAgICAgIHRpdGxlcy5wdXNoKGxhYmVsKVxuICAgICAgICAgICAgaWYgKHRpdGxlcy5sZW5ndGggPj0gMTUpIGJyZWFrXG4gICAgICAgICAgfVxuICAgICAgICAgIGlmICh0aXRsZXMubGVuZ3RoKSB7XG4gICAgICAgICAgICBvdXRsaW5lID0gYFxcblxcblx1NjU4N1x1Njg2M1x1OTFDQ1x1NjQxQ1x1N0QyMlx1MzAwQyR7cXVlcnl9XHUzMDBEXHU1NDdEXHU0RTJEXHU3Njg0XHU3NkY4XHU1MTczXHU5ODc1XHU5NzYyXHVGRjA4XHU0RTBEXHU0RUUzXHU4ODY4XHU5MEZEXHU3NkY0XHU2M0E1XHU1NkRFXHU3QjU0XHU0RTg2XHU5NUVFXHU5ODk4XHVGRjA5XHVGRjFBXFxuJHt0aXRsZXNcbiAgICAgICAgICAgICAgLm1hcCgodGl0bGUpID0+IGAtICR7dGl0bGV9YClcbiAgICAgICAgICAgICAgLmpvaW4oXCJcXG5cIil9YFxuICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IGhpbnQgPSBzeW5vbnltSGludChjb25jZXB0cylcbiAgICAgICAgbGV0IHVwc3RyZWFtID0gbnVsbFxuICAgICAgICB0cnkge1xuICAgICAgICAgIHVwc3RyZWFtID0gYXdhaXQgZmV0Y2goXCJodHRwczovL2FwaS5kZWVwc2Vlay5jb20vY2hhdC9jb21wbGV0aW9uc1wiLCB7XG4gICAgICAgICAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgICAgICAgICAgaGVhZGVyczoge1xuICAgICAgICAgICAgICBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIixcbiAgICAgICAgICAgICAgQXV0aG9yaXphdGlvbjogYEJlYXJlciAke2FwaUtleX1gLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIHNpZ25hbDogQWJvcnRTaWduYWwudGltZW91dCg0NTAwMCksXG4gICAgICAgICAgICBib2R5OiBKU09OLnN0cmluZ2lmeSh7XG4gICAgICAgICAgICAgIG1vZGVsOiBcImRlZXBzZWVrLWNoYXRcIixcbiAgICAgICAgICAgICAgdGVtcGVyYXR1cmU6IDAuMixcbiAgICAgICAgICAgICAgbWVzc2FnZXM6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICByb2xlOiBcInN5c3RlbVwiLFxuICAgICAgICAgICAgICAgICAgY29udGVudDpcbiAgICAgICAgICAgICAgICAgICAgXCJcdTRGNjBcdTY2MkYgVGVhbURvY3MgXHU2NTg3XHU2ODYzXHU1MkE5XHU2MjRCXHUzMDAyXHU1M0VBXHU2ODM5XHU2MzZFXHU3RUQ5XHU1QjlBXHU3MjQ3XHU2QkI1XHU1NkRFXHU3QjU0XHVGRjBDXHU0RjdGXHU3NTI4XHU3QjgwXHU0RjUzXHU0RTJEXHU2NTg3XHUzMDAyXHU3MjQ3XHU2QkI1XHU2NjJGXHU2MzA5XHU1MTczXHU5NTJFXHU4QkNEXHU1M0VDXHU1NkRFXHU3Njg0XHU1M0VGXHU4MEZEXHU0RTBEXHU1QjhDXHU1MTY4XHU3NkY4XHU1MTczXHVGRjBDXHU0RTBFXHU5NUVFXHU5ODk4XHU2NUUwXHU1MTczXHU3Njg0XHU3MjQ3XHU2QkI1XHU1M0VGXHU0RUU1XHU1RkZEXHU3NTY1XHUzMDAyXHU2Q0ExXHU2NzA5XHU0RjlEXHU2MzZFXHU1QzMxXHU4QkY0XHU2NjBFXHU2NTg3XHU2ODYzXHU5MUNDXHU2Q0ExXHU2MjdFXHU1MjMwXHVGRjBDXHU0RTBEXHU4OTgxXHU3RjE2XHU5MDIwXHUzMDAyXHU1RjE1XHU3NTI4XHU1MUZBXHU1OTA0XHU2NUY2XHU0RjdGXHU3NTI4XHU3MjQ3XHU2QkI1XHU1RjAwXHU1OTM0XHU3Njg0XHU3RjE2XHU1M0Y3XHVGRjBDXHU1MTk5XHU2MjEwIFsxXSBcdThGRDlcdTc5Q0RcdTVGNjJcdTVGMEZcdUZGMENcdTdGMTZcdTUzRjdcdTRFMEVcdTRGOURcdTYzNkVcdTUyMTdcdTg4NjhcdTRFMDBcdTgxRjRcdTMwMDJcdTgyRTVcdTRFMEFcdTk3NjJcdTVERjJcdTY3MDlcdTUxNDhcdTUyNERcdTk1RUVcdTdCNTRcdUZGMENcdThGRkRcdTk1RUVcdTZDQkZcdTc1MjhcdThCRTVcdTRFMEFcdTRFMEJcdTY1ODdcdUZGMUJcdTUxNDhcdTUyNERcdTU2REVcdTdCNTRcdTkxQ0NcdTc2ODRcdTdGMTZcdTUzRjdcdTUzRUFcdTVCRjlcdTkwQTNcdTRFMDBcdTZCMjFcdTY3MDlcdTY1NDhcdUZGMENcdTY3MkNcdTZCMjFcdTUzRUFcdTgwRkRcdTVGMTVcdTc1MjhcdTRFMEJcdTk3NjJcdThGRDlcdTZCMjFcdTY1ODdcdTY4NjNcdTcyNDdcdTZCQjVcdTc2ODRcdTdGMTZcdTUzRjdcdTMwMDJcIixcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIC4uLmhpc3RvcnkuZmxhdE1hcCgoaXRlbSkgPT4gW1xuICAgICAgICAgICAgICAgICAgeyByb2xlOiBcInVzZXJcIiwgY29udGVudDogaXRlbS5xdWVyeSB9LFxuICAgICAgICAgICAgICAgICAgeyByb2xlOiBcImFzc2lzdGFudFwiLCBjb250ZW50OiBpdGVtLmFuc3dlciB9LFxuICAgICAgICAgICAgICAgIF0pLFxuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIHJvbGU6IFwidXNlclwiLFxuICAgICAgICAgICAgICAgICAgY29udGVudDogYFx1NjU4N1x1Njg2M1x1NzI0N1x1NkJCNVx1RkYxQVxcbiR7Y29udGV4dCB8fCBcIlx1RkYwOFx1NjcyQ1x1OEY2RVx1NkNBMVx1NjcwOVx1NjVCMFx1NzY4NFx1NjU4N1x1Njg2M1x1NzI0N1x1NkJCNVx1RkYwOVwifSR7b3V0bGluZX1cXG5cXG4ke2hpbnQgPyBgJHtoaW50fVxcbmAgOiBcIlwifVx1OTVFRVx1OTg5OFx1RkYxQSR7cXVlcnl9YCxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgfSksXG4gICAgICAgICAgfSlcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgcmV0cmlldmFsT25seShcIkFJIFx1NTZERVx1N0I1NFx1OEQ4NVx1NjVGNlx1NEU4Nlx1RkYwQ1x1NEVFNVx1NEUwQlx1NjYyRlx1NjhDMFx1N0QyMlx1NTIzMFx1NzY4NFx1NzZGOFx1NTE3M1x1NjU4N1x1Njg2M1wiKVxuICAgICAgICAgIHJldHVyblxuICAgICAgICB9XG5cbiAgICAgICAgbGV0IGRhdGEgPSB7fVxuICAgICAgICB0cnkge1xuICAgICAgICAgIGRhdGEgPSBhd2FpdCB1cHN0cmVhbS5qc29uKClcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgZGF0YSA9IHt9XG4gICAgICAgIH1cbiAgICAgICAgaWYgKCF1cHN0cmVhbS5vaykge1xuICAgICAgICAgIHJldHJpZXZhbE9ubHkoXCJBSSBcdTU2REVcdTdCNTRcdTY2ODJcdTY1RjZcdTRFMERcdTUzRUZcdTc1MjhcdUZGMENcdTRFRTVcdTRFMEJcdTY2MkZcdTY4QzBcdTdEMjJcdTUyMzBcdTc2ODRcdTc2RjhcdTUxNzNcdTY1ODdcdTY4NjNcIilcbiAgICAgICAgICByZXR1cm5cbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IGFuc3dlciA9IFN0cmluZyhkYXRhLmNob2ljZXM/LlswXT8ubWVzc2FnZT8uY29udGVudCB8fCBcIlwiKVxuICAgICAgICBpZiAoIWFuc3dlci50cmltKCkpIHtcbiAgICAgICAgICByZXRyaWV2YWxPbmx5KFwiQUkgXHU2Q0ExXHU3RUQ5XHU1MUZBXHU1NkRFXHU3QjU0XHVGRjBDXHU0RUU1XHU0RTBCXHU2NjJGXHU2OEMwXHU3RDIyXHU1MjMwXHU3Njg0XHU3NkY4XHU1MTczXHU2NTg3XHU2ODYzXCIpXG4gICAgICAgICAgcmV0dXJuXG4gICAgICAgIH1cblxuICAgICAgICBzZW5kSnNvbihyZXMsIDIwMCwge1xuICAgICAgICAgIGFuc3dlcixcbiAgICAgICAgICBtb2RlOiBcImFuc3dlclwiLFxuICAgICAgICAgIHNvdXJjZXMsXG4gICAgICAgIH0pXG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgaWYgKCFyZXMud3JpdGFibGVFbmRlZCkgc2VuZEpzb24ocmVzLCA1MDAsIHsgZXJyb3I6IFwiQUkgXHU2NDFDXHU3RDIyXHU1OTMxXHU4RDI1XCIgfSlcbiAgICAgIH1cbiAgICB9KVxuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBuYW1lOiBcInRlYW1kb2NzLWFpLXNlYXJjaFwiLFxuICAgIGNvbmZpZ3VyZVNlcnZlcjogYXR0YWNoLFxuICAgIGNvbmZpZ3VyZVByZXZpZXdTZXJ2ZXI6IGF0dGFjaCxcbiAgfVxufVxuIiwgImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCIvVXNlcnMveHBqL0Rvd25sb2Fkcy93b3JrLzAxL1RlYW1Eb2NzL3dvcmRjbG91ZFwiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9maWxlbmFtZSA9IFwiL1VzZXJzL3hwai9Eb3dubG9hZHMvd29yay8wMS9UZWFtRG9jcy93b3JkY2xvdWQvd29yZENsb3VkLmpzXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ltcG9ydF9tZXRhX3VybCA9IFwiZmlsZTovLy9Vc2Vycy94cGovRG93bmxvYWRzL3dvcmsvMDEvVGVhbURvY3Mvd29yZGNsb3VkL3dvcmRDbG91ZC5qc1wiOy8vIFx1OEJDRFx1NEU5MVx1NjU3MFx1NjM2RVx1NTE5OVx1NTcyOCB3b3JkY2xvdWQvd29yZGNsb3VkLmpzb25cdTMwMDJcdTk4NzVcdTk3NjJcdTUzRUFcdThCRkJcdThGRDlcdTRFRkRcdTY1ODdcdTRFRjZcdUZGMENcdTY1ODdcdTY4NjNcdTUzRDhcdTY2RjRcdTU0MEVcdThGRDBcdTg4NEMgbnBtIHJ1biB3b3JkY2xvdWQgXHU1MThEXHU3RURGXHU4QkExXG5pbXBvcnQgeyBleGVjRmlsZVN5bmMgfSBmcm9tIFwibm9kZTpjaGlsZF9wcm9jZXNzXCJcbmltcG9ydCBmcyBmcm9tIFwibm9kZTpmc1wiXG5pbXBvcnQgcGF0aCBmcm9tIFwibm9kZTpwYXRoXCJcbmltcG9ydCB7IGNyZWF0ZVJlcXVpcmUgfSBmcm9tIFwibm9kZTptb2R1bGVcIlxuaW1wb3J0IHsgZmlsZVVSTFRvUGF0aCwgcGF0aFRvRmlsZVVSTCB9IGZyb20gXCJub2RlOnVybFwiXG5pbXBvcnQgeyBNQVRFUklBTF9HUk9VUCwgTUFURVJJQUxfTkFNRSwgUFJPSkVDVF9NQVRFUklBTF9OQU1FIH0gZnJvbSBcIi4uLy52aXRlcHJlc3MvY29uc3RhbnRzLmpzXCJcbmltcG9ydCB7IGhhc1NlYXJjaEJvZHksIHJlYWRTZWFyY2hUZXh0IH0gZnJvbSBcIi4uLy52aXRlcHJlc3MvbWF0ZXJpYWxUZXh0LmpzXCJcbmltcG9ydCB7IE1BVEVSSUFMX1NPVVJDRV9ESVIgfSBmcm9tIFwiLi4vLnZpdGVwcmVzcy9tYXRlcmlhbFNvdXJjZS5qc1wiXG5pbXBvcnQgeyBwcm9qZWN0TWF0ZXJpYWxQYWdlTGlua0Zyb21Sb290IH0gZnJvbSBcIi4uLy52aXRlcHJlc3MvcHJvamVjdE1hdGVyaWFscy5qc1wiXG5cbmNvbnN0IHJlcXVpcmUgPSBjcmVhdGVSZXF1aXJlKGltcG9ydC5tZXRhLnVybClcblxuY29uc3QgVklSVFVBTF9JRCA9IFwidmlydHVhbDp3b3JkY2xvdWRcIlxuY29uc3QgUkVTT0xWRURfSUQgPSBcIlxcMHZpcnR1YWw6d29yZGNsb3VkXCJcbmNvbnN0IFdPUkRfQ0xPVURfRklMRSA9IFwid29yZGNsb3VkL3dvcmRjbG91ZC5qc29uXCJcbmNvbnN0IEVNUFRZX1dPUkRfQ0xPVUQgPSB7IHByb2plY3Q6IFtdLCBtYXRlcmlhbDogW10gfVxuY29uc3QgU0tJUF9ESVIgPSBuZXcgU2V0KFtcIm5vZGVfbW9kdWxlc1wiLCBcIi52aXRlcHJlc3NcIiwgXCJkaXN0XCIsIFwicHVibGljXCIsIFwiLmdpdFwiLCBcIndvcmRjbG91ZFwiLCBNQVRFUklBTF9OQU1FXSlcbmNvbnN0IE1BVEVSSUFMX1NLSVBfRElSID0gbmV3IFNldChbXCIuZ2l0XCIsIFwiX19NQUNPU1hcIiwgXCJpbWFnZXNcIiwgXCJwbHVnaW5zXCIsIFwicmVzb3VyY2VzXCJdKVxuY29uc3QgV09SRF9MSU1JVCA9IDkwXG5jb25zdCBCT0RZX0xJTUlUID0gMTIgKiAxMDI0ICogMTAyNFxuY29uc3QgVEVYVF9MSU1JVCA9IDgwMDAwXG5jb25zdCBNQVRFUklBTF9OT0lTRSA9IG5ldyBTZXQoW1xuICBcIlx1NzdFOVx1NUY2MlwiLFxuICBcIlx1NTZGRVx1NzI0N1wiLFxuICBcIlx1N0VDNFx1NTQwOFwiLFxuICBcIlx1NUY2Mlx1NzJCNlwiLFxuICBcIlx1N0VCRlx1NkJCNVwiLFxuICBcIlx1NjcyQVx1NTQ3RFx1NTQwRFwiLFxuICBcIlx1NzBFRFx1NTMzQVwiLFxuICBcIlx1NTJBOFx1NjAwMVx1OTc2Mlx1Njc3RlwiLFxuICBcIlx1NEUyRFx1N0VFN1x1NTY2OFwiLFxuICBcIlx1NEUwQlx1NjJDOVx1NTIxN1x1ODg2OFwiLFxuICBcIlx1NjU4N1x1NjcyQ1x1Njg0NlwiLFxuICBcIlx1NkMzNFx1NUU3M1x1N0VCRlwiLFxuICBcIlx1NTc4Mlx1NzZGNFx1N0VCRlwiLFxuICBcIlx1NTkwRFx1OTAwOVx1Njg0NlwiLFxuICBcIlx1NTM1NVx1OTAwOVx1NjMwOVx1OTRBRVwiLFxuICBcIlx1NjU4N1x1NjcyQ1x1NkJCNVx1ODQzRFwiLFxuICBcInBhZ2VyZWZcIixcbiAgXCJcdTY3OTdcdTZCMjJcIixcbiAgXCJcdTRFMkRcdTc2ODRcIixcbl0pXG5cbmNvbnN0IFNUT1BfV09SRFMgPSBuZXcgU2V0KFtcbiAgXCJcdTc2ODRcIixcbiAgXCJcdTU3MzBcIixcbiAgXCJcdTVGOTdcIixcbiAgXCJcdTRFODZcIixcbiAgXCJcdTc3NDBcIixcbiAgXCJcdThGQzdcIixcbiAgXCJcdTU0MTdcIixcbiAgXCJcdTU0NjJcIixcbiAgXCJcdTU0MjdcIixcbiAgXCJcdTU1NEFcIixcbiAgXCJcdTU0NDBcIixcbiAgXCJcdTRFNDhcIixcbiAgXCJcdTU2MUJcIixcbiAgXCJcdTY2MkZcIixcbiAgXCJcdTY3MDlcIixcbiAgXCJcdTZDQTFcdTY3MDlcIixcbiAgXCJcdTZDQTFcIixcbiAgXCJcdTU3MjhcIixcbiAgXCJcdTU0OENcIixcbiAgXCJcdTRFMEVcIixcbiAgXCJcdTUzQ0FcIixcbiAgXCJcdTYyMTZcIixcbiAgXCJcdTRFNUZcIixcbiAgXCJcdTVDMzFcIixcbiAgXCJcdTkwRkRcIixcbiAgXCJcdThGRDhcIixcbiAgXCJcdTUzQzhcIixcbiAgXCJcdTgwMENcIixcbiAgXCJcdTRGNDZcIixcbiAgXCJcdTVFNzZcdTRFMTRcIixcbiAgXCJcdTRFRTVcdTUzQ0FcIixcbiAgXCJcdThGRDlcdTRFMkFcIixcbiAgXCJcdTkwQTNcdTRFMkFcIixcbiAgXCJcdThGRDlcdTRFOUJcIixcbiAgXCJcdTkwQTNcdTRFOUJcIixcbiAgXCJcdTRFMDBcdTRFMkFcIixcbiAgXCJcdTRFMDBcdTc5Q0RcIixcbiAgXCJcdTRFMDBcdTRFOUJcIixcbiAgXCJcdTRFMDBcdTRFMEJcIixcbiAgXCJcdTVCODNcIixcbiAgXCJcdTRFRDZcIixcbiAgXCJcdTU5NzlcIixcbiAgXCJcdTYyMTFcIixcbiAgXCJcdTYyMTFcdTRFRUNcIixcbiAgXCJcdTRGNjBcIixcbiAgXCJcdTRGNjBcdTRFRUNcIixcbiAgXCJcdTRFRDZcdTRFRUNcIixcbiAgXCJcdTVCODNcdTRFRUNcIixcbiAgXCJcdTgxRUFcdTVERjFcIixcbiAgXCJcdThCRjdcdTk1RUVcIixcbiAgXCJcdThCRjdcIixcbiAgXCJcdTVFMkVcdTYyMTFcIixcbiAgXCJcdTlFQkJcdTcwRTZcIixcbiAgXCJcdTYwRjNcIixcbiAgXCJcdTYwRjNcdTg5ODFcIixcbiAgXCJcdTc3RTVcdTkwNTNcIixcbiAgXCJcdTY2MkZcdTU0MjZcIixcbiAgXCJcdTY2MkZcdTRFMERcdTY2MkZcIixcbiAgXCJcdTY3MDlcdTZDQTFcdTY3MDlcIixcbiAgXCJcdTRFQzBcdTRFNDhcIixcbiAgXCJcdTU0RUFcdTRFOUJcIixcbiAgXCJcdTU0RUFcdTRFMkFcIixcbiAgXCJcdTU0RUFcdTkxQ0NcIixcbiAgXCJcdTU0RUFcIixcbiAgXCJcdTYwMEVcdTRFNDhcIixcbiAgXCJcdTYwMEVcdTY4MzdcIixcbiAgXCJcdTYwMEVcdTRFNDhcdTY4MzdcIixcbiAgXCJcdTU5ODJcdTRGNTVcIixcbiAgXCJcdTRFM0FcdTRFQzBcdTRFNDhcIixcbiAgXCJcdTRFM0FcdTU1NjVcIixcbiAgXCJcdTU5MUFcdTVDMTFcIixcbiAgXCJcdTUxRTBcdTRFMkFcIixcbiAgXCJcdTUzRUZcdTRFRTVcIixcbiAgXCJcdTgwRkRcdTU5MUZcIixcbiAgXCJcdTk3MDBcdTg5ODFcIixcbiAgXCJcdTg5ODFcdTRFMERcdTg5ODFcIixcbiAgXCJcdTRFMERcdTY2MkZcIixcbiAgXCJcdTRFMERcdTRGMUFcIixcbiAgXCJcdTRFMERcdTgwRkRcIixcbiAgXCJcdTRFMERcdTg5ODFcIixcbiAgXCJcdTU5ODJcdTY3OUNcIixcbiAgXCJcdTRGNDZcdTY2MkZcIixcbiAgXCJcdTcxMzZcdTU0MEVcIixcbiAgXCJcdTU2RTBcdTRFM0FcIixcbiAgXCJcdTYyNDBcdTRFRTVcIixcbiAgXCJcdTU2RTBcdTZCNjRcIixcbiAgXCJcdTc1MzFcdTRFOEVcIixcbiAgXCJcdTRFM0FcdTRFODZcIixcbiAgXCJcdTkwMUFcdThGQzdcIixcbiAgXCJcdThGREJcdTg4NENcIixcbiAgXCJcdTRGN0ZcdTc1MjhcIixcbiAgXCJcdTY4MzlcdTYzNkVcIixcbiAgXCJcdTYzMDlcdTcxNjdcIixcbiAgXCJcdTUxNzNcdTRFOEVcIixcbiAgXCJcdTVCRjlcdTRFOEVcIixcbiAgXCJcdTUxNzZcdTRFMkRcIixcbiAgXCJcdTUxNzZcdTRFRDZcIixcbiAgXCJcdTUxNzZcdTVCODNcIixcbiAgXCJcdTY1RjZcdTUwMTlcIixcbiAgXCJcdTczQjBcdTU3MjhcIixcbiAgXCJcdTc2RUVcdTUyNERcIixcbiAgXCJcdTc2RjRcdTYzQTVcIixcbiAgXCJcdTRFM0JcdTg5ODFcIixcbiAgXCJcdTUzMDVcdTYyRUNcIixcbiAgXCJcdTU5ODJcdTRFMEJcIixcbiAgXCJcdTRFRTVcdTRFMEJcIixcbiAgXCJcdTRFRTVcdTRFMEFcIixcbiAgXCJcdTRFNEJcdTk1RjRcIixcbiAgXCJcdTRFNEJcdTU0MEVcIixcbiAgXCJcdTRFNEJcdTUyNERcIixcbiAgXCJcdThGRDlcdTkxQ0NcIixcbiAgXCJcdTkwQTNcdTkxQ0NcIixcbiAgXCJcdTYyMTZcdTgwMDVcIixcbiAgXCJcdTgwMENcdTRFMTRcIixcbiAgXCJcdTRFMERcdThGQzdcIixcbiAgXCJcdTUzRUFcdTY3MDlcIixcbiAgXCJcdThGRDhcdTY3MDlcIixcbiAgXCJcdTYyNDBcdTY3MDlcIixcbiAgXCJcdTZCQ0ZcdTRFMkFcIixcbiAgXCJcdTU0MDRcdTc5Q0RcIixcbiAgXCJcdTRFMDBcdTVCOUFcIixcbiAgXCJcdTRFMDBcdThENzdcIixcbiAgXCJcdTRFMDBcdTgyMkNcIixcbiAgXCJcdTU3RkFcdTY3MkNcIixcbiAgXCJcdTUxNzdcdTRGNTNcIixcbiAgXCJcdTc2RjhcdTUxNzNcIixcbiAgXCJcdTVCRjlcdTVFOTRcIixcbiAgXCJcdTVERjJcdTdFQ0ZcIixcbiAgXCJcdTVDMzFcdTY2MkZcIixcbiAgXCJcdThGRDhcdTY2MkZcIixcbiAgXCJcdTUzRUZcdTgwRkRcIixcbiAgXCJcdTVFOTRcdThCRTVcIixcbiAgXCJcdTVGNTNcdTUyNERcIixcbiAgXCJcdTlFRDhcdThCQTRcIixcbiAgXCJcdTY3MkNcdTU3MzBcIixcbiAgXCJcdTY1ODdcdTY4NjNcIixcbiAgXCJcdTk4NzlcdTc2RUVcIixcbiAgXCJcdThCRjRcdTY2MEVcIixcbiAgXCJcdTUxODVcdTVCQjlcIixcbiAgXCJcdTY1ODdcdTRFRjZcIixcbiAgXCJcdTc2RUVcdTVGNTVcIixcbiAgXCJcdTRFRTNcdTc4MDFcIixcbiAgXCJcdTk4NzVcdTk3NjJcIixcbiAgXCJcdTUyOUZcdTgwRkRcIixcbiAgXCJcdTkxNERcdTdGNkVcIixcbiAgXCJcdTU5MDRcdTc0MDZcIixcbiAgXCJcdThGRDRcdTU2REVcIixcbiAgXCJcdThCRjdcdTZDNDJcIixcbiAgXCJcdTY1NzBcdTYzNkVcIixcbiAgXCJcdTRGRTFcdTYwNkZcIixcbiAgXCJcdTY2RjRcdTY1QjBcIixcbiAgXCJcdTY1RTVcdTY3MUZcIixcbiAgXCJcdTUzQzJcdTgwMDNcIixcbiAgXCJcdTVCOUVcdTk2NDVcIixcbiAgXCJcdTU5ODJcdTRFMEJcIixcbiAgXCJcdThCRTZcdTg5QzFcIixcbiAgXCJcdTUzQzJcdTg5QzFcIixcbiAgXCJcdTRGOEJcdTU5ODJcIixcbiAgXCJcdTZCRDRcdTU5ODJcIixcbiAgXCJcdTRFRTVcdTUzQ0FcIixcbiAgXCJcdTU0MENcdTY1RjZcIixcbiAgXCJcdTUyMDZcdTUyMkJcIixcbiAgXCJcdTdFREZcdTRFMDBcIixcbiAgXCJcdTc1MjhcdTRFOEVcIixcbiAgXCJcdTRGNUNcdTRFM0FcIixcbiAgXCJcdThGREJcdTUxNjVcIixcbiAgXCJcdTYyNTNcdTVGMDBcIixcbiAgXCJcdTcwQjlcdTUxRkJcIixcbiAgXCJcdTY3RTVcdTc3MEJcIixcbiAgXCJcdTY1QjBcdTU4OUVcIixcbiAgXCJcdTRGRUVcdTY1MzlcIixcbiAgXCJcdTUyMjBcdTk2NjRcIixcbiAgXCJcdTRGRERcdTVCNThcIixcbiAgXCJcdTYzRDBcdTRFQTRcIixcbiAgXCJcdTVCOENcdTYyMTBcIixcbiAgXCJcdTVGMDBcdTU5Q0JcIixcbiAgXCJcdTdFRDNcdTY3NUZcIixcbiAgXCJcdTUzQzJcdTY1NzBcIixcbiAgXCJcdTVCNTdcdTZCQjVcIixcbiAgXCJcdTdDN0JcdTU3OEJcIixcbiAgXCJcdTU0MERcdTc5RjBcIixcbiAgXCJcdTVGQzVcdTk4N0JcIixcbiAgXCJcdTY2MkZcdTU0MjZcIixcbiAgXCJcdTU0Q0RcdTVFOTRcIixcbiAgXCJcdTcyQjZcdTYwMDFcIixcbiAgXCJcdTc5M0FcdTRGOEJcIixcbiAgXCJcdTU3MzBcdTU3NDBcIixcbiAgXCJcdTY1QjlcdTVGMEZcIixcbiAgXCJcdTYzQ0ZcdThGRjBcIixcbiAgXCJcdTdFRDNcdTY3ODRcIixcbiAgXCJcdTUyMTdcdTg4NjhcIixcbiAgXCJcdTY1RjZcdTk1RjRcIixcbiAgXCJcdThERUZcdTVGODRcIixcbiAgXCJcdTczQUZcdTU4ODNcIixcbiAgXCJcdThCRTZcdTYwQzVcIixcbiAgXCJcdTc4NkVcdThCQTRcIixcbiAgXCJcdTdFQzRcdTRFRjZcIixcbiAgXCJcdTRFRDNcdTVFOTNcIixcbiAgXCJcdTUxNjVcdTUzRTNcIixcbiAgXCJcdTZBMjFcdTU3NTdcIixcbiAgXCJcdTVDNTVcdTc5M0FcIixcbiAgXCJcdTVGMDBcdTUzRDFcIixcbiAgXCJcdTkwM0JcdThGOTFcIixcbiAgXCJcdTY4QjNcdTc0MDZcIixcbiAgXCJcdTdFREZcdThCQTFcIixcbiAgXCJcdThCQjBcdTVGNTVcIixcbiAgXCJcdTdDRkJcdTdFREZcIixcbiAgXCJcdTdCQTFcdTc0MDZcIixcbiAgXCJcdTVFNzNcdTUzRjBcIixcbiAgXCJcdTY3MERcdTUyQTFcIixcbiAgXCJcdTdBMEJcdTVFOEZcIixcbiAgXCJcdTc1MjhcdTYyMzdcIixcbiAgXCJcdTRFMUFcdTUyQTFcIixcbiAgXCJcdTUyNERcdTdBRUZcIixcbiAgXCJcdTU0MEVcdTdBRUZcIixcbiAgXCJcdTY3MkNcdTY3M0FcIixcbiAgXCJcdTZCNjNcdTVGMEZcIixcbiAgXCJcdTYyNjlcdTVDNTVcIixcbiAgXCJcdTYyODBcdTY3MkZcIixcbiAgXCJcdTcyNDhcdTY3MkNcIixcbiAgXCJcdTYyMTBcdTUyOUZcIixcbiAgXCJcdTY3RTVcdThCRTJcIixcbiAgXCJcdTgxRUFcdTUyQThcIixcbiAgXCJcdTY1NzRcdTRGNTNcIixcbiAgXCJcdTUxNkNcdTUxNzFcIixcbiAgXCJcdTRFMTNcdTRFMUFcIixcbiAgXCJcdTk4OTFcdTZCMjFcIixcbiAgXCJcdTUyMDdcdTYzNjJcIixcbiAgXCJcdTUzRUZcdTc1MjhcIixcbiAgXCJcdTYzQTVcdTUzRTNcdTU3MzBcdTU3NDBcIixcbiAgXCJcdThCRjdcdTZDNDJcdTY1QjlcdTVGMEZcIixcbiAgXCJcdThCRjdcdTZDNDJcdTUzQzJcdTY1NzBcIixcbiAgXCJcdTU0Q0RcdTVFOTRcdTUzQzJcdTY1NzBcIixcbiAgXCJcdTU0Q0RcdTVFOTRcdTcyQjZcdTYwMDFcIixcbiAgXCJcdTY1NzBcdTYzNkVcdTdDN0JcdTU3OEJcIixcbiAgXCJcdTUzQzJcdTY1NzBcdTU0MERcdTc5RjBcIixcbiAgXCJcdTUzQzJcdTY1NzBcdThCRjRcdTY2MEVcIixcbiAgXCJcdTRFM0FcdTdBN0FcIixcbiAgXCJcdTY3NjVcdTZFOTBcIixcbiAgXCJcdTRFMDBcdTgxRjRcIixcbiAgXCJcdTUxNzNcdTdDRkJcIixcbiAgXCJcdTVERTVcdTRGNUNcIixcbiAgXCJcdTY2M0VcdTc5M0FcIixcbiAgXCJcdTZDRThcdTkxQ0FcIixcbiAgXCJcdTYzMDlcdTk0QUVcIixcbiAgXCJcdTVGQUFcdTczQUZcIixcbiAgXCJcdTY3MDBcdTY1QjBcIixcbiAgXCJcdTUxNkNcdTUzRjhcIixcbiAgXCJcdTUzRDFcdThENzdcIixcbiAgXCJcdTkwM0JcdThGOTFcdTY4QjNcdTc0MDZcIixcbiAgXCJcdTY2MTNcdTVGRDhcIixcbiAgXCJcdThFMjlcdTU3NTFcIixcbl0pXG5cbmNvbnN0IExBVElOX1NUT1AgPSBuZXcgU2V0KFtcbiAgXCJzcmNcIixcbiAgXCJ2dWVcIixcbiAgXCJpbmRleFwiLFxuICBcInJlYWRtZVwiLFxuICBcIm1kXCIsXG4gIFwianNcIixcbiAgXCJ0c1wiLFxuICBcImNzc1wiLFxuICBcImh0bWxcIixcbiAgXCJqc29uXCIsXG4gIFwicG5nXCIsXG4gIFwianBnXCIsXG4gIFwic3ZnXCIsXG4gIFwiZ2lmXCIsXG4gIFwid2VicFwiLFxuICBcInRydWVcIixcbiAgXCJmYWxzZVwiLFxuICBcIm51bGxcIixcbiAgXCJ1bmRlZmluZWRcIixcbiAgXCJmdW5jdGlvblwiLFxuICBcInJldHVyblwiLFxuICBcImNvbnN0XCIsXG4gIFwiaW1wb3J0XCIsXG4gIFwiZXhwb3J0XCIsXG4gIFwiZnJvbVwiLFxuICBcInRoaXNcIixcbiAgXCJ0aGF0XCIsXG4gIFwid2l0aFwiLFxuICBcImZvclwiLFxuICBcInRoZVwiLFxuICBcImFuZFwiLFxuICBcImh0dHBcIixcbiAgXCJodHRwc1wiLFxuICBcInd3d1wiLFxuICBcImNvbVwiLFxuICBcImdpdFwiLFxuICBcImNvcHlcIixcbiAgXCJtb2NrXCIsXG4gIFwiZGF0YVwiLFxuICBcImNvbXBvbmVudHNcIixcbiAgXCJ0YWJzXCIsXG4gIFwiZGl2XCIsXG4gIFwic3BhblwiLFxuICBcImNsYXNzXCIsXG4gIFwic3R5bGVcIixcbiAgXCJ0eXBlXCIsXG4gIFwibmFtZVwiLFxuICBcIml0ZW1cIixcbiAgXCJsaXN0XCIsXG4gIFwidGV4dFwiLFxuICBcInZhbHVlXCIsXG4gIFwicHJvcHNcIixcbiAgXCJlbWl0XCIsXG4gIFwicmVmXCIsXG4gIFwic3RyaW5nXCIsXG4gIFwiaW50ZWdlclwiLFxuICBcIm51bWJlclwiLFxuICBcImJvb2xlYW5cIixcbiAgXCJvYmplY3RcIixcbiAgXCJhcnJheVwiLFxuICBcInNjaGVtYVwiLFxuICBcImJvZHlcIixcbiAgXCJxdWVyeVwiLFxuICBcImhlYWRlclwiLFxuICBcInF1b3RcIixcbiAgXCJwb3N0XCIsXG4gIFwiZ2V0XCIsXG4gIFwicHV0XCIsXG4gIFwiaW50XCIsXG4gIFwibG9uZ1wiLFxuICBcImZsb2F0XCIsXG4gIFwiZG91YmxlXCIsXG4gIFwiYnl0ZVwiLFxuICBcImRhdGVcIixcbiAgXCJkYXRldGltZVwiLFxuICBcInZvaWRcIixcbiAgXCJhbnlcIixcbiAgXCJlbXNwXCIsXG4gIFwibmJzcFwiLFxuXSlcblxuY29uc3QgU0VHTUVOVEVSID0gKCgpID0+IHtcbiAgdHJ5IHtcbiAgICByZXR1cm4gbmV3IEludGwuU2VnbWVudGVyKFwiemhcIiwgeyBncmFudWxhcml0eTogXCJ3b3JkXCIgfSlcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIG51bGxcbiAgfVxufSkoKVxuXG5jb25zdCBTSU5HTEVfQ0pLID0gL15bXFx1MzQwMC1cXHU5ZmZmXSQvXG5cbmxldCB4bHN4TGliID0gbnVsbFxuXG5mdW5jdGlvbiB3b3JkQ2xvdWRQYXRoKHJvb3QpIHtcbiAgcmV0dXJuIHBhdGguam9pbihyb290LCBXT1JEX0NMT1VEX0ZJTEUpXG59XG5cbmZ1bmN0aW9uIHJlYWRXb3JkQ2xvdWQocm9vdCkge1xuICB0cnkge1xuICAgIGNvbnN0IHNhdmVkID0gSlNPTi5wYXJzZShmcy5yZWFkRmlsZVN5bmMod29yZENsb3VkUGF0aChyb290KSwgXCJ1dGY4XCIpKVxuICAgIGlmICghQXJyYXkuaXNBcnJheShzYXZlZD8ucHJvamVjdCkgfHwgIUFycmF5LmlzQXJyYXkoc2F2ZWQ/Lm1hdGVyaWFsKSkgcmV0dXJuIG51bGxcbiAgICByZXR1cm4gc2F2ZWRcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIG51bGxcbiAgfVxufVxuXG5mdW5jdGlvbiB3YWxrTWFya2Rvd24oZGlyLCBsaXN0ID0gW10pIHtcbiAgbGV0IG5hbWVzID0gW11cbiAgdHJ5IHtcbiAgICBuYW1lcyA9IGZzLnJlYWRkaXJTeW5jKGRpcilcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGxpc3RcbiAgfVxuICBmb3IgKGNvbnN0IG5hbWUgb2YgbmFtZXMpIHtcbiAgICBpZiAoU0tJUF9ESVIuaGFzKG5hbWUpIHx8IG5hbWUuc3RhcnRzV2l0aChcIi5cIikpIGNvbnRpbnVlXG4gICAgY29uc3QgZnVsbCA9IHBhdGguam9pbihkaXIsIG5hbWUpXG4gICAgbGV0IHN0YXRcbiAgICB0cnkge1xuICAgICAgc3RhdCA9IGZzLnN0YXRTeW5jKGZ1bGwpXG4gICAgfSBjYXRjaCB7XG4gICAgICBjb250aW51ZVxuICAgIH1cbiAgICBpZiAoc3RhdC5pc0RpcmVjdG9yeSgpKSB3YWxrTWFya2Rvd24oZnVsbCwgbGlzdClcbiAgICBlbHNlIGlmIChuYW1lLmVuZHNXaXRoKFwiLm1kXCIpICYmICFuYW1lLmVuZHNXaXRoKFwiLnNvdXJjZS5tZFwiKSkgbGlzdC5wdXNoKGZ1bGwpXG4gIH1cbiAgcmV0dXJuIGxpc3Rcbn1cblxuZnVuY3Rpb24gdG9MaW5rKHJvb3QsIGZpbGUpIHtcbiAgbGV0IHJlbCA9IHBhdGgucmVsYXRpdmUocm9vdCwgZmlsZSkuc3BsaXQocGF0aC5zZXApLmpvaW4oXCIvXCIpXG4gIHJlbCA9IHJlbC5yZXBsYWNlKC9cXC5tZCQvLCBcIlwiKVxuICBpZiAocmVsID09PSBcImluZGV4XCIpIHJldHVybiBcIi9cIlxuICBpZiAocmVsLmVuZHNXaXRoKFwiL2luZGV4XCIpKSByZWwgPSByZWwuc2xpY2UoMCwgLVwiL2luZGV4XCIubGVuZ3RoKVxuICByZXR1cm4gYC8ke3JlbH1gXG59XG5cbmZ1bmN0aW9uIGRvY1RpdGxlKGZpbGUpIHtcbiAgcmV0dXJuIHBhdGguYmFzZW5hbWUoZmlsZSwgXCIubWRcIikucmVwbGFjZSgvXlxcZCstLywgXCJcIilcbn1cblxuZnVuY3Rpb24gc3RyaXBGcm9udG1hdHRlcih0ZXh0KSB7XG4gIGlmICghdGV4dC5zdGFydHNXaXRoKFwiLS0tXCIpKSByZXR1cm4gdGV4dFxuICBjb25zdCBlbmQgPSB0ZXh0LmluZGV4T2YoXCJcXG4tLS1cIiwgMylcbiAgaWYgKGVuZCA9PT0gLTEpIHJldHVybiB0ZXh0XG4gIHJldHVybiB0ZXh0LnNsaWNlKGVuZCArIDQpXG59XG5cbmZ1bmN0aW9uIHBsYWluTGluZShsaW5lKSB7XG4gIHJldHVybiBsaW5lXG4gICAgLnJlcGxhY2UoLyFcXFtbXlxcXV0qXVxcKFteKV0qXFwpL2csIFwiIFwiKVxuICAgIC5yZXBsYWNlKC9cXFsoW15cXF1dKildXFwoW14pXSpcXCkvZywgXCIkMVwiKVxuICAgIC5yZXBsYWNlKC9gW15gXStgL2csIFwiIFwiKVxuICAgIC5yZXBsYWNlKC88W14+XSs+L2csIFwiIFwiKVxuICAgIC5yZXBsYWNlKC9odHRwcz86XFwvXFwvXFxTKy9nLCBcIiBcIilcbiAgICAucmVwbGFjZSgvJig/OiNcXGQrfCN4W1xcZGEtZl0rfFthLXpdKyk7L2dpLCBcIiBcIilcbiAgICAucmVwbGFjZSgvXiN7MSw2fVxccysvLCBcIlwiKVxuICAgIC5yZXBsYWNlKC9bKl9+PnxcXFxcXS9nLCBcIiBcIilcbn1cblxuZnVuY3Rpb24gYWNjZXB0KHRva2VuLCBhbGxvd0xhdGluKSB7XG4gIGlmICghdG9rZW4gfHwgU1RPUF9XT1JEUy5oYXModG9rZW4pKSByZXR1cm4gZmFsc2VcbiAgaWYgKC9eW1xcdTM0MDAtXFx1OWZmZl17Miw4fSQvLnRlc3QodG9rZW4pKSByZXR1cm4gdHJ1ZVxuICBpZiAoIWFsbG93TGF0aW4pIHJldHVybiBmYWxzZVxuICBjb25zdCBsYXRpbiA9IHRva2VuLnRvTG93ZXJDYXNlKClcbiAgaWYgKC9eW2Etel1bYS16MC05LV17MiwxNn0kLy50ZXN0KGxhdGluKSAmJiAhTEFUSU5fU1RPUC5oYXMobGF0aW4pKSByZXR1cm4gdHJ1ZVxuICByZXR1cm4gZmFsc2Vcbn1cblxuZnVuY3Rpb24gZ3JhbXNPZihjaGFycykge1xuICBjb25zdCB0ZXh0ID0gY2hhcnMuam9pbihcIlwiKVxuICBpZiAodGV4dC5sZW5ndGggPCAyKSByZXR1cm4gW11cbiAgY29uc3QgbWF4TiA9IHRleHQubGVuZ3RoIDw9IDYgPyA0IDogMlxuICBjb25zdCBvdXQgPSBbXVxuICBmb3IgKGxldCBuID0gMjsgbiA8PSBNYXRoLm1pbihtYXhOLCB0ZXh0Lmxlbmd0aCk7IG4rKykge1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDw9IHRleHQubGVuZ3RoIC0gbjsgaSsrKSBvdXQucHVzaCh0ZXh0LnNsaWNlKGksIGkgKyBuKSlcbiAgfVxuICByZXR1cm4gb3V0XG59XG5cbmZ1bmN0aW9uIHNlZ21lbnQodGV4dCkge1xuICBjb25zdCBzb3VyY2UgPSBTdHJpbmcodGV4dCB8fCBcIlwiKVxuICBpZiAoIXNvdXJjZS50cmltKCkpIHJldHVybiBbXVxuICBpZiAoIVNFR01FTlRFUikge1xuICAgIGNvbnN0IGNodW5rcyA9IHNvdXJjZS5tYXRjaCgvW1xcdTM0MDAtXFx1OWZmZl17Miw0fXxbQS1aYS16XVtBLVphLXowLTktXXsyLDIwfS9nKSB8fCBbXVxuICAgIHJldHVybiBjaHVua3NcbiAgfVxuICBjb25zdCB0b2tlbnMgPSBbXVxuICBsZXQgcnVuID0gW11cbiAgY29uc3QgZmx1c2ggPSAoKSA9PiB7XG4gICAgdG9rZW5zLnB1c2goLi4uZ3JhbXNPZihydW4pKVxuICAgIHJ1biA9IFtdXG4gIH1cbiAgZm9yIChjb25zdCBwYXJ0IG9mIFNFR01FTlRFUi5zZWdtZW50KHNvdXJjZSkpIHtcbiAgICBpZiAoIXBhcnQuaXNXb3JkTGlrZSkge1xuICAgICAgZmx1c2goKVxuICAgICAgY29udGludWVcbiAgICB9XG4gICAgY29uc3QgdG9rZW4gPSBwYXJ0LnNlZ21lbnQudHJpbSgpXG4gICAgaWYgKCF0b2tlbikgY29udGludWVcbiAgICBpZiAoU0lOR0xFX0NKSy50ZXN0KHRva2VuKSkge1xuICAgICAgaWYgKFNUT1BfV09SRFMuaGFzKHRva2VuKSkgZmx1c2goKVxuICAgICAgZWxzZSBydW4ucHVzaCh0b2tlbilcbiAgICAgIGNvbnRpbnVlXG4gICAgfVxuICAgIGZsdXNoKClcbiAgICB0b2tlbnMucHVzaCh0b2tlbilcbiAgfVxuICBmbHVzaCgpXG4gIHJldHVybiB0b2tlbnNcbn1cblxuZnVuY3Rpb24gdG9rZW5LZXkodG9rZW4pIHtcbiAgcmV0dXJuIC9bQS1aYS16XS8udGVzdCh0b2tlbikgPyB0b2tlbi50b0xvd2VyQ2FzZSgpIDogdG9rZW5cbn1cblxuZnVuY3Rpb24gZG9jV2hlcmUocmVsLCB0aXRsZSkge1xuICBjb25zdCBwYXJ0cyA9IHJlbC5yZXBsYWNlKC9cXC5tZCQvLCBcIlwiKS5zcGxpdChcIi9cIilcbiAgaWYgKHBhcnRzW3BhcnRzLmxlbmd0aCAtIDFdID09PSBcImluZGV4XCIpIHBhcnRzLnBvcCgpXG4gIGNvbnN0IHNraXAgPSBuZXcgU2V0KFtcInByb2plY3RcIiwgXCJcdTU0MDRcdTk4NzlcdTc2RUVcdTRFRDNcdTVFOTNcIiwgXCJcdTUyNERcdTdBRUZcdTRFRDNcdTVFOTNcdTY1ODdcdTY4NjNcIl0pXG4gIGNvbnN0IHNob3duID0gcGFydHNcbiAgICAuZmlsdGVyKChwYXJ0KSA9PiBwYXJ0ICYmICFza2lwLmhhcyhwYXJ0KSlcbiAgICAubWFwKChwYXJ0KSA9PiBwYXJ0LnJlcGxhY2UoL15cXGQrLS8sIFwiXCIpLnJlcGxhY2UoL15aLS8sIFwiXCIpKVxuICBpZiAoIXNob3duLmxlbmd0aCkgcmV0dXJuIHRpdGxlXG4gIHJldHVybiBzaG93bi5qb2luKFwiIC8gXCIpXG59XG5cbmZ1bmN0aW9uIGFkZFRva2VuKGJ1Y2tldCwgdG9rZW4sIHdlaWdodCwgbGluaywgdGl0bGUsIHdoZXJlLCBhbGxvd0xhdGluLCBoaXQsIG5vaXNlKSB7XG4gIGNvbnN0IGtleSA9IHRva2VuS2V5KHRva2VuKVxuICBpZiAoIWFjY2VwdChrZXksIGFsbG93TGF0aW4pKSByZXR1cm5cbiAgaWYgKG5vaXNlICYmIE1BVEVSSUFMX05PSVNFLmhhcyhrZXkpKSByZXR1cm5cbiAgbGV0IGl0ZW0gPSBidWNrZXQuZ2V0KGtleSlcbiAgaWYgKCFpdGVtKSB7XG4gICAgaXRlbSA9IHsgdGV4dDoga2V5LCB3ZWlnaHQ6IDAsIGNvdW50OiAwLCBkb2NzOiBuZXcgTWFwKCkgfVxuICAgIGJ1Y2tldC5zZXQoa2V5LCBpdGVtKVxuICB9XG4gIGl0ZW0ud2VpZ2h0ICs9IHdlaWdodFxuICBpdGVtLmNvdW50ICs9IGhpdFxuICBjb25zdCBkb2MgPSBpdGVtLmRvY3MuZ2V0KGxpbmspIHx8IHsgd2VpZ2h0OiAwLCB0aXRsZSwgd2hlcmUsIGNvdW50OiAwIH1cbiAgZG9jLndlaWdodCArPSB3ZWlnaHRcbiAgZG9jLmNvdW50ICs9IGhpdFxuICBpdGVtLmRvY3Muc2V0KGxpbmssIGRvYylcbn1cblxuZnVuY3Rpb24gZmVlZChidWNrZXQsIHRleHQsIHdlaWdodCwgbGluaywgdGl0bGUsIHdoZXJlLCB3aXRoUGhyYXNlLCBub2lzZSkge1xuICBjb25zdCBzZWVuID0gbmV3IFNldCgpXG4gIGZvciAoY29uc3QgdG9rZW4gb2Ygc2VnbWVudCh0ZXh0KSkge1xuICAgIGFkZFRva2VuKGJ1Y2tldCwgdG9rZW4sIHdlaWdodCwgbGluaywgdGl0bGUsIHdoZXJlLCB3aXRoUGhyYXNlLCAxLCBub2lzZSlcbiAgICBzZWVuLmFkZCh0b2tlbktleSh0b2tlbikpXG4gIH1cbiAgaWYgKCF3aXRoUGhyYXNlKSByZXR1cm5cbiAgY29uc3QgcGhyYXNlcyA9IHRleHQubWF0Y2goL1tcXHUzNDAwLVxcdTlmZmZdKy9nKSB8fCBbXVxuICBmb3IgKGNvbnN0IHBocmFzZSBvZiBwaHJhc2VzKSB7XG4gICAgaWYgKHBocmFzZS5sZW5ndGggPCAyIHx8IHBocmFzZS5sZW5ndGggPiA4KSBjb250aW51ZVxuICAgIGNvbnN0IGJvb3N0ID0gcGhyYXNlLmxlbmd0aCA+PSAzID8gd2VpZ2h0ICogMiA6IHdlaWdodFxuICAgIGFkZFRva2VuKGJ1Y2tldCwgcGhyYXNlLCBib29zdCwgbGluaywgdGl0bGUsIHdoZXJlLCBmYWxzZSwgc2Vlbi5oYXMocGhyYXNlKSA/IDAgOiAxLCBub2lzZSlcbiAgfVxufVxuXG5mdW5jdGlvbiBwcm9qZWN0TmFtZShyZWwpIHtcbiAgY29uc3QgbWF0Y2hlZCA9IHJlbC5tYXRjaCgvXnByb2plY3RcXC9cdTU0MDRcdTk4NzlcdTc2RUVcdTRFRDNcdTVFOTNcXC8oW14vXSspXFwvLylcbiAgaWYgKCFtYXRjaGVkKSByZXR1cm4gXCJcIlxuICByZXR1cm4gbWF0Y2hlZFsxXS5yZXBsYWNlKC9eXFxkKy0vLCBcIlwiKVxufVxuXG5mdW5jdGlvbiByZWFkRmlsZVdvcmRzKHJvb3QsIGZpbGUsIGJ1Y2tldCkge1xuICBsZXQgcmF3ID0gXCJcIlxuICB0cnkge1xuICAgIHJhdyA9IGZzLnJlYWRGaWxlU3luYyhmaWxlLCBcInV0ZjhcIilcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuXG4gIH1cbiAgY29uc3QgbGluayA9IHRvTGluayhyb290LCBmaWxlKVxuICBjb25zdCB0aXRsZSA9IGRvY1RpdGxlKGZpbGUpXG4gIGNvbnN0IHJlbCA9IHBhdGgucmVsYXRpdmUocm9vdCwgZmlsZSkuc3BsaXQocGF0aC5zZXApLmpvaW4oXCIvXCIpXG4gIGNvbnN0IHdoZXJlID0gZG9jV2hlcmUocmVsLCB0aXRsZSlcbiAgZmVlZChidWNrZXQsIHRpdGxlLCA2LCBsaW5rLCB0aXRsZSwgd2hlcmUsIHRydWUpXG4gIGNvbnN0IHByb2plY3QgPSBwcm9qZWN0TmFtZShyZWwpXG4gIGlmIChwcm9qZWN0KSBmZWVkKGJ1Y2tldCwgcHJvamVjdCwgNCwgbGluaywgdGl0bGUsIHdoZXJlLCB0cnVlKVxuXG4gIGxldCBpbkZlbmNlID0gZmFsc2VcbiAgZm9yIChjb25zdCBsaW5lIG9mIHN0cmlwRnJvbnRtYXR0ZXIocmF3KS5zcGxpdChcIlxcblwiKSkge1xuICAgIGlmIChsaW5lLnN0YXJ0c1dpdGgoXCJgYGBcIikpIHtcbiAgICAgIGluRmVuY2UgPSAhaW5GZW5jZVxuICAgICAgY29udGludWVcbiAgICB9XG4gICAgaWYgKGluRmVuY2UpIGNvbnRpbnVlXG4gICAgY29uc3QgaGVhZGluZyA9IC9eI3sxLDZ9XFxzKy8udGVzdChsaW5lKVxuICAgIGNvbnN0IHRleHQgPSBwbGFpbkxpbmUobGluZSlcbiAgICBpZiAoIXRleHQudHJpbSgpKSBjb250aW51ZVxuICAgIGZlZWQoYnVja2V0LCB0ZXh0LCBoZWFkaW5nID8gNSA6IDEsIGxpbmssIHRpdGxlLCB3aGVyZSwgaGVhZGluZylcbiAgfVxufVxuXG5mdW5jdGlvbiBzdWJzdW1lZChlbnRyaWVzKSB7XG4gIGNvbnN0IGRyb3AgPSBuZXcgU2V0KClcbiAgZm9yIChjb25zdCBbc2hvcnQsIGxlZnRdIG9mIGVudHJpZXMpIHtcbiAgICBpZiAoc2hvcnQubGVuZ3RoID49IDQpIGNvbnRpbnVlXG4gICAgZm9yIChjb25zdCBbbG9uZywgcmlnaHRdIG9mIGVudHJpZXMpIHtcbiAgICAgIGlmIChsb25nLmxlbmd0aCA8PSBzaG9ydC5sZW5ndGggfHwgIWxvbmcuaW5jbHVkZXMoc2hvcnQpKSBjb250aW51ZVxuICAgICAgaWYgKHJpZ2h0LndlaWdodCA+PSBsZWZ0LndlaWdodCAqIDAuNzUpIHtcbiAgICAgICAgZHJvcC5hZGQoc2hvcnQpXG4gICAgICAgIGJyZWFrXG4gICAgICB9XG4gICAgfVxuICB9XG4gIHJldHVybiBkcm9wXG59XG5cbmZ1bmN0aW9uIGV4dE9mKGZpbGUpIHtcbiAgY29uc3QgbmFtZSA9IHBhdGguYmFzZW5hbWUoZmlsZSlcbiAgY29uc3QgaW5kZXggPSBuYW1lLmxhc3RJbmRleE9mKFwiLlwiKVxuICBpZiAoaW5kZXggPD0gMCkgcmV0dXJuIFwiXCJcbiAgcmV0dXJuIG5hbWUuc2xpY2UoaW5kZXggKyAxKS50b0xvd2VyQ2FzZSgpXG59XG5cbmZ1bmN0aW9uIGNsZWFuTmFtZShuYW1lLCBpc0ZpbGUpIHtcbiAgY29uc3QgYmFzZSA9IGlzRmlsZSA/IG5hbWUucmVwbGFjZSgvXFwuW14uXSskLywgXCJcIikgOiBuYW1lXG4gIHJldHVybiBiYXNlLnJlcGxhY2UoL15cXGQrLS8sIFwiXCIpLnJlcGxhY2UoL15aLS8sIFwiXCIpXG59XG5cbmZ1bmN0aW9uIG1hdGVyaWFsUm9vdE9mKCkge1xuICByZXR1cm4gTUFURVJJQUxfU09VUkNFX0RJUlxufVxuXG5mdW5jdGlvbiBlbmNvZGVSZWwocmVsKSB7XG4gIHJldHVybiByZWxcbiAgICAuc3BsaXQoXCIvXCIpXG4gICAgLm1hcCgocGFydCkgPT4gZW5jb2RlVVJJQ29tcG9uZW50KHBhcnQpKVxuICAgIC5qb2luKFwiL1wiKVxufVxuXG5mdW5jdGlvbiBtYXRlcmlhbExpbmsocmVsLCBpc0Rpcikge1xuICBjb25zdCBlbmNvZGVkID0gZW5jb2RlUmVsKHJlbClcbiAgY29uc3QgYmFzZSA9IGAvJHtNQVRFUklBTF9HUk9VUH0vJHtNQVRFUklBTF9OQU1FfWBcbiAgcmV0dXJuIGlzRGlyID8gYCR7YmFzZX0vJHtlbmNvZGVkfS9gIDogYCR7YmFzZX0vJHtlbmNvZGVkfS5zb3VyY2VgXG59XG5cbmZ1bmN0aW9uIG1hdGVyaWFsV2hlcmUocmVsLCBpc0Rpcikge1xuICBjb25zdCBwYXJ0cyA9IHJlbC5zcGxpdChcIi9cIikuZmlsdGVyKEJvb2xlYW4pXG4gIGlmICghaXNEaXIgJiYgcGFydHMubGVuZ3RoKSBwYXJ0c1twYXJ0cy5sZW5ndGggLSAxXSA9IGNsZWFuTmFtZShwYXJ0c1twYXJ0cy5sZW5ndGggLSAxXSwgdHJ1ZSlcbiAgY29uc3Qgc2hvd24gPSBwYXJ0cy5tYXAoKHBhcnQpID0+IGNsZWFuTmFtZShwYXJ0LCBmYWxzZSkpLmZpbHRlcihCb29sZWFuKVxuICByZXR1cm4gc2hvd24uam9pbihcIiAvIFwiKSB8fCBNQVRFUklBTF9OQU1FXG59XG5cbmZ1bmN0aW9uIHByb3RvdHlwZVN0YXJ0TmFtZShhYnNEaXIpIHtcbiAgaWYgKGZzLmV4aXN0c1N5bmMocGF0aC5qb2luKGFic0RpciwgXCJzdGFydF93aXRoX3BhZ2VzLmh0bWxcIikpKSByZXR1cm4gXCJzdGFydF93aXRoX3BhZ2VzLmh0bWxcIlxuICBpZiAoZnMuZXhpc3RzU3luYyhwYXRoLmpvaW4oYWJzRGlyLCBcInN0YXJ0Lmh0bWxcIikpICYmIGZzLmV4aXN0c1N5bmMocGF0aC5qb2luKGFic0RpciwgXCJkYXRhXCIpKSkgcmV0dXJuIFwic3RhcnQuaHRtbFwiXG4gIHJldHVybiBcIlwiXG59XG5cbmZ1bmN0aW9uIHJlYWRaaXBFbnRyeShmaWxlLCBlbnRyeSkge1xuICB0cnkge1xuICAgIHJldHVybiBleGVjRmlsZVN5bmMoXCJ1bnppcFwiLCBbXCItcFwiLCBmaWxlLCBlbnRyeV0sIHsgZW5jb2Rpbmc6IFwidXRmOFwiLCBtYXhCdWZmZXI6IEJPRFlfTElNSVQgfSlcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIFwiXCJcbiAgfVxufVxuXG5mdW5jdGlvbiB0aWR5VGV4dCh0ZXh0KSB7XG4gIHJldHVybiBTdHJpbmcodGV4dCB8fCBcIlwiKVxuICAgIC5yZXBsYWNlKC8mKD86cXVvdHxhcG9zfGFtcHxsdHxndHxuYnNwKTsvZ2ksIFwiIFwiKVxuICAgIC5yZXBsYWNlKC8mI1xcZCs7L2csIFwiIFwiKVxuICAgIC5yZXBsYWNlKC8mI3hbXFxkYS1mXSs7L2dpLCBcIiBcIilcbn1cblxuZnVuY3Rpb24geG1sVGV4dCh4bWwpIHtcbiAgcmV0dXJuIHRpZHlUZXh0KFxuICAgIFN0cmluZyh4bWwgfHwgXCJcIilcbiAgICAgIC5yZXBsYWNlKC88dzp0YWJcXC8+L2csIFwiIFwiKVxuICAgICAgLnJlcGxhY2UoLzx3OmJyXFwvPi9nLCBcIlxcblwiKVxuICAgICAgLnJlcGxhY2UoLzxhOmJyXFwvPi9nLCBcIlxcblwiKVxuICAgICAgLnJlcGxhY2UoLzxbXj5dKz4vZywgXCIgXCIpLFxuICApXG59XG5cbmZ1bmN0aW9uIHBwdHhUZXh0KGZpbGUpIHtcbiAgbGV0IGxpc3QgPSBcIlwiXG4gIHRyeSB7XG4gICAgbGlzdCA9IGV4ZWNGaWxlU3luYyhcInVuemlwXCIsIFtcIi1aMVwiLCBmaWxlXSwgeyBlbmNvZGluZzogXCJ1dGY4XCIsIG1heEJ1ZmZlcjogMTAyNCAqIDEwMjQgfSlcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIFwiXCJcbiAgfVxuICBjb25zdCBuYW1lcyA9IGxpc3Quc3BsaXQoXCJcXG5cIikuZmlsdGVyKChuYW1lKSA9PiAvXnBwdFxcL3NsaWRlc1xcL3NsaWRlXFxkK1xcLnhtbCQvLnRlc3QobmFtZSkpXG4gIHJldHVybiBuYW1lcy5tYXAoKG5hbWUpID0+IHhtbFRleHQocmVhZFppcEVudHJ5KGZpbGUsIG5hbWUpKSkuam9pbihcIlxcblwiKVxufVxuXG5mdW5jdGlvbiBzaGVldFRleHQoZmlsZSkge1xuICB0cnkge1xuICAgIGlmICgheGxzeExpYikgeGxzeExpYiA9IHJlcXVpcmUoXCJ4bHN4XCIpXG4gICAgY29uc3QgYm9vayA9IHhsc3hMaWIucmVhZEZpbGUoZmlsZSwgeyBjZWxsRGF0ZXM6IGZhbHNlIH0pXG4gICAgY29uc3QgcGFydHMgPSBbXVxuICAgIGZvciAoY29uc3QgbmFtZSBvZiBib29rLlNoZWV0TmFtZXMpIHtcbiAgICAgIHBhcnRzLnB1c2gobmFtZSlcbiAgICAgIGNvbnN0IHJvd3MgPSB4bHN4TGliLnV0aWxzLnNoZWV0X3RvX2pzb24oYm9vay5TaGVldHNbbmFtZV0sIHsgaGVhZGVyOiAxLCByYXc6IGZhbHNlLCBkZWZ2YWw6IFwiXCIgfSlcbiAgICAgIGZvciAoY29uc3Qgcm93IG9mIHJvd3MpIHtcbiAgICAgICAgaWYgKCFBcnJheS5pc0FycmF5KHJvdykpIGNvbnRpbnVlXG4gICAgICAgIGNvbnN0IGxpbmUgPSByb3dcbiAgICAgICAgICAubWFwKChjZWxsKSA9PiBTdHJpbmcoY2VsbCB8fCBcIlwiKS50cmltKCkpXG4gICAgICAgICAgLmZpbHRlcihCb29sZWFuKVxuICAgICAgICAgIC5qb2luKFwiIFwiKVxuICAgICAgICBpZiAobGluZSkgcGFydHMucHVzaChsaW5lKVxuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gcGFydHMuam9pbihcIlxcblwiKVxuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gXCJcIlxuICB9XG59XG5cbmZ1bmN0aW9uIHJlYWRNYXRlcmlhbEJvZHkoZmlsZSkge1xuICBsZXQgc2l6ZSA9IDBcbiAgdHJ5IHtcbiAgICBzaXplID0gZnMuc3RhdFN5bmMoZmlsZSkuc2l6ZVxuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gXCJcIlxuICB9XG4gIGlmICghc2l6ZSB8fCBzaXplID4gQk9EWV9MSU1JVCkgcmV0dXJuIFwiXCJcbiAgY29uc3QgZXh0ID0gZXh0T2YoZmlsZSlcbiAgdHJ5IHtcbiAgICBpZiAoZXh0ID09PSBcIm1kXCIgfHwgZXh0ID09PSBcInR4dFwiKSByZXR1cm4gZnMucmVhZEZpbGVTeW5jKGZpbGUsIFwidXRmOFwiKVxuICAgIGlmIChleHQgPT09IFwiZG9jeFwiKSByZXR1cm4geG1sVGV4dChyZWFkWmlwRW50cnkoZmlsZSwgXCJ3b3JkL2RvY3VtZW50LnhtbFwiKSlcbiAgICBpZiAoZXh0ID09PSBcInBwdHhcIikgcmV0dXJuIHBwdHhUZXh0KGZpbGUpXG4gICAgaWYgKGV4dCA9PT0gXCJ4bHN4XCIgfHwgZXh0ID09PSBcInhsc1wiKSByZXR1cm4gc2hlZXRUZXh0KGZpbGUpXG4gICAgaWYgKGV4dCA9PT0gXCJodG1sXCIgfHwgZXh0ID09PSBcImh0bVwiKSB7XG4gICAgICBjb25zdCBtYXRjaGVkID0gZnMucmVhZEZpbGVTeW5jKGZpbGUsIFwidXRmOFwiKS5tYXRjaCgvPHRpdGxlPihbXjxdKik8XFwvdGl0bGU+L2kpXG4gICAgICByZXR1cm4gbWF0Y2hlZCA/IG1hdGNoZWRbMV0udHJpbSgpIDogXCJcIlxuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIFwiXCJcbiAgfVxuICByZXR1cm4gXCJcIlxufVxuXG5mdW5jdGlvbiBjbGlwVGV4dCh0ZXh0KSB7XG4gIGNvbnN0IHZhbHVlID0gdGlkeVRleHQodGV4dClcbiAgaWYgKHZhbHVlLmxlbmd0aCA8PSBURVhUX0xJTUlUKSByZXR1cm4gdmFsdWVcbiAgcmV0dXJuIHZhbHVlLnNsaWNlKDAsIFRFWFRfTElNSVQpXG59XG5cbmZ1bmN0aW9uIGJvb3N0TWF0ZXJpYWxQYXRoKGJ1Y2tldCwgcmVsLCBsaW5rLCB0aXRsZSwgd2hlcmUsIGlzRGlyKSB7XG4gIGNvbnN0IHBhcnRzID0gcmVsLnNwbGl0KFwiL1wiKS5maWx0ZXIoQm9vbGVhbilcbiAgY29uc3QgbGVhZiA9IHBhcnRzW3BhcnRzLmxlbmd0aCAtIDFdIHx8IHRpdGxlXG4gIGNvbnN0IG5hbWUgPSBjbGVhbk5hbWUobGVhZiwgIWlzRGlyKVxuICBmZWVkKGJ1Y2tldCwgbmFtZSwgNiwgbGluaywgdGl0bGUsIHdoZXJlLCB0cnVlLCB0cnVlKVxuICBmb3IgKGNvbnN0IHBhcnQgb2YgcGFydHMuc2xpY2UoMCwgLTEpKSBmZWVkKGJ1Y2tldCwgY2xlYW5OYW1lKHBhcnQsIGZhbHNlKSwgNCwgbGluaywgdGl0bGUsIHdoZXJlLCB0cnVlLCB0cnVlKVxufVxuXG5mdW5jdGlvbiBjb2xsZWN0UHJvdG90eXBlVGV4dChhYnNEaXIsIGxpc3QgPSBbXSkge1xuICBsZXQgbmFtZXMgPSBbXVxuICB0cnkge1xuICAgIG5hbWVzID0gZnMucmVhZGRpclN5bmMoYWJzRGlyKVxuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gbGlzdFxuICB9XG4gIGZvciAoY29uc3QgbmFtZSBvZiBuYW1lcykge1xuICAgIGlmIChuYW1lLnN0YXJ0c1dpdGgoXCIuXCIpIHx8IE1BVEVSSUFMX1NLSVBfRElSLmhhcyhuYW1lKSkgY29udGludWVcbiAgICBjb25zdCBmdWxsID0gcGF0aC5qb2luKGFic0RpciwgbmFtZSlcbiAgICBsZXQgc3RhdFxuICAgIHRyeSB7XG4gICAgICBzdGF0ID0gZnMuc3RhdFN5bmMoZnVsbClcbiAgICB9IGNhdGNoIHtcbiAgICAgIGNvbnRpbnVlXG4gICAgfVxuICAgIGlmIChzdGF0LmlzRGlyZWN0b3J5KCkpIHtcbiAgICAgIGNvbGxlY3RQcm90b3R5cGVUZXh0KGZ1bGwsIGxpc3QpXG4gICAgICBjb250aW51ZVxuICAgIH1cbiAgICBjb25zdCBleHQgPSBleHRPZihuYW1lKVxuICAgIGlmIChleHQgPT09IFwiaHRtbFwiIHx8IGV4dCA9PT0gXCJodG1cIikgbGlzdC5wdXNoKGZ1bGwpXG4gIH1cbiAgcmV0dXJuIGxpc3Rcbn1cblxuZnVuY3Rpb24gbGlzdE1hdGVyaWFsKHJvb3QpIHtcbiAgY29uc3Qgc291cmNlRGlyID0gbWF0ZXJpYWxSb290T2Yocm9vdClcbiAgY29uc3QgcGFnZXMgPSBbXVxuICBjb25zdCBwcm90b3R5cGVzID0gW11cbiAgY29uc3QgdmlzaXQgPSAoYWJzRGlyLCByZWxEaXIpID0+IHtcbiAgICBpZiAocmVsRGlyICYmIHByb3RvdHlwZVN0YXJ0TmFtZShhYnNEaXIpKSB7XG4gICAgICBwcm90b3R5cGVzLnB1c2goeyBhYnNEaXIsIHJlbDogcmVsRGlyIH0pXG4gICAgICByZXR1cm5cbiAgICB9XG4gICAgbGV0IG5hbWVzID0gW11cbiAgICB0cnkge1xuICAgICAgbmFtZXMgPSBmcy5yZWFkZGlyU3luYyhhYnNEaXIpXG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm5cbiAgICB9XG4gICAgZm9yIChjb25zdCBuYW1lIG9mIG5hbWVzKSB7XG4gICAgICBpZiAobmFtZS5zdGFydHNXaXRoKFwiLlwiKSB8fCBNQVRFUklBTF9TS0lQX0RJUi5oYXMobmFtZSkpIGNvbnRpbnVlXG4gICAgICBjb25zdCBmdWxsID0gcGF0aC5qb2luKGFic0RpciwgbmFtZSlcbiAgICAgIGNvbnN0IHJlbCA9IHJlbERpciA/IGAke3JlbERpcn0vJHtuYW1lfWAgOiBuYW1lXG4gICAgICBsZXQgc3RhdFxuICAgICAgdHJ5IHtcbiAgICAgICAgc3RhdCA9IGZzLnN0YXRTeW5jKGZ1bGwpXG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgY29udGludWVcbiAgICAgIH1cbiAgICAgIGlmIChzdGF0LmlzRGlyZWN0b3J5KCkpIHtcbiAgICAgICAgdmlzaXQoZnVsbCwgcmVsKVxuICAgICAgICBjb250aW51ZVxuICAgICAgfVxuICAgICAgY29uc3QgZXh0ID0gZXh0T2YobmFtZSlcbiAgICAgIGlmIChbXCJtZFwiLCBcInR4dFwiLCBcImRvY3hcIiwgXCJwcHR4XCIsIFwieGxzeFwiLCBcInhsc1wiLCBcInBkZlwiLCBcImh0bWxcIiwgXCJodG1cIl0uaW5jbHVkZXMoZXh0KSlcbiAgICAgICAgcGFnZXMucHVzaCh7IGZpbGU6IGZ1bGwsIHJlbCB9KVxuICAgIH1cbiAgfVxuICBpZiAoZnMuZXhpc3RzU3luYyhzb3VyY2VEaXIpKSB2aXNpdChzb3VyY2VEaXIsIFwiXCIpXG4gIHJldHVybiB7IHBhZ2VzLCBwcm90b3R5cGVzIH1cbn1cblxuZnVuY3Rpb24gd29yZHNGcm9tQnVja2V0KGJ1Y2tldCkge1xuICBjb25zdCBlbnRyaWVzID0gWy4uLmJ1Y2tldC5lbnRyaWVzKCldLmZpbHRlcigoWywgaXRlbV0pID0+IGl0ZW0ud2VpZ2h0ID49IDYgfHwgaXRlbS5kb2NzLnNpemUgPj0gMilcbiAgY29uc3QgZHJvcCA9IHN1YnN1bWVkKGVudHJpZXMpXG4gIHJldHVybiBlbnRyaWVzXG4gICAgLmZpbHRlcigoW2tleV0pID0+ICFkcm9wLmhhcyhrZXkpKVxuICAgIC5tYXAoKFssIGl0ZW1dKSA9PiAoe1xuICAgICAgdGV4dDogaXRlbS50ZXh0LFxuICAgICAgd2VpZ2h0OiBNYXRoLnJvdW5kKGl0ZW0ud2VpZ2h0KSxcbiAgICAgIGNvdW50OiBpdGVtLmNvdW50LFxuICAgICAgZG9jczogWy4uLml0ZW0uZG9jcy5lbnRyaWVzKCldXG4gICAgICAgIC5tYXAoKFtsaW5rLCBkb2NdKSA9PiAoe1xuICAgICAgICAgIGxpbmssXG4gICAgICAgICAgdGl0bGU6IGRvYy50aXRsZSxcbiAgICAgICAgICB3aGVyZTogZG9jLndoZXJlLFxuICAgICAgICAgIGNvdW50OiBkb2MuY291bnQsXG4gICAgICAgIH0pKVxuICAgICAgICAuZmlsdGVyKChkb2MpID0+IGRvYy5jb3VudCA+IDApXG4gICAgICAgIC5zb3J0KChhLCBiKSA9PiBiLmNvdW50IC0gYS5jb3VudCB8fCBhLndoZXJlLmxvY2FsZUNvbXBhcmUoYi53aGVyZSwgXCJ6aFwiKSksXG4gICAgfSkpXG4gICAgLnNvcnQoKGEsIGIpID0+IGIud2VpZ2h0IC0gYS53ZWlnaHQgfHwgYi5jb3VudCAtIGEuY291bnQgfHwgYS50ZXh0LmxvY2FsZUNvbXBhcmUoYi50ZXh0LCBcInpoXCIpKVxuICAgIC5zbGljZSgwLCBXT1JEX0xJTUlUKVxufVxuXG5mdW5jdGlvbiBwcm9qZWN0TWF0ZXJpYWxXaGVyZShyZWwsIHRpdGxlKSB7XG4gIGNvbnN0IHBhcnRzID0gcmVsLnNwbGl0KFwiL1wiKVxuICBjb25zdCBza2lwID0gbmV3IFNldChbXCJwcm9qZWN0XCIsIFwiXHU1NDA0XHU5ODc5XHU3NkVFXHU0RUQzXHU1RTkzXCJdKVxuICBjb25zdCBzaG93biA9IHBhcnRzLmZpbHRlcigocGFydCkgPT4gcGFydCAmJiAhc2tpcC5oYXMocGFydCkpXG4gIHNob3duW3Nob3duLmxlbmd0aCAtIDFdID0gdGl0bGVcbiAgcmV0dXJuIHNob3duLm1hcCgocGFydCkgPT4gcGFydC5yZXBsYWNlKC9eXFxkKy0vLCBcIlwiKS5yZXBsYWNlKC9eWi0vLCBcIlwiKSkuam9pbihcIiAvIFwiKVxufVxuXG5mdW5jdGlvbiBsaXN0UHJvamVjdE1hdGVyaWFsRmlsZXMocm9vdCkge1xuICBjb25zdCBiYXNlID0gcGF0aC5qb2luKHJvb3QsIFwicHJvamVjdFwiLCBcIlx1NTQwNFx1OTg3OVx1NzZFRVx1NEVEM1x1NUU5M1wiKVxuICBjb25zdCBmaWxlcyA9IFtdXG4gIGlmICghZnMuZXhpc3RzU3luYyhiYXNlKSkgcmV0dXJuIGZpbGVzXG4gIGNvbnN0IHZpc2l0ID0gKGRpcikgPT4ge1xuICAgIGxldCBuYW1lcyA9IFtdXG4gICAgdHJ5IHtcbiAgICAgIG5hbWVzID0gZnMucmVhZGRpclN5bmMoZGlyKVxuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuXG4gICAgfVxuICAgIGZvciAoY29uc3QgbmFtZSBvZiBuYW1lcykge1xuICAgICAgaWYgKG5hbWUuc3RhcnRzV2l0aChcIi5cIikgfHwgbmFtZSA9PT0gXCJfZmlsZVwiIHx8IG5hbWUuZW5kc1dpdGgoXCIuc291cmNlLm1kXCIpKSBjb250aW51ZVxuICAgICAgY29uc3QgZnVsbCA9IHBhdGguam9pbihkaXIsIG5hbWUpXG4gICAgICBsZXQgc3RhdFxuICAgICAgdHJ5IHtcbiAgICAgICAgc3RhdCA9IGZzLnN0YXRTeW5jKGZ1bGwpXG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgY29udGludWVcbiAgICAgIH1cbiAgICAgIGlmIChzdGF0LmlzRGlyZWN0b3J5KCkpIHZpc2l0KGZ1bGwpXG4gICAgICBlbHNlIGlmIChoYXNTZWFyY2hCb2R5KG5hbWUpKSBmaWxlcy5wdXNoKGZ1bGwpXG4gICAgfVxuICB9XG4gIGZvciAoY29uc3QgbmFtZSBvZiBmcy5yZWFkZGlyU3luYyhiYXNlKSkge1xuICAgIGlmIChuYW1lLnN0YXJ0c1dpdGgoXCIuXCIpKSBjb250aW51ZVxuICAgIGNvbnN0IGRpciA9IHBhdGguam9pbihiYXNlLCBuYW1lLCBQUk9KRUNUX01BVEVSSUFMX05BTUUpXG4gICAgaWYgKCFmcy5leGlzdHNTeW5jKGRpcikpIGNvbnRpbnVlXG4gICAgdmlzaXQoZGlyKVxuICB9XG4gIHJldHVybiBmaWxlc1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkUHJvamVjdE1hdGVyaWFsV29yZHMocm9vdCwgZmlsZSwgYnVja2V0KSB7XG4gIGNvbnN0IHJlbCA9IHBhdGgucmVsYXRpdmUocm9vdCwgZmlsZSkuc3BsaXQocGF0aC5zZXApLmpvaW4oXCIvXCIpXG4gIGNvbnN0IGxpbmsgPSBwcm9qZWN0TWF0ZXJpYWxQYWdlTGlua0Zyb21Sb290KHJlbClcbiAgaWYgKCFsaW5rKSByZXR1cm5cbiAgY29uc3QgdGl0bGUgPSBwYXRoLmJhc2VuYW1lKGZpbGUpLnJlcGxhY2UoL1xcLlteLl0rJC8sIFwiXCIpXG4gIGNvbnN0IHdoZXJlID0gcHJvamVjdE1hdGVyaWFsV2hlcmUocmVsLCB0aXRsZSlcbiAgZmVlZChidWNrZXQsIHRpdGxlLCA2LCBsaW5rLCB0aXRsZSwgd2hlcmUsIHRydWUpXG4gIGNvbnN0IHByb2plY3QgPSBwcm9qZWN0TmFtZShyZWwpXG4gIGlmIChwcm9qZWN0KSBmZWVkKGJ1Y2tldCwgcHJvamVjdCwgNCwgbGluaywgdGl0bGUsIHdoZXJlLCB0cnVlKVxuICBjb25zdCBib2R5ID0gYXdhaXQgcmVhZFNlYXJjaFRleHQoZmlsZSwgVEVYVF9MSU1JVClcbiAgaWYgKGJvZHkudHJpbSgpKSBmZWVkKGJ1Y2tldCwgYm9keSwgMSwgbGluaywgdGl0bGUsIHdoZXJlLCB0cnVlLCB0cnVlKVxufVxuXG5hc3luYyBmdW5jdGlvbiBidWlsZFByb2plY3RXb3Jkcyhyb290KSB7XG4gIGNvbnN0IGJ1Y2tldCA9IG5ldyBNYXAoKVxuICBjb25zdCBmaWxlcyA9IHdhbGtNYXJrZG93bihwYXRoLmpvaW4ocm9vdCwgXCJwcm9qZWN0XCIpKVxuICBmb3IgKGNvbnN0IGZpbGUgb2YgZmlsZXMpIHJlYWRGaWxlV29yZHMocm9vdCwgZmlsZSwgYnVja2V0KVxuICBmb3IgKGNvbnN0IGZpbGUgb2YgbGlzdFByb2plY3RNYXRlcmlhbEZpbGVzKHJvb3QpKSBhd2FpdCByZWFkUHJvamVjdE1hdGVyaWFsV29yZHMocm9vdCwgZmlsZSwgYnVja2V0KVxuICByZXR1cm4gd29yZHNGcm9tQnVja2V0KGJ1Y2tldClcbn1cblxuZnVuY3Rpb24gYnVpbGRNYXRlcmlhbFdvcmRzKHJvb3QpIHtcbiAgY29uc3QgYnVja2V0ID0gbmV3IE1hcCgpXG4gIGNvbnN0IHsgcGFnZXMsIHByb3RvdHlwZXMgfSA9IGxpc3RNYXRlcmlhbChyb290KVxuICBmb3IgKGNvbnN0IHBhZ2Ugb2YgcGFnZXMpIHtcbiAgICBjb25zdCB0aXRsZSA9IGNsZWFuTmFtZShwYXRoLmJhc2VuYW1lKHBhZ2UucmVsKSwgdHJ1ZSlcbiAgICBjb25zdCB3aGVyZSA9IG1hdGVyaWFsV2hlcmUocGFnZS5yZWwsIGZhbHNlKVxuICAgIGNvbnN0IGxpbmsgPSBtYXRlcmlhbExpbmsocGFnZS5yZWwsIGZhbHNlKVxuICAgIGJvb3N0TWF0ZXJpYWxQYXRoKGJ1Y2tldCwgcGFnZS5yZWwsIGxpbmssIHRpdGxlLCB3aGVyZSwgZmFsc2UpXG4gICAgY29uc3QgYm9keSA9IGNsaXBUZXh0KHJlYWRNYXRlcmlhbEJvZHkocGFnZS5maWxlKSlcbiAgICBpZiAoYm9keS50cmltKCkpIGZlZWQoYnVja2V0LCBib2R5LCAxLCBsaW5rLCB0aXRsZSwgd2hlcmUsIHRydWUsIHRydWUpXG4gIH1cbiAgZm9yIChjb25zdCBpdGVtIG9mIHByb3RvdHlwZXMpIHtcbiAgICBjb25zdCB0aXRsZSA9IGNsZWFuTmFtZShwYXRoLmJhc2VuYW1lKGl0ZW0ucmVsKSwgZmFsc2UpXG4gICAgY29uc3Qgd2hlcmUgPSBtYXRlcmlhbFdoZXJlKGl0ZW0ucmVsLCB0cnVlKVxuICAgIGNvbnN0IGxpbmsgPSBtYXRlcmlhbExpbmsoaXRlbS5yZWwsIHRydWUpXG4gICAgYm9vc3RNYXRlcmlhbFBhdGgoYnVja2V0LCBpdGVtLnJlbCwgbGluaywgdGl0bGUsIHdoZXJlLCB0cnVlKVxuICAgIGNvbnN0IGlubmVyID0gY29sbGVjdFByb3RvdHlwZVRleHQoaXRlbS5hYnNEaXIpXG4gICAgZm9yIChjb25zdCBmaWxlIG9mIGlubmVyKSB7XG4gICAgICBjb25zdCBwYWdlTmFtZSA9IGNsZWFuTmFtZShwYXRoLmJhc2VuYW1lKGZpbGUpLCB0cnVlKVxuICAgICAgaWYgKCFwYWdlTmFtZSB8fCAvXihzdGFydHxzdGFydF93aXRoX3BhZ2VzfHN0YXJ0X2NfXFxkK3xpbmRleHxyZWxvYWR8ZXhwYW5kKSQvaS50ZXN0KHBhZ2VOYW1lKSkgY29udGludWVcbiAgICAgIGZlZWQoYnVja2V0LCBwYWdlTmFtZSwgMywgbGluaywgdGl0bGUsIHdoZXJlLCB0cnVlLCB0cnVlKVxuICAgIH1cbiAgfVxuICByZXR1cm4gd29yZHNGcm9tQnVja2V0KGJ1Y2tldClcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGJ1aWxkV29yZENsb3VkKHJvb3QpIHtcbiAgY29uc3QgZGF0YSA9IHsgcHJvamVjdDogYXdhaXQgYnVpbGRQcm9qZWN0V29yZHMocm9vdCksIG1hdGVyaWFsOiBidWlsZE1hdGVyaWFsV29yZHMocm9vdCkgfVxuICBmcy53cml0ZUZpbGVTeW5jKHdvcmRDbG91ZFBhdGgocm9vdCksIEpTT04uc3RyaW5naWZ5KGRhdGEpKVxuICByZXR1cm4gZGF0YVxufVxuXG5leHBvcnQgZnVuY3Rpb24gd29yZENsb3VkUGx1Z2luKHJvb3QpIHtcbiAgcmV0dXJuIHtcbiAgICBuYW1lOiBcInRlYW1kb2NzLXdvcmRjbG91ZFwiLFxuICAgIHJlc29sdmVJZChpZCkge1xuICAgICAgaWYgKGlkID09PSBWSVJUVUFMX0lEKSByZXR1cm4gUkVTT0xWRURfSURcbiAgICB9LFxuICAgIGxvYWQoaWQpIHtcbiAgICAgIGlmIChpZCAhPT0gUkVTT0xWRURfSUQpIHJldHVybiBudWxsXG4gICAgICByZXR1cm4gYGV4cG9ydCBkZWZhdWx0ICR7SlNPTi5zdHJpbmdpZnkocmVhZFdvcmRDbG91ZChyb290KSB8fCBFTVBUWV9XT1JEX0NMT1VEKX1gXG4gICAgfSxcbiAgICBjb25maWcoKSB7XG4gICAgICByZXR1cm4ge1xuICAgICAgICBvcHRpbWl6ZURlcHM6IHtcbiAgICAgICAgICBleGNsdWRlOiBbVklSVFVBTF9JRF0sXG4gICAgICAgIH0sXG4gICAgICB9XG4gICAgfSxcbiAgICBjb25maWd1cmVTZXJ2ZXIoc2VydmVyKSB7XG4gICAgICBjb25zdCBmaWxlID0gd29yZENsb3VkUGF0aChyb290KVxuICAgICAgaWYgKCFmcy5leGlzdHNTeW5jKGZpbGUpKSB7XG4gICAgICAgIHNlcnZlci5jb25maWcubG9nZ2VyLndhcm4oXCJcdTY3MkFcdTYyN0VcdTUyMzAgd29yZGNsb3VkL3dvcmRjbG91ZC5qc29uXHVGRjBDXHU4QkY3XHU1MTQ4XHU4RkQwXHU4ODRDIG5wbSBydW4gd29yZGNsb3VkXCIpXG4gICAgICB9XG4gICAgICBjb25zdCByZWxvYWQgPSAoY2hhbmdlZCkgPT4ge1xuICAgICAgICBpZiAocGF0aC5yZXNvbHZlKGNoYW5nZWQpICE9PSBwYXRoLnJlc29sdmUoZmlsZSkpIHJldHVyblxuICAgICAgICBjb25zdCBtb2QgPSBzZXJ2ZXIubW9kdWxlR3JhcGguZ2V0TW9kdWxlQnlJZChSRVNPTFZFRF9JRClcbiAgICAgICAgaWYgKG1vZCkgc2VydmVyLm1vZHVsZUdyYXBoLmludmFsaWRhdGVNb2R1bGUobW9kKVxuICAgICAgICBzZXJ2ZXIud3Muc2VuZCh7IHR5cGU6IFwiZnVsbC1yZWxvYWRcIiB9KVxuICAgICAgfVxuICAgICAgc2VydmVyLndhdGNoZXIuYWRkKGZpbGUpXG4gICAgICBzZXJ2ZXIud2F0Y2hlci5vbihcImNoYW5nZVwiLCByZWxvYWQpXG4gICAgICBzZXJ2ZXIud2F0Y2hlci5vbihcImFkZFwiLCByZWxvYWQpXG4gICAgfSxcbiAgfVxufVxuXG5jb25zdCByZXBvUm9vdCA9IGZpbGVVUkxUb1BhdGgobmV3IFVSTChcIi4uXCIsIGltcG9ydC5tZXRhLnVybCkpXG5pZiAocHJvY2Vzcy5hcmd2WzFdICYmIGltcG9ydC5tZXRhLnVybCA9PT0gcGF0aFRvRmlsZVVSTChwcm9jZXNzLmFyZ3ZbMV0pLmhyZWYpIHtcbiAgY29uc3Qgc3RhcnRlZCA9IERhdGUubm93KClcbiAgY29uc3QgZGF0YSA9IGF3YWl0IGJ1aWxkV29yZENsb3VkKHJlcG9Sb290KVxuICBjb25zb2xlLmxvZyhcbiAgICBgXHU4QkNEXHU0RTkxXHU1REYyXHU1MTk5XHU1MTY1ICR7V09SRF9DTE9VRF9GSUxFfVx1RkYwQ1x1OTg3OVx1NzZFRVx1OEQ0NFx1NjU5OSAke2RhdGEucHJvamVjdC5sZW5ndGh9IFx1NEUyQVx1OEJDRFx1RkYwQ1x1NjU4N1x1Njg2M1x1OEQ0NFx1NjU5OSAke2RhdGEubWF0ZXJpYWwubGVuZ3RofSBcdTRFMkFcdThCQ0RcdUZGMENcdTc1MjhcdTY1RjYgJHtEYXRlLm5vdygpIC0gc3RhcnRlZH1tc2AsXG4gIClcbn1cbiIsICJjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZGlybmFtZSA9IFwiL1VzZXJzL3hwai9Eb3dubG9hZHMvd29yay8wMS9UZWFtRG9jcy8udml0ZXByZXNzXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ZpbGVuYW1lID0gXCIvVXNlcnMveHBqL0Rvd25sb2Fkcy93b3JrLzAxL1RlYW1Eb2NzLy52aXRlcHJlc3MvbWF0ZXJpYWxUZXh0LmpzXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ltcG9ydF9tZXRhX3VybCA9IFwiZmlsZTovLy9Vc2Vycy94cGovRG93bmxvYWRzL3dvcmsvMDEvVGVhbURvY3MvLnZpdGVwcmVzcy9tYXRlcmlhbFRleHQuanNcIjsvLyBcdTYyQkRcdTUxRkEgV29yZFx1MzAwMUV4Y2VsXHUzMDAxUG93ZXJQb2ludFx1MzAwMVBERiBcdTZCNjNcdTY1ODdcdUZGMENcdTUxOTlcdThGREJcdTk4ODRcdTg5QzhcdTk4NzVcdTU0MEVcdTRGOUJcdTdBRDlcdTUxODVcdTY0MUNcdTdEMjJcdTU0OEMgQUkgXHU2NDFDXHU3RDIyXHU0RjdGXHU3NTI4XG5pbXBvcnQgeyBleGVjRmlsZVN5bmMgfSBmcm9tIFwibm9kZTpjaGlsZF9wcm9jZXNzXCJcbmltcG9ydCBmcyBmcm9tIFwibm9kZTpmc1wiXG5pbXBvcnQgcGF0aCBmcm9tIFwibm9kZTpwYXRoXCJcbmltcG9ydCB7IGNyZWF0ZVJlcXVpcmUgfSBmcm9tIFwibm9kZTptb2R1bGVcIlxuaW1wb3J0IHsgcGF0aFRvRmlsZVVSTCB9IGZyb20gXCJub2RlOnVybFwiXG5jb25zdCByZXF1aXJlID0gY3JlYXRlUmVxdWlyZShpbXBvcnQubWV0YS51cmwpXG5sZXQgcGRmanMgPSBudWxsXG5cbmFzeW5jIGZ1bmN0aW9uIGxvYWRQZGZqcygpIHtcbiAgaWYgKHBkZmpzKSByZXR1cm4gcGRmanNcbiAgY29uc3Qgd2FybiA9IGNvbnNvbGUud2FyblxuICBjb25zb2xlLndhcm4gPSAoKSA9PiB7fVxuICB0cnkge1xuICAgIHBkZmpzID0gYXdhaXQgaW1wb3J0KFwicGRmanMtZGlzdC9sZWdhY3kvYnVpbGQvcGRmLm1qc1wiKVxuICAgIGNvbnN0IHdvcmtlciA9IHJlcXVpcmUucmVzb2x2ZShcInBkZmpzLWRpc3QvbGVnYWN5L2J1aWxkL3BkZi53b3JrZXIubWpzXCIpXG4gICAgcGRmanMuR2xvYmFsV29ya2VyT3B0aW9ucy53b3JrZXJTcmMgPSBwYXRoVG9GaWxlVVJMKHdvcmtlcikuaHJlZlxuICAgIHJldHVybiBwZGZqc1xuICB9IGZpbmFsbHkge1xuICAgIGNvbnNvbGUud2FybiA9IHdhcm5cbiAgfVxufVxuXG5jb25zdCBURVhUX0xJTUlUID0gNDAwMDBcbmNvbnN0IEJPRFlfTElNSVQgPSA4MCAqIDEwMjQgKiAxMDI0XG4vLyBcdTVFN0JcdTcwNkZcdTcyNDdcdTRGNTNcdTc5RUZcdTU5MUFcdTU3MjhcdTU2RkVcdTcyNDdcdTRFMEFcdUZGMENcdTZCNjNcdTY1ODdcdTUzRUFcdTYyQkQgemlwIFx1OTFDQ1x1NzY4NFx1NjU4N1x1NjcyQ1xuY29uc3QgWklQX0xJTUlUID0gNTEyICogMTAyNCAqIDEwMjRcbmNvbnN0IFBERl9QQUdFX0xJTUlUID0gNDBcbmNvbnN0IFNFQVJDSF9FWFQgPSBuZXcgU2V0KFtcImRvY1wiLCBcImRvY3hcIiwgXCJ4bHNcIiwgXCJ4bHN4XCIsIFwieGxzbVwiLCBcInBkZlwiLCBcInBwdHhcIl0pXG5sZXQgeGxzeExpYiA9IG51bGxcblxuZnVuY3Rpb24gZXh0T2YoZmlsZSkge1xuICByZXR1cm4gcGF0aC5leHRuYW1lKGZpbGUpLnNsaWNlKDEpLnRvTG93ZXJDYXNlKClcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGhhc1NlYXJjaEJvZHkobmFtZSkge1xuICByZXR1cm4gU0VBUkNIX0VYVC5oYXMoZXh0T2YobmFtZSkpXG59XG5cbmZ1bmN0aW9uIGNsaXBUZXh0KHRleHQsIGxpbWl0ID0gVEVYVF9MSU1JVCkge1xuICBjb25zdCB2YWx1ZSA9IFN0cmluZyh0ZXh0IHx8IFwiXCIpXG4gICAgLnJlcGxhY2UoL1xcdTAwMDAvZywgXCJcIilcbiAgICAucmVwbGFjZSgvWyBcXHRdK1xcbi9nLCBcIlxcblwiKVxuICAgIC5yZXBsYWNlKC9cXG57Myx9L2csIFwiXFxuXFxuXCIpXG4gICAgLnRyaW0oKVxuICBpZiAodmFsdWUubGVuZ3RoIDw9IGxpbWl0KSByZXR1cm4gdmFsdWVcbiAgcmV0dXJuIHZhbHVlLnNsaWNlKDAsIGxpbWl0KVxufVxuXG5mdW5jdGlvbiByZWFkWmlwRW50cnkoZmlsZSwgZW50cnkpIHtcbiAgdHJ5IHtcbiAgICByZXR1cm4gZXhlY0ZpbGVTeW5jKFwidW56aXBcIiwgW1wiLXBcIiwgZmlsZSwgZW50cnldLCB7IGVuY29kaW5nOiBcInV0ZjhcIiwgbWF4QnVmZmVyOiBCT0RZX0xJTUlUIH0pXG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBcIlwiXG4gIH1cbn1cblxuZnVuY3Rpb24geG1sVGV4dCh4bWwpIHtcbiAgcmV0dXJuIFN0cmluZyh4bWwgfHwgXCJcIilcbiAgICAucmVwbGFjZSgvPHc6dGFiXFwvPi9nLCBcIiBcIilcbiAgICAucmVwbGFjZSgvPHc6YnJcXC8+L2csIFwiXFxuXCIpXG4gICAgLnJlcGxhY2UoLzxhOnRhYlxcLz4vZywgXCIgXCIpXG4gICAgLnJlcGxhY2UoLzxhOmJyXFwvPi9nLCBcIlxcblwiKVxuICAgIC5yZXBsYWNlKC88W14+XSs+L2csIFwiIFwiKVxuICAgIC5yZXBsYWNlKC8mKD86cXVvdHxhcG9zfGFtcHxsdHxndHxuYnNwKTsvZ2ksIFwiIFwiKVxufVxuXG5mdW5jdGlvbiBwcHR4VGV4dChmaWxlKSB7XG4gIGxldCBsaXN0ID0gXCJcIlxuICB0cnkge1xuICAgIGxpc3QgPSBleGVjRmlsZVN5bmMoXCJ1bnppcFwiLCBbXCItWjFcIiwgZmlsZV0sIHsgZW5jb2Rpbmc6IFwidXRmOFwiLCBtYXhCdWZmZXI6IDggKiAxMDI0ICogMTAyNCB9KVxuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gXCJcIlxuICB9XG4gIGNvbnN0IG5hbWVzID0gbGlzdFxuICAgIC5zcGxpdChcIlxcblwiKVxuICAgIC5tYXAoKG5hbWUpID0+IG5hbWUudHJpbSgpKVxuICAgIC5maWx0ZXIoKG5hbWUpID0+IC9ecHB0XFwvc2xpZGVzXFwvc2xpZGVcXGQrXFwueG1sJC8udGVzdChuYW1lKSlcbiAgbmFtZXMuc29ydCgoYSwgYikgPT4gTnVtYmVyKGEubWF0Y2goL3NsaWRlKFxcZCspXFwueG1sJC8pWzFdKSAtIE51bWJlcihiLm1hdGNoKC9zbGlkZShcXGQrKVxcLnhtbCQvKVsxXSkpXG4gIHJldHVybiBuYW1lcy5tYXAoKG5hbWUpID0+IHhtbFRleHQocmVhZFppcEVudHJ5KGZpbGUsIG5hbWUpKSkuam9pbihcIlxcblwiKVxufVxuXG5mdW5jdGlvbiBzaGVldFRleHQoZmlsZSkge1xuICB0cnkge1xuICAgIGlmICgheGxzeExpYikgeGxzeExpYiA9IHJlcXVpcmUoXCJ4bHN4XCIpXG4gICAgY29uc3QgYm9vayA9IHhsc3hMaWIucmVhZEZpbGUoZmlsZSwgeyBjZWxsRGF0ZXM6IGZhbHNlIH0pXG4gICAgY29uc3QgcGFydHMgPSBbXVxuICAgIGZvciAoY29uc3QgbmFtZSBvZiBib29rLlNoZWV0TmFtZXMpIHtcbiAgICAgIHBhcnRzLnB1c2gobmFtZSlcbiAgICAgIGNvbnN0IHJvd3MgPSB4bHN4TGliLnV0aWxzLnNoZWV0X3RvX2pzb24oYm9vay5TaGVldHNbbmFtZV0sIHsgaGVhZGVyOiAxLCByYXc6IGZhbHNlLCBkZWZ2YWw6IFwiXCIgfSlcbiAgICAgIGZvciAoY29uc3Qgcm93IG9mIHJvd3MpIHtcbiAgICAgICAgaWYgKCFBcnJheS5pc0FycmF5KHJvdykpIGNvbnRpbnVlXG4gICAgICAgIGNvbnN0IGxpbmUgPSByb3cubWFwKChjZWxsKSA9PiBTdHJpbmcoY2VsbCB8fCBcIlwiKS50cmltKCkpLmZpbHRlcihCb29sZWFuKS5qb2luKFwiIFwiKVxuICAgICAgICBpZiAobGluZSkgcGFydHMucHVzaChsaW5lKVxuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gcGFydHMuam9pbihcIlxcblwiKVxuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gXCJcIlxuICB9XG59XG5cbmZ1bmN0aW9uIGRvY1RleHQoZmlsZSkge1xuICB0cnkge1xuICAgIHJldHVybiBleGVjRmlsZVN5bmMoXCJ0ZXh0dXRpbFwiLCBbXCItY29udmVydFwiLCBcInR4dFwiLCBcIi1zdGRvdXRcIiwgZmlsZV0sIHtcbiAgICAgIGVuY29kaW5nOiBcInV0ZjhcIixcbiAgICAgIG1heEJ1ZmZlcjogQk9EWV9MSU1JVCxcbiAgICAgIHN0ZGlvOiBbXCJpZ25vcmVcIiwgXCJwaXBlXCIsIFwiaWdub3JlXCJdLFxuICAgIH0pXG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBcIlwiXG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcGRmVGV4dChmaWxlKSB7XG4gIGNvbnN0IHdhcm4gPSBjb25zb2xlLndhcm5cbiAgY29uc29sZS53YXJuID0gKCkgPT4ge31cbiAgdHJ5IHtcbiAgICBjb25zdCB7IGdldERvY3VtZW50IH0gPSBhd2FpdCBsb2FkUGRmanMoKVxuICAgIGNvbnN0IGRhdGEgPSBuZXcgVWludDhBcnJheShmcy5yZWFkRmlsZVN5bmMoZmlsZSkpXG4gICAgY29uc3QgZG9jID0gYXdhaXQgZ2V0RG9jdW1lbnQoeyBkYXRhLCB2ZXJib3NpdHk6IDAsIGlzRXZhbFN1cHBvcnRlZDogZmFsc2UsIGRpc2FibGVGb250RmFjZTogdHJ1ZSB9KS5wcm9taXNlXG4gICAgY29uc3QgcGFydHMgPSBbXVxuICAgIGxldCBzaXplID0gMFxuICAgIGNvbnN0IHBhZ2VzID0gTWF0aC5taW4oZG9jLm51bVBhZ2VzLCBQREZfUEFHRV9MSU1JVClcbiAgICBmb3IgKGxldCBpID0gMTsgaSA8PSBwYWdlczsgaSsrKSB7XG4gICAgICBjb25zdCBwYWdlID0gYXdhaXQgZG9jLmdldFBhZ2UoaSlcbiAgICAgIGNvbnN0IGNvbnRlbnQgPSBhd2FpdCBwYWdlLmdldFRleHRDb250ZW50KClcbiAgICAgIGNvbnN0IGxpbmUgPSBjb250ZW50Lml0ZW1zLm1hcCgoaXRlbSkgPT4gaXRlbS5zdHIgfHwgXCJcIikuam9pbihcIiBcIilcbiAgICAgIGlmIChsaW5lLnRyaW0oKSkgcGFydHMucHVzaChsaW5lKVxuICAgICAgc2l6ZSArPSBsaW5lLmxlbmd0aFxuICAgICAgaWYgKHNpemUgPj0gVEVYVF9MSU1JVCkgYnJlYWtcbiAgICB9XG4gICAgcmV0dXJuIHBhcnRzLmpvaW4oXCJcXG5cIilcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIFwiXCJcbiAgfSBmaW5hbGx5IHtcbiAgICBjb25zb2xlLndhcm4gPSB3YXJuXG4gIH1cbn1cblxuZnVuY3Rpb24gZmlsZVNpemUoZmlsZSkge1xuICB0cnkge1xuICAgIHJldHVybiBmcy5zdGF0U3luYyhmaWxlKS5zaXplXG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiAwXG4gIH1cbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHJlYWRTZWFyY2hUZXh0KGZpbGUsIGxpbWl0ID0gVEVYVF9MSU1JVCkge1xuICBjb25zdCBzaXplID0gZmlsZVNpemUoZmlsZSlcbiAgaWYgKCFzaXplKSByZXR1cm4gXCJcIlxuICBjb25zdCBleHQgPSBleHRPZihmaWxlKVxuICBjb25zdCBmcm9tWmlwID0gZXh0ID09PSBcImRvY3hcIiB8fCBleHQgPT09IFwicHB0eFwiXG4gIGlmIChzaXplID4gKGZyb21aaXAgPyBaSVBfTElNSVQgOiBCT0RZX0xJTUlUKSkgcmV0dXJuIFwiXCJcbiAgdHJ5IHtcbiAgICBpZiAoZXh0ID09PSBcImRvY3hcIikgcmV0dXJuIGNsaXBUZXh0KHhtbFRleHQocmVhZFppcEVudHJ5KGZpbGUsIFwid29yZC9kb2N1bWVudC54bWxcIikpLCBsaW1pdClcbiAgICBpZiAoZXh0ID09PSBcInBwdHhcIikgcmV0dXJuIGNsaXBUZXh0KHBwdHhUZXh0KGZpbGUpLCBsaW1pdClcbiAgICBpZiAoZXh0ID09PSBcImRvY1wiKSByZXR1cm4gY2xpcFRleHQoZG9jVGV4dChmaWxlKSwgbGltaXQpXG4gICAgaWYgKGV4dCA9PT0gXCJ4bHN4XCIgfHwgZXh0ID09PSBcInhsc1wiIHx8IGV4dCA9PT0gXCJ4bHNtXCIpIHJldHVybiBjbGlwVGV4dChzaGVldFRleHQoZmlsZSksIGxpbWl0KVxuICAgIGlmIChleHQgPT09IFwicGRmXCIpIHJldHVybiBjbGlwVGV4dChhd2FpdCBwZGZUZXh0KGZpbGUpLCBsaW1pdClcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIFwiXCJcbiAgfVxuICByZXR1cm4gXCJcIlxufVxuIiwgImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCIvVXNlcnMveHBqL0Rvd25sb2Fkcy93b3JrLzAxL1RlYW1Eb2NzLy52aXRlcHJlc3NcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZmlsZW5hbWUgPSBcIi9Vc2Vycy94cGovRG93bmxvYWRzL3dvcmsvMDEvVGVhbURvY3MvLnZpdGVwcmVzcy9tYXRlcmlhbFNvdXJjZS5qc1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9pbXBvcnRfbWV0YV91cmwgPSBcImZpbGU6Ly8vVXNlcnMveHBqL0Rvd25sb2Fkcy93b3JrLzAxL1RlYW1Eb2NzLy52aXRlcHJlc3MvbWF0ZXJpYWxTb3VyY2UuanNcIjsvKiBcdTY1ODdcdTY4NjNcdThENDRcdTY1OTlcdTUzOUZcdTRFRjZcdTc2RUVcdTVGNTVcdUZGMENcdTUzRUFcdTU3MjhcdTVGMDBcdTUzRDFcdTU0OENcdTY3ODRcdTVFRkFcdTY1RjZcdTRGN0ZcdTc1MjggKi9cbmltcG9ydCBwYXRoIGZyb20gXCJub2RlOnBhdGhcIlxuaW1wb3J0IHsgZmlsZVVSTFRvUGF0aCB9IGZyb20gXCJub2RlOnVybFwiXG5pbXBvcnQgeyBsb2FkRW52IH0gZnJvbSBcInZpdGVcIlxuaW1wb3J0IHsgTUFURVJJQUxfTkFNRSB9IGZyb20gXCIuL2NvbnN0YW50cy5qc1wiXG5cbi8vIFx1NTE5OVx1NTcyOFx1OTg3OVx1NzZFRVx1NjgzOVx1NzZFRVx1NUY1NSAuZW52LmxvY2FsXHUzMDAyXHU1NDdEXHU0RUU0XHU4ODRDXHU5MUNDXHU3Njg0XHU1NDBDXHU1NDBEXHU1M0Q4XHU5MUNGXHU0RjE4XHU1MTQ4XG5leHBvcnQgY29uc3QgTUFURVJJQUxfU09VUkNFX0VOViA9IFwiVEVBTURPQ1NfTUFURVJJQUxfRElSXCJcblxuY29uc3QgcmVwb1Jvb3QgPSBmaWxlVVJMVG9QYXRoKG5ldyBVUkwoXCIuLlwiLCBpbXBvcnQubWV0YS51cmwpKVxuY29uc3QgZGVmYXVsdERpciA9IHBhdGgucmVzb2x2ZShyZXBvUm9vdCwgXCIuLlwiLCBNQVRFUklBTF9OQU1FKVxuXG5mdW5jdGlvbiByZXNvbHZlTWF0ZXJpYWxTb3VyY2VEaXIoKSB7XG4gIGNvbnN0IG1vZGUgPSBwcm9jZXNzLmVudi5OT0RFX0VOViA9PT0gXCJwcm9kdWN0aW9uXCIgPyBcInByb2R1Y3Rpb25cIiA6IFwiZGV2ZWxvcG1lbnRcIlxuICBjb25zdCBmaWxlRW52ID0gbG9hZEVudihtb2RlLCByZXBvUm9vdCwgXCJcIilcbiAgY29uc3QgY3VzdG9tID0gcHJvY2Vzcy5lbnZbTUFURVJJQUxfU09VUkNFX0VOVl0gfHwgZmlsZUVudltNQVRFUklBTF9TT1VSQ0VfRU5WXVxuICBpZiAoY3VzdG9tICYmIGN1c3RvbS50cmltKCkpIHJldHVybiBwYXRoLnJlc29sdmUoY3VzdG9tLnRyaW0oKSlcbiAgcmV0dXJuIGRlZmF1bHREaXJcbn1cblxuLy8gXHU5RUQ4XHU4QkE0XHU2NjJGXHU0RUQzXHU1RTkzXHU0RTBBXHU0RTAwXHU3RUE3XHU3Njg0XHU1NDBDXHU1NDBEXHU2NTg3XHU0RUY2XHU1OTM5XHVGRjBDXHU2QkNGXHU0RUJBXHU2NzJDXHU2NzNBXHU4REVGXHU1Rjg0XHU1M0VGXHU0RUU1XHU0RTBEXHU1NDBDXG5leHBvcnQgY29uc3QgTUFURVJJQUxfU09VUkNFX0RJUiA9IHJlc29sdmVNYXRlcmlhbFNvdXJjZURpcigpXG4iLCAiY29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2Rpcm5hbWUgPSBcIi9Vc2Vycy94cGovRG93bmxvYWRzL3dvcmsvMDEvVGVhbURvY3MvLnZpdGVwcmVzc1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9maWxlbmFtZSA9IFwiL1VzZXJzL3hwai9Eb3dubG9hZHMvd29yay8wMS9UZWFtRG9jcy8udml0ZXByZXNzL3Byb2plY3RNYXRlcmlhbHMuanNcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfaW1wb3J0X21ldGFfdXJsID0gXCJmaWxlOi8vL1VzZXJzL3hwai9Eb3dubG9hZHMvd29yay8wMS9UZWFtRG9jcy8udml0ZXByZXNzL3Byb2plY3RNYXRlcmlhbHMuanNcIjsvLyBcdTU0MDRcdTk4NzlcdTc2RUVcdTRFRDNcdTVFOTNcdTRFMEJcdTc2ODRcdTMwMENcdTUxNzZcdTVCODNcdThENDRcdTY1OTlcdTMwMERcdUZGMUFcdTc1MUZcdTYyMTBcdTk4ODRcdTg5QzhcdTk4NzVcdTU0OENcdTRGQTdcdThGQjlcdTY4MEZcdUZGMENcdTVFNzZcdTYzRDBcdTRGOUJcdTUzOUZcdTRFRjZcdThCQkZcdTk1RUVcbmltcG9ydCBmcyBmcm9tIFwibm9kZTpmc1wiXG5pbXBvcnQgcGF0aCBmcm9tIFwibm9kZTpwYXRoXCJcbmltcG9ydCB7IFBST0pFQ1RfTUFURVJJQUxfTkFNRSB9IGZyb20gXCIuL2NvbnN0YW50cy5qc1wiXG5pbXBvcnQgeyBzZW5kU3RhdGljRmlsZSB9IGZyb20gXCIuL2RvY01hdGVyaWFscy5qc1wiXG5pbXBvcnQgeyBoYXNTZWFyY2hCb2R5LCByZWFkU2VhcmNoVGV4dCB9IGZyb20gXCIuL21hdGVyaWFsVGV4dC5qc1wiXG5cbmNvbnN0IEZJTEVfRElSID0gXCJfZmlsZVwiXG5jb25zdCBTSVRFX0JBU0UgPSBcIi9UZWFtRG9jcy9cIlxuY29uc3QgY2FjaGUgPSBuZXcgTWFwKClcblxuZnVuY3Rpb24gbWF0ZXJpYWxEaXIocm9vdCwgcHJvamVjdE5hbWUpIHtcbiAgcmV0dXJuIHBhdGguam9pbihyb290LCBcInByb2plY3RcIiwgXCJcdTU0MDRcdTk4NzlcdTc2RUVcdTRFRDNcdTVFOTNcIiwgcHJvamVjdE5hbWUsIFBST0pFQ1RfTUFURVJJQUxfTkFNRSlcbn1cblxuZnVuY3Rpb24gYWJzRnJvbVJlbChyb290RGlyLCByZWwpIHtcbiAgcmV0dXJuIHBhdGguam9pbihyb290RGlyLCAuLi5yZWwuc3BsaXQoXCIvXCIpKVxufVxuXG5mdW5jdGlvbiBlbmNvZGVSZWwocmVsKSB7XG4gIHJldHVybiByZWxcbiAgICAuc3BsaXQoXCIvXCIpXG4gICAgLm1hcCgocGFydCkgPT4gZW5jb2RlVVJJQ29tcG9uZW50KHBhcnQpKVxuICAgIC5qb2luKFwiL1wiKVxufVxuXG5mdW5jdGlvbiBwYWdlUHJlZml4KHByb2plY3ROYW1lKSB7XG4gIHJldHVybiBgL3Byb2plY3QvXHU1NDA0XHU5ODc5XHU3NkVFXHU0RUQzXHU1RTkzLyR7cHJvamVjdE5hbWV9LyR7UFJPSkVDVF9NQVRFUklBTF9OQU1FfWBcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHByb2plY3RNYXRlcmlhbFBhZ2VMaW5rKHByb2plY3ROYW1lLCByZWwpIHtcbiAgcmV0dXJuIGAke3BhZ2VQcmVmaXgocHJvamVjdE5hbWUpfS8ke2VuY29kZVJlbChyZWwpfS5zb3VyY2VgXG59XG5cbmV4cG9ydCBmdW5jdGlvbiBwcm9qZWN0TWF0ZXJpYWxQYWdlTGlua0Zyb21Sb290KHJlbCkge1xuICBjb25zdCBwcmVmaXggPSBcInByb2plY3QvXHU1NDA0XHU5ODc5XHU3NkVFXHU0RUQzXHU1RTkzL1wiXG4gIGNvbnN0IG1hcmtlciA9IGAvJHtQUk9KRUNUX01BVEVSSUFMX05BTUV9L2BcbiAgaWYgKCFyZWwuc3RhcnRzV2l0aChwcmVmaXgpKSByZXR1cm4gXCJcIlxuICBjb25zdCByZXN0ID0gcmVsLnNsaWNlKHByZWZpeC5sZW5ndGgpXG4gIGNvbnN0IGluZGV4ID0gcmVzdC5pbmRleE9mKG1hcmtlcilcbiAgaWYgKGluZGV4IDw9IDApIHJldHVybiBcIlwiXG4gIGNvbnN0IHByb2plY3ROYW1lID0gcmVzdC5zbGljZSgwLCBpbmRleClcbiAgaWYgKCFwcm9qZWN0TmFtZSB8fCBwcm9qZWN0TmFtZS5pbmNsdWRlcyhcIi9cIikpIHJldHVybiBcIlwiXG4gIHJldHVybiBwcm9qZWN0TWF0ZXJpYWxQYWdlTGluayhwcm9qZWN0TmFtZSwgcmVzdC5zbGljZShpbmRleCArIG1hcmtlci5sZW5ndGgpKVxufVxuXG5mdW5jdGlvbiBmaWxlU3JjKHByb2plY3ROYW1lLCByZWwpIHtcbiAgcmV0dXJuIGAke3BhZ2VQcmVmaXgocHJvamVjdE5hbWUpfS8ke0ZJTEVfRElSfS8ke2VuY29kZVJlbChyZWwpfWBcbn1cblxuZnVuY3Rpb24gaXNNYXJrZG93bihuYW1lKSB7XG4gIHJldHVybiBuYW1lLnRvTG93ZXJDYXNlKCkuZW5kc1dpdGgoXCIubWRcIilcbn1cblxuZnVuY3Rpb24gY29tcGFyZUVudHJ5KGEsIGIpIHtcbiAgaWYgKGEuaXNEaXIgIT09IGIuaXNEaXIpIHJldHVybiBhLmlzRGlyID8gLTEgOiAxXG4gIHJldHVybiBhLm5hbWUubG9jYWxlQ29tcGFyZShiLm5hbWUsIFwiemgtQ05cIiwgeyBudW1lcmljOiB0cnVlIH0pXG59XG5cbmZ1bmN0aW9uIGxpc3RFbnRyaWVzKGFic0RpciwgcmVsRGlyKSB7XG4gIGxldCBuYW1lcyA9IFtdXG4gIHRyeSB7XG4gICAgbmFtZXMgPSBmcy5yZWFkZGlyU3luYyhhYnNEaXIpXG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBbXVxuICB9XG4gIGNvbnN0IGVudHJpZXMgPSBbXVxuICBmb3IgKGNvbnN0IG5hbWUgb2YgbmFtZXMpIHtcbiAgICBpZiAobmFtZSA9PT0gXCIuRFNfU3RvcmVcIiB8fCBuYW1lLnN0YXJ0c1dpdGgoXCIuXCIpIHx8IG5hbWUgPT09IEZJTEVfRElSIHx8IG5hbWUuZW5kc1dpdGgoXCIuc291cmNlLm1kXCIpKSBjb250aW51ZVxuICAgIGNvbnN0IGFicyA9IHBhdGguam9pbihhYnNEaXIsIG5hbWUpXG4gICAgbGV0IHN0YXRcbiAgICB0cnkge1xuICAgICAgc3RhdCA9IGZzLnN0YXRTeW5jKGFicylcbiAgICB9IGNhdGNoIHtcbiAgICAgIGNvbnRpbnVlXG4gICAgfVxuICAgIGNvbnN0IHJlbCA9IHJlbERpciA/IGAke3JlbERpcn0vJHtuYW1lfWAgOiBuYW1lXG4gICAgaWYgKHN0YXQuaXNEaXJlY3RvcnkoKSkge1xuICAgICAgY29uc3QgY2hpbGRyZW4gPSBsaXN0RW50cmllcyhhYnMsIHJlbClcbiAgICAgIGlmICghY2hpbGRyZW4ubGVuZ3RoKSBjb250aW51ZVxuICAgICAgZW50cmllcy5wdXNoKHsgbmFtZSwgcmVsLCBpc0RpcjogdHJ1ZSwgY2hpbGRyZW4gfSlcbiAgICAgIGNvbnRpbnVlXG4gICAgfVxuICAgIGlmICghc3RhdC5pc0ZpbGUoKSkgY29udGludWVcbiAgICBlbnRyaWVzLnB1c2goeyBuYW1lLCByZWwsIGlzRGlyOiBmYWxzZSwgaXNNZDogaXNNYXJrZG93bihuYW1lKSB9KVxuICB9XG4gIGVudHJpZXMuc29ydChjb21wYXJlRW50cnkpXG4gIHJldHVybiBlbnRyaWVzXG59XG5cbmZ1bmN0aW9uIGhlYWRpbmdUZXh0KG5hbWUpIHtcbiAgcmV0dXJuIG5hbWUucmVwbGFjZUFsbChcIjxcIiwgXCImbHQ7XCIpLnJlcGxhY2VBbGwoXCJcXHJcIiwgXCJcIikucmVwbGFjZUFsbChcIlxcblwiLCBcIlwiKVxufVxuXG5mdW5jdGlvbiBlc2NhcGVIdG1sKHRleHQpIHtcbiAgcmV0dXJuIHRleHQucmVwbGFjZUFsbChcIiZcIiwgXCImYW1wO1wiKS5yZXBsYWNlQWxsKFwiPFwiLCBcIiZsdDtcIikucmVwbGFjZUFsbChcIj5cIiwgXCImZ3Q7XCIpLnJlcGxhY2VBbGwoJ1wiJywgXCImcXVvdDtcIilcbn1cblxuZnVuY3Rpb24gc2VhcmNoQmxvY2sodGV4dCkge1xuICBjb25zdCBib2R5ID0gZXNjYXBlSHRtbCh0ZXh0KVxuICBpZiAoIWJvZHkpIHJldHVybiBcIlwiXG4gIHJldHVybiBgXFxuXFxuPHByZSBjbGFzcz1cInNlYXJjaF9vbmx5XCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI+XFxuJHtib2R5fVxcbjwvcHJlPlxcbmBcbn1cblxuYXN5bmMgZnVuY3Rpb24gcGFnZUJvZHkoZW50cnksIHNvdXJjZUFicywgcHJvamVjdE5hbWUpIHtcbiAgY29uc3QgaGlkZGVuID0gaGFzU2VhcmNoQm9keShlbnRyeS5uYW1lKSA/IHNlYXJjaEJsb2NrKGF3YWl0IHJlYWRTZWFyY2hUZXh0KHNvdXJjZUFicykpIDogXCJcIlxuICByZXR1cm4gYC0tLVxcbmFzaWRlOiBmYWxzZVxcbi0tLVxcblxcbiMgJHtoZWFkaW5nVGV4dChlbnRyeS5uYW1lKX1cXG5cXG48RmlsZVByZXZpZXcgc3JjPVwiJHtmaWxlU3JjKHByb2plY3ROYW1lLCBlbnRyeS5yZWwpfVwiIC8+JHtoaWRkZW59YFxufVxuXG5mdW5jdGlvbiB3cml0ZUlmQ2hhbmdlZChkZXN0LCBib2R5KSB7XG4gIGlmIChmcy5leGlzdHNTeW5jKGRlc3QpICYmIGZzLnJlYWRGaWxlU3luYyhkZXN0LCBcInV0ZjhcIikgPT09IGJvZHkpIHJldHVyblxuICBmcy5ta2RpclN5bmMocGF0aC5kaXJuYW1lKGRlc3QpLCB7IHJlY3Vyc2l2ZTogdHJ1ZSB9KVxuICBmcy53cml0ZUZpbGVTeW5jKGRlc3QsIGJvZHkpXG59XG5cbmFzeW5jIGZ1bmN0aW9uIHdyaXRlUGFnZXMoZGlyLCBlbnRyaWVzLCBwcm9qZWN0TmFtZSkge1xuICBmb3IgKGNvbnN0IGVudHJ5IG9mIGVudHJpZXMpIHtcbiAgICBpZiAoZW50cnkuaXNEaXIpIHtcbiAgICAgIGF3YWl0IHdyaXRlUGFnZXMoZGlyLCBlbnRyeS5jaGlsZHJlbiwgcHJvamVjdE5hbWUpXG4gICAgICBjb250aW51ZVxuICAgIH1cbiAgICBpZiAoZW50cnkuaXNNZCkgY29udGludWVcbiAgICBjb25zdCBib2R5ID0gYXdhaXQgcGFnZUJvZHkoZW50cnksIGFic0Zyb21SZWwoZGlyLCBlbnRyeS5yZWwpLCBwcm9qZWN0TmFtZSlcbiAgICB3cml0ZUlmQ2hhbmdlZChhYnNGcm9tUmVsKGRpciwgYCR7ZW50cnkucmVsfS5zb3VyY2UubWRgKSwgYm9keSlcbiAgfVxufVxuXG5mdW5jdGlvbiByZW1vdmVTdGFsZVBhZ2VzKGRpcikge1xuICBpZiAoIWZzLmV4aXN0c1N5bmMoZGlyKSkgcmV0dXJuXG4gIGNvbnN0IHZpc2l0ID0gKGN1cnJlbnQpID0+IHtcbiAgICBmb3IgKGNvbnN0IG5hbWUgb2YgZnMucmVhZGRpclN5bmMoY3VycmVudCkpIHtcbiAgICAgIGNvbnN0IGFicyA9IHBhdGguam9pbihjdXJyZW50LCBuYW1lKVxuICAgICAgaWYgKGZzLnN0YXRTeW5jKGFicykuaXNEaXJlY3RvcnkoKSkge1xuICAgICAgICB2aXNpdChhYnMpXG4gICAgICAgIGNvbnRpbnVlXG4gICAgICB9XG4gICAgICBpZiAoIW5hbWUuZW5kc1dpdGgoXCIuc291cmNlLm1kXCIpKSBjb250aW51ZVxuICAgICAgY29uc3Qgc291cmNlTmFtZSA9IG5hbWUuc2xpY2UoMCwgLVwiLnNvdXJjZS5tZFwiLmxlbmd0aClcbiAgICAgIGNvbnN0IHNvdXJjZSA9IHBhdGguam9pbihjdXJyZW50LCBzb3VyY2VOYW1lKVxuICAgICAgbGV0IGtlZXAgPSBmYWxzZVxuICAgICAgdHJ5IHtcbiAgICAgICAga2VlcCA9IGZzLnN0YXRTeW5jKHNvdXJjZSkuaXNGaWxlKCkgJiYgIWlzTWFya2Rvd24oc291cmNlTmFtZSlcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICBrZWVwID0gZmFsc2VcbiAgICAgIH1cbiAgICAgIGlmICgha2VlcCkgZnMucm1TeW5jKGFicylcbiAgICB9XG4gIH1cbiAgdmlzaXQoZGlyKVxufVxuXG5mdW5jdGlvbiBtZExpbmsocHJvamVjdE5hbWUsIHJlbCkge1xuICBjb25zdCBwYXJ0cyA9IHJlbC5zcGxpdChcIi9cIilcbiAgY29uc3QgZmlsZSA9IHBhcnRzLnBvcCgpXG4gIGNvbnN0IHRleHQgPSBmaWxlLnJlcGxhY2UoL1xcLm1kJC9pLCBcIlwiKVxuICBjb25zdCBlbmNvZGVkRGlyID0gcGFydHMubWFwKChwYXJ0KSA9PiBlbmNvZGVVUklDb21wb25lbnQocGFydCkpLmpvaW4oXCIvXCIpXG4gIGNvbnN0IHByZWZpeCA9IGVuY29kZWREaXIgPyBgJHtwYWdlUHJlZml4KHByb2plY3ROYW1lKX0vJHtlbmNvZGVkRGlyfWAgOiBwYWdlUHJlZml4KHByb2plY3ROYW1lKVxuICBpZiAoL15pbmRleCQvaS50ZXN0KHRleHQpKSByZXR1cm4gYCR7cHJlZml4fS9gXG4gIHJldHVybiBgJHtwcmVmaXh9LyR7ZW5jb2RlVVJJQ29tcG9uZW50KHRleHQpfWBcbn1cblxuZnVuY3Rpb24gdG9TaWRlYmFyKGVudHJpZXMsIHByb2plY3ROYW1lKSB7XG4gIHJldHVybiBlbnRyaWVzLm1hcCgoZW50cnkpID0+IHtcbiAgICBpZiAoZW50cnkuaXNEaXIpIHtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIHRleHQ6IGVudHJ5Lm5hbWUsXG4gICAgICAgIGNvbGxhcHNlZDogdHJ1ZSxcbiAgICAgICAgaXRlbXM6IHRvU2lkZWJhcihlbnRyeS5jaGlsZHJlbiwgcHJvamVjdE5hbWUpLFxuICAgICAgfVxuICAgIH1cbiAgICBpZiAoZW50cnkuaXNNZCkge1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgdGV4dDogZW50cnkubmFtZS5yZXBsYWNlKC9cXC5tZCQvaSwgXCJcIiksXG4gICAgICAgIGxpbms6IG1kTGluayhwcm9qZWN0TmFtZSwgZW50cnkucmVsKSxcbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIHtcbiAgICAgIHRleHQ6IGVudHJ5Lm5hbWUsXG4gICAgICBsaW5rOiBwcm9qZWN0TWF0ZXJpYWxQYWdlTGluayhwcm9qZWN0TmFtZSwgZW50cnkucmVsKSxcbiAgICB9XG4gIH0pXG59XG5cbmZ1bmN0aW9uIGNhdGFsb2dMaW5lcyhpdGVtcywgZGVwdGgsIGJhc2UsIHN0YXRlKSB7XG4gIGNvbnN0IGxpbmVzID0gW11cbiAgY29uc3QgbGV2ZWwgPSBNYXRoLm1pbihkZXB0aCArIDMsIDYpXG4gIGZvciAoY29uc3QgaXRlbSBvZiBpdGVtcykge1xuICAgIGNvbnN0IGlkID0gYHByb2plY3QtbWF0ZXJpYWwtJHtzdGF0ZS5uKyt9YFxuICAgIGxldCBpbm5lciA9IGVzY2FwZUh0bWwoaXRlbS50ZXh0KVxuICAgIGlmIChpdGVtLmxpbmspIHtcbiAgICAgIGNvbnN0IGhyZWYgPSBgJHtiYXNlfSR7aXRlbS5saW5rfWAucmVwbGFjZSgvXFwvezIsfS9nLCBcIi9cIilcbiAgICAgIGlubmVyID0gYDxhIGhyZWY9XCIke2VzY2FwZUh0bWwoaHJlZil9XCI+JHtpbm5lcn08L2E+YFxuICAgIH1cbiAgICBsaW5lcy5wdXNoKGA8aCR7bGV2ZWx9IGlkPVwiJHtpZH1cIiBjbGFzcz1cImRvY19jYXRhbG9nX2l0ZW1cIj4ke2lubmVyfTwvaCR7bGV2ZWx9PmApXG4gICAgaWYgKGl0ZW0uaXRlbXM/Lmxlbmd0aCkgbGluZXMucHVzaCguLi5jYXRhbG9nTGluZXMoaXRlbS5pdGVtcywgZGVwdGggKyAxLCBiYXNlLCBzdGF0ZSkpXG4gIH1cbiAgcmV0dXJuIGxpbmVzXG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkUHJvamVjdE1hdGVyaWFsU2lkZWJhcihyb290LCBwcm9qZWN0TmFtZSkge1xuICBpZiAoY2FjaGUuaGFzKHByb2plY3ROYW1lKSkgcmV0dXJuIGNhY2hlLmdldChwcm9qZWN0TmFtZSlcbiAgY29uc3QgZGlyID0gbWF0ZXJpYWxEaXIocm9vdCwgcHJvamVjdE5hbWUpXG4gIGlmICghZnMuZXhpc3RzU3luYyhkaXIpKSB7XG4gICAgY2FjaGUuc2V0KHByb2plY3ROYW1lLCBbXSlcbiAgICByZXR1cm4gW11cbiAgfVxuICBjb25zdCBlbnRyaWVzID0gbGlzdEVudHJpZXMoZGlyLCBcIlwiKVxuICBhd2FpdCB3cml0ZVBhZ2VzKGRpciwgZW50cmllcywgcHJvamVjdE5hbWUpXG4gIHJlbW92ZVN0YWxlUGFnZXMoZGlyKVxuICBjb25zdCBpdGVtcyA9IHRvU2lkZWJhcihlbnRyaWVzLCBwcm9qZWN0TmFtZSlcbiAgY2FjaGUuc2V0KHByb2plY3ROYW1lLCBpdGVtcylcbiAgcmV0dXJuIGl0ZW1zXG59XG5cbmV4cG9ydCBmdW5jdGlvbiBwcm9qZWN0TWF0ZXJpYWxDYXRhbG9nKHByb2plY3ROYW1lLCBiYXNlKSB7XG4gIGNvbnN0IGl0ZW1zID0gY2FjaGUuZ2V0KHByb2plY3ROYW1lKSB8fCBbXVxuICBpZiAoIWl0ZW1zLmxlbmd0aCkgcmV0dXJuIFwiXCJcbiAgcmV0dXJuIFtcIiMjIFx1NTE3Nlx1NUI4M1x1OEQ0NFx1NjU5OVwiLCBcIlwiLCAuLi5jYXRhbG9nTGluZXMoaXRlbXMsIDAsIGJhc2UsIHsgbjogMSB9KSwgXCJcIl0uam9pbihcIlxcblwiKVxufVxuXG5mdW5jdGlvbiByZXNvbHZlUHJvamVjdE1hdGVyaWFsRmlsZShyb290LCB1cmwpIHtcbiAgY29uc3QgcGF0aG5hbWUgPSBkZWNvZGVVUklDb21wb25lbnQoKHVybCB8fCBcIlwiKS5zcGxpdChcIj9cIilbMF0pXG4gIGxldCByZWwgPSBwYXRobmFtZVxuICBpZiAocmVsLnN0YXJ0c1dpdGgoU0lURV9CQVNFKSkgcmVsID0gcmVsLnNsaWNlKFNJVEVfQkFTRS5sZW5ndGgpXG4gIHJlbCA9IHJlbC5yZXBsYWNlKC9eXFwvKy8sIFwiXCIpXG4gIGNvbnN0IHByZWZpeCA9IFwicHJvamVjdC9cdTU0MDRcdTk4NzlcdTc2RUVcdTRFRDNcdTVFOTMvXCJcbiAgY29uc3QgbWFya2VyID0gYC8ke1BST0pFQ1RfTUFURVJJQUxfTkFNRX0vJHtGSUxFX0RJUn0vYFxuICBpZiAoIXJlbC5zdGFydHNXaXRoKHByZWZpeCkpIHJldHVybiBcIlwiXG4gIGNvbnN0IHJlc3QgPSByZWwuc2xpY2UocHJlZml4Lmxlbmd0aClcbiAgY29uc3QgaW5kZXggPSByZXN0LmluZGV4T2YobWFya2VyKVxuICBpZiAoaW5kZXggPD0gMCkgcmV0dXJuIFwiXCJcbiAgY29uc3QgcHJvamVjdE5hbWUgPSByZXN0LnNsaWNlKDAsIGluZGV4KVxuICBjb25zdCBmaWxlUmVsID0gcmVzdC5zbGljZShpbmRleCArIG1hcmtlci5sZW5ndGgpXG4gIGlmICghcHJvamVjdE5hbWUgfHwgcHJvamVjdE5hbWUuaW5jbHVkZXMoXCIvXCIpIHx8IHByb2plY3ROYW1lLmluY2x1ZGVzKFwiLi5cIikpIHJldHVybiBcIlwiXG4gIGlmICghZmlsZVJlbCB8fCBmaWxlUmVsLmluY2x1ZGVzKFwiLi5cIikgfHwgZmlsZVJlbC5zcGxpdChcIi9cIikuaW5jbHVkZXMoXCIuZ2l0XCIpKSByZXR1cm4gXCJcIlxuXG4gIGNvbnN0IHNvdXJjZURpciA9IHBhdGgucmVzb2x2ZShtYXRlcmlhbERpcihyb290LCBwcm9qZWN0TmFtZSkpXG4gIGNvbnN0IGZpbGUgPSBwYXRoLnJlc29sdmUoc291cmNlRGlyLCBmaWxlUmVsKVxuICBpZiAoZmlsZSAhPT0gc291cmNlRGlyICYmICFmaWxlLnN0YXJ0c1dpdGgoc291cmNlRGlyICsgcGF0aC5zZXApKSByZXR1cm4gXCJcIlxuICBpZiAoIWZzLmV4aXN0c1N5bmMoZmlsZSkgfHwgIWZzLnN0YXRTeW5jKGZpbGUpLmlzRmlsZSgpKSByZXR1cm4gXCJcIlxuICByZXR1cm4gZmlsZVxufVxuXG5mdW5jdGlvbiBzaG91bGRDb3B5KHNyYykge1xuICBjb25zdCBuYW1lID0gcGF0aC5iYXNlbmFtZShzcmMpXG4gIGlmIChuYW1lID09PSBcIi5EU19TdG9yZVwiIHx8IG5hbWUgPT09IFwiLmdpdFwiIHx8IG5hbWUuZW5kc1dpdGgoXCIuc291cmNlLm1kXCIpKSByZXR1cm4gZmFsc2VcbiAgcmV0dXJuIHRydWVcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHByb2plY3RNYXRlcmlhbHNQbHVnaW4ocm9vdCkge1xuICBsZXQgb3V0RGlyID0gXCJcIlxuICBjb25zdCBzZXJ2ZSA9IChyZXEsIHJlcywgbmV4dCkgPT4ge1xuICAgIGNvbnN0IGZpbGUgPSByZXNvbHZlUHJvamVjdE1hdGVyaWFsRmlsZShyb290LCByZXEudXJsKVxuICAgIGlmICghZmlsZSkgcmV0dXJuIG5leHQoKVxuICAgIHNlbmRTdGF0aWNGaWxlKHJlcSwgcmVzLCBmaWxlKVxuICB9XG4gIHJldHVybiB7XG4gICAgbmFtZTogXCJ0ZWFtZG9jcy1wcm9qZWN0LW1hdGVyaWFsc1wiLFxuICAgIGNvbmZpZ1Jlc29sdmVkKGNvbmZpZykge1xuICAgICAgb3V0RGlyID0gY29uZmlnLmJ1aWxkLm91dERpclxuICAgIH0sXG4gICAgY29uZmlndXJlU2VydmVyKHNlcnZlcikge1xuICAgICAgc2VydmVyLm1pZGRsZXdhcmVzLnVzZShzZXJ2ZSlcbiAgICB9LFxuICAgIGNvbmZpZ3VyZVByZXZpZXdTZXJ2ZXIoc2VydmVyKSB7XG4gICAgICBzZXJ2ZXIubWlkZGxld2FyZXMudXNlKHNlcnZlKVxuICAgIH0sXG4gICAgY2xvc2VCdW5kbGUoKSB7XG4gICAgICBpZiAoIW91dERpcikgcmV0dXJuXG4gICAgICBjb25zdCBwcm9qZWN0c0RpciA9IHBhdGguam9pbihyb290LCBcInByb2plY3RcIiwgXCJcdTU0MDRcdTk4NzlcdTc2RUVcdTRFRDNcdTVFOTNcIilcbiAgICAgIGlmICghZnMuZXhpc3RzU3luYyhwcm9qZWN0c0RpcikpIHJldHVyblxuICAgICAgZm9yIChjb25zdCBuYW1lIG9mIGZzLnJlYWRkaXJTeW5jKHByb2plY3RzRGlyKSkge1xuICAgICAgICBjb25zdCBzb3VyY2VEaXIgPSBtYXRlcmlhbERpcihyb290LCBuYW1lKVxuICAgICAgICBpZiAoIWZzLmV4aXN0c1N5bmMoc291cmNlRGlyKSkgY29udGludWVcbiAgICAgICAgY29uc3QgZGVzdCA9IHBhdGguam9pbihvdXREaXIsIFwicHJvamVjdFwiLCBcIlx1NTQwNFx1OTg3OVx1NzZFRVx1NEVEM1x1NUU5M1wiLCBuYW1lLCBQUk9KRUNUX01BVEVSSUFMX05BTUUsIEZJTEVfRElSKVxuICAgICAgICBmcy5jcFN5bmMoc291cmNlRGlyLCBkZXN0LCB7IHJlY3Vyc2l2ZTogdHJ1ZSwgZmlsdGVyOiBzaG91bGRDb3B5IH0pXG4gICAgICB9XG4gICAgfSxcbiAgfVxufVxuIiwgImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCIvVXNlcnMveHBqL0Rvd25sb2Fkcy93b3JrLzAxL1RlYW1Eb2NzLy52aXRlcHJlc3NcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZmlsZW5hbWUgPSBcIi9Vc2Vycy94cGovRG93bmxvYWRzL3dvcmsvMDEvVGVhbURvY3MvLnZpdGVwcmVzcy9kb2NNYXRlcmlhbHMuanNcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfaW1wb3J0X21ldGFfdXJsID0gXCJmaWxlOi8vL1VzZXJzL3hwai9Eb3dubG9hZHMvd29yay8wMS9UZWFtRG9jcy8udml0ZXByZXNzL2RvY01hdGVyaWFscy5qc1wiOy8vIFx1NjMwOVx1NjcyQ1x1NjczQVx1MzAwQzIwMjQxMi1cdTY1ODdcdTY4NjNcdThENDRcdTY1OTlcdTMwMERcdTUzOUZcdTRFRjZcdTc1MUZcdTYyMTBcdTRGQTdcdThGQjlcdTY4MEZcdTU0OENcdTk4ODRcdTg5QzhcdTk4NzVcdUZGMENcdTVFNzZcdTYzRDBcdTRGOUJcdTUzOUZcdTRFRjZcdThCQkZcdTk1RUVcbmltcG9ydCBmcyBmcm9tIFwibm9kZTpmc1wiXG5pbXBvcnQgcGF0aCBmcm9tIFwibm9kZTpwYXRoXCJcbmltcG9ydCB7IHNwYXduIH0gZnJvbSBcIm5vZGU6Y2hpbGRfcHJvY2Vzc1wiXG5pbXBvcnQgeyBNQVRFUklBTF9HUk9VUCwgTUFURVJJQUxfTkFNRSB9IGZyb20gXCIuL2NvbnN0YW50cy5qc1wiXG5pbXBvcnQgeyBNQVRFUklBTF9TT1VSQ0VfRElSLCBNQVRFUklBTF9TT1VSQ0VfRU5WIH0gZnJvbSBcIi4vbWF0ZXJpYWxTb3VyY2UuanNcIlxuaW1wb3J0IHsgaGFzU2VhcmNoQm9keSwgcmVhZFNlYXJjaFRleHQgfSBmcm9tIFwiLi9tYXRlcmlhbFRleHQuanNcIlxuXG5jb25zdCBNQVRFUklBTF9CQVNFID0gYCR7TUFURVJJQUxfR1JPVVB9LyR7TUFURVJJQUxfTkFNRX1gXG5jb25zdCBGSUxFX0RJUiA9IFwiX2ZpbGVcIlxuXG5jb25zdCBTSVRFX0JBU0UgPSBcIi9UZWFtRG9jcy9cIlxuY29uc3QgU0tJUF9ESVIgPSBuZXcgU2V0KFtcIi5naXRcIiwgXCJfX01BQ09TWFwiLCBcImltYWdlc1wiLCBcInBsdWdpbnNcIiwgXCJyZXNvdXJjZXNcIiwgXCJmaWxlc1wiLCBcImRhdGFcIl0pXG5jb25zdCBTS0lQX0VYVCA9IG5ldyBTZXQoW1wianNcIiwgXCJjc3NcIiwgXCJtYXBcIiwgXCJ3b2ZmXCIsIFwid29mZjJcIiwgXCJ0dGZcIiwgXCJlb3RcIiwgXCJpY29cIiwgXCJjdXJcIiwgXCJjcnhcIiwgXCJ0bXBcIl0pXG5cbmNvbnN0IE1JTUUgPSB7XG4gIGh0bWw6IFwidGV4dC9odG1sOyBjaGFyc2V0PXV0Zi04XCIsXG4gIGh0bTogXCJ0ZXh0L2h0bWw7IGNoYXJzZXQ9dXRmLThcIixcbiAgY3NzOiBcInRleHQvY3NzOyBjaGFyc2V0PXV0Zi04XCIsXG4gIGpzOiBcInRleHQvamF2YXNjcmlwdDsgY2hhcnNldD11dGYtOFwiLFxuICBtanM6IFwidGV4dC9qYXZhc2NyaXB0OyBjaGFyc2V0PXV0Zi04XCIsXG4gIGpzb246IFwiYXBwbGljYXRpb24vanNvbjsgY2hhcnNldD11dGYtOFwiLFxuICB0eHQ6IFwidGV4dC9wbGFpbjsgY2hhcnNldD11dGYtOFwiLFxuICBtZDogXCJ0ZXh0L21hcmtkb3duOyBjaGFyc2V0PXV0Zi04XCIsXG4gIHN2ZzogXCJpbWFnZS9zdmcreG1sXCIsXG4gIHBuZzogXCJpbWFnZS9wbmdcIixcbiAganBnOiBcImltYWdlL2pwZWdcIixcbiAganBlZzogXCJpbWFnZS9qcGVnXCIsXG4gIGdpZjogXCJpbWFnZS9naWZcIixcbiAgd2VicDogXCJpbWFnZS93ZWJwXCIsXG4gIGJtcDogXCJpbWFnZS9ibXBcIixcbiAgaWNvOiBcImltYWdlL3gtaWNvblwiLFxuICBwZGY6IFwiYXBwbGljYXRpb24vcGRmXCIsXG4gIHdvZmY6IFwiZm9udC93b2ZmXCIsXG4gIHdvZmYyOiBcImZvbnQvd29mZjJcIixcbiAgdHRmOiBcImZvbnQvdHRmXCIsXG4gIGRvYzogXCJhcHBsaWNhdGlvbi9tc3dvcmRcIixcbiAgZG9jeDogXCJhcHBsaWNhdGlvbi92bmQub3BlbnhtbGZvcm1hdHMtb2ZmaWNlZG9jdW1lbnQud29yZHByb2Nlc3NpbmdtbC5kb2N1bWVudFwiLFxuICB4bHM6IFwiYXBwbGljYXRpb24vdm5kLm1zLWV4Y2VsXCIsXG4gIHhsc3g6IFwiYXBwbGljYXRpb24vdm5kLm9wZW54bWxmb3JtYXRzLW9mZmljZWRvY3VtZW50LnNwcmVhZHNoZWV0bWwuc2hlZXRcIixcbiAgeGxzbTogXCJhcHBsaWNhdGlvbi92bmQubXMtZXhjZWwuc2hlZXQubWFjcm9FbmFibGVkLjEyXCIsXG4gIHBwdDogXCJhcHBsaWNhdGlvbi92bmQubXMtcG93ZXJwb2ludFwiLFxuICBwcHR4OiBcImFwcGxpY2F0aW9uL3ZuZC5vcGVueG1sZm9ybWF0cy1vZmZpY2Vkb2N1bWVudC5wcmVzZW50YXRpb25tbC5wcmVzZW50YXRpb25cIixcbn1cblxuZnVuY3Rpb24gc291cmNlRGlyT2YoKSB7XG4gIHJldHVybiBNQVRFUklBTF9TT1VSQ0VfRElSXG59XG5cbmZ1bmN0aW9uIHBhZ2VzRGlyT2Yocm9vdCkge1xuICByZXR1cm4gcGF0aC5qb2luKHJvb3QsIE1BVEVSSUFMX0dST1VQLCBNQVRFUklBTF9OQU1FKVxufVxuXG5mdW5jdGlvbiBleHRPZihuYW1lKSB7XG4gIGNvbnN0IGluZGV4ID0gbmFtZS5sYXN0SW5kZXhPZihcIi5cIilcbiAgaWYgKGluZGV4IDw9IDApIHJldHVybiBcIlwiXG4gIHJldHVybiBuYW1lLnNsaWNlKGluZGV4ICsgMSkudG9Mb3dlckNhc2UoKVxufVxuXG5mdW5jdGlvbiBjb21wYXJlRW50cnkoYSwgYikge1xuICBpZiAoYS5pc0RpciAhPT0gYi5pc0RpcikgcmV0dXJuIGEuaXNEaXIgPyAtMSA6IDFcbiAgcmV0dXJuIGEubmFtZS5sb2NhbGVDb21wYXJlKGIubmFtZSwgXCJ6aC1DTlwiLCB7IG51bWVyaWM6IHRydWUgfSlcbn1cblxuZnVuY3Rpb24gcHJvdG90eXBlU3RhcnROYW1lKGFic0Rpcikge1xuICBpZiAoZnMuZXhpc3RzU3luYyhwYXRoLmpvaW4oYWJzRGlyLCBcInN0YXJ0X3dpdGhfcGFnZXMuaHRtbFwiKSkpIHJldHVybiBcInN0YXJ0X3dpdGhfcGFnZXMuaHRtbFwiXG4gIGlmIChmcy5leGlzdHNTeW5jKHBhdGguam9pbihhYnNEaXIsIFwic3RhcnQuaHRtbFwiKSkgJiYgZnMuZXhpc3RzU3luYyhwYXRoLmpvaW4oYWJzRGlyLCBcImRhdGFcIikpKSByZXR1cm4gXCJzdGFydC5odG1sXCJcbiAgcmV0dXJuIFwiXCJcbn1cblxuZnVuY3Rpb24gbGlzdEVudHJpZXMoYWJzRGlyLCByZWxEaXIpIHtcbiAgbGV0IG5hbWVzID0gW11cbiAgdHJ5IHtcbiAgICBuYW1lcyA9IGZzLnJlYWRkaXJTeW5jKGFic0RpcilcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIFtdXG4gIH1cbiAgY29uc3QgZW50cmllcyA9IFtdXG4gIGZvciAoY29uc3QgbmFtZSBvZiBuYW1lcykge1xuICAgIGlmIChuYW1lID09PSBcIi5EU19TdG9yZVwiIHx8IG5hbWUuc3RhcnRzV2l0aChcIi5cIikpIGNvbnRpbnVlXG4gICAgY29uc3QgYWJzID0gcGF0aC5qb2luKGFic0RpciwgbmFtZSlcbiAgICBsZXQgc3RhdFxuICAgIHRyeSB7XG4gICAgICBzdGF0ID0gZnMuc3RhdFN5bmMoYWJzKVxuICAgIH0gY2F0Y2gge1xuICAgICAgY29udGludWVcbiAgICB9XG4gICAgY29uc3QgcmVsID0gcmVsRGlyID8gYCR7cmVsRGlyfS8ke25hbWV9YCA6IG5hbWVcbiAgICBpZiAoc3RhdC5pc0RpcmVjdG9yeSgpKSB7XG4gICAgICBpZiAoU0tJUF9ESVIuaGFzKG5hbWUudG9Mb3dlckNhc2UoKSkpIGNvbnRpbnVlXG4gICAgICBjb25zdCBzdGFydE5hbWUgPSBwcm90b3R5cGVTdGFydE5hbWUoYWJzKVxuICAgICAgaWYgKHN0YXJ0TmFtZSkge1xuICAgICAgICBlbnRyaWVzLnB1c2goeyBuYW1lLCByZWwsIGlzRGlyOiB0cnVlLCBpc1Byb3RvdHlwZTogdHJ1ZSwgc3RhcnROYW1lLCBjaGlsZHJlbjogW10gfSlcbiAgICAgICAgY29udGludWVcbiAgICAgIH1cbiAgICAgIGNvbnN0IGNoaWxkcmVuID0gbGlzdEVudHJpZXMoYWJzLCByZWwpXG4gICAgICBpZiAoIWNoaWxkcmVuLmxlbmd0aCkgY29udGludWVcbiAgICAgIGVudHJpZXMucHVzaCh7IG5hbWUsIHJlbCwgaXNEaXI6IHRydWUsIGNoaWxkcmVuIH0pXG4gICAgICBjb250aW51ZVxuICAgIH1cbiAgICBpZiAoIXN0YXQuaXNGaWxlKCkgfHwgU0tJUF9FWFQuaGFzKGV4dE9mKG5hbWUpKSkgY29udGludWVcbiAgICBlbnRyaWVzLnB1c2goeyBuYW1lLCByZWwsIGlzRGlyOiBmYWxzZSB9KVxuICB9XG4gIGVudHJpZXMuc29ydChjb21wYXJlRW50cnkpXG4gIHJldHVybiBlbnRyaWVzXG59XG5cbmZ1bmN0aW9uIGFic0Zyb21SZWwocm9vdERpciwgcmVsKSB7XG4gIHJldHVybiBwYXRoLmpvaW4ocm9vdERpciwgLi4ucmVsLnNwbGl0KFwiL1wiKSlcbn1cblxuZnVuY3Rpb24gZmlsZVNyYyhyZWwpIHtcbiAgY29uc3QgZW5jb2RlZCA9IHJlbC5zcGxpdChcIi9cIikubWFwKChwYXJ0KSA9PiBlbmNvZGVVUklDb21wb25lbnQocGFydCkpLmpvaW4oXCIvXCIpXG4gIHJldHVybiBgLyR7TUFURVJJQUxfQkFTRX0vJHtGSUxFX0RJUn0vJHtlbmNvZGVkfWBcbn1cblxuZnVuY3Rpb24gaGVhZGluZ1RleHQobmFtZSkge1xuICByZXR1cm4gbmFtZS5yZXBsYWNlQWxsKFwiPFwiLCBcIiZsdDtcIikucmVwbGFjZUFsbChcIlxcclwiLCBcIlwiKS5yZXBsYWNlQWxsKFwiXFxuXCIsIFwiXCIpXG59XG5cbmZ1bmN0aW9uIHNlYXJjaEJsb2NrKHRleHQpIHtcbiAgY29uc3QgYm9keSA9IGVzY2FwZUh0bWwodGV4dClcbiAgaWYgKCFib2R5KSByZXR1cm4gXCJcIlxuICByZXR1cm4gYFxcblxcbjxwcmUgY2xhc3M9XCJzZWFyY2hfb25seVwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPlxcbiR7Ym9keX1cXG48L3ByZT5cXG5gXG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBhZ2VCb2R5KGVudHJ5LCBzb3VyY2VBYnMpIHtcbiAgaWYgKGV4dE9mKGVudHJ5Lm5hbWUpID09PSBcIm1kXCIpIHtcbiAgICBsZXQgcmF3ID0gXCJcIlxuICAgIHRyeSB7XG4gICAgICByYXcgPSBmcy5yZWFkRmlsZVN5bmMoc291cmNlQWJzLCBcInV0ZjhcIilcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJhdyA9IFwiXCJcbiAgICB9XG4gICAgcmV0dXJuIHJhdy5yZXBsYWNlKC9eXFx1RkVGRi8sIFwiXCIpXG4gIH1cbiAgY29uc3QgaGlkZGVuID0gaGFzU2VhcmNoQm9keShlbnRyeS5uYW1lKSA/IHNlYXJjaEJsb2NrKGF3YWl0IHJlYWRTZWFyY2hUZXh0KHNvdXJjZUFicykpIDogXCJcIlxuICByZXR1cm4gYC0tLVxcbmFzaWRlOiBmYWxzZVxcbi0tLVxcblxcbiMgJHtoZWFkaW5nVGV4dChlbnRyeS5uYW1lKX1cXG5cXG48RmlsZVByZXZpZXcgc3JjPVwiJHtmaWxlU3JjKGVudHJ5LnJlbCl9XCIgLz4ke2hpZGRlbn1gXG59XG5cbmZ1bmN0aW9uIGVzY2FwZUh0bWwodGV4dCkge1xuICByZXR1cm4gdGV4dC5yZXBsYWNlQWxsKFwiJlwiLCBcIiZhbXA7XCIpLnJlcGxhY2VBbGwoXCI8XCIsIFwiJmx0O1wiKS5yZXBsYWNlQWxsKFwiPlwiLCBcIiZndDtcIikucmVwbGFjZUFsbCgnXCInLCBcIiZxdW90O1wiKVxufVxuXG5mdW5jdGlvbiBlbnRyeUhyZWYoZW50cnkpIHtcbiAgY29uc3QgZW5jb2RlZCA9IGVudHJ5LnJlbC5zcGxpdChcIi9cIikubWFwKChwYXJ0KSA9PiBlbmNvZGVVUklDb21wb25lbnQocGFydCkpLmpvaW4oXCIvXCIpXG4gIGNvbnN0IHJvdXRlID0gZW50cnkuaXNEaXIgPyBgLyR7TUFURVJJQUxfQkFTRX0vJHtlbmNvZGVkfS9gIDogYC8ke01BVEVSSUFMX0JBU0V9LyR7ZW5jb2RlZH0uc291cmNlYFxuICByZXR1cm4gYCR7U0lURV9CQVNFfSR7cm91dGV9YC5yZXBsYWNlKC8oW146XSlcXC97Mix9L2csIFwiJDEvXCIpXG59XG5cbmZ1bmN0aW9uIHdpdGhTaXRlKHJvdXRlKSB7XG4gIGNvbnN0IHBhdGhQYXJ0ID0gcm91dGUuc3RhcnRzV2l0aChcIi9cIikgPyByb3V0ZSA6IGAvJHtyb3V0ZX1gXG4gIHJldHVybiBgJHtTSVRFX0JBU0V9JHtwYXRoUGFydH1gLnJlcGxhY2UoLyhbXjpdKVxcL3syLH0vZywgXCIkMS9cIilcbn1cblxuZnVuY3Rpb24gZW5jb2RlZFJlbChyZWwpIHtcbiAgcmV0dXJuIHJlbC5zcGxpdChcIi9cIikubWFwKChwYXJ0KSA9PiBlbmNvZGVVUklDb21wb25lbnQocGFydCkpLmpvaW4oXCIvXCIpXG59XG5cbmZ1bmN0aW9uIHByb3RvdHlwZU9wZW5IcmVmKGVudHJ5KSB7XG4gIHJldHVybiB3aXRoU2l0ZShmaWxlU3JjKGAke2VudHJ5LnJlbH0vJHtlbnRyeS5zdGFydE5hbWV9YCkpXG59XG5cbmZ1bmN0aW9uIHByb3RvdHlwZVppcEhyZWYoZW50cnkpIHtcbiAgcmV0dXJuIHdpdGhTaXRlKGAvJHtNQVRFUklBTF9CQVNFfS9femlwLyR7ZW5jb2RlZFJlbChlbnRyeS5yZWwpfS56aXBgKVxufVxuXG5mdW5jdGlvbiBwcm90b3R5cGVBY3Rpb25MaW5rcyhlbnRyeSkge1xuICBjb25zdCBvcGVuSHJlZiA9IGVzY2FwZUh0bWwocHJvdG90eXBlT3BlbkhyZWYoZW50cnkpKVxuICBjb25zdCB6aXBIcmVmID0gZXNjYXBlSHRtbChwcm90b3R5cGVaaXBIcmVmKGVudHJ5KSlcbiAgY29uc3QgZmlsZU5hbWUgPSBlc2NhcGVIdG1sKGAke2VudHJ5Lm5hbWV9LnppcGApXG4gIHJldHVybiBgPGEgY2xhc3M9XCJkb2NfY2F0YWxvZ19hY3Rpb25cIiBocmVmPVwiJHtvcGVuSHJlZn1cIiB0YXJnZXQ9XCJfYmxhbmtcIiByZWw9XCJub3JlZmVycmVyXCI+QXh1cmVcdTUzOUZcdTU3OEJcdTk4ODRcdTg5Qzg8L2E+IDxhIGNsYXNzPVwiZG9jX2NhdGFsb2dfYWN0aW9uXCIgaHJlZj1cIiR7emlwSHJlZn1cIiBkb3dubG9hZD1cIiR7ZmlsZU5hbWV9XCI+QXh1cmVcdTUzOUZcdTU3OEJcdTRFMEJcdThGN0Q8L2E+YFxufVxuXG5mdW5jdGlvbiBjYXRhbG9nSHRtbChlbnRyaWVzLCBkZXB0aCwgc3RhdGUpIHtcbiAgY29uc3QgbGluZXMgPSBbXVxuICBjb25zdCBsZXZlbCA9IE1hdGgubWluKGRlcHRoICsgMywgNilcbiAgZm9yIChjb25zdCBlbnRyeSBvZiBlbnRyaWVzKSB7XG4gICAgY29uc3QgaWQgPSBgZG9jLWNhdGFsb2ctJHtzdGF0ZS5uKyt9YFxuICAgIGlmIChlbnRyeS5pc1Byb3RvdHlwZSkge1xuICAgICAgbGluZXMucHVzaChcbiAgICAgICAgYDxoJHtsZXZlbH0gaWQ9XCIke2lkfVwiIGNsYXNzPVwiZG9jX2NhdGFsb2dfaXRlbVwiPiR7ZXNjYXBlSHRtbChlbnRyeS5uYW1lKX08c3BhbiBjbGFzcz1cImlnbm9yZS1oZWFkZXJcIj5cdUZGMUEke2VzY2FwZUh0bWwoZW50cnkuc3RhcnROYW1lKX0gJHtwcm90b3R5cGVBY3Rpb25MaW5rcyhlbnRyeSl9PC9zcGFuPjwvaCR7bGV2ZWx9PmAsXG4gICAgICApXG4gICAgICBjb250aW51ZVxuICAgIH1cbiAgICBjb25zdCBpbm5lciA9IGA8YSBocmVmPVwiJHtlc2NhcGVIdG1sKGVudHJ5SHJlZihlbnRyeSkpfVwiPiR7ZXNjYXBlSHRtbChlbnRyeS5uYW1lKX08L2E+YFxuICAgIGxpbmVzLnB1c2goYDxoJHtsZXZlbH0gaWQ9XCIke2lkfVwiIGNsYXNzPVwiZG9jX2NhdGFsb2dfaXRlbVwiPiR7aW5uZXJ9PC9oJHtsZXZlbH0+YClcbiAgICBpZiAoZW50cnkuaXNEaXIgJiYgZW50cnkuY2hpbGRyZW4/Lmxlbmd0aCkgbGluZXMucHVzaCguLi5jYXRhbG9nSHRtbChlbnRyeS5jaGlsZHJlbiwgZGVwdGggKyAxLCBzdGF0ZSkpXG4gIH1cbiAgcmV0dXJuIGxpbmVzXG59XG5cbmZ1bmN0aW9uIGZvbGRlclBhZ2VCb2R5KGVudHJ5KSB7XG4gIGlmIChlbnRyeS5pc1Byb3RvdHlwZSkge1xuICAgIHJldHVybiBgLS0tXFxuYXNpZGU6IGZhbHNlXFxuLS0tXFxuXFxuIyAke2hlYWRpbmdUZXh0KGVudHJ5Lm5hbWUpfVxcblxcbjxwIGNsYXNzPVwiZG9jX2NhdGFsb2dfaXRlbVwiPiR7ZXNjYXBlSHRtbChlbnRyeS5zdGFydE5hbWUpfSAke3Byb3RvdHlwZUFjdGlvbkxpbmtzKGVudHJ5KX08L3A+XFxuYFxuICB9XG4gIGNvbnN0IGNhdGFsb2cgPSBjYXRhbG9nSHRtbChlbnRyeS5jaGlsZHJlbiwgMCwgeyBuOiAxIH0pLmpvaW4oXCJcXG5cIilcbiAgcmV0dXJuIGAjICR7aGVhZGluZ1RleHQoZW50cnkubmFtZSl9XFxuXFxuJHtjYXRhbG9nfVxcbmBcbn1cblxuZnVuY3Rpb24gd3JpdGVJZkNoYW5nZWQoZGVzdCwgYm9keSkge1xuICBpZiAoZnMuZXhpc3RzU3luYyhkZXN0KSAmJiBmcy5yZWFkRmlsZVN5bmMoZGVzdCwgXCJ1dGY4XCIpID09PSBib2R5KSByZXR1cm5cbiAgZnMubWtkaXJTeW5jKHBhdGguZGlybmFtZShkZXN0KSwgeyByZWN1cnNpdmU6IHRydWUgfSlcbiAgZnMud3JpdGVGaWxlU3luYyhkZXN0LCBib2R5KVxufVxuXG5hc3luYyBmdW5jdGlvbiB3cml0ZVBhZ2VzKHNvdXJjZURpciwgcGFnZXNEaXIsIGVudHJpZXMpIHtcbiAgY29uc3QgdmlzaXQgPSBhc3luYyAobGlzdCkgPT4ge1xuICAgIGZvciAoY29uc3QgZW50cnkgb2YgbGlzdCkge1xuICAgICAgaWYgKGVudHJ5LmlzRGlyKSB7XG4gICAgICAgIHdyaXRlSWZDaGFuZ2VkKGFic0Zyb21SZWwocGFnZXNEaXIsIGAke2VudHJ5LnJlbH0vaW5kZXgubWRgKSwgZm9sZGVyUGFnZUJvZHkoZW50cnkpKVxuICAgICAgICBhd2FpdCB2aXNpdChlbnRyeS5jaGlsZHJlbilcbiAgICAgICAgY29udGludWVcbiAgICAgIH1cbiAgICAgIGNvbnN0IGRlc3QgPSBhYnNGcm9tUmVsKHBhZ2VzRGlyLCBgJHtlbnRyeS5yZWx9LnNvdXJjZS5tZGApXG4gICAgICBjb25zdCBib2R5ID0gYXdhaXQgcGFnZUJvZHkoZW50cnksIGFic0Zyb21SZWwoc291cmNlRGlyLCBlbnRyeS5yZWwpKVxuICAgICAgd3JpdGVJZkNoYW5nZWQoZGVzdCwgYm9keSlcbiAgICB9XG4gIH1cbiAgYXdhaXQgdmlzaXQoZW50cmllcylcbn1cblxuZnVuY3Rpb24gcmVtb3ZlRW1wdHlEaXJzKGRpciwgcm9vdERpcikge1xuICBpZiAoIWZzLmV4aXN0c1N5bmMoZGlyKSkgcmV0dXJuXG4gIGZvciAoY29uc3QgbmFtZSBvZiBmcy5yZWFkZGlyU3luYyhkaXIpKSB7XG4gICAgY29uc3QgYWJzID0gcGF0aC5qb2luKGRpciwgbmFtZSlcbiAgICBpZiAoZnMuc3RhdFN5bmMoYWJzKS5pc0RpcmVjdG9yeSgpKSByZW1vdmVFbXB0eURpcnMoYWJzLCByb290RGlyKVxuICB9XG4gIGlmIChkaXIgIT09IHJvb3REaXIgJiYgZnMucmVhZGRpclN5bmMoZGlyKS5sZW5ndGggPT09IDApIGZzLnJtZGlyU3luYyhkaXIpXG59XG5cbmZ1bmN0aW9uIHJlbW92ZVN0YWxlUGFnZXMoc291cmNlRGlyLCBwYWdlc0Rpcikge1xuICBpZiAoIWZzLmV4aXN0c1N5bmMocGFnZXNEaXIpKSByZXR1cm5cbiAgY29uc3QgdmlzaXQgPSAoZGlyKSA9PiB7XG4gICAgZm9yIChjb25zdCBuYW1lIG9mIGZzLnJlYWRkaXJTeW5jKGRpcikpIHtcbiAgICAgIGNvbnN0IGFicyA9IHBhdGguam9pbihkaXIsIG5hbWUpXG4gICAgICBpZiAoZnMuc3RhdFN5bmMoYWJzKS5pc0RpcmVjdG9yeSgpKSB7XG4gICAgICAgIGlmIChuYW1lID09PSBGSUxFX0RJUiAmJiBkaXIgPT09IHBhZ2VzRGlyKSBjb250aW51ZVxuICAgICAgICB2aXNpdChhYnMpXG4gICAgICAgIGNvbnRpbnVlXG4gICAgICB9XG4gICAgICBpZiAoIW5hbWUuZW5kc1dpdGgoXCIubWRcIikpIGNvbnRpbnVlXG4gICAgICBjb25zdCByZWwgPSBwYXRoLnJlbGF0aXZlKHBhZ2VzRGlyLCBhYnMpLnNwbGl0KHBhdGguc2VwKS5qb2luKFwiL1wiKVxuICAgICAgaWYgKHJlbCA9PT0gXCJpbmRleC5tZFwiKSBjb250aW51ZVxuICAgICAgaWYgKGhhc1Byb3RvdHlwZUFuY2VzdG9yKHNvdXJjZURpciwgcmVsKSkge1xuICAgICAgICBmcy5ybVN5bmMoYWJzKVxuICAgICAgICBjb250aW51ZVxuICAgICAgfVxuICAgICAgaWYgKHJlbC5lbmRzV2l0aChcIi9pbmRleC5tZFwiKSkge1xuICAgICAgICBjb25zdCBzb3VyY2VSZWwgPSByZWwuc2xpY2UoMCwgLVwiL2luZGV4Lm1kXCIubGVuZ3RoKVxuICAgICAgICBjb25zdCBzb3VyY2VBYnMgPSBhYnNGcm9tUmVsKHNvdXJjZURpciwgc291cmNlUmVsKVxuICAgICAgICBsZXQga2VlcCA9IGZhbHNlXG4gICAgICAgIHRyeSB7XG4gICAgICAgICAga2VlcCA9IGZzLnN0YXRTeW5jKHNvdXJjZUFicykuaXNEaXJlY3RvcnkoKVxuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICBrZWVwID0gZmFsc2VcbiAgICAgICAgfVxuICAgICAgICBpZiAoIWtlZXApIGZzLnJtU3luYyhhYnMpXG4gICAgICAgIGNvbnRpbnVlXG4gICAgICB9XG4gICAgICAvLyBcdTY1RTdcdTc2ODRcdTMwMENcdTY1ODdcdTRFRjZcdTU0MEQubWRcdTMwMERcdTU0OENcdTY1QjBcdTc2ODRcdTMwMENcdTY1ODdcdTRFRjZcdTU0MEQuc291cmNlLm1kXHUzMDBEXHU5MEZEXHU2RTA1XHU2Mzg5XHU1OTMxXHU2NTQ4XHU5ODc1XHUzMDAyXHU5NEZFXHU2M0E1XHU0RTBEXHU4MEZEXHU0RUU1IC5wZGYgXHU4RkQ5XHU3QzdCXHU1NDBFXHU3RjAwXHU3RUQzXHU1QzNFXHVGRjBDXHU1NDI2XHU1MjE5XHU0RjFBXHU4OEFCXHU1RjUzXHU2MjEwXHU5NzU5XHU2MDAxXHU2NTg3XHU0RUY2XG4gICAgICBjb25zdCBzb3VyY2VSZWwgPSByZWwuZW5kc1dpdGgoXCIuc291cmNlLm1kXCIpID8gcmVsLnNsaWNlKDAsIC1cIi5zb3VyY2UubWRcIi5sZW5ndGgpIDogXCJcIlxuICAgICAgY29uc3Qgc291cmNlQWJzID0gc291cmNlUmVsID8gYWJzRnJvbVJlbChzb3VyY2VEaXIsIHNvdXJjZVJlbCkgOiBcIlwiXG4gICAgICBjb25zdCBrZWVwID0gc291cmNlQWJzICYmIGZzLmV4aXN0c1N5bmMoc291cmNlQWJzKSAmJiBmcy5zdGF0U3luYyhzb3VyY2VBYnMpLmlzRmlsZSgpXG4gICAgICBpZiAoIWtlZXApIGZzLnJtU3luYyhhYnMpXG4gICAgfVxuICB9XG4gIHZpc2l0KHBhZ2VzRGlyKVxuICByZW1vdmVFbXB0eURpcnMocGFnZXNEaXIsIHBhZ2VzRGlyKVxufVxuXG5mdW5jdGlvbiB0b1NpZGViYXIoZW50cmllcykge1xuICByZXR1cm4gZW50cmllcy5tYXAoKGVudHJ5KSA9PiB7XG4gICAgY29uc3QgZW5jb2RlZCA9IGVudHJ5LnJlbC5zcGxpdChcIi9cIikubWFwKChwYXJ0KSA9PiBlbmNvZGVVUklDb21wb25lbnQocGFydCkpLmpvaW4oXCIvXCIpXG4gICAgaWYgKGVudHJ5LmlzRGlyKSB7XG4gICAgICBpZiAoZW50cnkuaXNQcm90b3R5cGUpIHtcbiAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICB0ZXh0OiBlbnRyeS5uYW1lLFxuICAgICAgICAgIGxpbms6IGAvJHtNQVRFUklBTF9CQVNFfS8ke2VuY29kZWR9L2AsXG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIHJldHVybiB7XG4gICAgICAgIHRleHQ6IGVudHJ5Lm5hbWUsXG4gICAgICAgIC8vIFx1NzBCOVx1NjU4N1x1NEVGNlx1NTkzOVx1NTQwRFx1OEZEQlx1NTE2NVx1OEJFNVx1NzZFRVx1NUY1NVx1OTg3NVx1RkYwQ1x1NTNGM1x1NEZBN1x1NjMwOVx1NjgwN1x1OTg5OFx1NTIxN1x1NTFGQVx1NTE3Nlx1NEUyRFx1NzY4NFx1NjU4N1x1NEVGNlxuICAgICAgICBsaW5rOiBgLyR7TUFURVJJQUxfQkFTRX0vJHtlbmNvZGVkfS9gLFxuICAgICAgICBjb2xsYXBzZWQ6IHRydWUsXG4gICAgICAgIGl0ZW1zOiB0b1NpZGViYXIoZW50cnkuY2hpbGRyZW4pLFxuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4ge1xuICAgICAgdGV4dDogZW50cnkubmFtZSxcbiAgICAgIGxpbms6IGAvJHtNQVRFUklBTF9CQVNFfS8ke2VuY29kZWR9LnNvdXJjZWAsXG4gICAgfVxuICB9KVxufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZE1hdGVyaWFsU2lkZWJhcihyb290KSB7XG4gIGNvbnN0IHNvdXJjZURpciA9IHNvdXJjZURpck9mKHJvb3QpXG4gIGNvbnN0IHBhZ2VzRGlyID0gcGFnZXNEaXJPZihyb290KVxuICBpZiAoIWZzLmV4aXN0c1N5bmMoc291cmNlRGlyKSkge1xuICAgIGNvbnNvbGUud2FybihcbiAgICAgIGBbVGVhbURvY3NdIFx1NjcyQVx1NjI3RVx1NTIzMFx1NjU4N1x1Njg2M1x1OEQ0NFx1NjU5OVx1NTM5Rlx1NEVGNiAke3NvdXJjZURpcn1cdTMwMDJcdTUzRUZcdTY1M0VcdTUyMzBcdTRFRDNcdTVFOTNcdTRFMEFcdTRFMDBcdTdFQTdcdTc2ODQgJHtNQVRFUklBTF9OQU1FfVx1RkYwQ1x1NjIxNlx1NTcyOCAuZW52LmxvY2FsIFx1NEUyRFx1OEJCRVx1N0Y2RSAke01BVEVSSUFMX1NPVVJDRV9FTlZ9XHUzMDAyXHU1MTc2XHU1QjgzXHU4RDQ0XHU2NTk5XHU1M0VBXHU0RkREXHU3NTU5XHU2OTgyXHU4OUM4YCxcbiAgICApXG4gICAgcmVtb3ZlU3RhbGVQYWdlcyhzb3VyY2VEaXIsIHBhZ2VzRGlyKVxuICAgIHJldHVybiBbXVxuICB9XG4gIGNvbnN0IGVudHJpZXMgPSBsaXN0RW50cmllcyhzb3VyY2VEaXIsIFwiXCIpXG4gIGZzLm1rZGlyU3luYyhwYWdlc0RpciwgeyByZWN1cnNpdmU6IHRydWUgfSlcbiAgYXdhaXQgd3JpdGVQYWdlcyhzb3VyY2VEaXIsIHBhZ2VzRGlyLCBlbnRyaWVzKVxuICByZW1vdmVTdGFsZVBhZ2VzKHNvdXJjZURpciwgcGFnZXNEaXIpXG4gIHJldHVybiB0b1NpZGViYXIoZW50cmllcylcbn1cblxuZnVuY3Rpb24gaGFzUHJvdG90eXBlQW5jZXN0b3Ioc291cmNlRGlyLCByZWwpIHtcbiAgY29uc3QgcGFydHMgPSByZWwuc3BsaXQoXCIvXCIpLmZpbHRlcihCb29sZWFuKVxuICBjb25zdCBzdG9wID0gcGFydHNbcGFydHMubGVuZ3RoIC0gMV0gPT09IFwiaW5kZXgubWRcIiA/IHBhcnRzLmxlbmd0aCAtIDEgOiBwYXJ0cy5sZW5ndGhcbiAgZm9yIChsZXQgaSA9IDE7IGkgPCBzdG9wOyBpICs9IDEpIHtcbiAgICBjb25zdCBhYnMgPSBhYnNGcm9tUmVsKHNvdXJjZURpciwgcGFydHMuc2xpY2UoMCwgaSkuam9pbihcIi9cIikpXG4gICAgaWYgKHByb3RvdHlwZVN0YXJ0TmFtZShhYnMpKSByZXR1cm4gdHJ1ZVxuICB9XG4gIHJldHVybiBmYWxzZVxufVxuXG5mdW5jdGlvbiByZXNvbHZlTWF0ZXJpYWxaaXAocm9vdCwgdXJsKSB7XG4gIGNvbnN0IHBhdGhuYW1lID0gZGVjb2RlVVJJQ29tcG9uZW50KCh1cmwgfHwgXCJcIikuc3BsaXQoXCI/XCIpWzBdKVxuICBsZXQgcmVsID0gcGF0aG5hbWVcbiAgaWYgKHJlbC5zdGFydHNXaXRoKFNJVEVfQkFTRSkpIHJlbCA9IHJlbC5zbGljZShTSVRFX0JBU0UubGVuZ3RoKVxuICByZWwgPSByZWwucmVwbGFjZSgvXlxcLysvLCBcIlwiKVxuICBjb25zdCBtYXJrZXIgPSBgJHtNQVRFUklBTF9CQVNFfS9femlwL2BcbiAgaWYgKCFyZWwuc3RhcnRzV2l0aChtYXJrZXIpIHx8ICFyZWwuZW5kc1dpdGgoXCIuemlwXCIpKSByZXR1cm4gXCJcIlxuICByZWwgPSByZWwuc2xpY2UobWFya2VyLmxlbmd0aCwgLVwiLnppcFwiLmxlbmd0aClcbiAgaWYgKCFyZWwgfHwgcmVsLmluY2x1ZGVzKFwiLi5cIikgfHwgcmVsLnNwbGl0KFwiL1wiKS5pbmNsdWRlcyhcIi5naXRcIikpIHJldHVybiBcIlwiXG5cbiAgY29uc3Qgc291cmNlRGlyID0gcGF0aC5yZXNvbHZlKHNvdXJjZURpck9mKHJvb3QpKVxuICBjb25zdCBkaXIgPSBwYXRoLnJlc29sdmUoc291cmNlRGlyLCByZWwpXG4gIGlmIChkaXIgPT09IHNvdXJjZURpciB8fCAhZGlyLnN0YXJ0c1dpdGgoc291cmNlRGlyICsgcGF0aC5zZXApKSByZXR1cm4gXCJcIlxuICBpZiAoIWZzLmV4aXN0c1N5bmMoZGlyKSB8fCAhZnMuc3RhdFN5bmMoZGlyKS5pc0RpcmVjdG9yeSgpKSByZXR1cm4gXCJcIlxuICBpZiAoIXByb3RvdHlwZVN0YXJ0TmFtZShkaXIpKSByZXR1cm4gXCJcIlxuICByZXR1cm4gZGlyXG59XG5cbmZ1bmN0aW9uIHNlbmRaaXAocmVzLCBkaXIpIHtcbiAgY29uc3QgZm9sZGVyTmFtZSA9IHBhdGguYmFzZW5hbWUoZGlyKVxuICBjb25zdCBlbmNvZGVkID0gZW5jb2RlVVJJQ29tcG9uZW50KGAke2ZvbGRlck5hbWV9LnppcGApXG4gIGNvbnN0IGNoaWxkID0gc3Bhd24oXCJ6aXBcIiwgW1wiLXJcIiwgXCItcVwiLCBcIi1cIiwgZm9sZGVyTmFtZSwgXCIteFwiLCBcIiouRFNfU3RvcmVcIiwgXCIteFwiLCBcIiovLkRTX1N0b3JlXCIsIFwiLXhcIiwgXCIqLy5naXQvKlwiXSwge1xuICAgIGN3ZDogcGF0aC5kaXJuYW1lKGRpciksXG4gIH0pXG4gIGxldCBzdGFydGVkID0gZmFsc2VcbiAgY29uc3QgZmFpbCA9ICgpID0+IHtcbiAgICBpZiAocmVzLndyaXRhYmxlRW5kZWQpIHJldHVyblxuICAgIGlmICghc3RhcnRlZCkge1xuICAgICAgcmVzLnN0YXR1c0NvZGUgPSA1MDBcbiAgICAgIHJlcy5lbmQoXCJcdTY1RTBcdTZDRDVcdTYyNTNcdTUzMDVcdThCRTVcdTUzOUZcdTU3OEJcIilcbiAgICAgIHJldHVyblxuICAgIH1cbiAgICByZXMuZW5kKClcbiAgfVxuICBjaGlsZC5zdGRvdXQub24oXCJkYXRhXCIsIChjaHVuaykgPT4ge1xuICAgIGlmICghc3RhcnRlZCkge1xuICAgICAgc3RhcnRlZCA9IHRydWVcbiAgICAgIHJlcy5zdGF0dXNDb2RlID0gMjAwXG4gICAgICByZXMuc2V0SGVhZGVyKFwiQ29udGVudC1UeXBlXCIsIFwiYXBwbGljYXRpb24vemlwXCIpXG4gICAgICByZXMuc2V0SGVhZGVyKFwiQ29udGVudC1EaXNwb3NpdGlvblwiLCBgYXR0YWNobWVudDsgZmlsZW5hbWUqPVVURi04Jycke2VuY29kZWR9YClcbiAgICAgIHJlcy5zZXRIZWFkZXIoXCJDYWNoZS1Db250cm9sXCIsIFwibm8tY2FjaGVcIilcbiAgICB9XG4gICAgcmVzLndyaXRlKGNodW5rKVxuICB9KVxuICBjaGlsZC5zdGRvdXQub24oXCJlbmRcIiwgKCkgPT4ge1xuICAgIGlmIChzdGFydGVkKSByZXMuZW5kKClcbiAgfSlcbiAgY2hpbGQub24oXCJlcnJvclwiLCBmYWlsKVxuICBjaGlsZC5vbihcImNsb3NlXCIsIChjb2RlKSA9PiB7XG4gICAgaWYgKGNvZGUgIT09IDApIGZhaWwoKVxuICAgIGVsc2UgaWYgKCFzdGFydGVkKSBmYWlsKClcbiAgfSlcbiAgcmVzLm9uKFwiY2xvc2VcIiwgKCkgPT4ge1xuICAgIGlmIChjaGlsZC5leGl0Q29kZSA9PSBudWxsKSBjaGlsZC5raWxsKClcbiAgfSlcbn1cblxuZnVuY3Rpb24gcmVzb2x2ZU1hdGVyaWFsRmlsZShyb290LCB1cmwpIHtcbiAgY29uc3QgcGF0aG5hbWUgPSBkZWNvZGVVUklDb21wb25lbnQoKHVybCB8fCBcIlwiKS5zcGxpdChcIj9cIilbMF0pXG4gIGxldCByZWwgPSBwYXRobmFtZVxuICBpZiAocmVsLnN0YXJ0c1dpdGgoU0lURV9CQVNFKSkgcmVsID0gcmVsLnNsaWNlKFNJVEVfQkFTRS5sZW5ndGgpXG4gIHJlbCA9IHJlbC5yZXBsYWNlKC9eXFwvKy8sIFwiXCIpXG4gIGNvbnN0IG1hcmtlciA9IGAke01BVEVSSUFMX0JBU0V9LyR7RklMRV9ESVJ9L2BcbiAgaWYgKCFyZWwuc3RhcnRzV2l0aChtYXJrZXIpKSByZXR1cm4gXCJcIlxuICByZWwgPSByZWwuc2xpY2UobWFya2VyLmxlbmd0aClcbiAgaWYgKCFyZWwgfHwgcmVsLmluY2x1ZGVzKFwiLi5cIikgfHwgcmVsLnNwbGl0KFwiL1wiKS5pbmNsdWRlcyhcIi5naXRcIikpIHJldHVybiBcIlwiXG5cbiAgY29uc3Qgc291cmNlRGlyID0gcGF0aC5yZXNvbHZlKHNvdXJjZURpck9mKHJvb3QpKVxuICBjb25zdCBmaWxlID0gcGF0aC5yZXNvbHZlKHNvdXJjZURpciwgcmVsKVxuICBpZiAoZmlsZSAhPT0gc291cmNlRGlyICYmICFmaWxlLnN0YXJ0c1dpdGgoc291cmNlRGlyICsgcGF0aC5zZXApKSByZXR1cm4gXCJcIlxuICBpZiAoIWZzLmV4aXN0c1N5bmMoZmlsZSkgfHwgIWZzLnN0YXRTeW5jKGZpbGUpLmlzRmlsZSgpKSByZXR1cm4gXCJcIlxuICByZXR1cm4gZmlsZVxufVxuXG5mdW5jdGlvbiBjb250ZW50RGlzcG9zaXRpb24oZmlsZSwgZG93bmxvYWQpIHtcbiAgY29uc3QgZW5jb2RlZCA9IGVuY29kZVVSSUNvbXBvbmVudChwYXRoLmJhc2VuYW1lKGZpbGUpKVxuICBjb25zdCBraW5kID0gZG93bmxvYWQgPyBcImF0dGFjaG1lbnRcIiA6IFwiaW5saW5lXCJcbiAgcmV0dXJuIGAke2tpbmR9OyBmaWxlbmFtZSo9VVRGLTgnJyR7ZW5jb2RlZH1gXG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzZW5kU3RhdGljRmlsZShyZXEsIHJlcywgZmlsZSkge1xuICBzZW5kRmlsZShyZXEsIHJlcywgZmlsZSlcbn1cblxuZnVuY3Rpb24gc2VuZEZpbGUocmVxLCByZXMsIGZpbGUpIHtcbiAgY29uc3QgdHlwZSA9IE1JTUVbZXh0T2YocGF0aC5iYXNlbmFtZShmaWxlKSldIHx8IFwiYXBwbGljYXRpb24vb2N0ZXQtc3RyZWFtXCJcbiAgY29uc3QgZG93bmxvYWQgPSBuZXcgVVJMU2VhcmNoUGFyYW1zKChyZXEudXJsIHx8IFwiXCIpLnNwbGl0KFwiP1wiKVsxXSB8fCBcIlwiKS5nZXQoXCJkb3dubG9hZFwiKSA9PT0gXCIxXCJcbiAgY29uc3QgdG90YWwgPSBmcy5zdGF0U3luYyhmaWxlKS5zaXplXG4gIHJlcy5zZXRIZWFkZXIoXCJDb250ZW50LVR5cGVcIiwgdHlwZSlcbiAgcmVzLnNldEhlYWRlcihcIkNvbnRlbnQtRGlzcG9zaXRpb25cIiwgY29udGVudERpc3Bvc2l0aW9uKGZpbGUsIGRvd25sb2FkKSlcbiAgcmVzLnNldEhlYWRlcihcIkFjY2VwdC1SYW5nZXNcIiwgXCJieXRlc1wiKVxuICByZXMuc2V0SGVhZGVyKFwiQ2FjaGUtQ29udHJvbFwiLCBcIm5vLWNhY2hlXCIpXG5cbiAgY29uc3QgcmFuZ2UgPSByZXEuaGVhZGVycy5yYW5nZVxuICBjb25zdCBtYXRjaGVkID0gcmFuZ2UgJiYgL2J5dGVzPShcXGQqKS0oXFxkKikvLmV4ZWMocmFuZ2UpXG4gIGlmIChtYXRjaGVkKSB7XG4gICAgY29uc3Qgc3RhcnQgPSBtYXRjaGVkWzFdID8gTnVtYmVyKG1hdGNoZWRbMV0pIDogMFxuICAgIGNvbnN0IGVuZCA9IG1hdGNoZWRbMl0gPyBOdW1iZXIobWF0Y2hlZFsyXSkgOiB0b3RhbCAtIDFcbiAgICBpZiAoIU51bWJlci5pc0Zpbml0ZShzdGFydCkgfHwgIU51bWJlci5pc0Zpbml0ZShlbmQpIHx8IHN0YXJ0ID4gZW5kIHx8IHN0YXJ0ID49IHRvdGFsKSB7XG4gICAgICByZXMuc3RhdHVzQ29kZSA9IDQxNlxuICAgICAgcmVzLnNldEhlYWRlcihcIkNvbnRlbnQtUmFuZ2VcIiwgYGJ5dGVzICovJHt0b3RhbH1gKVxuICAgICAgcmVzLmVuZCgpXG4gICAgICByZXR1cm5cbiAgICB9XG4gICAgY29uc3QgbGFzdCA9IE1hdGgubWluKGVuZCwgdG90YWwgLSAxKVxuICAgIHJlcy5zdGF0dXNDb2RlID0gMjA2XG4gICAgcmVzLnNldEhlYWRlcihcIkNvbnRlbnQtUmFuZ2VcIiwgYGJ5dGVzICR7c3RhcnR9LSR7bGFzdH0vJHt0b3RhbH1gKVxuICAgIHJlcy5zZXRIZWFkZXIoXCJDb250ZW50LUxlbmd0aFwiLCBTdHJpbmcobGFzdCAtIHN0YXJ0ICsgMSkpXG4gICAgZnMuY3JlYXRlUmVhZFN0cmVhbShmaWxlLCB7IHN0YXJ0LCBlbmQ6IGxhc3QgfSkucGlwZShyZXMpXG4gICAgcmV0dXJuXG4gIH1cblxuICByZXMuc2V0SGVhZGVyKFwiQ29udGVudC1MZW5ndGhcIiwgU3RyaW5nKHRvdGFsKSlcbiAgZnMuY3JlYXRlUmVhZFN0cmVhbShmaWxlKS5waXBlKHJlcylcbn1cblxuZnVuY3Rpb24gc2hvdWxkQ29weShzcmMpIHtcbiAgY29uc3QgbmFtZSA9IHBhdGguYmFzZW5hbWUoc3JjKVxuICByZXR1cm4gbmFtZSAhPT0gXCIuZ2l0XCIgJiYgbmFtZSAhPT0gXCIuRFNfU3RvcmVcIlxufVxuXG5leHBvcnQgZnVuY3Rpb24gZG9jTWF0ZXJpYWxzUGx1Z2luKHJvb3QpIHtcbiAgbGV0IG91dERpciA9IFwiXCJcbiAgY29uc3Qgc2VydmUgPSAocmVxLCByZXMsIG5leHQpID0+IHtcbiAgICBjb25zdCB6aXBEaXIgPSByZXNvbHZlTWF0ZXJpYWxaaXAocm9vdCwgcmVxLnVybClcbiAgICBpZiAoemlwRGlyKSByZXR1cm4gc2VuZFppcChyZXMsIHppcERpcilcbiAgICBjb25zdCBmaWxlID0gcmVzb2x2ZU1hdGVyaWFsRmlsZShyb290LCByZXEudXJsKVxuICAgIGlmICghZmlsZSkgcmV0dXJuIG5leHQoKVxuICAgIHNlbmRGaWxlKHJlcSwgcmVzLCBmaWxlKVxuICB9XG4gIHJldHVybiB7XG4gICAgbmFtZTogXCJ0ZWFtZG9jcy1kb2MtbWF0ZXJpYWxzXCIsXG4gICAgZW5mb3JjZTogXCJwcmVcIixcbiAgICBjb25maWcoKSB7XG4gICAgICByZXR1cm4ge1xuICAgICAgICBvcHRpbWl6ZURlcHM6IHtcbiAgICAgICAgICBpbmNsdWRlOiBbXCJkb2N4LXByZXZpZXdcIiwgXCJ4bHN4XCIsIFwicHB0eC1wcmV2aWV3XCJdLFxuICAgICAgICB9LFxuICAgICAgfVxuICAgIH0sXG4gICAgY29uZmlnUmVzb2x2ZWQoY29uZmlnKSB7XG4gICAgICBvdXREaXIgPSBjb25maWcuYnVpbGQub3V0RGlyXG4gICAgfSxcbiAgICBjb25maWd1cmVTZXJ2ZXIoc2VydmVyKSB7XG4gICAgICBzZXJ2ZXIubWlkZGxld2FyZXMudXNlKHNlcnZlKVxuICAgIH0sXG4gICAgY29uZmlndXJlUHJldmlld1NlcnZlcihzZXJ2ZXIpIHtcbiAgICAgIHNlcnZlci5taWRkbGV3YXJlcy51c2Uoc2VydmUpXG4gICAgfSxcbiAgICBjbG9zZUJ1bmRsZSgpIHtcbiAgICAgIGlmICghb3V0RGlyKSByZXR1cm5cbiAgICAgIGNvbnN0IHNvdXJjZURpciA9IHNvdXJjZURpck9mKHJvb3QpXG4gICAgICBpZiAoIWZzLmV4aXN0c1N5bmMoc291cmNlRGlyKSkgcmV0dXJuXG4gICAgICBjb25zdCBkZXN0ID0gcGF0aC5qb2luKG91dERpciwgTUFURVJJQUxfR1JPVVAsIE1BVEVSSUFMX05BTUUsIEZJTEVfRElSKVxuICAgICAgZnMuY3BTeW5jKHNvdXJjZURpciwgZGVzdCwgeyByZWN1cnNpdmU6IHRydWUsIGZpbHRlcjogc2hvdWxkQ29weSB9KVxuICAgIH0sXG4gIH1cbn1cbiIsICJjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZGlybmFtZSA9IFwiL1VzZXJzL3hwai9Eb3dubG9hZHMvd29yay8wMS9UZWFtRG9jcy8udml0ZXByZXNzXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ZpbGVuYW1lID0gXCIvVXNlcnMveHBqL0Rvd25sb2Fkcy93b3JrLzAxL1RlYW1Eb2NzLy52aXRlcHJlc3MvZG9jU2lkZWJhci5qc1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9pbXBvcnRfbWV0YV91cmwgPSBcImZpbGU6Ly8vVXNlcnMveHBqL0Rvd25sb2Fkcy93b3JrLzAxL1RlYW1Eb2NzLy52aXRlcHJlc3MvZG9jU2lkZWJhci5qc1wiOy8vIFx1NjMwOVx1NTQwNFx1OTg3OVx1NzZFRVx1MzAwQ1x1NTI0RFx1N0FFRlx1NEVEM1x1NUU5M1x1NjU4N1x1Njg2M1x1MzAwRFx1OTFDQ1x1NzY4NFx1NjU4N1x1NEVGNlx1NTkzOVx1NTQ4Q1x1NjU4N1x1NEVGNlx1NzUxRlx1NjIxMFx1NEZBN1x1OEZCOVx1NjgwRlx1MzAwMlxuLy8gTWFya2Rvd24gXHU3NkY0XHU2M0E1XHU2MjUzXHU1RjAwXHVGRjFCXHU1NkZFXHU3MjQ3XHU2MzA5XHU1NkZFXHU3MjQ3XHU1QzU1XHU3OTNBXHVGRjFCXHU1MTc2XHU0RjU5XHU2NTg3XHU0RUY2XHU3NTFGXHU2MjEwXHU2RTkwXHU3ODAxXHU5ODc1XHUzMDAyXHU2NTg3XHU0RUY2XHU1NDBEXHU1NDJCIGNvcHkgXHU3Njg0IEhUTUwgXHU0RTBEXHU2MjY3XHU4ODRDXHU1MTc2XHU0RTJEXHU3Njg0XHU4MTFBXHU2NzJDXHUzMDAyXG5pbXBvcnQgZnMgZnJvbSBcIm5vZGU6ZnNcIlxuaW1wb3J0IHBhdGggZnJvbSBcIm5vZGU6cGF0aFwiXG5cbmZ1bmN0aW9uIG9wZW5zSW5OZXdXaW5kb3coYWJzUGF0aCkge1xuICByZXR1cm4gYWJzUGF0aC5zcGxpdChwYXRoLnNlcCkuc29tZSgocGFydCkgPT4gcGFydC50b0xvd2VyQ2FzZSgpLmluY2x1ZGVzKFwiYXJjaGlmeVx1NTZGRVwiKSlcbn1cblxuY29uc3QgRE9DX1JPT1RfT1JERVIgPSBbXCJyZWFkbWUubWRcIiwgXCJ6LWFyY2hpZnlcdTU2RkVcIiwgXCJ6LVx1OTg3OVx1NzZFRVx1NjhCM1x1NzQwNlwiLCBcInotXHU2M0E1XHU1M0UzXHU4QkY0XHU2NjBFXCJdXG5cbmZ1bmN0aW9uIGNvbXBhcmVOYW1lKGEsIGIpIHtcbiAgaWYgKGEubmFtZSA9PT0gXCJSRUFETUUubWRcIikgcmV0dXJuIC0xXG4gIGlmIChiLm5hbWUgPT09IFwiUkVBRE1FLm1kXCIpIHJldHVybiAxXG4gIHJldHVybiBhLm5hbWUubG9jYWxlQ29tcGFyZShiLm5hbWUsIFwiemgtQ05cIilcbn1cblxuZnVuY3Rpb24gY29tcGFyZURvY1Jvb3QoYSwgYikge1xuICBjb25zdCByYW5rID0gKG5hbWUpID0+IHtcbiAgICBjb25zdCBpbmRleCA9IERPQ19ST09UX09SREVSLmluZGV4T2YobmFtZS50b0xvd2VyQ2FzZSgpKVxuICAgIHJldHVybiBpbmRleCA9PT0gLTEgPyBET0NfUk9PVF9PUkRFUi5sZW5ndGggOiBpbmRleFxuICB9XG4gIGNvbnN0IGRpZmYgPSByYW5rKGEubmFtZSkgLSByYW5rKGIubmFtZSlcbiAgaWYgKGRpZmYgIT09IDApIHJldHVybiBkaWZmXG4gIHJldHVybiBhLm5hbWUubG9jYWxlQ29tcGFyZShiLm5hbWUsIFwiemgtQ05cIilcbn1cblxuZnVuY3Rpb24gaXNTb3VyY2VIdG1sKG5hbWUpIHtcbiAgcmV0dXJuIG5hbWUudG9Mb3dlckNhc2UoKS5lbmRzV2l0aChcIi5odG1sXCIpICYmIG5hbWUudG9Mb3dlckNhc2UoKS5pbmNsdWRlcyhcImNvcHlcIilcbn1cblxuZnVuY3Rpb24gc2hvd3NBc1NvdXJjZShuYW1lKSB7XG4gIGlmIChuYW1lLmVuZHNXaXRoKFwiLm1kXCIpKSByZXR1cm4gZmFsc2VcbiAgaWYgKG5hbWUudG9Mb3dlckNhc2UoKS5lbmRzV2l0aChcIi5odG1sXCIpKSByZXR1cm4gaXNTb3VyY2VIdG1sKG5hbWUpXG4gIHJldHVybiB0cnVlXG59XG5cbmNvbnN0IElNQUdFX0VYVCA9IG5ldyBTZXQoW1wicG5nXCIsIFwianBnXCIsIFwianBlZ1wiLCBcImdpZlwiLCBcIndlYnBcIiwgXCJzdmdcIiwgXCJibXBcIiwgXCJpY29cIl0pXG5cbmZ1bmN0aW9uIGlzSW1hZ2VGaWxlKG5hbWUpIHtcbiAgcmV0dXJuIElNQUdFX0VYVC5oYXMocGF0aC5leHRuYW1lKG5hbWUpLnNsaWNlKDEpLnRvTG93ZXJDYXNlKCkpXG59XG5cbmZ1bmN0aW9uIHNvdXJjZVBhZ2VOYW1lKG5hbWUpIHtcbiAgaWYgKGlzU291cmNlSHRtbChuYW1lKSkgcmV0dXJuIG5hbWUucmVwbGFjZSgvXFwuaHRtbCQvaSwgXCIuc291cmNlLm1kXCIpXG4gIHJldHVybiBgJHtuYW1lfS5zb3VyY2UubWRgXG59XG5cbmZ1bmN0aW9uIGltYWdlUGFnZUJvZHkoZmlsZU5hbWUpIHtcbiAgY29uc3QgYWx0ID0gZmlsZU5hbWUucmVwbGFjZUFsbChcIltcIiwgXCJcXFxcW1wiKS5yZXBsYWNlQWxsKFwiXVwiLCBcIlxcXFxdXCIpXG4gIHJldHVybiBgIyAke2ZpbGVOYW1lfVxcblxcbiFbJHthbHR9XSg8Li8ke2ZpbGVOYW1lfT4pXFxuYFxufVxuXG5mdW5jdGlvbiBjb2RlRmVuY2UoY29kZSwgbGFuZykge1xuICBjb25zdCBydW5zID0gY29kZS5tYXRjaCgvYCsvZykgfHwgW11cbiAgY29uc3Qgc2l6ZSA9IHJ1bnMucmVkdWNlKChtYXgsIHJ1bikgPT4gTWF0aC5tYXgobWF4LCBydW4ubGVuZ3RoKSwgMikgKyAxXG4gIGNvbnN0IHRpY2sgPSBcImBcIi5yZXBlYXQoc2l6ZSlcbiAgcmV0dXJuIGAke3RpY2t9JHtsYW5nfVxcbiR7Y29kZS5yZXBsYWNlKC9cXHMrJC8sIFwiXCIpfVxcbiR7dGlja31cXG5gXG59XG5cbmZ1bmN0aW9uIHNvdXJjZVBhZ2VCb2R5KGZpbGVOYW1lLCBjb2RlKSB7XG4gIGNvbnN0IGxhbmcgPSBwYXRoLmV4dG5hbWUoZmlsZU5hbWUpLnNsaWNlKDEpLnRvTG93ZXJDYXNlKCkgfHwgXCJ0ZXh0XCJcbiAgY29uc3Qgbm90ZSA9IGZpbGVOYW1lLnRvTG93ZXJDYXNlKCkuZW5kc1dpdGgoXCIuaHRtbFwiKSA/IFwiXHU0RUU1XHU0RTBCXHU0RTNBXHU2RTkwXHU3ODAxXHVGRjBDXHU5ODc1XHU5NzYyXHU5MUNDXHU3Njg0XHU4MTFBXHU2NzJDXHU0RTBEXHU0RjFBXHU2MjY3XHU4ODRDXHUzMDAyXCIgOiBcIlx1NEVFNVx1NEUwQlx1NEUzQVx1NkU5MFx1NzgwMVx1MzAwMlwiXG4gIHJldHVybiBgIyAke2ZpbGVOYW1lfVxcblxcbiR7bm90ZX1cXG5cXG4ke2NvZGVGZW5jZShjb2RlLCBsYW5nKX1gXG59XG5cbmZ1bmN0aW9uIHdyaXRlU291cmNlUGFnZShmaWxlKSB7XG4gIGNvbnN0IGZpbGVOYW1lID0gcGF0aC5iYXNlbmFtZShmaWxlKVxuICBjb25zdCBkZXN0ID0gcGF0aC5qb2luKHBhdGguZGlybmFtZShmaWxlKSwgc291cmNlUGFnZU5hbWUoZmlsZU5hbWUpKVxuICBjb25zdCBib2R5ID0gaXNJbWFnZUZpbGUoZmlsZU5hbWUpID8gaW1hZ2VQYWdlQm9keShmaWxlTmFtZSkgOiBzb3VyY2VQYWdlQm9keShmaWxlTmFtZSwgZnMucmVhZEZpbGVTeW5jKGZpbGUsIFwidXRmOFwiKSlcbiAgaWYgKGZzLmV4aXN0c1N5bmMoZGVzdCkgJiYgZnMucmVhZEZpbGVTeW5jKGRlc3QsIFwidXRmOFwiKSA9PT0gYm9keSkgcmV0dXJuXG4gIGZzLndyaXRlRmlsZVN5bmMoZGVzdCwgYm9keSlcbn1cblxuZnVuY3Rpb24gcmVtb3ZlU3RhbGVTb3VyY2VQYWdlcyhkaXIpIHtcbiAgZm9yIChjb25zdCBuYW1lIG9mIGZzLnJlYWRkaXJTeW5jKGRpcikpIHtcbiAgICBjb25zdCBhYnMgPSBwYXRoLmpvaW4oZGlyLCBuYW1lKVxuICAgIGlmIChmcy5zdGF0U3luYyhhYnMpLmlzRGlyZWN0b3J5KCkpIHtcbiAgICAgIHJlbW92ZVN0YWxlU291cmNlUGFnZXMoYWJzKVxuICAgICAgY29udGludWVcbiAgICB9XG4gICAgaWYgKCFuYW1lLmVuZHNXaXRoKFwiLnNvdXJjZS5tZFwiKSkgY29udGludWVcbiAgICBjb25zdCBiYXNlID0gbmFtZS5zbGljZSgwLCAtXCIuc291cmNlLm1kXCIubGVuZ3RoKVxuICAgIGNvbnN0IGRpcmVjdCA9IHBhdGguam9pbihkaXIsIGJhc2UpXG4gICAgY29uc3QgaHRtbEZpbGUgPSBwYXRoLmpvaW4oZGlyLCBgJHtiYXNlfS5odG1sYClcbiAgICBjb25zdCBrZWVwRGlyZWN0ID0gZnMuZXhpc3RzU3luYyhkaXJlY3QpICYmIGZzLnN0YXRTeW5jKGRpcmVjdCkuaXNGaWxlKCkgJiYgc2hvd3NBc1NvdXJjZShiYXNlKVxuICAgIGNvbnN0IGtlZXBIdG1sID0gZnMuZXhpc3RzU3luYyhodG1sRmlsZSkgJiYgaXNTb3VyY2VIdG1sKHBhdGguYmFzZW5hbWUoaHRtbEZpbGUpKVxuICAgIGlmICgha2VlcERpcmVjdCAmJiAha2VlcEh0bWwpIGZzLnJtU3luYyhhYnMpXG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHdyaXRlSHRtbFNvdXJjZVBhZ2VzKGFic0Rpcikge1xuICBpZiAoIWZzLmV4aXN0c1N5bmMoYWJzRGlyKSkgcmV0dXJuXG4gIGNvbnN0IHZpc2l0ID0gKGRpcikgPT4ge1xuICAgIGZvciAoY29uc3QgbmFtZSBvZiBmcy5yZWFkZGlyU3luYyhkaXIpKSB7XG4gICAgICBpZiAobmFtZSA9PT0gXCIuRFNfU3RvcmVcIiB8fCBuYW1lLnN0YXJ0c1dpdGgoXCIuXCIpKSBjb250aW51ZVxuICAgICAgY29uc3QgYWJzID0gcGF0aC5qb2luKGRpciwgbmFtZSlcbiAgICAgIGlmIChmcy5zdGF0U3luYyhhYnMpLmlzRGlyZWN0b3J5KCkpIHtcbiAgICAgICAgdmlzaXQoYWJzKVxuICAgICAgICBjb250aW51ZVxuICAgICAgfVxuICAgICAgaWYgKHNob3dzQXNTb3VyY2UobmFtZSkpIHdyaXRlU291cmNlUGFnZShhYnMpXG4gICAgfVxuICB9XG4gIHZpc2l0KGFic0RpcilcbiAgcmVtb3ZlU3RhbGVTb3VyY2VQYWdlcyhhYnNEaXIpXG59XG5cbmV4cG9ydCBmdW5jdGlvbiBidWlsZERvY1NpZGViYXIoYWJzRGlyLCBsaW5rUHJlZml4KSB7XG4gIGlmICghZnMuZXhpc3RzU3luYyhhYnNEaXIpKSByZXR1cm4gW11cblxuICBjb25zdCBlbnRyaWVzID0gZnNcbiAgICAucmVhZGRpclN5bmMoYWJzRGlyKVxuICAgIC5maWx0ZXIoKG5hbWUpID0+IG5hbWUgIT09IFwiLkRTX1N0b3JlXCIgJiYgIW5hbWUuc3RhcnRzV2l0aChcIi5cIikgJiYgIW5hbWUuZW5kc1dpdGgoXCIuc291cmNlLm1kXCIpKVxuICAgIC5tYXAoKG5hbWUpID0+ICh7XG4gICAgICBuYW1lLFxuICAgICAgYWJzOiBwYXRoLmpvaW4oYWJzRGlyLCBuYW1lKSxcbiAgICAgIGlzRGlyOiBmcy5zdGF0U3luYyhwYXRoLmpvaW4oYWJzRGlyLCBuYW1lKSkuaXNEaXJlY3RvcnkoKSxcbiAgICB9KSlcbiAgICAuc29ydChwYXRoLmJhc2VuYW1lKGFic0RpcikgPT09IFwiXHU1MjREXHU3QUVGXHU0RUQzXHU1RTkzXHU2NTg3XHU2ODYzXCIgPyBjb21wYXJlRG9jUm9vdCA6IGNvbXBhcmVOYW1lKVxuXG4gIGNvbnN0IGl0ZW1zID0gW11cbiAgZm9yIChjb25zdCBlbnRyeSBvZiBlbnRyaWVzKSB7XG4gICAgaWYgKGVudHJ5LmlzRGlyKSB7XG4gICAgICBpdGVtcy5wdXNoKHtcbiAgICAgICAgdGV4dDogZW50cnkubmFtZSxcbiAgICAgICAgY29sbGFwc2VkOiB0cnVlLFxuICAgICAgICBpdGVtczogYnVpbGREb2NTaWRlYmFyKGVudHJ5LmFicywgYCR7bGlua1ByZWZpeH0vJHtlbnRyeS5uYW1lfWApLFxuICAgICAgfSlcbiAgICAgIGNvbnRpbnVlXG4gICAgfVxuICAgIGNvbnN0IHRhcmdldCA9IG9wZW5zSW5OZXdXaW5kb3coYWJzRGlyKSA/IFwiX2JsYW5rXCIgOiB1bmRlZmluZWRcbiAgICBpZiAoc2hvd3NBc1NvdXJjZShlbnRyeS5uYW1lKSkge1xuICAgICAgaXRlbXMucHVzaCh7XG4gICAgICAgIHRleHQ6IGVudHJ5Lm5hbWUsXG4gICAgICAgIGxpbms6IGAke2xpbmtQcmVmaXh9LyR7c291cmNlUGFnZU5hbWUoZW50cnkubmFtZSkucmVwbGFjZSgvXFwubWQkL2ksIFwiXCIpfWAsXG4gICAgICAgIHRhcmdldCxcbiAgICAgIH0pXG4gICAgICBjb250aW51ZVxuICAgIH1cbiAgICBpZiAoZW50cnkubmFtZS5lbmRzV2l0aChcIi5odG1sXCIpKSB7XG4gICAgICBpdGVtcy5wdXNoKHtcbiAgICAgICAgdGV4dDogZW50cnkubmFtZSxcbiAgICAgICAgbGluazogYCR7bGlua1ByZWZpeH0vJHtlbnRyeS5uYW1lfWAsXG4gICAgICAgIHRhcmdldDogdGFyZ2V0IHx8IFwiX3NlbGZcIixcbiAgICAgIH0pXG4gICAgICBjb250aW51ZVxuICAgIH1cbiAgICBpZiAoIWVudHJ5Lm5hbWUuZW5kc1dpdGgoXCIubWRcIikpIGNvbnRpbnVlXG4gICAgY29uc3QgdGV4dCA9IGVudHJ5Lm5hbWUucmVwbGFjZSgvXFwubWQkL2ksIFwiXCIpXG4gICAgaXRlbXMucHVzaCh7XG4gICAgICB0ZXh0LFxuICAgICAgbGluazogL15pbmRleCQvaS50ZXN0KHRleHQpID8gYCR7bGlua1ByZWZpeH0vYCA6IGAke2xpbmtQcmVmaXh9LyR7dGV4dH1gLFxuICAgICAgdGFyZ2V0LFxuICAgIH0pXG4gIH1cbiAgcmV0dXJuIGl0ZW1zXG59XG5cbmZ1bmN0aW9uIGVzY2FwZUh0bWwodGV4dCkge1xuICByZXR1cm4gdGV4dC5yZXBsYWNlQWxsKFwiJlwiLCBcIiZhbXA7XCIpLnJlcGxhY2VBbGwoXCI8XCIsIFwiJmx0O1wiKS5yZXBsYWNlQWxsKFwiPlwiLCBcIiZndDtcIikucmVwbGFjZUFsbCgnXCInLCBcIiZxdW90O1wiKVxufVxuXG5mdW5jdGlvbiBjYXRhbG9nTGluZXMoaXRlbXMsIGRlcHRoLCBiYXNlLCBzdGF0ZSkge1xuICBjb25zdCBsaW5lcyA9IFtdXG4gIGNvbnN0IGxldmVsID0gTWF0aC5taW4oZGVwdGggKyAzLCA2KVxuICBmb3IgKGNvbnN0IGl0ZW0gb2YgaXRlbXMpIHtcbiAgICBjb25zdCBpZCA9IGBkb2MtY2F0YWxvZy0ke3N0YXRlLm4rK31gXG4gICAgbGV0IGlubmVyID0gZXNjYXBlSHRtbChpdGVtLnRleHQpXG4gICAgaWYgKGl0ZW0ubGluaykge1xuICAgICAgY29uc3QgaHJlZiA9IGAke2Jhc2V9JHtpdGVtLmxpbmt9YC5yZXBsYWNlKC9cXC97Mix9L2csIFwiL1wiKVxuICAgICAgY29uc3QgdGFyZ2V0ID0gaXRlbS50YXJnZXQgPyBgIHRhcmdldD1cIiR7aXRlbS50YXJnZXR9XCJgIDogXCJcIlxuICAgICAgY29uc3QgcmVsID0gaXRlbS50YXJnZXQgPT09IFwiX2JsYW5rXCIgPyBgIHJlbD1cIm5vcmVmZXJyZXJcImAgOiBcIlwiXG4gICAgICBpbm5lciA9IGA8YSBocmVmPVwiJHtlc2NhcGVIdG1sKGhyZWYpfVwiJHt0YXJnZXR9JHtyZWx9PiR7aW5uZXJ9PC9hPmBcbiAgICB9XG4gICAgbGluZXMucHVzaChgPGgke2xldmVsfSBpZD1cIiR7aWR9XCIgY2xhc3M9XCJkb2NfY2F0YWxvZ19pdGVtXCI+JHtpbm5lcn08L2gke2xldmVsfT5gKVxuICAgIGlmIChpdGVtLml0ZW1zPy5sZW5ndGgpIGxpbmVzLnB1c2goLi4uY2F0YWxvZ0xpbmVzKGl0ZW0uaXRlbXMsIGRlcHRoICsgMSwgYmFzZSwgc3RhdGUpKVxuICB9XG4gIHJldHVybiBsaW5lc1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYnVpbGREb2NDYXRhbG9nKGFic0RpciwgbGlua1ByZWZpeCwgYmFzZSkge1xuICBjb25zdCBpdGVtcyA9IGJ1aWxkRG9jU2lkZWJhcihhYnNEaXIsIGxpbmtQcmVmaXgpXG4gIGlmICghaXRlbXMubGVuZ3RoKSByZXR1cm4gXCJcIlxuICByZXR1cm4gW1wiIyMgXHU1MjREXHU3QUVGXHU0RUQzXHU1RTkzXHU2NTg3XHU2ODYzXCIsIFwiXCIsIFwiXHU0RUNFXHU2NzJDXHU2NzNBXHU1MjREXHU3QUVGXHU0RUUzXHU3ODAxXHU0RUQzXHU1RTkzXHU4MUVBXHU1MkE4XHU1NDBDXHU2QjY1XHVGRjBDXHU4QkY3XHU1NzI4XHU2RTkwXHU0RUQzXHU1RTkzXHU0RkVFXHU2NTM5XHUzMDAyXCIsIFwiXCIsIC4uLmNhdGFsb2dMaW5lcyhpdGVtcywgMCwgYmFzZSwgeyBuOiAxIH0pLCBcIlwiXS5qb2luKFwiXFxuXCIpXG59XG4iXSwKICAibWFwcGluZ3MiOiAiO0FBQXdULFNBQVMsb0JBQW9CO0FBQ3JWLE9BQU9BLFNBQVE7QUFDZixPQUFPQyxZQUFVO0FBQ2pCLFNBQVMsaUJBQUFDLHNCQUFxQjs7O0FDRHZCLElBQU0sV0FBVztBQUdqQixJQUFNLGlCQUFpQjtBQUd2QixJQUFNLGdCQUFnQjtBQUd0QixJQUFNLHdCQUF3Qjs7O0FDVnJDLFNBQVMsYUFBYTtBQUN0QixPQUFPLFVBQVU7QUFDakIsT0FBTyxRQUFRO0FBRWYsU0FBUyxrQkFBa0IsVUFBVTtBQUNuQyxTQUFPLElBQUksUUFBUSxDQUFDLFlBQVk7QUFDOUIsUUFBSSxDQUFDLEdBQUcsV0FBVyxRQUFRLEdBQUc7QUFDNUIsY0FBUSxDQUFDO0FBQ1Q7QUFBQSxJQUNGO0FBQ0EsVUFBTSxRQUFRO0FBQUEsTUFDWjtBQUFBLE1BQ0EsQ0FBQyxPQUFPLE1BQU0sZ0JBQWdCLE1BQU0sS0FBSyxTQUFTLFFBQVEsQ0FBQztBQUFBLE1BQzNELEVBQUUsS0FBSyxLQUFLLFFBQVEsUUFBUSxFQUFFO0FBQUEsSUFDaEM7QUFDQSxRQUFJLFNBQVM7QUFDYixVQUFNLE9BQU8sR0FBRyxRQUFRLENBQUMsTUFBTTtBQUM3QixnQkFBVSxPQUFPLENBQUM7QUFBQSxJQUNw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QTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUNGLENBQUM7QUFFRCxJQUFNLGFBQWEsb0JBQUksSUFBSTtBQUFBLEVBQ3pCO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQ0YsQ0FBQztBQUVELElBQU1DLGNBQWEsTUFBTTtBQUN2QixNQUFJO0FBQ0YsV0FBTyxJQUFJLEtBQUssVUFBVSxNQUFNLEVBQUUsYUFBYSxPQUFPLENBQUM7QUFBQSxFQUN6RCxRQUFRO0FBQ04sV0FBTztBQUFBLEVBQ1Q7QUFDRixHQUFHO0FBRUgsSUFBTUMsY0FBYTtBQUVuQixJQUFJQyxXQUFVO0FBRWQsU0FBUyxjQUFjQyxPQUFNO0FBQzNCLFNBQU9DLE1BQUssS0FBS0QsT0FBTSxlQUFlO0FBQ3hDO0FBRUEsU0FBUyxjQUFjQSxPQUFNO0FBQzNCLE1BQUk7QUFDRixVQUFNLFFBQVEsS0FBSyxNQUFNRSxJQUFHLGFBQWEsY0FBY0YsS0FBSSxHQUFHLE1BQU0sQ0FBQztBQUNyRSxRQUFJLENBQUMsTUFBTSxRQUFRLE9BQU8sT0FBTyxLQUFLLENBQUMsTUFBTSxRQUFRLE9BQU8sUUFBUSxFQUFHLFFBQU87QUFDOUUsV0FBTztBQUFBLEVBQ1QsUUFBUTtBQUNOLFdBQU87QUFBQSxFQUNUO0FBQ0Y7QUFFQSxTQUFTRyxjQUFhLEtBQUssT0FBTyxDQUFDLEdBQUc7QUFDcEMsTUFBSSxRQUFRLENBQUM7QUFDYixNQUFJO0FBQ0YsWUFBUUQsSUFBRyxZQUFZLEdBQUc7QUFBQSxFQUM1QixRQUFRO0FBQ04sV0FBTztBQUFBLEVBQ1Q7QUFDQSxhQUFXLFFBQVEsT0FBTztBQUN4QixRQUFJVCxVQUFTLElBQUksSUFBSSxLQUFLLEtBQUssV0FBVyxHQUFHLEVBQUc7QUFDaEQsVUFBTSxPQUFPUSxNQUFLLEtBQUssS0FBSyxJQUFJO0FBQ2hDLFFBQUk7QUFDSixRQUFJO0FBQ0YsYUFBT0MsSUFBRyxTQUFTLElBQUk7QUFBQSxJQUN6QixRQUFRO0FBQ047QUFBQSxJQUNGO0FBQ0EsUUFBSSxLQUFLLFlBQVksRUFBRyxDQUFBQyxjQUFhLE1BQU0sSUFBSTtBQUFBLGFBQ3RDLEtBQUssU0FBUyxLQUFLLEtBQUssQ0FBQyxLQUFLLFNBQVMsWUFBWSxFQUFHLE1BQUssS0FBSyxJQUFJO0FBQUEsRUFDL0U7QUFDQSxTQUFPO0FBQ1Q7QUFFQSxTQUFTLE9BQU9ILE9BQU0sTUFBTTtBQUMxQixNQUFJLE1BQU1DLE1BQUssU0FBU0QsT0FBTSxJQUFJLEVBQUUsTUFBTUMsTUFBSyxHQUFHLEVBQUUsS0FBSyxHQUFHO0FBQzVELFFBQU0sSUFBSSxRQUFRLFNBQVMsRUFBRTtBQUM3QixNQUFJLFFBQVEsUUFBUyxRQUFPO0FBQzVCLE1BQUksSUFBSSxTQUFTLFFBQVEsRUFBRyxPQUFNLElBQUksTUFBTSxHQUFHLENBQUMsU0FBUyxNQUFNO0FBQy9ELFNBQU8sSUFBSSxHQUFHO0FBQ2hCO0FBRUEsU0FBUyxTQUFTLE1BQU07QUFDdEIsU0FBT0EsTUFBSyxTQUFTLE1BQU0sS0FBSyxFQUFFLFFBQVEsU0FBUyxFQUFFO0FBQ3ZEO0FBRUEsU0FBU0csa0JBQWlCLE1BQU07QUFDOUIsTUFBSSxDQUFDLEtBQUssV0FBVyxLQUFLLEVBQUcsUUFBTztBQUNwQyxRQUFNLE1BQU0sS0FBSyxRQUFRLFNBQVMsQ0FBQztBQUNuQyxNQUFJLFFBQVEsR0FBSSxRQUFPO0FBQ3ZCLFNBQU8sS0FBSyxNQUFNLE1BQU0sQ0FBQztBQUMzQjtBQUVBLFNBQVMsVUFBVSxNQUFNO0FBQ3ZCLFNBQU8sS0FDSixRQUFRLHdCQUF3QixHQUFHLEVBQ25DLFFBQVEseUJBQXlCLElBQUksRUFDckMsUUFBUSxZQUFZLEdBQUcsRUFDdkIsUUFBUSxZQUFZLEdBQUcsRUFDdkIsUUFBUSxtQkFBbUIsR0FBRyxFQUM5QixRQUFRLGtDQUFrQyxHQUFHLEVBQzdDLFFBQVEsY0FBYyxFQUFFLEVBQ3hCLFFBQVEsY0FBYyxHQUFHO0FBQzlCO0FBRUEsU0FBUyxPQUFPLE9BQU8sWUFBWTtBQUNqQyxNQUFJLENBQUMsU0FBU1IsWUFBVyxJQUFJLEtBQUssRUFBRyxRQUFPO0FBQzVDLE1BQUkseUJBQXlCLEtBQUssS0FBSyxFQUFHLFFBQU87QUFDakQsTUFBSSxDQUFDLFdBQVksUUFBTztBQUN4QixRQUFNLFFBQVEsTUFBTSxZQUFZO0FBQ2hDLE1BQUkseUJBQXlCLEtBQUssS0FBSyxLQUFLLENBQUMsV0FBVyxJQUFJLEtBQUssRUFBRyxRQUFPO0FBQzNFLFNBQU87QUFDVDtBQUVBLFNBQVMsUUFBUSxPQUFPO0FBQ3RCLFFBQU0sT0FBTyxNQUFNLEtBQUssRUFBRTtBQUMxQixNQUFJLEtBQUssU0FBUyxFQUFHLFFBQU8sQ0FBQztBQUM3QixRQUFNLE9BQU8sS0FBSyxVQUFVLElBQUksSUFBSTtBQUNwQyxRQUFNLE1BQU0sQ0FBQztBQUNiLFdBQVMsSUFBSSxHQUFHLEtBQUssS0FBSyxJQUFJLE1BQU0sS0FBSyxNQUFNLEdBQUcsS0FBSztBQUNyRCxhQUFTLElBQUksR0FBRyxLQUFLLEtBQUssU0FBUyxHQUFHLElBQUssS0FBSSxLQUFLLEtBQUssTUFBTSxHQUFHLElBQUksQ0FBQyxDQUFDO0FBQUEsRUFDMUU7QUFDQSxTQUFPO0FBQ1Q7QUFFQSxTQUFTLFFBQVEsTUFBTTtBQUNyQixRQUFNLFNBQVMsT0FBTyxRQUFRLEVBQUU7QUFDaEMsTUFBSSxDQUFDLE9BQU8sS0FBSyxFQUFHLFFBQU8sQ0FBQztBQUM1QixNQUFJLENBQUNDLFlBQVc7QUFDZCxVQUFNLFNBQVMsT0FBTyxNQUFNLGtEQUFrRCxLQUFLLENBQUM7QUFDcEYsV0FBTztBQUFBLEVBQ1Q7QUFDQSxRQUFNLFNBQVMsQ0FBQztBQUNoQixNQUFJLE1BQU0sQ0FBQztBQUNYLFFBQU0sUUFBUSxNQUFNO0FBQ2xCLFdBQU8sS0FBSyxHQUFHLFFBQVEsR0FBRyxDQUFDO0FBQzNCLFVBQU0sQ0FBQztBQUFBLEVBQ1Q7QUFDQSxhQUFXLFFBQVFBLFdBQVUsUUFBUSxNQUFNLEdBQUc7QUFDNUMsUUFBSSxDQUFDLEtBQUssWUFBWTtBQUNwQixZQUFNO0FBQ047QUFBQSxJQUNGO0FBQ0EsVUFBTSxRQUFRLEtBQUssUUFBUSxLQUFLO0FBQ2hDLFFBQUksQ0FBQyxNQUFPO0FBQ1osUUFBSUMsWUFBVyxLQUFLLEtBQUssR0FBRztBQUMxQixVQUFJRixZQUFXLElBQUksS0FBSyxFQUFHLE9BQU07QUFBQSxVQUM1QixLQUFJLEtBQUssS0FBSztBQUNuQjtBQUFBLElBQ0Y7QUFDQSxVQUFNO0FBQ04sV0FBTyxLQUFLLEtBQUs7QUFBQSxFQUNuQjtBQUNBLFFBQU07QUFDTixTQUFPO0FBQ1Q7QUFFQSxTQUFTLFNBQVMsT0FBTztBQUN2QixTQUFPLFdBQVcsS0FBSyxLQUFLLElBQUksTUFBTSxZQUFZLElBQUk7QUFDeEQ7QUFFQSxTQUFTLFNBQVMsS0FBSyxPQUFPO0FBQzVCLFFBQU0sUUFBUSxJQUFJLFFBQVEsU0FBUyxFQUFFLEVBQUUsTUFBTSxHQUFHO0FBQ2hELE1BQUksTUFBTSxNQUFNLFNBQVMsQ0FBQyxNQUFNLFFBQVMsT0FBTSxJQUFJO0FBQ25ELFFBQU0sT0FBTyxvQkFBSSxJQUFJLENBQUMsV0FBVyxrQ0FBUyxzQ0FBUSxDQUFDO0FBQ25ELFFBQU0sUUFBUSxNQUNYLE9BQU8sQ0FBQyxTQUFTLFFBQVEsQ0FBQyxLQUFLLElBQUksSUFBSSxDQUFDLEVBQ3hDLElBQUksQ0FBQyxTQUFTLEtBQUssUUFBUSxTQUFTLEVBQUUsRUFBRSxRQUFRLE9BQU8sRUFBRSxDQUFDO0FBQzdELE1BQUksQ0FBQyxNQUFNLE9BQVEsUUFBTztBQUMxQixTQUFPLE1BQU0sS0FBSyxLQUFLO0FBQ3pCO0FBRUEsU0FBUyxTQUFTLFFBQVEsT0FBTyxRQUFRLE1BQU0sT0FBTyxPQUFPLFlBQVksS0FBSyxPQUFPO0FBQ25GLFFBQU0sTUFBTSxTQUFTLEtBQUs7QUFDMUIsTUFBSSxDQUFDLE9BQU8sS0FBSyxVQUFVLEVBQUc7QUFDOUIsTUFBSSxTQUFTLGVBQWUsSUFBSSxHQUFHLEVBQUc7QUFDdEMsTUFBSSxPQUFPLE9BQU8sSUFBSSxHQUFHO0FBQ3pCLE1BQUksQ0FBQyxNQUFNO0FBQ1QsV0FBTyxFQUFFLE1BQU0sS0FBSyxRQUFRLEdBQUcsT0FBTyxHQUFHLE1BQU0sb0JBQUksSUFBSSxFQUFFO0FBQ3pELFdBQU8sSUFBSSxLQUFLLElBQUk7QUFBQSxFQUN0QjtBQUNBLE9BQUssVUFBVTtBQUNmLE9BQUssU0FBUztBQUNkLFFBQU0sTUFBTSxLQUFLLEtBQUssSUFBSSxJQUFJLEtBQUssRUFBRSxRQUFRLEdBQUcsT0FBTyxPQUFPLE9BQU8sRUFBRTtBQUN2RSxNQUFJLFVBQVU7QUFDZCxNQUFJLFNBQVM7QUFDYixPQUFLLEtBQUssSUFBSSxNQUFNLEdBQUc7QUFDekI7QUFFQSxTQUFTLEtBQUssUUFBUSxNQUFNLFFBQVEsTUFBTSxPQUFPLE9BQU8sWUFBWSxPQUFPO0FBQ3pFLFFBQU0sT0FBTyxvQkFBSSxJQUFJO0FBQ3JCLGFBQVcsU0FBUyxRQUFRLElBQUksR0FBRztBQUNqQyxhQUFTLFFBQVEsT0FBTyxRQUFRLE1BQU0sT0FBTyxPQUFPLFlBQVksR0FBRyxLQUFLO0FBQ3hFLFNBQUssSUFBSSxTQUFTLEtBQUssQ0FBQztBQUFBLEVBQzFCO0FBQ0EsTUFBSSxDQUFDLFdBQVk7QUFDakIsUUFBTSxVQUFVLEtBQUssTUFBTSxtQkFBbUIsS0FBSyxDQUFDO0FBQ3BELGFBQVcsVUFBVSxTQUFTO0FBQzVCLFFBQUksT0FBTyxTQUFTLEtBQUssT0FBTyxTQUFTLEVBQUc7QUFDNUMsVUFBTSxRQUFRLE9BQU8sVUFBVSxJQUFJLFNBQVMsSUFBSTtBQUNoRCxhQUFTLFFBQVEsUUFBUSxPQUFPLE1BQU0sT0FBTyxPQUFPLE9BQU8sS0FBSyxJQUFJLE1BQU0sSUFBSSxJQUFJLEdBQUcsS0FBSztBQUFBLEVBQzVGO0FBQ0Y7QUFFQSxTQUFTLFlBQVksS0FBSztBQUN4QixRQUFNLFVBQVUsSUFBSSxNQUFNLDRCQUE0QjtBQUN0RCxNQUFJLENBQUMsUUFBUyxRQUFPO0FBQ3JCLFNBQU8sUUFBUSxDQUFDLEVBQUUsUUFBUSxTQUFTLEVBQUU7QUFDdkM7QUFFQSxTQUFTLGNBQWNJLE9BQU0sTUFBTSxRQUFRO0FBQ3pDLE1BQUksTUFBTTtBQUNWLE1BQUk7QUFDRixVQUFNRSxJQUFHLGFBQWEsTUFBTSxNQUFNO0FBQUEsRUFDcEMsUUFBUTtBQUNOO0FBQUEsRUFDRjtBQUNBLFFBQU0sT0FBTyxPQUFPRixPQUFNLElBQUk7QUFDOUIsUUFBTSxRQUFRLFNBQVMsSUFBSTtBQUMzQixRQUFNLE1BQU1DLE1BQUssU0FBU0QsT0FBTSxJQUFJLEVBQUUsTUFBTUMsTUFBSyxHQUFHLEVBQUUsS0FBSyxHQUFHO0FBQzlELFFBQU0sUUFBUSxTQUFTLEtBQUssS0FBSztBQUNqQyxPQUFLLFFBQVEsT0FBTyxHQUFHLE1BQU0sT0FBTyxPQUFPLElBQUk7QUFDL0MsUUFBTSxVQUFVLFlBQVksR0FBRztBQUMvQixNQUFJLFFBQVMsTUFBSyxRQUFRLFNBQVMsR0FBRyxNQUFNLE9BQU8sT0FBTyxJQUFJO0FBRTlELE1BQUksVUFBVTtBQUNkLGFBQVcsUUFBUUcsa0JBQWlCLEdBQUcsRUFBRSxNQUFNLElBQUksR0FBRztBQUNwRCxRQUFJLEtBQUssV0FBVyxLQUFLLEdBQUc7QUFDMUIsZ0JBQVUsQ0FBQztBQUNYO0FBQUEsSUFDRjtBQUNBLFFBQUksUUFBUztBQUNiLFVBQU0sVUFBVSxhQUFhLEtBQUssSUFBSTtBQUN0QyxVQUFNLE9BQU8sVUFBVSxJQUFJO0FBQzNCLFFBQUksQ0FBQyxLQUFLLEtBQUssRUFBRztBQUNsQixTQUFLLFFBQVEsTUFBTSxVQUFVLElBQUksR0FBRyxNQUFNLE9BQU8sT0FBTyxPQUFPO0FBQUEsRUFDakU7QUFDRjtBQUVBLFNBQVMsU0FBUyxTQUFTO0FBQ3pCLFFBQU0sT0FBTyxvQkFBSSxJQUFJO0FBQ3JCLGFBQVcsQ0FBQyxPQUFPLElBQUksS0FBSyxTQUFTO0FBQ25DLFFBQUksTUFBTSxVQUFVLEVBQUc7QUFDdkIsZUFBVyxDQUFDLE1BQU0sS0FBSyxLQUFLLFNBQVM7QUFDbkMsVUFBSSxLQUFLLFVBQVUsTUFBTSxVQUFVLENBQUMsS0FBSyxTQUFTLEtBQUssRUFBRztBQUMxRCxVQUFJLE1BQU0sVUFBVSxLQUFLLFNBQVMsTUFBTTtBQUN0QyxhQUFLLElBQUksS0FBSztBQUNkO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBQ0EsU0FBTztBQUNUO0FBRUEsU0FBU0MsT0FBTSxNQUFNO0FBQ25CLFFBQU0sT0FBT0osTUFBSyxTQUFTLElBQUk7QUFDL0IsUUFBTSxRQUFRLEtBQUssWUFBWSxHQUFHO0FBQ2xDLE1BQUksU0FBUyxFQUFHLFFBQU87QUFDdkIsU0FBTyxLQUFLLE1BQU0sUUFBUSxDQUFDLEVBQUUsWUFBWTtBQUMzQztBQUVBLFNBQVMsVUFBVSxNQUFNLFFBQVE7QUFDL0IsUUFBTSxPQUFPLFNBQVMsS0FBSyxRQUFRLFlBQVksRUFBRSxJQUFJO0FBQ3JELFNBQU8sS0FBSyxRQUFRLFNBQVMsRUFBRSxFQUFFLFFBQVEsT0FBTyxFQUFFO0FBQ3BEO0FBRUEsU0FBUyxpQkFBaUI7QUFDeEIsU0FBTztBQUNUO0FBRUEsU0FBU0ssV0FBVSxLQUFLO0FBQ3RCLFNBQU8sSUFDSixNQUFNLEdBQUcsRUFDVCxJQUFJLENBQUMsU0FBUyxtQkFBbUIsSUFBSSxDQUFDLEVBQ3RDLEtBQUssR0FBRztBQUNiO0FBRUEsU0FBUyxhQUFhLEtBQUssT0FBTztBQUNoQyxRQUFNLFVBQVVBLFdBQVUsR0FBRztBQUM3QixRQUFNLE9BQU8sSUFBSSxjQUFjLElBQUksYUFBYTtBQUNoRCxTQUFPLFFBQVEsR0FBRyxJQUFJLElBQUksT0FBTyxNQUFNLEdBQUcsSUFBSSxJQUFJLE9BQU87QUFDM0Q7QUFFQSxTQUFTLGNBQWMsS0FBSyxPQUFPO0FBQ2pDLFFBQU0sUUFBUSxJQUFJLE1BQU0sR0FBRyxFQUFFLE9BQU8sT0FBTztBQUMzQyxNQUFJLENBQUMsU0FBUyxNQUFNLE9BQVEsT0FBTSxNQUFNLFNBQVMsQ0FBQyxJQUFJLFVBQVUsTUFBTSxNQUFNLFNBQVMsQ0FBQyxHQUFHLElBQUk7QUFDN0YsUUFBTSxRQUFRLE1BQU0sSUFBSSxDQUFDLFNBQVMsVUFBVSxNQUFNLEtBQUssQ0FBQyxFQUFFLE9BQU8sT0FBTztBQUN4RSxTQUFPLE1BQU0sS0FBSyxLQUFLLEtBQUs7QUFDOUI7QUFFQSxTQUFTQyxvQkFBbUIsUUFBUTtBQUNsQyxNQUFJTCxJQUFHLFdBQVdELE1BQUssS0FBSyxRQUFRLHVCQUF1QixDQUFDLEVBQUcsUUFBTztBQUN0RSxNQUFJQyxJQUFHLFdBQVdELE1BQUssS0FBSyxRQUFRLFlBQVksQ0FBQyxLQUFLQyxJQUFHLFdBQVdELE1BQUssS0FBSyxRQUFRLE1BQU0sQ0FBQyxFQUFHLFFBQU87QUFDdkcsU0FBTztBQUNUO0FBRUEsU0FBU08sY0FBYSxNQUFNLE9BQU87QUFDakMsTUFBSTtBQUNGLFdBQU9DLGNBQWEsU0FBUyxDQUFDLE1BQU0sTUFBTSxLQUFLLEdBQUcsRUFBRSxVQUFVLFFBQVEsV0FBV2YsWUFBVyxDQUFDO0FBQUEsRUFDL0YsUUFBUTtBQUNOLFdBQU87QUFBQSxFQUNUO0FBQ0Y7QUFFQSxTQUFTLFNBQVMsTUFBTTtBQUN0QixTQUFPLE9BQU8sUUFBUSxFQUFFLEVBQ3JCLFFBQVEsb0NBQW9DLEdBQUcsRUFDL0MsUUFBUSxXQUFXLEdBQUcsRUFDdEIsUUFBUSxrQkFBa0IsR0FBRztBQUNsQztBQUVBLFNBQVNnQixTQUFRLEtBQUs7QUFDcEIsU0FBTztBQUFBLElBQ0wsT0FBTyxPQUFPLEVBQUUsRUFDYixRQUFRLGNBQWMsR0FBRyxFQUN6QixRQUFRLGFBQWEsSUFBSSxFQUN6QixRQUFRLGFBQWEsSUFBSSxFQUN6QixRQUFRLFlBQVksR0FBRztBQUFBLEVBQzVCO0FBQ0Y7QUFFQSxTQUFTQyxVQUFTLE1BQU07QUFDdEIsTUFBSSxPQUFPO0FBQ1gsTUFBSTtBQUNGLFdBQU9GLGNBQWEsU0FBUyxDQUFDLE9BQU8sSUFBSSxHQUFHLEVBQUUsVUFBVSxRQUFRLFdBQVcsT0FBTyxLQUFLLENBQUM7QUFBQSxFQUMxRixRQUFRO0FBQ04sV0FBTztBQUFBLEVBQ1Q7QUFDQSxRQUFNLFFBQVEsS0FBSyxNQUFNLElBQUksRUFBRSxPQUFPLENBQUMsU0FBUywrQkFBK0IsS0FBSyxJQUFJLENBQUM7QUFDekYsU0FBTyxNQUFNLElBQUksQ0FBQyxTQUFTQyxTQUFRRixjQUFhLE1BQU0sSUFBSSxDQUFDLENBQUMsRUFBRSxLQUFLLElBQUk7QUFDekU7QUFFQSxTQUFTSSxXQUFVLE1BQU07QUFDdkIsTUFBSTtBQUNGLFFBQUksQ0FBQ2IsU0FBUyxDQUFBQSxXQUFVUixTQUFRLE1BQU07QUFDdEMsVUFBTSxPQUFPUSxTQUFRLFNBQVMsTUFBTSxFQUFFLFdBQVcsTUFBTSxDQUFDO0FBQ3hELFVBQU0sUUFBUSxDQUFDO0FBQ2YsZUFBVyxRQUFRLEtBQUssWUFBWTtBQUNsQyxZQUFNLEtBQUssSUFBSTtBQUNmLFlBQU0sT0FBT0EsU0FBUSxNQUFNLGNBQWMsS0FBSyxPQUFPLElBQUksR0FBRyxFQUFFLFFBQVEsR0FBRyxLQUFLLE9BQU8sUUFBUSxHQUFHLENBQUM7QUFDakcsaUJBQVcsT0FBTyxNQUFNO0FBQ3RCLFlBQUksQ0FBQyxNQUFNLFFBQVEsR0FBRyxFQUFHO0FBQ3pCLGNBQU0sT0FBTyxJQUNWLElBQUksQ0FBQyxTQUFTLE9BQU8sUUFBUSxFQUFFLEVBQUUsS0FBSyxDQUFDLEVBQ3ZDLE9BQU8sT0FBTyxFQUNkLEtBQUssR0FBRztBQUNYLFlBQUksS0FBTSxPQUFNLEtBQUssSUFBSTtBQUFBLE1BQzNCO0FBQUEsSUFDRjtBQUNBLFdBQU8sTUFBTSxLQUFLLElBQUk7QUFBQSxFQUN4QixRQUFRO0FBQ04sV0FBTztBQUFBLEVBQ1Q7QUFDRjtBQUVBLFNBQVMsaUJBQWlCLE1BQU07QUFDOUIsTUFBSSxPQUFPO0FBQ1gsTUFBSTtBQUNGLFdBQU9HLElBQUcsU0FBUyxJQUFJLEVBQUU7QUFBQSxFQUMzQixRQUFRO0FBQ04sV0FBTztBQUFBLEVBQ1Q7QUFDQSxNQUFJLENBQUMsUUFBUSxPQUFPUixZQUFZLFFBQU87QUFDdkMsUUFBTSxNQUFNVyxPQUFNLElBQUk7QUFDdEIsTUFBSTtBQUNGLFFBQUksUUFBUSxRQUFRLFFBQVEsTUFBTyxRQUFPSCxJQUFHLGFBQWEsTUFBTSxNQUFNO0FBQ3RFLFFBQUksUUFBUSxPQUFRLFFBQU9RLFNBQVFGLGNBQWEsTUFBTSxtQkFBbUIsQ0FBQztBQUMxRSxRQUFJLFFBQVEsT0FBUSxRQUFPRyxVQUFTLElBQUk7QUFDeEMsUUFBSSxRQUFRLFVBQVUsUUFBUSxNQUFPLFFBQU9DLFdBQVUsSUFBSTtBQUMxRCxRQUFJLFFBQVEsVUFBVSxRQUFRLE9BQU87QUFDbkMsWUFBTSxVQUFVVixJQUFHLGFBQWEsTUFBTSxNQUFNLEVBQUUsTUFBTSwwQkFBMEI7QUFDOUUsYUFBTyxVQUFVLFFBQVEsQ0FBQyxFQUFFLEtBQUssSUFBSTtBQUFBLElBQ3ZDO0FBQUEsRUFDRixRQUFRO0FBQ04sV0FBTztBQUFBLEVBQ1Q7QUFDQSxTQUFPO0FBQ1Q7QUFFQSxTQUFTVyxVQUFTLE1BQU07QUFDdEIsUUFBTSxRQUFRLFNBQVMsSUFBSTtBQUMzQixNQUFJLE1BQU0sVUFBVWxCLFlBQVksUUFBTztBQUN2QyxTQUFPLE1BQU0sTUFBTSxHQUFHQSxXQUFVO0FBQ2xDO0FBRUEsU0FBUyxrQkFBa0IsUUFBUSxLQUFLLE1BQU0sT0FBTyxPQUFPLE9BQU87QUFDakUsUUFBTSxRQUFRLElBQUksTUFBTSxHQUFHLEVBQUUsT0FBTyxPQUFPO0FBQzNDLFFBQU0sT0FBTyxNQUFNLE1BQU0sU0FBUyxDQUFDLEtBQUs7QUFDeEMsUUFBTSxPQUFPLFVBQVUsTUFBTSxDQUFDLEtBQUs7QUFDbkMsT0FBSyxRQUFRLE1BQU0sR0FBRyxNQUFNLE9BQU8sT0FBTyxNQUFNLElBQUk7QUFDcEQsYUFBVyxRQUFRLE1BQU0sTUFBTSxHQUFHLEVBQUUsRUFBRyxNQUFLLFFBQVEsVUFBVSxNQUFNLEtBQUssR0FBRyxHQUFHLE1BQU0sT0FBTyxPQUFPLE1BQU0sSUFBSTtBQUMvRztBQUVBLFNBQVMscUJBQXFCLFFBQVEsT0FBTyxDQUFDLEdBQUc7QUFDL0MsTUFBSSxRQUFRLENBQUM7QUFDYixNQUFJO0FBQ0YsWUFBUU8sSUFBRyxZQUFZLE1BQU07QUFBQSxFQUMvQixRQUFRO0FBQ04sV0FBTztBQUFBLEVBQ1Q7QUFDQSxhQUFXLFFBQVEsT0FBTztBQUN4QixRQUFJLEtBQUssV0FBVyxHQUFHLEtBQUssa0JBQWtCLElBQUksSUFBSSxFQUFHO0FBQ3pELFVBQU0sT0FBT0QsTUFBSyxLQUFLLFFBQVEsSUFBSTtBQUNuQyxRQUFJO0FBQ0osUUFBSTtBQUNGLGFBQU9DLElBQUcsU0FBUyxJQUFJO0FBQUEsSUFDekIsUUFBUTtBQUNOO0FBQUEsSUFDRjtBQUNBLFFBQUksS0FBSyxZQUFZLEdBQUc7QUFDdEIsMkJBQXFCLE1BQU0sSUFBSTtBQUMvQjtBQUFBLElBQ0Y7QUFDQSxVQUFNLE1BQU1HLE9BQU0sSUFBSTtBQUN0QixRQUFJLFFBQVEsVUFBVSxRQUFRLE1BQU8sTUFBSyxLQUFLLElBQUk7QUFBQSxFQUNyRDtBQUNBLFNBQU87QUFDVDtBQUVBLFNBQVMsYUFBYUwsT0FBTTtBQUMxQixRQUFNLFlBQVksZUFBZUEsS0FBSTtBQUNyQyxRQUFNLFFBQVEsQ0FBQztBQUNmLFFBQU0sYUFBYSxDQUFDO0FBQ3BCLFFBQU0sUUFBUSxDQUFDLFFBQVEsV0FBVztBQUNoQyxRQUFJLFVBQVVPLG9CQUFtQixNQUFNLEdBQUc7QUFDeEMsaUJBQVcsS0FBSyxFQUFFLFFBQVEsS0FBSyxPQUFPLENBQUM7QUFDdkM7QUFBQSxJQUNGO0FBQ0EsUUFBSSxRQUFRLENBQUM7QUFDYixRQUFJO0FBQ0YsY0FBUUwsSUFBRyxZQUFZLE1BQU07QUFBQSxJQUMvQixRQUFRO0FBQ047QUFBQSxJQUNGO0FBQ0EsZUFBVyxRQUFRLE9BQU87QUFDeEIsVUFBSSxLQUFLLFdBQVcsR0FBRyxLQUFLLGtCQUFrQixJQUFJLElBQUksRUFBRztBQUN6RCxZQUFNLE9BQU9ELE1BQUssS0FBSyxRQUFRLElBQUk7QUFDbkMsWUFBTSxNQUFNLFNBQVMsR0FBRyxNQUFNLElBQUksSUFBSSxLQUFLO0FBQzNDLFVBQUk7QUFDSixVQUFJO0FBQ0YsZUFBT0MsSUFBRyxTQUFTLElBQUk7QUFBQSxNQUN6QixRQUFRO0FBQ047QUFBQSxNQUNGO0FBQ0EsVUFBSSxLQUFLLFlBQVksR0FBRztBQUN0QixjQUFNLE1BQU0sR0FBRztBQUNmO0FBQUEsTUFDRjtBQUNBLFlBQU0sTUFBTUcsT0FBTSxJQUFJO0FBQ3RCLFVBQUksQ0FBQyxNQUFNLE9BQU8sUUFBUSxRQUFRLFFBQVEsT0FBTyxPQUFPLFFBQVEsS0FBSyxFQUFFLFNBQVMsR0FBRztBQUNqRixjQUFNLEtBQUssRUFBRSxNQUFNLE1BQU0sSUFBSSxDQUFDO0FBQUEsSUFDbEM7QUFBQSxFQUNGO0FBQ0EsTUFBSUgsSUFBRyxXQUFXLFNBQVMsRUFBRyxPQUFNLFdBQVcsRUFBRTtBQUNqRCxTQUFPLEVBQUUsT0FBTyxXQUFXO0FBQzdCO0FBRUEsU0FBUyxnQkFBZ0IsUUFBUTtBQUMvQixRQUFNLFVBQVUsQ0FBQyxHQUFHLE9BQU8sUUFBUSxDQUFDLEVBQUUsT0FBTyxDQUFDLENBQUMsRUFBRSxJQUFJLE1BQU0sS0FBSyxVQUFVLEtBQUssS0FBSyxLQUFLLFFBQVEsQ0FBQztBQUNsRyxRQUFNLE9BQU8sU0FBUyxPQUFPO0FBQzdCLFNBQU8sUUFDSixPQUFPLENBQUMsQ0FBQyxHQUFHLE1BQU0sQ0FBQyxLQUFLLElBQUksR0FBRyxDQUFDLEVBQ2hDLElBQUksQ0FBQyxDQUFDLEVBQUUsSUFBSSxPQUFPO0FBQUEsSUFDbEIsTUFBTSxLQUFLO0FBQUEsSUFDWCxRQUFRLEtBQUssTUFBTSxLQUFLLE1BQU07QUFBQSxJQUM5QixPQUFPLEtBQUs7QUFBQSxJQUNaLE1BQU0sQ0FBQyxHQUFHLEtBQUssS0FBSyxRQUFRLENBQUMsRUFDMUIsSUFBSSxDQUFDLENBQUMsTUFBTSxHQUFHLE9BQU87QUFBQSxNQUNyQjtBQUFBLE1BQ0EsT0FBTyxJQUFJO0FBQUEsTUFDWCxPQUFPLElBQUk7QUFBQSxNQUNYLE9BQU8sSUFBSTtBQUFBLElBQ2IsRUFBRSxFQUNELE9BQU8sQ0FBQyxRQUFRLElBQUksUUFBUSxDQUFDLEVBQzdCLEtBQUssQ0FBQyxHQUFHLE1BQU0sRUFBRSxRQUFRLEVBQUUsU0FBUyxFQUFFLE1BQU0sY0FBYyxFQUFFLE9BQU8sSUFBSSxDQUFDO0FBQUEsRUFDN0UsRUFBRSxFQUNELEtBQUssQ0FBQyxHQUFHLE1BQU0sRUFBRSxTQUFTLEVBQUUsVUFBVSxFQUFFLFFBQVEsRUFBRSxTQUFTLEVBQUUsS0FBSyxjQUFjLEVBQUUsTUFBTSxJQUFJLENBQUMsRUFDN0YsTUFBTSxHQUFHLFVBQVU7QUFDeEI7QUFFQSxTQUFTLHFCQUFxQixLQUFLLE9BQU87QUFDeEMsUUFBTSxRQUFRLElBQUksTUFBTSxHQUFHO0FBQzNCLFFBQU0sT0FBTyxvQkFBSSxJQUFJLENBQUMsV0FBVyxnQ0FBTyxDQUFDO0FBQ3pDLFFBQU0sUUFBUSxNQUFNLE9BQU8sQ0FBQyxTQUFTLFFBQVEsQ0FBQyxLQUFLLElBQUksSUFBSSxDQUFDO0FBQzVELFFBQU0sTUFBTSxTQUFTLENBQUMsSUFBSTtBQUMxQixTQUFPLE1BQU0sSUFBSSxDQUFDLFNBQVMsS0FBSyxRQUFRLFNBQVMsRUFBRSxFQUFFLFFBQVEsT0FBTyxFQUFFLENBQUMsRUFBRSxLQUFLLEtBQUs7QUFDckY7QUFFQSxTQUFTLHlCQUF5QkYsT0FBTTtBQUN0QyxRQUFNLE9BQU9DLE1BQUssS0FBS0QsT0FBTSxXQUFXLGdDQUFPO0FBQy9DLFFBQU0sUUFBUSxDQUFDO0FBQ2YsTUFBSSxDQUFDRSxJQUFHLFdBQVcsSUFBSSxFQUFHLFFBQU87QUFDakMsUUFBTSxRQUFRLENBQUMsUUFBUTtBQUNyQixRQUFJLFFBQVEsQ0FBQztBQUNiLFFBQUk7QUFDRixjQUFRQSxJQUFHLFlBQVksR0FBRztBQUFBLElBQzVCLFFBQVE7QUFDTjtBQUFBLElBQ0Y7QUFDQSxlQUFXLFFBQVEsT0FBTztBQUN4QixVQUFJLEtBQUssV0FBVyxHQUFHLEtBQUssU0FBUyxXQUFXLEtBQUssU0FBUyxZQUFZLEVBQUc7QUFDN0UsWUFBTSxPQUFPRCxNQUFLLEtBQUssS0FBSyxJQUFJO0FBQ2hDLFVBQUk7QUFDSixVQUFJO0FBQ0YsZUFBT0MsSUFBRyxTQUFTLElBQUk7QUFBQSxNQUN6QixRQUFRO0FBQ047QUFBQSxNQUNGO0FBQ0EsVUFBSSxLQUFLLFlBQVksRUFBRyxPQUFNLElBQUk7QUFBQSxlQUN6QixjQUFjLElBQUksRUFBRyxPQUFNLEtBQUssSUFBSTtBQUFBLElBQy9DO0FBQUEsRUFDRjtBQUNBLGFBQVcsUUFBUUEsSUFBRyxZQUFZLElBQUksR0FBRztBQUN2QyxRQUFJLEtBQUssV0FBVyxHQUFHLEVBQUc7QUFDMUIsVUFBTSxNQUFNRCxNQUFLLEtBQUssTUFBTSxNQUFNLHFCQUFxQjtBQUN2RCxRQUFJLENBQUNDLElBQUcsV0FBVyxHQUFHLEVBQUc7QUFDekIsVUFBTSxHQUFHO0FBQUEsRUFDWDtBQUNBLFNBQU87QUFDVDtBQUVBLGVBQWUseUJBQXlCRixPQUFNLE1BQU0sUUFBUTtBQUMxRCxRQUFNLE1BQU1DLE1BQUssU0FBU0QsT0FBTSxJQUFJLEVBQUUsTUFBTUMsTUFBSyxHQUFHLEVBQUUsS0FBSyxHQUFHO0FBQzlELFFBQU0sT0FBTyxnQ0FBZ0MsR0FBRztBQUNoRCxNQUFJLENBQUMsS0FBTTtBQUNYLFFBQU0sUUFBUUEsTUFBSyxTQUFTLElBQUksRUFBRSxRQUFRLFlBQVksRUFBRTtBQUN4RCxRQUFNLFFBQVEscUJBQXFCLEtBQUssS0FBSztBQUM3QyxPQUFLLFFBQVEsT0FBTyxHQUFHLE1BQU0sT0FBTyxPQUFPLElBQUk7QUFDL0MsUUFBTSxVQUFVLFlBQVksR0FBRztBQUMvQixNQUFJLFFBQVMsTUFBSyxRQUFRLFNBQVMsR0FBRyxNQUFNLE9BQU8sT0FBTyxJQUFJO0FBQzlELFFBQU0sT0FBTyxNQUFNLGVBQWUsTUFBTU4sV0FBVTtBQUNsRCxNQUFJLEtBQUssS0FBSyxFQUFHLE1BQUssUUFBUSxNQUFNLEdBQUcsTUFBTSxPQUFPLE9BQU8sTUFBTSxJQUFJO0FBQ3ZFO0FBRUEsZUFBZSxrQkFBa0JLLE9BQU07QUFDckMsUUFBTSxTQUFTLG9CQUFJLElBQUk7QUFDdkIsUUFBTSxRQUFRRyxjQUFhRixNQUFLLEtBQUtELE9BQU0sU0FBUyxDQUFDO0FBQ3JELGFBQVcsUUFBUSxNQUFPLGVBQWNBLE9BQU0sTUFBTSxNQUFNO0FBQzFELGFBQVcsUUFBUSx5QkFBeUJBLEtBQUksRUFBRyxPQUFNLHlCQUF5QkEsT0FBTSxNQUFNLE1BQU07QUFDcEcsU0FBTyxnQkFBZ0IsTUFBTTtBQUMvQjtBQUVBLFNBQVMsbUJBQW1CQSxPQUFNO0FBQ2hDLFFBQU0sU0FBUyxvQkFBSSxJQUFJO0FBQ3ZCLFFBQU0sRUFBRSxPQUFPLFdBQVcsSUFBSSxhQUFhQSxLQUFJO0FBQy9DLGFBQVcsUUFBUSxPQUFPO0FBQ3hCLFVBQU0sUUFBUSxVQUFVQyxNQUFLLFNBQVMsS0FBSyxHQUFHLEdBQUcsSUFBSTtBQUNyRCxVQUFNLFFBQVEsY0FBYyxLQUFLLEtBQUssS0FBSztBQUMzQyxVQUFNLE9BQU8sYUFBYSxLQUFLLEtBQUssS0FBSztBQUN6QyxzQkFBa0IsUUFBUSxLQUFLLEtBQUssTUFBTSxPQUFPLE9BQU8sS0FBSztBQUM3RCxVQUFNLE9BQU9ZLFVBQVMsaUJBQWlCLEtBQUssSUFBSSxDQUFDO0FBQ2pELFFBQUksS0FBSyxLQUFLLEVBQUcsTUFBSyxRQUFRLE1BQU0sR0FBRyxNQUFNLE9BQU8sT0FBTyxNQUFNLElBQUk7QUFBQSxFQUN2RTtBQUNBLGFBQVcsUUFBUSxZQUFZO0FBQzdCLFVBQU0sUUFBUSxVQUFVWixNQUFLLFNBQVMsS0FBSyxHQUFHLEdBQUcsS0FBSztBQUN0RCxVQUFNLFFBQVEsY0FBYyxLQUFLLEtBQUssSUFBSTtBQUMxQyxVQUFNLE9BQU8sYUFBYSxLQUFLLEtBQUssSUFBSTtBQUN4QyxzQkFBa0IsUUFBUSxLQUFLLEtBQUssTUFBTSxPQUFPLE9BQU8sSUFBSTtBQUM1RCxVQUFNLFFBQVEscUJBQXFCLEtBQUssTUFBTTtBQUM5QyxlQUFXLFFBQVEsT0FBTztBQUN4QixZQUFNLFdBQVcsVUFBVUEsTUFBSyxTQUFTLElBQUksR0FBRyxJQUFJO0FBQ3BELFVBQUksQ0FBQyxZQUFZLDhEQUE4RCxLQUFLLFFBQVEsRUFBRztBQUMvRixXQUFLLFFBQVEsVUFBVSxHQUFHLE1BQU0sT0FBTyxPQUFPLE1BQU0sSUFBSTtBQUFBLElBQzFEO0FBQUEsRUFDRjtBQUNBLFNBQU8sZ0JBQWdCLE1BQU07QUFDL0I7QUFFQSxlQUFzQixlQUFlRCxPQUFNO0FBQ3pDLFFBQU0sT0FBTyxFQUFFLFNBQVMsTUFBTSxrQkFBa0JBLEtBQUksR0FBRyxVQUFVLG1CQUFtQkEsS0FBSSxFQUFFO0FBQzFGLEVBQUFFLElBQUcsY0FBYyxjQUFjRixLQUFJLEdBQUcsS0FBSyxVQUFVLElBQUksQ0FBQztBQUMxRCxTQUFPO0FBQ1Q7QUFFTyxTQUFTLGdCQUFnQkEsT0FBTTtBQUNwQyxTQUFPO0FBQUEsSUFDTCxNQUFNO0FBQUEsSUFDTixVQUFVLElBQUk7QUFDWixVQUFJLE9BQU8sV0FBWSxRQUFPO0FBQUEsSUFDaEM7QUFBQSxJQUNBLEtBQUssSUFBSTtBQUNQLFVBQUksT0FBTyxZQUFhLFFBQU87QUFDL0IsYUFBTyxrQkFBa0IsS0FBSyxVQUFVLGNBQWNBLEtBQUksS0FBSyxnQkFBZ0IsQ0FBQztBQUFBLElBQ2xGO0FBQUEsSUFDQSxTQUFTO0FBQ1AsYUFBTztBQUFBLFFBQ0wsY0FBYztBQUFBLFVBQ1osU0FBUyxDQUFDLFVBQVU7QUFBQSxRQUN0QjtBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBQUEsSUFDQSxnQkFBZ0IsUUFBUTtBQUN0QixZQUFNLE9BQU8sY0FBY0EsS0FBSTtBQUMvQixVQUFJLENBQUNFLElBQUcsV0FBVyxJQUFJLEdBQUc7QUFDeEIsZUFBTyxPQUFPLE9BQU8sS0FBSyw2RkFBcUQ7QUFBQSxNQUNqRjtBQUNBLFlBQU0sU0FBUyxDQUFDLFlBQVk7QUFDMUIsWUFBSUQsTUFBSyxRQUFRLE9BQU8sTUFBTUEsTUFBSyxRQUFRLElBQUksRUFBRztBQUNsRCxjQUFNLE1BQU0sT0FBTyxZQUFZLGNBQWMsV0FBVztBQUN4RCxZQUFJLElBQUssUUFBTyxZQUFZLGlCQUFpQixHQUFHO0FBQ2hELGVBQU8sR0FBRyxLQUFLLEVBQUUsTUFBTSxjQUFjLENBQUM7QUFBQSxNQUN4QztBQUNBLGFBQU8sUUFBUSxJQUFJLElBQUk7QUFDdkIsYUFBTyxRQUFRLEdBQUcsVUFBVSxNQUFNO0FBQ2xDLGFBQU8sUUFBUSxHQUFHLE9BQU8sTUFBTTtBQUFBLElBQ2pDO0FBQUEsRUFDRjtBQUNGO0FBRUEsSUFBTWEsWUFBV0MsZUFBYyxJQUFJLElBQUksTUFBTXpCLHlDQUFlLENBQUM7QUFDN0QsSUFBSSxRQUFRLEtBQUssQ0FBQyxLQUFLQSw4Q0FBb0IwQixlQUFjLFFBQVEsS0FBSyxDQUFDLENBQUMsRUFBRSxNQUFNO0FBQzlFLFFBQU0sVUFBVSxLQUFLLElBQUk7QUFDekIsUUFBTSxPQUFPLE1BQU0sZUFBZUYsU0FBUTtBQUMxQyxVQUFRO0FBQUEsSUFDTixrQ0FBUyxlQUFlLGtDQUFTLEtBQUssUUFBUSxNQUFNLCtDQUFZLEtBQUssU0FBUyxNQUFNLG1DQUFVLEtBQUssSUFBSSxJQUFJLE9BQU87QUFBQSxFQUNwSDtBQUNGOzs7QUt6OEJBLE9BQU9HLFNBQVE7QUFDZixPQUFPQyxXQUFVO0FBRWpCLFNBQVMsaUJBQWlCLFNBQVM7QUFDakMsU0FBTyxRQUFRLE1BQU1DLE1BQUssR0FBRyxFQUFFLEtBQUssQ0FBQyxTQUFTLEtBQUssWUFBWSxFQUFFLFNBQVMsZUFBVSxDQUFDO0FBQ3ZGO0FBRUEsSUFBTSxpQkFBaUIsQ0FBQyxhQUFhLG1CQUFjLDhCQUFVLDRCQUFRO0FBRXJFLFNBQVMsWUFBWSxHQUFHLEdBQUc7QUFDekIsTUFBSSxFQUFFLFNBQVMsWUFBYSxRQUFPO0FBQ25DLE1BQUksRUFBRSxTQUFTLFlBQWEsUUFBTztBQUNuQyxTQUFPLEVBQUUsS0FBSyxjQUFjLEVBQUUsTUFBTSxPQUFPO0FBQzdDO0FBRUEsU0FBUyxlQUFlLEdBQUcsR0FBRztBQUM1QixRQUFNLE9BQU8sQ0FBQyxTQUFTO0FBQ3JCLFVBQU0sUUFBUSxlQUFlLFFBQVEsS0FBSyxZQUFZLENBQUM7QUFDdkQsV0FBTyxVQUFVLEtBQUssZUFBZSxTQUFTO0FBQUEsRUFDaEQ7QUFDQSxRQUFNLE9BQU8sS0FBSyxFQUFFLElBQUksSUFBSSxLQUFLLEVBQUUsSUFBSTtBQUN2QyxNQUFJLFNBQVMsRUFBRyxRQUFPO0FBQ3ZCLFNBQU8sRUFBRSxLQUFLLGNBQWMsRUFBRSxNQUFNLE9BQU87QUFDN0M7QUFFQSxTQUFTLGFBQWEsTUFBTTtBQUMxQixTQUFPLEtBQUssWUFBWSxFQUFFLFNBQVMsT0FBTyxLQUFLLEtBQUssWUFBWSxFQUFFLFNBQVMsTUFBTTtBQUNuRjtBQUVBLFNBQVMsY0FBYyxNQUFNO0FBQzNCLE1BQUksS0FBSyxTQUFTLEtBQUssRUFBRyxRQUFPO0FBQ2pDLE1BQUksS0FBSyxZQUFZLEVBQUUsU0FBUyxPQUFPLEVBQUcsUUFBTyxhQUFhLElBQUk7QUFDbEUsU0FBTztBQUNUO0FBRUEsSUFBTSxZQUFZLG9CQUFJLElBQUksQ0FBQyxPQUFPLE9BQU8sUUFBUSxPQUFPLFFBQVEsT0FBTyxPQUFPLEtBQUssQ0FBQztBQUVwRixTQUFTLFlBQVksTUFBTTtBQUN6QixTQUFPLFVBQVUsSUFBSUEsTUFBSyxRQUFRLElBQUksRUFBRSxNQUFNLENBQUMsRUFBRSxZQUFZLENBQUM7QUFDaEU7QUFFQSxTQUFTLGVBQWUsTUFBTTtBQUM1QixNQUFJLGFBQWEsSUFBSSxFQUFHLFFBQU8sS0FBSyxRQUFRLFlBQVksWUFBWTtBQUNwRSxTQUFPLEdBQUcsSUFBSTtBQUNoQjtBQUVBLFNBQVMsY0FBYyxVQUFVO0FBQy9CLFFBQU0sTUFBTSxTQUFTLFdBQVcsS0FBSyxLQUFLLEVBQUUsV0FBVyxLQUFLLEtBQUs7QUFDakUsU0FBTyxLQUFLLFFBQVE7QUFBQTtBQUFBLElBQVMsR0FBRyxRQUFRLFFBQVE7QUFBQTtBQUNsRDtBQUVBLFNBQVMsVUFBVSxNQUFNLE1BQU07QUFDN0IsUUFBTSxPQUFPLEtBQUssTUFBTSxLQUFLLEtBQUssQ0FBQztBQUNuQyxRQUFNLE9BQU8sS0FBSyxPQUFPLENBQUMsS0FBSyxRQUFRLEtBQUssSUFBSSxLQUFLLElBQUksTUFBTSxHQUFHLENBQUMsSUFBSTtBQUN2RSxRQUFNLE9BQU8sSUFBSSxPQUFPLElBQUk7QUFDNUIsU0FBTyxHQUFHLElBQUksR0FBRyxJQUFJO0FBQUEsRUFBSyxLQUFLLFFBQVEsUUFBUSxFQUFFLENBQUM7QUFBQSxFQUFLLElBQUk7QUFBQTtBQUM3RDtBQUVBLFNBQVMsZUFBZSxVQUFVLE1BQU07QUFDdEMsUUFBTSxPQUFPQSxNQUFLLFFBQVEsUUFBUSxFQUFFLE1BQU0sQ0FBQyxFQUFFLFlBQVksS0FBSztBQUM5RCxRQUFNLE9BQU8sU0FBUyxZQUFZLEVBQUUsU0FBUyxPQUFPLElBQUksMkdBQXNCO0FBQzlFLFNBQU8sS0FBSyxRQUFRO0FBQUE7QUFBQSxFQUFPLElBQUk7QUFBQTtBQUFBLEVBQU8sVUFBVSxNQUFNLElBQUksQ0FBQztBQUM3RDtBQUVBLFNBQVMsZ0JBQWdCLE1BQU07QUFDN0IsUUFBTSxXQUFXQSxNQUFLLFNBQVMsSUFBSTtBQUNuQyxRQUFNLE9BQU9BLE1BQUssS0FBS0EsTUFBSyxRQUFRLElBQUksR0FBRyxlQUFlLFFBQVEsQ0FBQztBQUNuRSxRQUFNLE9BQU8sWUFBWSxRQUFRLElBQUksY0FBYyxRQUFRLElBQUksZUFBZSxVQUFVQyxJQUFHLGFBQWEsTUFBTSxNQUFNLENBQUM7QUFDckgsTUFBSUEsSUFBRyxXQUFXLElBQUksS0FBS0EsSUFBRyxhQUFhLE1BQU0sTUFBTSxNQUFNLEtBQU07QUFDbkUsRUFBQUEsSUFBRyxjQUFjLE1BQU0sSUFBSTtBQUM3QjtBQUVBLFNBQVMsdUJBQXVCLEtBQUs7QUFDbkMsYUFBVyxRQUFRQSxJQUFHLFlBQVksR0FBRyxHQUFHO0FBQ3RDLFVBQU0sTUFBTUQsTUFBSyxLQUFLLEtBQUssSUFBSTtBQUMvQixRQUFJQyxJQUFHLFNBQVMsR0FBRyxFQUFFLFlBQVksR0FBRztBQUNsQyw2QkFBdUIsR0FBRztBQUMxQjtBQUFBLElBQ0Y7QUFDQSxRQUFJLENBQUMsS0FBSyxTQUFTLFlBQVksRUFBRztBQUNsQyxVQUFNLE9BQU8sS0FBSyxNQUFNLEdBQUcsQ0FBQyxhQUFhLE1BQU07QUFDL0MsVUFBTSxTQUFTRCxNQUFLLEtBQUssS0FBSyxJQUFJO0FBQ2xDLFVBQU0sV0FBV0EsTUFBSyxLQUFLLEtBQUssR0FBRyxJQUFJLE9BQU87QUFDOUMsVUFBTSxhQUFhQyxJQUFHLFdBQVcsTUFBTSxLQUFLQSxJQUFHLFNBQVMsTUFBTSxFQUFFLE9BQU8sS0FBSyxjQUFjLElBQUk7QUFDOUYsVUFBTSxXQUFXQSxJQUFHLFdBQVcsUUFBUSxLQUFLLGFBQWFELE1BQUssU0FBUyxRQUFRLENBQUM7QUFDaEYsUUFBSSxDQUFDLGNBQWMsQ0FBQyxTQUFVLENBQUFDLElBQUcsT0FBTyxHQUFHO0FBQUEsRUFDN0M7QUFDRjtBQUVPLFNBQVMscUJBQXFCLFFBQVE7QUFDM0MsTUFBSSxDQUFDQSxJQUFHLFdBQVcsTUFBTSxFQUFHO0FBQzVCLFFBQU0sUUFBUSxDQUFDLFFBQVE7QUFDckIsZUFBVyxRQUFRQSxJQUFHLFlBQVksR0FBRyxHQUFHO0FBQ3RDLFVBQUksU0FBUyxlQUFlLEtBQUssV0FBVyxHQUFHLEVBQUc7QUFDbEQsWUFBTSxNQUFNRCxNQUFLLEtBQUssS0FBSyxJQUFJO0FBQy9CLFVBQUlDLElBQUcsU0FBUyxHQUFHLEVBQUUsWUFBWSxHQUFHO0FBQ2xDLGNBQU0sR0FBRztBQUNUO0FBQUEsTUFDRjtBQUNBLFVBQUksY0FBYyxJQUFJLEVBQUcsaUJBQWdCLEdBQUc7QUFBQSxJQUM5QztBQUFBLEVBQ0Y7QUFDQSxRQUFNLE1BQU07QUFDWix5QkFBdUIsTUFBTTtBQUMvQjtBQUVPLFNBQVMsZ0JBQWdCLFFBQVEsWUFBWTtBQUNsRCxNQUFJLENBQUNBLElBQUcsV0FBVyxNQUFNLEVBQUcsUUFBTyxDQUFDO0FBRXBDLFFBQU0sVUFBVUEsSUFDYixZQUFZLE1BQU0sRUFDbEIsT0FBTyxDQUFDLFNBQVMsU0FBUyxlQUFlLENBQUMsS0FBSyxXQUFXLEdBQUcsS0FBSyxDQUFDLEtBQUssU0FBUyxZQUFZLENBQUMsRUFDOUYsSUFBSSxDQUFDLFVBQVU7QUFBQSxJQUNkO0FBQUEsSUFDQSxLQUFLRCxNQUFLLEtBQUssUUFBUSxJQUFJO0FBQUEsSUFDM0IsT0FBT0MsSUFBRyxTQUFTRCxNQUFLLEtBQUssUUFBUSxJQUFJLENBQUMsRUFBRSxZQUFZO0FBQUEsRUFDMUQsRUFBRSxFQUNELEtBQUtBLE1BQUssU0FBUyxNQUFNLE1BQU0seUNBQVcsaUJBQWlCLFdBQVc7QUFFekUsUUFBTSxRQUFRLENBQUM7QUFDZixhQUFXLFNBQVMsU0FBUztBQUMzQixRQUFJLE1BQU0sT0FBTztBQUNmLFlBQU0sS0FBSztBQUFBLFFBQ1QsTUFBTSxNQUFNO0FBQUEsUUFDWixXQUFXO0FBQUEsUUFDWCxPQUFPLGdCQUFnQixNQUFNLEtBQUssR0FBRyxVQUFVLElBQUksTUFBTSxJQUFJLEVBQUU7QUFBQSxNQUNqRSxDQUFDO0FBQ0Q7QUFBQSxJQUNGO0FBQ0EsVUFBTSxTQUFTLGlCQUFpQixNQUFNLElBQUksV0FBVztBQUNyRCxRQUFJLGNBQWMsTUFBTSxJQUFJLEdBQUc7QUFDN0IsWUFBTSxLQUFLO0FBQUEsUUFDVCxNQUFNLE1BQU07QUFBQSxRQUNaLE1BQU0sR0FBRyxVQUFVLElBQUksZUFBZSxNQUFNLElBQUksRUFBRSxRQUFRLFVBQVUsRUFBRSxDQUFDO0FBQUEsUUFDdkU7QUFBQSxNQUNGLENBQUM7QUFDRDtBQUFBLElBQ0Y7QUFDQSxRQUFJLE1BQU0sS0FBSyxTQUFTLE9BQU8sR0FBRztBQUNoQyxZQUFNLEtBQUs7QUFBQSxRQUNULE1BQU0sTUFBTTtBQUFBLFFBQ1osTUFBTSxHQUFHLFVBQVUsSUFBSSxNQUFNLElBQUk7QUFBQSxRQUNqQyxRQUFRLFVBQVU7QUFBQSxNQUNwQixDQUFDO0FBQ0Q7QUFBQSxJQUNGO0FBQ0EsUUFBSSxDQUFDLE1BQU0sS0FBSyxTQUFTLEtBQUssRUFBRztBQUNqQyxVQUFNLE9BQU8sTUFBTSxLQUFLLFFBQVEsVUFBVSxFQUFFO0FBQzVDLFVBQU0sS0FBSztBQUFBLE1BQ1Q7QUFBQSxNQUNBLE1BQU0sV0FBVyxLQUFLLElBQUksSUFBSSxHQUFHLFVBQVUsTUFBTSxHQUFHLFVBQVUsSUFBSSxJQUFJO0FBQUEsTUFDdEU7QUFBQSxJQUNGLENBQUM7QUFBQSxFQUNIO0FBQ0EsU0FBTztBQUNUO0FBRUEsU0FBU0UsWUFBVyxNQUFNO0FBQ3hCLFNBQU8sS0FBSyxXQUFXLEtBQUssT0FBTyxFQUFFLFdBQVcsS0FBSyxNQUFNLEVBQUUsV0FBVyxLQUFLLE1BQU0sRUFBRSxXQUFXLEtBQUssUUFBUTtBQUMvRztBQUVBLFNBQVNDLGNBQWEsT0FBTyxPQUFPLE1BQU0sT0FBTztBQUMvQyxRQUFNLFFBQVEsQ0FBQztBQUNmLFFBQU0sUUFBUSxLQUFLLElBQUksUUFBUSxHQUFHLENBQUM7QUFDbkMsYUFBVyxRQUFRLE9BQU87QUFDeEIsVUFBTSxLQUFLLGVBQWUsTUFBTSxHQUFHO0FBQ25DLFFBQUksUUFBUUQsWUFBVyxLQUFLLElBQUk7QUFDaEMsUUFBSSxLQUFLLE1BQU07QUFDYixZQUFNLE9BQU8sR0FBRyxJQUFJLEdBQUcsS0FBSyxJQUFJLEdBQUcsUUFBUSxXQUFXLEdBQUc7QUFDekQsWUFBTSxTQUFTLEtBQUssU0FBUyxZQUFZLEtBQUssTUFBTSxNQUFNO0FBQzFELFlBQU0sTUFBTSxLQUFLLFdBQVcsV0FBVyxzQkFBc0I7QUFDN0QsY0FBUSxZQUFZQSxZQUFXLElBQUksQ0FBQyxJQUFJLE1BQU0sR0FBRyxHQUFHLElBQUksS0FBSztBQUFBLElBQy9EO0FBQ0EsVUFBTSxLQUFLLEtBQUssS0FBSyxRQUFRLEVBQUUsOEJBQThCLEtBQUssTUFBTSxLQUFLLEdBQUc7QUFDaEYsUUFBSSxLQUFLLE9BQU8sT0FBUSxPQUFNLEtBQUssR0FBR0MsY0FBYSxLQUFLLE9BQU8sUUFBUSxHQUFHLE1BQU0sS0FBSyxDQUFDO0FBQUEsRUFDeEY7QUFDQSxTQUFPO0FBQ1Q7QUFFTyxTQUFTLGdCQUFnQixRQUFRLFlBQVksTUFBTTtBQUN4RCxRQUFNLFFBQVEsZ0JBQWdCLFFBQVEsVUFBVTtBQUNoRCxNQUFJLENBQUMsTUFBTSxPQUFRLFFBQU87QUFDMUIsU0FBTyxDQUFDLDJDQUFhLElBQUksd0lBQTBCLElBQUksR0FBR0EsY0FBYSxPQUFPLEdBQUcsTUFBTSxFQUFFLEdBQUcsRUFBRSxDQUFDLEdBQUcsRUFBRSxFQUFFLEtBQUssSUFBSTtBQUNqSDs7O0FWekxtTSxJQUFNQyw0Q0FBMkM7QUFjcFAsSUFBTSxPQUFPQyxlQUFjLElBQUksSUFBSSxNQUFNRCx5Q0FBZSxDQUFDO0FBQ3pELElBQU0sY0FBY0MsZUFBYyxJQUFJLElBQUksNkNBQW9CRCx5Q0FBZSxDQUFDO0FBQzlFLElBQU0sV0FBVztBQUNqQixJQUFNLGVBQWUsSUFBSSxjQUFjLElBQUksYUFBYTtBQUN4RCxJQUFNLGdCQUFnQixNQUFNLG9CQUFvQixJQUFJO0FBRXBELGVBQWUsbUJBQW1CLE1BQU07QUFDdEMsUUFBTSxPQUFPLDJDQUFrQixJQUFJO0FBQ25DLFFBQU0sT0FBTyxFQUFFLE1BQU0sTUFBTSxLQUFLO0FBQ2hDLFFBQU0sU0FBUyxDQUFDO0FBRWhCLFFBQU0sU0FBU0UsT0FBSyxLQUFLLGFBQWEsTUFBTSxzQ0FBUTtBQUNwRCxNQUFJQyxJQUFHLFdBQVcsTUFBTSxHQUFHO0FBQ3pCLHlCQUFxQixNQUFNO0FBQzNCLFVBQU0sT0FBTyxnQkFBZ0IsUUFBUSwyQ0FBa0IsSUFBSSx1Q0FBUztBQUNwRSxRQUFJLEtBQUssUUFBUTtBQUNmLGFBQU8sS0FBSztBQUFBLFFBQ1YsTUFBTTtBQUFBLFFBQ04sV0FBVztBQUFBLFFBQ1gsT0FBTztBQUFBLE1BQ1QsQ0FBQztBQUFBLElBQ0g7QUFBQSxFQUNGO0FBR0EsUUFBTSxZQUFZLE1BQU0sMkJBQTJCLE1BQU0sSUFBSTtBQUM3RCxNQUFJLFVBQVUsUUFBUTtBQUNwQixXQUFPLEtBQUs7QUFBQSxNQUNWLE1BQU07QUFBQSxNQUNOLFdBQVc7QUFBQSxNQUNYLE9BQU87QUFBQSxJQUNULENBQUM7QUFBQSxFQUNIO0FBRUEsTUFBSSxDQUFDLE9BQU8sT0FBUSxRQUFPO0FBQzNCLE9BQUssWUFBWTtBQUNqQixPQUFLLFFBQVE7QUFDYixTQUFPO0FBQ1Q7QUFFQSxJQUFNLGVBQWU7QUFBQSxFQUNuQjtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQ0Y7QUFDQSxJQUFNLHNCQUFzQixDQUFDLEVBQUUsTUFBTSxnQkFBTSxNQUFNLDJDQUFrQixDQUFDO0FBQ3BFLFdBQVcsUUFBUSxhQUFjLHFCQUFvQixLQUFLLE1BQU0sbUJBQW1CLElBQUksQ0FBQztBQUV4RixJQUFPLGlCQUFRLGFBQWE7QUFBQTtBQUFBLEVBRTFCLE1BQU07QUFBQSxFQUNOLE9BQU87QUFBQSxFQUNQLGFBQWE7QUFBQSxFQUNiLE1BQU07QUFBQSxFQUNOLFdBQVc7QUFBQSxFQUNYLFlBQVksQ0FBQyxtRUFBMkI7QUFBQSxFQUN4QyxhQUFhO0FBQUEsRUFDYixNQUFNLENBQUMsQ0FBQyxRQUFRLEVBQUUsS0FBSyxRQUFRLE1BQU0sZUFBZSxDQUFDLENBQUM7QUFBQSxFQUN0RCxNQUFNO0FBQUEsSUFDSixTQUFTO0FBQUEsTUFDUCx3QkFBd0IsSUFBSTtBQUFBLE1BQzVCLGNBQWMsSUFBSTtBQUFBLE1BQ2xCLG1CQUFtQixJQUFJO0FBQUEsTUFDdkIsdUJBQXVCLElBQUk7QUFBQSxNQUMzQixlQUFlLElBQUk7QUFBQSxNQUNuQixnQkFBZ0IsSUFBSTtBQUFBLElBQ3RCO0FBQUE7QUFBQSxJQUVBLFFBQVE7QUFBQSxNQUNOLE1BQU07QUFBQSxJQUNSO0FBQUEsSUFDQSxTQUFTO0FBQUEsTUFDUCxNQUFNO0FBQUEsSUFDUjtBQUFBLEVBQ0Y7QUFBQTtBQUFBLEVBRUEsVUFBVTtBQUFBLElBQ1IsT0FBTyxJQUFJO0FBQ1QsWUFBTSxTQUFTLEdBQUcsT0FBTyxLQUFLLEVBQUU7QUFDaEMsU0FBRyxTQUFTLENBQUMsS0FBSyxRQUFRO0FBQ3hCLFlBQUksVUFBVSxJQUFJLFdBQVcsZ0JBQWdCLFFBQVE7QUFDckQsY0FBTSxPQUFPLEtBQUssZ0JBQWdCLElBQUksV0FBVyxNQUFNLEdBQUc7QUFDMUQsWUFBSSxRQUFRLEdBQUcsY0FBYyxJQUFJLGFBQWEsZUFBZSxDQUFDQSxJQUFHLFdBQVcsbUJBQW1CLEdBQUc7QUFDaEcsZ0JBQU0sT0FBTyxnT0FBNEMsYUFBYSwwRkFBbUMsbUJBQW1CLGtEQUFlLG1CQUFtQjtBQUM5SixvQkFBVSxRQUFRLFFBQVEsb0dBQW9CO0FBQUE7QUFBQSxFQUF1QixJQUFJLEVBQUU7QUFBQSxRQUM3RTtBQUNBLGNBQU0sVUFBVSxJQUFJLE1BQU0sc0NBQXNDO0FBQ2hFLFlBQUksU0FBUztBQUNYLGdCQUFNLE9BQU8sUUFBUSxDQUFDO0FBQ3RCLGdCQUFNLFFBQVEsQ0FBQztBQUNmLGdCQUFNLFVBQVU7QUFBQSxZQUNkRCxPQUFLLEtBQUssYUFBYSxNQUFNLHNDQUFRO0FBQUEsWUFDckMsMkNBQWtCLElBQUk7QUFBQSxZQUN0QjtBQUFBLFVBQ0Y7QUFDQSxjQUFJLFFBQVMsT0FBTSxLQUFLLE9BQU87QUFDL0IsZ0JBQU0sWUFBWSx1QkFBdUIsTUFBTSxRQUFRO0FBQ3ZELGNBQUksVUFBVyxPQUFNLEtBQUssU0FBUztBQUNuQyxjQUFJLE1BQU0sT0FBUSxXQUFVLEdBQUcsUUFBUSxRQUFRLFFBQVEsRUFBRSxDQUFDO0FBQUE7QUFBQSxFQUFPLE1BQU0sS0FBSyxNQUFNLENBQUM7QUFBQSxRQUNyRjtBQUNBLGVBQU8sT0FBTyxTQUFTLEdBQUc7QUFBQSxNQUM1QjtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBQUEsRUFDQSxhQUFhO0FBQUEsSUFDWCxNQUFNO0FBQUEsSUFDTixXQUFXO0FBQUEsSUFDWCxLQUFLO0FBQUEsTUFDSCxFQUFFLE1BQU0sNEJBQVEsTUFBTSxvQ0FBZ0I7QUFBQSxNQUN0QztBQUFBLFFBQ0UsTUFBTTtBQUFBLFFBQ04sYUFBYSxHQUFHLFlBQVk7QUFBQSxRQUM1QixPQUFPLENBQUMsRUFBRSxNQUFNLGVBQWUsTUFBTSxHQUFHLFlBQVksSUFBSSxDQUFDO0FBQUEsTUFDM0Q7QUFBQSxNQUNBLEVBQUUsTUFBTSxnQkFBTSxNQUFNLGVBQWUsYUFBYSxlQUFlO0FBQUEsTUFDL0QsRUFBRSxNQUFNLDRCQUFRLE1BQU0sdUNBQW1CO0FBQUEsTUFDekMsRUFBRSxNQUFNLDRCQUFRLE1BQU0sVUFBVTtBQUFBLElBQ2xDO0FBQUEsSUFDQSxTQUFTO0FBQUEsTUFDUCxlQUFlO0FBQUEsUUFDYjtBQUFBLFVBQ0UsTUFBTTtBQUFBLFVBQ04sV0FBVztBQUFBLFVBQ1gsT0FBTztBQUFBLFlBQ0wsRUFBRSxNQUFNLDRCQUFRLE1BQU0sY0FBYztBQUFBLFlBQ3BDLEVBQUUsTUFBTSxlQUFlLE1BQU0sNkNBQXlCO0FBQUEsVUFDeEQ7QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUFBLE1BQ0EsQ0FBQyxHQUFHLFlBQVksR0FBRyxHQUFHO0FBQUEsUUFDcEI7QUFBQSxVQUNFLE1BQU07QUFBQSxVQUNOLFdBQVc7QUFBQSxVQUNYLE9BQU8sQ0FBQyxFQUFFLE1BQU0sZ0JBQU0sTUFBTSxHQUFHLFlBQVksSUFBSSxHQUFHLEdBQUcsYUFBYTtBQUFBLFFBQ3BFO0FBQUEsTUFDRjtBQUFBLE1BQ0EsYUFBYTtBQUFBLFFBQ1g7QUFBQSxVQUNFLE1BQU07QUFBQSxVQUNOLFdBQVc7QUFBQSxVQUNYLE9BQU87QUFBQSxZQUNMLEVBQUUsTUFBTSw0QkFBUSxNQUFNLG9DQUFnQjtBQUFBLFlBQ3RDLEVBQUUsTUFBTSx3Q0FBVSxNQUFNLGlEQUFtQjtBQUFBLFVBQzdDO0FBQUEsUUFDRjtBQUFBLFFBQ0E7QUFBQSxVQUNFLE1BQU07QUFBQSxVQUNOLFdBQVc7QUFBQSxVQUNYLE9BQU87QUFBQSxRQUNUO0FBQUEsTUFDRjtBQUFBLE1BQ0EsZ0JBQWdCO0FBQUEsUUFDZDtBQUFBLFVBQ0UsTUFBTTtBQUFBLFVBQ04sV0FBVztBQUFBLFVBQ1gsT0FBTztBQUFBLFlBQ0wsRUFBRSxNQUFNLGdCQUFNLE1BQU0sZUFBZTtBQUFBLFlBQ25DLEVBQUUsTUFBTSw0QkFBUSxNQUFNLHVDQUFtQjtBQUFBLFVBQzNDO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFBQSxNQUNBLFdBQVc7QUFBQSxRQUNUO0FBQUEsVUFDRSxNQUFNO0FBQUEsVUFDTixXQUFXO0FBQUEsVUFDWCxPQUFPO0FBQUEsWUFDTCxFQUFFLE1BQU0sZ0JBQU0sTUFBTSxVQUFVO0FBQUEsWUFDOUIsRUFBRSxNQUFNLDRCQUFRLE1BQU0sa0NBQWM7QUFBQSxZQUNwQyxFQUFFLE1BQU0sNEJBQVEsTUFBTSxrQ0FBYztBQUFBLFlBQ3BDLEVBQUUsTUFBTSxrQ0FBUyxNQUFNLHdDQUFlO0FBQUEsWUFDdEMsRUFBRSxNQUFNLDRCQUFRLE1BQU0sa0NBQWM7QUFBQSxZQUNwQyxFQUFFLE1BQU0sNEJBQVEsTUFBTSxrQ0FBYztBQUFBLFlBQ3BDLEVBQUUsTUFBTSxvREFBWSxNQUFNLDBEQUFrQjtBQUFBLFlBQzVDLEVBQUUsTUFBTSw0QkFBUSxNQUFNLGtDQUFjO0FBQUEsVUFDdEM7QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQTtBQUFBLElBRUEsUUFBUTtBQUFBLE1BQ04sVUFBVTtBQUFBLE1BQ1YsU0FBUztBQUFBLFFBQ1AsY0FBYztBQUFBLFVBQ1osUUFBUTtBQUFBLFlBQ04sWUFBWTtBQUFBLFlBQ1osaUJBQWlCO0FBQUEsVUFDbkI7QUFBQSxVQUNBLE9BQU87QUFBQSxZQUNMLGdCQUFnQjtBQUFBLFlBQ2hCLGVBQWU7QUFBQSxZQUNmLGtCQUFrQjtBQUFBLFlBQ2xCLFFBQVE7QUFBQSxjQUNOLFlBQVk7QUFBQSxjQUNaLGNBQWM7QUFBQSxjQUNkLFdBQVc7QUFBQSxZQUNiO0FBQUEsVUFDRjtBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUFBLElBQ0EsU0FBUztBQUFBLE1BQ1AsT0FBTztBQUFBLE1BQ1AsT0FBTztBQUFBLElBQ1Q7QUFBQSxJQUNBLFdBQVc7QUFBQSxNQUNULE1BQU07QUFBQSxNQUNOLE1BQU07QUFBQSxJQUNSO0FBQUEsSUFDQSxhQUFhO0FBQUEsTUFDWCxNQUFNO0FBQUEsTUFDTixlQUFlO0FBQUEsUUFDYixhQUFhO0FBQUEsUUFDYixXQUFXO0FBQUEsTUFDYjtBQUFBLElBQ0Y7QUFBQSxJQUNBLGFBQWEsQ0FBQztBQUFBLElBQ2QsUUFBUTtBQUFBLE1BQ04sU0FBUztBQUFBLElBQ1g7QUFBQSxFQUNGO0FBQ0YsQ0FBQzsiLAogICJuYW1lcyI6IFsiZnMiLCAicGF0aCIsICJmaWxlVVJMVG9QYXRoIiwgInJvb3QiLCAiZnMiLCAicGF0aCIsICJyb290IiwgInBhdGgiLCAiZnMiLCAiZnMiLCAicGF0aCIsICJTSVRFX0JBU0UiLCAiZnMiLCAicGF0aCIsICJyb290IiwgImluZGV4IiwgImV4ZWNGaWxlU3luYyIsICJmcyIsICJwYXRoIiwgImNyZWF0ZVJlcXVpcmUiLCAiZmlsZVVSTFRvUGF0aCIsICJwYXRoVG9GaWxlVVJMIiwgImZzIiwgInBhdGgiLCAicmVxdWlyZSIsICJwYXRoIiwgImZzIiwgInBhdGgiLCAibG9hZEVudiIsICJfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfaW1wb3J0X21ldGFfdXJsIiwgInBhdGgiLCAibG9hZEVudiIsICJmcyIsICJwYXRoIiwgImZzIiwgInBhdGgiLCAic3Bhd24iLCAiU0lURV9CQVNFIiwgIlNLSVBfRElSIiwgInJvb3QiLCAicGF0aCIsICJleHRPZiIsICJmcyIsICJzb3VyY2VSZWwiLCAic291cmNlQWJzIiwgImtlZXAiLCAic3Bhd24iLCAiRklMRV9ESVIiLCAiU0lURV9CQVNFIiwgInJvb3QiLCAicHJvamVjdE5hbWUiLCAicGF0aCIsICJhYnNGcm9tUmVsIiwgImZpbGVTcmMiLCAiY29tcGFyZUVudHJ5IiwgImxpc3RFbnRyaWVzIiwgImZzIiwgImhlYWRpbmdUZXh0IiwgImVzY2FwZUh0bWwiLCAic2VhcmNoQmxvY2siLCAicGFnZUJvZHkiLCAid3JpdGVJZkNoYW5nZWQiLCAid3JpdGVQYWdlcyIsICJyZW1vdmVTdGFsZVBhZ2VzIiwgInRvU2lkZWJhciIsICJzaG91bGRDb3B5IiwgInByb2plY3RzRGlyIiwgIl9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9pbXBvcnRfbWV0YV91cmwiLCAicmVxdWlyZSIsICJjcmVhdGVSZXF1aXJlIiwgIlNLSVBfRElSIiwgIkJPRFlfTElNSVQiLCAiVEVYVF9MSU1JVCIsICJTVE9QX1dPUkRTIiwgIlNFR01FTlRFUiIsICJTSU5HTEVfQ0pLIiwgInhsc3hMaWIiLCAicm9vdCIsICJwYXRoIiwgImZzIiwgIndhbGtNYXJrZG93biIsICJzdHJpcEZyb250bWF0dGVyIiwgImV4dE9mIiwgImVuY29kZVJlbCIsICJwcm90b3R5cGVTdGFydE5hbWUiLCAicmVhZFppcEVudHJ5IiwgImV4ZWNGaWxlU3luYyIsICJ4bWxUZXh0IiwgInBwdHhUZXh0IiwgInNoZWV0VGV4dCIsICJjbGlwVGV4dCIsICJyZXBvUm9vdCIsICJmaWxlVVJMVG9QYXRoIiwgInBhdGhUb0ZpbGVVUkwiLCAiZnMiLCAicGF0aCIsICJwYXRoIiwgImZzIiwgImVzY2FwZUh0bWwiLCAiY2F0YWxvZ0xpbmVzIiwgIl9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9pbXBvcnRfbWV0YV91cmwiLCAiZmlsZVVSTFRvUGF0aCIsICJwYXRoIiwgImZzIl0KfQo=
