// 按各项目「前端仓库文档」里的文件夹和文件生成侧边栏。
// Markdown 直接打开；图片按图片展示；其余文件生成源码页。文件名含 copy 的 HTML 不执行其中的脚本。
import fs from "node:fs"
import path from "node:path"

function opensInNewWindow(absPath) {
  return absPath.split(path.sep).some((part) => part.toLowerCase().includes("archify图"))
}

const DOC_ROOT_ORDER = ["readme.md", "z-archify图", "z-项目梳理", "z-接口说明"]

function compareName(a, b) {
  if (a.name === "README.md") return -1
  if (b.name === "README.md") return 1
  return a.name.localeCompare(b.name, "zh-CN")
}

function compareDocRoot(a, b) {
  const rank = (name) => {
    const index = DOC_ROOT_ORDER.indexOf(name.toLowerCase())
    return index === -1 ? DOC_ROOT_ORDER.length : index
  }
  const diff = rank(a.name) - rank(b.name)
  if (diff !== 0) return diff
  return a.name.localeCompare(b.name, "zh-CN")
}

function isSourceHtml(name) {
  return name.toLowerCase().endsWith(".html") && name.toLowerCase().includes("copy")
}

function showsAsSource(name) {
  if (name.endsWith(".md")) return false
  if (name.toLowerCase().endsWith(".html")) return isSourceHtml(name)
  return true
}

const IMAGE_EXT = new Set(["png", "jpg", "jpeg", "gif", "webp", "svg", "bmp", "ico"])

function isImageFile(name) {
  return IMAGE_EXT.has(path.extname(name).slice(1).toLowerCase())
}

function sourcePageName(name) {
  if (isSourceHtml(name)) return name.replace(/\.html$/i, ".source.md")
  return `${name}.source.md`
}

function imagePageBody(fileName) {
  const alt = fileName.replaceAll("[", "\\[").replaceAll("]", "\\]")
  return `# ${fileName}\n\n![${alt}](<./${fileName}>)\n`
}

function codeFence(code, lang) {
  const runs = code.match(/`+/g) || []
  const size = runs.reduce((max, run) => Math.max(max, run.length), 2) + 1
  const tick = "`".repeat(size)
  return `${tick}${lang}\n${code.replace(/\s+$/, "")}\n${tick}\n`
}

function sourcePageBody(fileName, code) {
  const lang = path.extname(fileName).slice(1).toLowerCase() || "text"
  const note = fileName.toLowerCase().endsWith(".html") ? "以下为源码，页面里的脚本不会执行。" : "以下为源码。"
  return `# ${fileName}\n\n${note}\n\n${codeFence(code, lang)}`
}

function writeSourcePage(file) {
  const fileName = path.basename(file)
  const dest = path.join(path.dirname(file), sourcePageName(fileName))
  const body = isImageFile(fileName) ? imagePageBody(fileName) : sourcePageBody(fileName, fs.readFileSync(file, "utf8"))
  if (fs.existsSync(dest) && fs.readFileSync(dest, "utf8") === body) return
  fs.writeFileSync(dest, body)
}

function removeStaleSourcePages(dir) {
  for (const name of fs.readdirSync(dir)) {
    const abs = path.join(dir, name)
    if (fs.statSync(abs).isDirectory()) {
      removeStaleSourcePages(abs)
      continue
    }
    if (!name.endsWith(".source.md")) continue
    const base = name.slice(0, -".source.md".length)
    const direct = path.join(dir, base)
    const htmlFile = path.join(dir, `${base}.html`)
    const keepDirect = fs.existsSync(direct) && fs.statSync(direct).isFile() && showsAsSource(base)
    const keepHtml = fs.existsSync(htmlFile) && isSourceHtml(path.basename(htmlFile))
    if (!keepDirect && !keepHtml) fs.rmSync(abs)
  }
}

export function writeHtmlSourcePages(absDir) {
  if (!fs.existsSync(absDir)) return
  const visit = (dir) => {
    for (const name of fs.readdirSync(dir)) {
      if (name === ".DS_Store" || name.startsWith(".")) continue
      const abs = path.join(dir, name)
      if (fs.statSync(abs).isDirectory()) {
        visit(abs)
        continue
      }
      if (showsAsSource(name)) writeSourcePage(abs)
    }
  }
  visit(absDir)
  removeStaleSourcePages(absDir)
}

export function buildDocSidebar(absDir, linkPrefix) {
  if (!fs.existsSync(absDir)) return []

  const entries = fs
    .readdirSync(absDir)
    .filter((name) => name !== ".DS_Store" && !name.startsWith(".") && !name.endsWith(".source.md"))
    .map((name) => ({
      name,
      abs: path.join(absDir, name),
      isDir: fs.statSync(path.join(absDir, name)).isDirectory(),
    }))
    .sort(path.basename(absDir) === "前端仓库文档" ? compareDocRoot : compareName)

  const items = []
  for (const entry of entries) {
    if (entry.isDir) {
      items.push({
        text: entry.name,
        collapsed: true,
        items: buildDocSidebar(entry.abs, `${linkPrefix}/${entry.name}`),
      })
      continue
    }
    const target = opensInNewWindow(absDir) ? "_blank" : undefined
    if (showsAsSource(entry.name)) {
      items.push({
        text: entry.name,
        link: `${linkPrefix}/${sourcePageName(entry.name).replace(/\.md$/i, "")}`,
        target,
      })
      continue
    }
    if (entry.name.endsWith(".html")) {
      items.push({
        text: entry.name,
        link: `${linkPrefix}/${entry.name}`,
        target: target || "_self",
      })
      continue
    }
    if (!entry.name.endsWith(".md")) continue
    const text = entry.name.replace(/\.md$/i, "")
    items.push({
      text,
      link: /^index$/i.test(text) ? `${linkPrefix}/` : `${linkPrefix}/${text}`,
      target,
    })
  }
  return items
}

function escapeHtml(text) {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;")
}

function catalogLines(items, depth, base, state) {
  const lines = []
  const level = Math.min(depth + 3, 6)
  for (const item of items) {
    const id = `doc-catalog-${state.n++}`
    let inner = escapeHtml(item.text)
    if (item.link) {
      const href = `${base}${item.link}`.replace(/\/{2,}/g, "/")
      const target = item.target ? ` target="${item.target}"` : ""
      const rel = item.target === "_blank" ? ` rel="noreferrer"` : ""
      inner = `<a href="${escapeHtml(href)}"${target}${rel}>${inner}</a>`
    }
    lines.push(`<h${level} id="${id}" class="doc_catalog_item">${inner}</h${level}>`)
    if (item.items?.length) lines.push(...catalogLines(item.items, depth + 1, base, state))
  }
  return lines
}

export function buildDocCatalog(absDir, linkPrefix, base) {
  const items = buildDocSidebar(absDir, linkPrefix)
  if (!items.length) return ""
  return ["## 前端仓库文档", "", "从本机前端代码仓库自动同步，请在源仓库修改。", "", ...catalogLines(items, 0, base, { n: 1 }), ""].join("\n")
}
