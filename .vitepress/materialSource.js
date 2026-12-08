/* 文档资料原件目录，只在开发和构建时使用 */
import path from "node:path"
import { fileURLToPath } from "node:url"
import { loadEnv } from "vite"
import { MATERIAL_NAME } from "./constants.js"

// 写在项目根目录 .env.local。命令行里的同名变量优先
export const MATERIAL_SOURCE_ENV = "TEAMDOCS_MATERIAL_DIR"

const repoRoot = fileURLToPath(new URL("..", import.meta.url))
const defaultDir = path.resolve(repoRoot, "..", MATERIAL_NAME)

function resolveMaterialSourceDir() {
  const mode = process.env.NODE_ENV === "production" ? "production" : "development"
  const fileEnv = loadEnv(mode, repoRoot, "")
  const custom = process.env[MATERIAL_SOURCE_ENV] || fileEnv[MATERIAL_SOURCE_ENV]
  if (custom && custom.trim()) return path.resolve(custom.trim())
  return defaultDir
}

// 默认是仓库上一级的同名文件夹，每人本机路径可以不同
export const MATERIAL_SOURCE_DIR = resolveMaterialSourceDir()
