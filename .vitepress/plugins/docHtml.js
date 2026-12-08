// 把文档目录里的 html 页面直接提供出来，侧边栏点开时不走 VitePress 路由
import fs from "node:fs"
import path from "node:path"

const SITE_BASE = "/TeamDocs/"

function resolveHtmlFile(root, url) {
  const pathname = decodeURIComponent((url || "").split("?")[0])
  let rel = pathname
  if (rel.startsWith(SITE_BASE)) rel = rel.slice(SITE_BASE.length)
  rel = rel.replace(/^\/+/, "")
  if (!rel.endsWith(".html") || rel.includes("..") || path.basename(rel).toLowerCase().includes("copy")) return ""
  if (rel.startsWith("node_modules/") || rel.startsWith(".vitepress/")) return ""

  const rootDir = path.resolve(root)
  const file = path.resolve(rootDir, rel)
  if (file !== rootDir && !file.startsWith(rootDir + path.sep)) return ""
  if (!fs.existsSync(file) || !fs.statSync(file).isFile()) return ""
  return file
}

function sendHtml(root) {
  return (req, res, next) => {
    const file = resolveHtmlFile(root, req.url)
    if (!file) return next()
    res.setHeader("Content-Type", "text/html; charset=utf-8")
    fs.createReadStream(file).pipe(res)
  }
}

function collectHtmlFiles(dir, list) {
  if (!fs.existsSync(dir)) return
  for (const name of fs.readdirSync(dir)) {
    if (name === "node_modules" || name === ".vitepress" || name.startsWith(".")) continue
    const abs = path.join(dir, name)
    const stat = fs.statSync(abs)
    if (stat.isDirectory()) collectHtmlFiles(abs, list)
    else if (name.endsWith(".html") && !name.toLowerCase().includes("copy")) list.push(abs)
  }
}

export function docHtmlPlugin(root) {
  let outDir = ""
  const serve = sendHtml(root)
  return {
    name: "teamdocs-doc-html",
    enforce: "pre",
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
      const files = []
      collectHtmlFiles(path.join(root, "项目资料"), files)
      for (const file of files) {
        const dest = path.join(outDir, path.relative(root, file))
        fs.mkdirSync(path.dirname(dest), { recursive: true })
        fs.copyFileSync(file, dest)
      }
    },
  }
}
