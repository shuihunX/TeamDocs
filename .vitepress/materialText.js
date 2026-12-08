// 抽出 Word、Excel、PowerPoint、PDF 正文，写进预览页后供站内搜索和 AI 搜索使用
import { execFileSync } from "node:child_process"
import fs from "node:fs"
import path from "node:path"
import { createRequire } from "node:module"
import { pathToFileURL } from "node:url"
const require = createRequire(import.meta.url)
let pdfjs = null

async function loadPdfjs() {
  if (pdfjs) return pdfjs
  const warn = console.warn
  console.warn = () => {}
  try {
    pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs")
    const worker = require.resolve("pdfjs-dist/legacy/build/pdf.worker.mjs")
    pdfjs.GlobalWorkerOptions.workerSrc = pathToFileURL(worker).href
    return pdfjs
  } finally {
    console.warn = warn
  }
}

const TEXT_LIMIT = 40000
const BODY_LIMIT = 80 * 1024 * 1024
// 幻灯片体积多在图片上，正文只抽 zip 里的文本
const ZIP_LIMIT = 512 * 1024 * 1024
const PDF_PAGE_LIMIT = 40
const SEARCH_EXT = new Set(["doc", "docx", "xls", "xlsx", "xlsm", "pdf", "pptx"])
let xlsxLib = null

function extOf(file) {
  return path.extname(file).slice(1).toLowerCase()
}

export function hasSearchBody(name) {
  return SEARCH_EXT.has(extOf(name))
}

function clipText(text, limit = TEXT_LIMIT) {
  const value = String(text || "")
    .replace(/\u0000/g, "")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
  if (value.length <= limit) return value
  return value.slice(0, limit)
}

function readZipEntry(file, entry) {
  try {
    return execFileSync("unzip", ["-p", file, entry], { encoding: "utf8", maxBuffer: BODY_LIMIT })
  } catch {
    return ""
  }
}

function xmlText(xml) {
  return String(xml || "")
    .replace(/<w:tab\/>/g, " ")
    .replace(/<w:br\/>/g, "\n")
    .replace(/<a:tab\/>/g, " ")
    .replace(/<a:br\/>/g, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&(?:quot|apos|amp|lt|gt|nbsp);/gi, " ")
}

function pptxText(file) {
  let list = ""
  try {
    list = execFileSync("unzip", ["-Z1", file], { encoding: "utf8", maxBuffer: 8 * 1024 * 1024 })
  } catch {
    return ""
  }
  const names = list
    .split("\n")
    .map((name) => name.trim())
    .filter((name) => /^ppt\/slides\/slide\d+\.xml$/.test(name))
  names.sort((a, b) => Number(a.match(/slide(\d+)\.xml$/)[1]) - Number(b.match(/slide(\d+)\.xml$/)[1]))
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
        const line = row.map((cell) => String(cell || "").trim()).filter(Boolean).join(" ")
        if (line) parts.push(line)
      }
    }
    return parts.join("\n")
  } catch {
    return ""
  }
}

function docText(file) {
  try {
    return execFileSync("textutil", ["-convert", "txt", "-stdout", file], {
      encoding: "utf8",
      maxBuffer: BODY_LIMIT,
      stdio: ["ignore", "pipe", "ignore"],
    })
  } catch {
    return ""
  }
}

async function pdfText(file) {
  const warn = console.warn
  console.warn = () => {}
  try {
    const { getDocument } = await loadPdfjs()
    const data = new Uint8Array(fs.readFileSync(file))
    const doc = await getDocument({ data, verbosity: 0, isEvalSupported: false, disableFontFace: true }).promise
    const parts = []
    let size = 0
    const pages = Math.min(doc.numPages, PDF_PAGE_LIMIT)
    for (let i = 1; i <= pages; i++) {
      const page = await doc.getPage(i)
      const content = await page.getTextContent()
      const line = content.items.map((item) => item.str || "").join(" ")
      if (line.trim()) parts.push(line)
      size += line.length
      if (size >= TEXT_LIMIT) break
    }
    return parts.join("\n")
  } catch {
    return ""
  } finally {
    console.warn = warn
  }
}

function fileSize(file) {
  try {
    return fs.statSync(file).size
  } catch {
    return 0
  }
}

// 预览页不比原件旧时，启动不必再抽一遍正文
export function previewPageIsCurrent(sourceAbs, dest) {
  try {
    const src = fs.statSync(sourceAbs)
    const out = fs.statSync(dest)
    return out.isFile() && out.mtimeMs >= src.mtimeMs
  } catch {
    return false
  }
}

export async function readSearchText(file, limit = TEXT_LIMIT) {
  const size = fileSize(file)
  if (!size) return ""
  const ext = extOf(file)
  const fromZip = ext === "docx" || ext === "pptx"
  if (size > (fromZip ? ZIP_LIMIT : BODY_LIMIT)) return ""
  try {
    if (ext === "docx") return clipText(xmlText(readZipEntry(file, "word/document.xml")), limit)
    if (ext === "pptx") return clipText(pptxText(file), limit)
    if (ext === "doc") return clipText(docText(file), limit)
    if (ext === "xlsx" || ext === "xls" || ext === "xlsm") return clipText(sheetText(file), limit)
    if (ext === "pdf") return clipText(await pdfText(file), limit)
  } catch {
    return ""
  }
  return ""
}
