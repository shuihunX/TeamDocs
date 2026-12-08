<!-- 文档资料原件预览：能在浏览器里打开的直接看，其余提供下载 -->
<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue"
import { useData, useRoute } from "vitepress"

const props = defineProps({
  src: { type: String, required: true },
})

const DOWNLOAD_HINT = {
  doc: "旧版 Word 文件，浏览器里打不开，请下载后查看。",
  ppt: "旧版 PowerPoint 文件，浏览器里打不开，请下载后查看。",
  xmind: "思维导图请下载后用 XMind 打开。",
  rp: "Axure 源文件请下载后用 Axure 打开。",
  cpt: "帆软模板请下载后用帆软打开。",
  rar: "压缩包请下载后解压查看。",
  "7z": "压缩包请下载后解压查看。",
  zip: "压缩包请下载后解压查看。",
}

const ROW_LIMIT = 2000

const { site } = useData()
const route = useRoute()
const loading = ref(false)
const error = ref("")
const text = ref("")
const sheets = ref([])
const sheetIndex = ref(0)
const bodyEl = ref(null)
let token = 0
let pptxPreviewer = null

const fileName = computed(() => decodeURIComponent((props.src || "").split("/").pop() || ""))
const ext = computed(() => {
  const name = fileName.value
  const index = name.lastIndexOf(".")
  if (index <= 0) return ""
  return name.slice(index + 1).toLowerCase()
})
const fileUrl = computed(() => {
  const base = (site.value.base || "/").replace(/\/?$/, "/")
  const src = props.src.startsWith("/") ? props.src.slice(1) : props.src
  return base + src
})
const pageUrl = computed(() => {
  const base = (site.value.base || "/").replace(/\/?$/, "/")
  return base + (route.path || "/").replace(/^\//, "")
})
const kind = computed(() => {
  if (["png", "jpg", "jpeg", "gif", "webp", "bmp", "svg", "ico"].includes(ext.value)) return "image"
  if (ext.value === "pdf") return "pdf"
  if (ext.value === "html" || ext.value === "htm") return "html"
  if (ext.value === "txt") return "text"
  if (ext.value === "docx") return "docx"
  if (["xlsx", "xlsm", "xls"].includes(ext.value)) return "sheet"
  if (ext.value === "pptx") return "pptx"
  return "download"
})
const hint = computed(() => {
  if (error.value) return ""
  if (ext.value === "xlsm") return "只显示表格里的内容，宏不会执行。"
  if (kind.value === "download") return DOWNLOAD_HINT[ext.value] || "这个文件请下载后查看。"
  return ""
})
const currentSheet = computed(() => sheets.value[sheetIndex.value] || null)
// 浏览器自己能看的才直接打开原件。Word、表格、幻灯片打开原件会变成下载，改开预览页
const opensRaw = computed(() => ["image", "pdf", "html", "text"].includes(kind.value))
const canOpen = computed(() => !["sheet", "download", "docx"].includes(kind.value))
const openUrl = computed(() => (opensRaw.value ? fileUrl.value : `${pageUrl.value}?bare=1`))
const downloadUrl = computed(() => `${fileUrl.value}?download=1`)

function syncBare() {
  const bare = new URL(location.href).searchParams.get("bare") === "1"
  document.documentElement.classList.toggle("file_open", bare)
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
}

function tableHtml(rows) {
  return `<table>${rows
    .map((row) => {
      const cells = (row || []).map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")
      return `<tr>${cells}</tr>`
    })
    .join("")}</table>`
}

async function fetchBuffer() {
  const res = await fetch(fileUrl.value)
  if (!res.ok) throw new Error(String(res.status))
  return res.arrayBuffer()
}

function clearPptx() {
  pptxPreviewer?.destroy?.()
  pptxPreviewer = null
}

async function renderDocx() {
  const { renderAsync } = await import("docx-preview")
  const buf = await fetchBuffer()
  if (!bodyEl.value) return
  bodyEl.value.innerHTML = ""
  await renderAsync(buf, bodyEl.value, bodyEl.value)
}

async function renderSheet() {
  const XLSX = await import("xlsx")
  const buf = await fetchBuffer()
  const book = XLSX.read(buf, { type: "array" })
  sheets.value = book.SheetNames.map((name) => {
    const rows = XLSX.utils.sheet_to_json(book.Sheets[name], { header: 1, raw: false, defval: "" })
    const truncated = rows.length > ROW_LIMIT
    return {
      name,
      html: tableHtml(rows.slice(0, ROW_LIMIT)),
      truncated,
      isEmpty: rows.length === 0,
    }
  })
  sheetIndex.value = 0
  if (!sheets.value.length) throw new Error("empty")
}

async function renderPptx() {
  const { init } = await import("pptx-preview")
  const buf = await fetchBuffer()
  if (!bodyEl.value) return
  clearPptx()
  bodyEl.value.innerHTML = ""
  const width = bodyEl.value.clientWidth || 960
  pptxPreviewer = init(bodyEl.value, {
    width,
    height: Math.round(width * 9 / 16),
    mode: "slide",
  })
  await pptxPreviewer.preview(buf)
}

async function renderText() {
  const res = await fetch(fileUrl.value)
  if (!res.ok) throw new Error(String(res.status))
  text.value = await res.text()
}

async function open() {
  const current = ++token
  error.value = ""
  text.value = ""
  sheets.value = []
  sheetIndex.value = 0
  clearPptx()
  const currentKind = kind.value
  if (!["text", "docx", "sheet", "pptx"].includes(currentKind)) {
    loading.value = false
    return
  }
  loading.value = true
  await nextTick()
  try {
    if (currentKind === "text") await renderText()
    else if (currentKind === "docx") await renderDocx()
    else if (currentKind === "sheet") await renderSheet()
    else await renderPptx()
  } catch {
    if (current !== token) return
    error.value = "打不开这个文件，请下载后查看。"
  } finally {
    if (current === token) loading.value = false
  }
}

onMounted(() => {
  syncBare()
  open()
})
watch(() => props.src, open)
watch(() => route.path, syncBare)
onBeforeUnmount(() => {
  token += 1
  clearPptx()
  document.documentElement.classList.remove("file_open")
})
</script>

<template>
  <div class="file_preview">
    <p class="file_preview_toolbar">
      <a v-if="canOpen" :href="openUrl" target="_blank" rel="noreferrer">新窗口打开</a>
      <a :href="downloadUrl" :download="fileName">下载</a>
    </p>
    <p v-if="loading" class="file_preview_hint">正在打开…</p>
    <p v-if="hint" class="file_preview_hint">{{ hint }}</p>
    <p v-if="error" class="file_preview_hint">{{ error }}</p>
    <img v-if="kind === 'image'" class="file_preview_image" :src="fileUrl" :alt="fileName" />
    <iframe v-else-if="kind === 'pdf' || kind === 'html'" class="file_preview_frame" :src="fileUrl" :title="fileName" />
    <pre v-else-if="kind === 'text' && text" class="file_preview_text">{{ text }}</pre>
    <div v-else-if="kind === 'sheet' && currentSheet" class="file_preview_table">
      <div v-if="sheets.length > 1" class="file_preview_tabs">
        <button
          v-for="(sheet, index) in sheets"
          :key="`${sheet.name}-${index}`"
          type="button"
          :class="{ is_active: index === sheetIndex }"
          @click="sheetIndex = index">
          {{ sheet.name }}
        </button>
      </div>
      <p v-if="currentSheet.isEmpty" class="file_preview_hint">这个工作表是空的。</p>
      <div v-else class="file_preview_sheet" v-html="currentSheet.html"></div>
      <p v-if="currentSheet.truncated" class="file_preview_hint">只显示前 {{ ROW_LIMIT }} 行。</p>
    </div>
    <div v-else-if="kind === 'docx' || kind === 'pptx'" ref="bodyEl" class="file_preview_body"></div>
  </div>
</template>

<style scoped>
.file_preview_toolbar {
  margin-top: 0;
}

.file_preview_toolbar a {
  margin-right: 16px;
}

.file_preview_hint {
  color: var(--vp-c-text-2);
}

.file_preview_frame {
  width: 100%;
  height: calc(100vh - 220px);
  min-height: 640px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: #fff;
}

.file_preview_image {
  max-width: 100%;
  height: auto;
}

.file_preview_text {
  overflow: auto;
  max-height: calc(100vh - 220px);
  white-space: pre-wrap;
  word-break: break-word;
}

.file_preview_tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 12px;
}

.file_preview_tabs button {
  padding: 4px 10px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 13px;
  line-height: 1.4;
  cursor: pointer;
}

.file_preview_tabs button.is_active {
  color: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
}

.file_preview_sheet {
  overflow: auto;
  max-height: calc(100vh - 260px);
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
}

.file_preview_sheet :deep(table) {
  border-collapse: collapse;
  font-size: 13px;
  line-height: 1.5;
}

.file_preview_sheet :deep(td) {
  border: 1px solid var(--vp-c-divider);
  padding: 4px 8px;
  white-space: nowrap;
}

.file_preview_body {
  overflow: auto;
  min-height: 240px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: #fff;
}
</style>
