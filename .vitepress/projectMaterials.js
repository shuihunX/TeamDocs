// 各项目仓库下的「其它资料」：生成预览页和侧边栏，并提供原件访问
import fs from "node:fs"
import path from "node:path"
import { PROJECT_MATERIAL_NAME } from "./constants.js"
import { sendStaticFile } from "./docMaterials.js"
import { hasSearchBody, previewPageIsCurrent, readSearchText } from "./materialText.js"

const FILE_DIR = "_file"
const SITE_BASE = "/TeamDocs/"
const cache = new Map()

function materialDir(root, projectName) {
  return path.join(root, "项目资料", "各项目仓库", projectName, PROJECT_MATERIAL_NAME)
}

function absFromRel(rootDir, rel) {
  return path.join(rootDir, ...rel.split("/"))
}

function encodeRel(rel) {
  return rel
    .split("/")
    .map((part) => encodeURIComponent(part))
    .join("/")
}

function pagePrefix(projectName) {
  return `/项目资料/各项目仓库/${projectName}/${PROJECT_MATERIAL_NAME}`
}

export function projectMaterialPageLink(projectName, rel) {
  return `${pagePrefix(projectName)}/${encodeRel(rel)}.source`
}

export function projectMaterialPageLinkFromRoot(rel) {
  const prefix = "项目资料/各项目仓库/"
  const marker = `/${PROJECT_MATERIAL_NAME}/`
  if (!rel.startsWith(prefix)) return ""
  const rest = rel.slice(prefix.length)
  const index = rest.indexOf(marker)
  if (index <= 0) return ""
  const projectName = rest.slice(0, index)
  if (!projectName || projectName.includes("/")) return ""
  return projectMaterialPageLink(projectName, rest.slice(index + marker.length))
}

function fileSrc(projectName, rel) {
  return `${pagePrefix(projectName)}/${FILE_DIR}/${encodeRel(rel)}`
}

function isMarkdown(name) {
  return name.toLowerCase().endsWith(".md")
}

function compareEntry(a, b) {
  if (a.isDir !== b.isDir) return a.isDir ? -1 : 1
  return a.name.localeCompare(b.name, "zh-CN", { numeric: true })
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
    if (name === ".DS_Store" || name.startsWith(".") || name === FILE_DIR || name.endsWith(".source.md")) continue
    const abs = path.join(absDir, name)
    let stat
    try {
      stat = fs.statSync(abs)
    } catch {
      continue
    }
    const rel = relDir ? `${relDir}/${name}` : name
    if (stat.isDirectory()) {
      const children = listEntries(abs, rel)
      if (!children.length) continue
      entries.push({ name, rel, isDir: true, children })
      continue
    }
    if (!stat.isFile()) continue
    entries.push({ name, rel, isDir: false, isMd: isMarkdown(name) })
  }
  entries.sort(compareEntry)
  return entries
}

function headingText(name) {
  return name.replaceAll("<", "&lt;").replaceAll("\r", "").replaceAll("\n", "")
}

function escapeHtml(text) {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;")
}

function searchBlock(text) {
  const body = escapeHtml(text)
  if (!body) return ""
  return `\n\n<pre class="search_only" aria-hidden="true">\n${body}\n</pre>\n`
}

async function pageBody(entry, sourceAbs, projectName) {
  const hidden = hasSearchBody(entry.name) ? searchBlock(await readSearchText(sourceAbs)) : ""
  return `---\naside: false\n---\n\n# ${headingText(entry.name)}\n\n<FilePreview src="${fileSrc(projectName, entry.rel)}" />${hidden}`
}

function writeIfChanged(dest, body) {
  if (fs.existsSync(dest) && fs.readFileSync(dest, "utf8") === body) return
  fs.mkdirSync(path.dirname(dest), { recursive: true })
  fs.writeFileSync(dest, body)
}

async function writePages(dir, entries, projectName) {
  for (const entry of entries) {
    if (entry.isDir) {
      await writePages(dir, entry.children, projectName)
      continue
    }
    if (entry.isMd) continue
    const sourceAbs = absFromRel(dir, entry.rel)
    const dest = absFromRel(dir, `${entry.rel}.source.md`)
    if (previewPageIsCurrent(sourceAbs, dest)) continue
    const body = await pageBody(entry, sourceAbs, projectName)
    writeIfChanged(dest, body)
  }
}

function removeStalePages(dir) {
  if (!fs.existsSync(dir)) return
  const visit = (current) => {
    for (const name of fs.readdirSync(current)) {
      const abs = path.join(current, name)
      if (fs.statSync(abs).isDirectory()) {
        visit(abs)
        continue
      }
      if (!name.endsWith(".source.md")) continue
      const sourceName = name.slice(0, -".source.md".length)
      const source = path.join(current, sourceName)
      let keep = false
      try {
        keep = fs.statSync(source).isFile() && !isMarkdown(sourceName)
      } catch {
        keep = false
      }
      if (!keep) fs.rmSync(abs)
    }
  }
  visit(dir)
}

function mdLink(projectName, rel) {
  const parts = rel.split("/")
  const file = parts.pop()
  const text = file.replace(/\.md$/i, "")
  const encodedDir = parts.map((part) => encodeURIComponent(part)).join("/")
  const prefix = encodedDir ? `${pagePrefix(projectName)}/${encodedDir}` : pagePrefix(projectName)
  if (/^index$/i.test(text)) return `${prefix}/`
  return `${prefix}/${encodeURIComponent(text)}`
}

function toSidebar(entries, projectName) {
  return entries.map((entry) => {
    if (entry.isDir) {
      return {
        text: entry.name,
        collapsed: true,
        items: toSidebar(entry.children, projectName),
      }
    }
    if (entry.isMd) {
      return {
        text: entry.name.replace(/\.md$/i, ""),
        link: mdLink(projectName, entry.rel),
      }
    }
    return {
      text: entry.name,
      link: projectMaterialPageLink(projectName, entry.rel),
    }
  })
}

function catalogLines(items, depth, base, state) {
  const lines = []
  const level = Math.min(depth + 3, 6)
  for (const item of items) {
    const id = `project-material-${state.n++}`
    let inner = escapeHtml(item.text)
    if (item.link) {
      const href = `${base}${item.link}`.replace(/\/{2,}/g, "/")
      inner = `<a href="${escapeHtml(href)}">${inner}</a>`
    }
    lines.push(`<h${level} id="${id}" class="doc_catalog_item">${inner}</h${level}>`)
    if (item.items?.length) lines.push(...catalogLines(item.items, depth + 1, base, state))
  }
  return lines
}

export async function loadProjectMaterialSidebar(root, projectName) {
  if (cache.has(projectName)) return cache.get(projectName)
  const dir = materialDir(root, projectName)
  if (!fs.existsSync(dir)) {
    cache.set(projectName, [])
    return []
  }
  const entries = listEntries(dir, "")
  await writePages(dir, entries, projectName)
  removeStalePages(dir)
  const items = toSidebar(entries, projectName)
  cache.set(projectName, items)
  return items
}

export function projectMaterialCatalog(projectName, base) {
  const items = cache.get(projectName) || []
  if (!items.length) return ""
  return ["## 其它资料", "", ...catalogLines(items, 0, base, { n: 1 }), ""].join("\n")
}

function resolveProjectMaterialFile(root, url) {
  const pathname = decodeURIComponent((url || "").split("?")[0])
  let rel = pathname
  if (rel.startsWith(SITE_BASE)) rel = rel.slice(SITE_BASE.length)
  rel = rel.replace(/^\/+/, "")
  const prefix = "项目资料/各项目仓库/"
  const marker = `/${PROJECT_MATERIAL_NAME}/${FILE_DIR}/`
  if (!rel.startsWith(prefix)) return ""
  const rest = rel.slice(prefix.length)
  const index = rest.indexOf(marker)
  if (index <= 0) return ""
  const projectName = rest.slice(0, index)
  const fileRel = rest.slice(index + marker.length)
  if (!projectName || projectName.includes("/") || projectName.includes("..")) return ""
  if (!fileRel || fileRel.includes("..") || fileRel.split("/").includes(".git")) return ""

  const sourceDir = path.resolve(materialDir(root, projectName))
  const file = path.resolve(sourceDir, fileRel)
  if (file !== sourceDir && !file.startsWith(sourceDir + path.sep)) return ""
  if (!fs.existsSync(file) || !fs.statSync(file).isFile()) return ""
  return file
}

function shouldCopy(src) {
  const name = path.basename(src)
  if (name === ".DS_Store" || name === ".git" || name.endsWith(".source.md")) return false
  return true
}

export function projectMaterialsPlugin(root) {
  let outDir = ""
  const serve = (req, res, next) => {
    const file = resolveProjectMaterialFile(root, req.url)
    if (!file) return next()
    sendStaticFile(req, res, file)
  }
  return {
    name: "teamdocs-project-materials",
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
      const projectsDir = path.join(root, "项目资料", "各项目仓库")
      if (!fs.existsSync(projectsDir)) return
      for (const name of fs.readdirSync(projectsDir)) {
        const sourceDir = materialDir(root, name)
        if (!fs.existsSync(sourceDir)) continue
        const dest = path.join(outDir, "项目资料", "各项目仓库", name, PROJECT_MATERIAL_NAME, FILE_DIR)
        fs.cpSync(sourceDir, dest, { recursive: true, filter: shouldCopy })
      }
    },
  }
}
