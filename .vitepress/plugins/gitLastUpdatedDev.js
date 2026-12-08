// 开发态：实时查 Git 提交时间，避免 VitePress 缓存导致提交后需重启才显示更新日期
import { spawn } from "node:child_process"
import path from "node:path"
import fs from "node:fs"

function getGitTimestampMs(filePath) {
  return new Promise((resolve) => {
    if (!fs.existsSync(filePath)) {
      resolve(0)
      return
    }
    const child = spawn(
      "git",
      ["log", "-1", "--pretty=%at", "--", path.basename(filePath)],
      { cwd: path.dirname(filePath) }
    )
    let output = ""
    child.stdout.on("data", (d) => {
      output += String(d)
    })
    child.on("close", () => {
      const sec = Number.parseInt(output.trim(), 10)
      resolve(sec > 0 ? sec * 1000 : 0)
    })
    child.on("error", () => resolve(0))
  })
}

export function gitLastUpdatedDevPlugin(root) {
  return {
    name: "teamdocs-git-last-updated-dev",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url?.startsWith("/__last_updated")) return next()

        const url = new URL(req.url, "http://127.0.0.1")
        const rel = url.searchParams.get("path") || ""
        if (!rel || rel.includes("..") || path.isAbsolute(rel)) {
          res.statusCode = 400
          res.end(JSON.stringify({ lastUpdated: 0 }))
          return
        }

        const filePath = path.resolve(root, rel)
        if (!filePath.startsWith(path.resolve(root))) {
          res.statusCode = 400
          res.end(JSON.stringify({ lastUpdated: 0 }))
          return
        }

        const lastUpdated = await getGitTimestampMs(filePath)
        res.setHeader("Content-Type", "application/json")
        res.setHeader("Cache-Control", "no-store")
        res.end(JSON.stringify({ lastUpdated }))
      })
    },
  }
}
