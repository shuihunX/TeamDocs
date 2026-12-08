// 按本机「202412-文档资料」原件生成侧边栏和预览页，并提供原件访问
import fs from "node:fs"
import path from "node:path"
import { spawn } from "node:child_process"
import { MATERIAL_GROUP, MATERIAL_NAME } from "./constants.js"
import { MATERIAL_SOURCE_DIR, MATERIAL_SOURCE_ENV } from "./materialSource.js"
import { hasSearchBody, previewPageIsCurrent, readSearchText } from "./materialText.js"

const MATERIAL_BASE = `${MATERIAL_GROUP}/${MATERIAL_NAME}`
const FILE_DIR = "_file"

const SITE_BASE = "/TeamDocs/"
const SKIP_DIR = new Set([".git", "__MACOSX", "images", "plugins", "resources", "files", "data"])
const SKIP_EXT = new Set(["js", "css", "map", "woff", "woff2", "ttf", "eot", "ico", "cur", "crx", "tmp"])

const MIME = {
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
  pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
}

function sourceDirOf() {
  return MATERIAL_SOURCE_DIR
}

function pagesDirOf(root) {
  return path.join(root, MATERIAL_GROUP, MATERIAL_NAME)
}

function extOf(name) {
  const index = name.lastIndexOf(".")
  if (index <= 0) return ""
  return name.slice(index + 1).toLowerCase()
}

function compareEntry(a, b) {
  if (a.isDir !== b.isDir) return a.isDir ? -1 : 1
  return a.name.localeCompare(b.name, "zh-CN", { numeric: true })
}

function prototypeStartName(absDir) {
  if (fs.existsSync(path.join(absDir, "start_with_pages.html"))) return "start_with_pages.html"
  if (fs.existsSync(path.join(absDir, "start.html")) && fs.existsSync(path.join(absDir, "data"))) return "start.html"
  return ""
}

function listEntries(absDir, relDir) {
  let names = []
  try {
    names = fs.readdirSync(absDir)
  } catch {
    return []
  }
  const entries = []
  for (const name of names) {
    if (name === ".DS_Store" || name.startsWith(".")) continue
    const abs = path.join(absDir, name)
    let stat
    try {
      stat = fs.statSync(abs)
    } catch {
      continue
    }
    const rel = relDir ? `${relDir}/${name}` : name
    if (stat.isDirectory()) {
      if (SKIP_DIR.has(name.toLowerCase())) continue
      const startName = prototypeStartName(abs)
      if (startName) {
        entries.push({ name, rel, isDir: true, isPrototype: true, startName, children: [] })
        continue
      }
      const children = listEntries(abs, rel)
      if (!children.length) continue
      entries.push({ name, rel, isDir: true, children })
      continue
    }
    if (!stat.isFile() || SKIP_EXT.has(extOf(name))) continue
    entries.push({ name, rel, isDir: false })
  }
  entries.sort(compareEntry)
  return entries
}

function absFromRel(rootDir, rel) {
  return path.join(rootDir, ...rel.split("/"))
}

function fileSrc(rel) {
  const encoded = rel.split("/").map((part) => encodeURIComponent(part)).join("/")
  return `/${MATERIAL_BASE}/${FILE_DIR}/${encoded}`
}

function headingText(name) {
  return name.replaceAll("<", "&lt;").replaceAll("\r", "").replaceAll("\n", "")
}

function searchBlock(text) {
  const body = escapeHtml(text)
  if (!body) return ""
  return `\n\n<pre class="search_only" aria-hidden="true">\n${body}\n</pre>\n`
}

async function pageBody(entry, sourceAbs) {
  if (extOf(entry.name) === "md") {
    let raw = ""
    try {
      raw = fs.readFileSync(sourceAbs, "utf8")
    } catch {
      raw = ""
    }
    return raw.replace(/^\uFEFF/, "")
  }
  const hidden = hasSearchBody(entry.name) ? searchBlock(await readSearchText(sourceAbs)) : ""
  return `---\naside: false\n---\n\n# ${headingText(entry.name)}\n\n<FilePreview src="${fileSrc(entry.rel)}" />${hidden}`
}

function escapeHtml(text) {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;")
}

function entryHref(entry) {
  const encoded = entry.rel.split("/").map((part) => encodeURIComponent(part)).join("/")
  const route = entry.isDir ? `/${MATERIAL_BASE}/${encoded}/` : `/${MATERIAL_BASE}/${encoded}.source`
  return `${SITE_BASE}${route}`.replace(/([^:])\/{2,}/g, "$1/")
}

function withSite(route) {
  const pathPart = route.startsWith("/") ? route : `/${route}`
  return `${SITE_BASE}${pathPart}`.replace(/([^:])\/{2,}/g, "$1/")
}

function encodedRel(rel) {
  return rel.split("/").map((part) => encodeURIComponent(part)).join("/")
}

function prototypeOpenHref(entry) {
  return withSite(fileSrc(`${entry.rel}/${entry.startName}`))
}

function prototypeZipHref(entry) {
  return withSite(`/${MATERIAL_BASE}/_zip/${encodedRel(entry.rel)}.zip`)
}

function prototypeActionLinks(entry) {
  const openHref = escapeHtml(prototypeOpenHref(entry))
  const zipHref = escapeHtml(prototypeZipHref(entry))
  const fileName = escapeHtml(`${entry.name}.zip`)
  return `<a class="doc_catalog_action" href="${openHref}" target="_blank" rel="noreferrer">Axure原型预览</a> <a class="doc_catalog_action" href="${zipHref}" download="${fileName}">Axure原型下载</a>`
}

function catalogHtml(entries, depth, state) {
  const lines = []
  const level = Math.min(depth + 3, 6)
  for (const entry of entries) {
    const id = `doc-catalog-${state.n++}`
    if (entry.isPrototype) {
      lines.push(
        `<h${level} id="${id}" class="doc_catalog_item">${escapeHtml(entry.name)}<span class="ignore-header">：${escapeHtml(entry.startName)} ${prototypeActionLinks(entry)}</span></h${level}>`,
      )
      continue
    }
    const inner = `<a href="${escapeHtml(entryHref(entry))}">${escapeHtml(entry.name)}</a>`
    lines.push(`<h${level} id="${id}" class="doc_catalog_item">${inner}</h${level}>`)
    if (entry.isDir && entry.children?.length) lines.push(...catalogHtml(entry.children, depth + 1, state))
  }
  return lines
}

function folderPageBody(entry) {
  if (entry.isPrototype) {
    return `---\naside: false\n---\n\n# ${headingText(entry.name)}\n\n<p class="doc_catalog_item">${escapeHtml(entry.startName)} ${prototypeActionLinks(entry)}</p>\n`
  }
  const catalog = catalogHtml(entry.children, 0, { n: 1 }).join("\n")
  return `# ${headingText(entry.name)}\n\n${catalog}\n`
}

function writeIfChanged(dest, body) {
  if (fs.existsSync(dest) && fs.readFileSync(dest, "utf8") === body) return
  fs.mkdirSync(path.dirname(dest), { recursive: true })
  fs.writeFileSync(dest, body)
}

async function writePages(sourceDir, pagesDir, entries) {
  const visit = async (list) => {
    for (const entry of list) {
      if (entry.isDir) {
        writeIfChanged(absFromRel(pagesDir, `${entry.rel}/index.md`), folderPageBody(entry))
        await visit(entry.children)
        continue
      }
      const sourceAbs = absFromRel(sourceDir, entry.rel)
      const dest = absFromRel(pagesDir, `${entry.rel}.source.md`)
      if (previewPageIsCurrent(sourceAbs, dest)) continue
      const body = await pageBody(entry, sourceAbs)
      writeIfChanged(dest, body)
    }
  }
  await visit(entries)
}

function removeEmptyDirs(dir, rootDir) {
  if (!fs.existsSync(dir)) return
  for (const name of fs.readdirSync(dir)) {
    const abs = path.join(dir, name)
    if (fs.statSync(abs).isDirectory()) removeEmptyDirs(abs, rootDir)
  }
  if (dir !== rootDir && fs.readdirSync(dir).length === 0) fs.rmdirSync(dir)
}

function removeStalePages(sourceDir, pagesDir) {
  if (!fs.existsSync(pagesDir)) return
  const visit = (dir) => {
    for (const name of fs.readdirSync(dir)) {
      const abs = path.join(dir, name)
      if (fs.statSync(abs).isDirectory()) {
        if (name === FILE_DIR && dir === pagesDir) continue
        visit(abs)
        continue
      }
      if (!name.endsWith(".md")) continue
      const rel = path.relative(pagesDir, abs).split(path.sep).join("/")
      if (rel === "index.md") continue
      if (hasPrototypeAncestor(sourceDir, rel)) {
        fs.rmSync(abs)
        continue
      }
      if (rel.endsWith("/index.md")) {
        const sourceRel = rel.slice(0, -"/index.md".length)
        const sourceAbs = absFromRel(sourceDir, sourceRel)
        let keep = false
        try {
          keep = fs.statSync(sourceAbs).isDirectory()
        } catch {
          keep = false
        }
        if (!keep) fs.rmSync(abs)
        continue
      }
      // 旧的「文件名.md」和新的「文件名.source.md」都清掉失效页。链接不能以 .pdf 这类后缀结尾，否则会被当成静态文件
      const sourceRel = rel.endsWith(".source.md") ? rel.slice(0, -".source.md".length) : ""
      const sourceAbs = sourceRel ? absFromRel(sourceDir, sourceRel) : ""
      const keep = sourceAbs && fs.existsSync(sourceAbs) && fs.statSync(sourceAbs).isFile()
      if (!keep) fs.rmSync(abs)
    }
  }
  visit(pagesDir)
  removeEmptyDirs(pagesDir, pagesDir)
}

function toSidebar(entries) {
  return entries.map((entry) => {
    const encoded = entry.rel.split("/").map((part) => encodeURIComponent(part)).join("/")
    if (entry.isDir) {
      if (entry.isPrototype) {
        return {
          text: entry.name,
          link: `/${MATERIAL_BASE}/${encoded}/`,
        }
      }
      return {
        text: entry.name,
        // 点文件夹名进入该目录页，右侧按标题列出其中的文件
        link: `/${MATERIAL_BASE}/${encoded}/`,
        collapsed: true,
        items: toSidebar(entry.children),
      }
    }
    return {
      text: entry.name,
      link: `/${MATERIAL_BASE}/${encoded}.source`,
    }
  })
}

export async function loadMaterialSidebar(root) {
  const sourceDir = sourceDirOf(root)
  const pagesDir = pagesDirOf(root)
  if (!fs.existsSync(sourceDir)) {
    console.warn(
      `[TeamDocs] 未找到文档资料原件 ${sourceDir}。可放到仓库上一级的 ${MATERIAL_NAME}，或在 .env.local 中设置 ${MATERIAL_SOURCE_ENV}。其它资料只保留概览`,
    )
    removeStalePages(sourceDir, pagesDir)
    return []
  }
  const entries = listEntries(sourceDir, "")
  fs.mkdirSync(pagesDir, { recursive: true })
  await writePages(sourceDir, pagesDir, entries)
  removeStalePages(sourceDir, pagesDir)
  return toSidebar(entries)
}

function hasPrototypeAncestor(sourceDir, rel) {
  const parts = rel.split("/").filter(Boolean)
  const stop = parts[parts.length - 1] === "index.md" ? parts.length - 1 : parts.length
  for (let i = 1; i < stop; i += 1) {
    const abs = absFromRel(sourceDir, parts.slice(0, i).join("/"))
    if (prototypeStartName(abs)) return true
  }
  return false
}

function resolveMaterialZip(root, url) {
  const pathname = decodeURIComponent((url || "").split("?")[0])
  let rel = pathname
  if (rel.startsWith(SITE_BASE)) rel = rel.slice(SITE_BASE.length)
  rel = rel.replace(/^\/+/, "")
  const marker = `${MATERIAL_BASE}/_zip/`
  if (!rel.startsWith(marker) || !rel.endsWith(".zip")) return ""
  rel = rel.slice(marker.length, -".zip".length)
  if (!rel || rel.includes("..") || rel.split("/").includes(".git")) return ""

  const sourceDir = path.resolve(sourceDirOf(root))
  const dir = path.resolve(sourceDir, rel)
  if (dir === sourceDir || !dir.startsWith(sourceDir + path.sep)) return ""
  if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) return ""
  if (!prototypeStartName(dir)) return ""
  return dir
}

function sendZip(res, dir) {
  const folderName = path.basename(dir)
  const encoded = encodeURIComponent(`${folderName}.zip`)
  const child = spawn("zip", ["-r", "-q", "-", folderName, "-x", "*.DS_Store", "-x", "*/.DS_Store", "-x", "*/.git/*"], {
    cwd: path.dirname(dir),
  })
  let started = false
  const fail = () => {
    if (res.writableEnded) return
    if (!started) {
      res.statusCode = 500
      res.end("无法打包该原型")
      return
    }
    res.end()
  }
  child.stdout.on("data", (chunk) => {
    if (!started) {
      started = true
      res.statusCode = 200
      res.setHeader("Content-Type", "application/zip")
      res.setHeader("Content-Disposition", `attachment; filename*=UTF-8''${encoded}`)
      res.setHeader("Cache-Control", "no-cache")
    }
    res.write(chunk)
  })
  child.stdout.on("end", () => {
    if (started) res.end()
  })
  child.on("error", fail)
  child.on("close", (code) => {
    if (code !== 0) fail()
    else if (!started) fail()
  })
  res.on("close", () => {
    if (child.exitCode == null) child.kill()
  })
}

function resolveMaterialFile(root, url) {
  const pathname = decodeURIComponent((url || "").split("?")[0])
  let rel = pathname
  if (rel.startsWith(SITE_BASE)) rel = rel.slice(SITE_BASE.length)
  rel = rel.replace(/^\/+/, "")
  const marker = `${MATERIAL_BASE}/${FILE_DIR}/`
  if (!rel.startsWith(marker)) return ""
  rel = rel.slice(marker.length)
  if (!rel || rel.includes("..") || rel.split("/").includes(".git")) return ""

  const sourceDir = path.resolve(sourceDirOf(root))
  const file = path.resolve(sourceDir, rel)
  if (file !== sourceDir && !file.startsWith(sourceDir + path.sep)) return ""
  if (!fs.existsSync(file) || !fs.statSync(file).isFile()) return ""
  return file
}

function contentDisposition(file, download) {
  const encoded = encodeURIComponent(path.basename(file))
  const kind = download ? "attachment" : "inline"
  return `${kind}; filename*=UTF-8''${encoded}`
}

export function sendStaticFile(req, res, file) {
  sendFile(req, res, file)
}

function sendFile(req, res, file) {
  const type = MIME[extOf(path.basename(file))] || "application/octet-stream"
  const download = new URLSearchParams((req.url || "").split("?")[1] || "").get("download") === "1"
  const total = fs.statSync(file).size
  res.setHeader("Content-Type", type)
  res.setHeader("Content-Disposition", contentDisposition(file, download))
  res.setHeader("Accept-Ranges", "bytes")
  res.setHeader("Cache-Control", "no-cache")

  const range = req.headers.range
  const matched = range && /bytes=(\d*)-(\d*)/.exec(range)
  if (matched) {
    const start = matched[1] ? Number(matched[1]) : 0
    const end = matched[2] ? Number(matched[2]) : total - 1
    if (!Number.isFinite(start) || !Number.isFinite(end) || start > end || start >= total) {
      res.statusCode = 416
      res.setHeader("Content-Range", `bytes */${total}`)
      res.end()
      return
    }
    const last = Math.min(end, total - 1)
    res.statusCode = 206
    res.setHeader("Content-Range", `bytes ${start}-${last}/${total}`)
    res.setHeader("Content-Length", String(last - start + 1))
    fs.createReadStream(file, { start, end: last }).pipe(res)
    return
  }

  res.setHeader("Content-Length", String(total))
  fs.createReadStream(file).pipe(res)
}

function shouldCopy(src) {
  const name = path.basename(src)
  return name !== ".git" && name !== ".DS_Store"
}

export function docMaterialsPlugin(root) {
  let outDir = ""
  const serve = (req, res, next) => {
    const zipDir = resolveMaterialZip(root, req.url)
    if (zipDir) return sendZip(res, zipDir)
    const file = resolveMaterialFile(root, req.url)
    if (!file) return next()
    sendFile(req, res, file)
  }
  return {
    name: "teamdocs-doc-materials",
    enforce: "pre",
    config() {
      return {
        optimizeDeps: {
          include: ["docx-preview", "xlsx", "pptx-preview"],
        },
      }
    },
    configResolved(config) {
      outDir = config.build.outDir
    },
    configureServer(server) {
      server.middlewares.use(serve)
    },
    configurePreviewServer(server) {
      server.middlewares.use(serve)
    },
    closeBundle() {
      if (!outDir) return
      const sourceDir = sourceDirOf(root)
      if (!fs.existsSync(sourceDir)) return
      const dest = path.join(outDir, MATERIAL_GROUP, MATERIAL_NAME, FILE_DIR)
      fs.cpSync(sourceDir, dest, { recursive: true, filter: shouldCopy })
    },
  }
}
