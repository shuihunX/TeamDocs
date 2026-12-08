<!-- 文档词云：词语后标出现次数，点击后弹出文档列表 -->
<script setup>
import { useData, useRouter, withBase } from "vitepress"
import { onBeforeUnmount, onMounted, ref, watch } from "vue"
import wordGroups from "virtual:wordcloud"

const props = defineProps(["group", "title"])

const FONT = '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif'
const router = useRouter()
const { isDark } = useData()
const stage = ref(null)
const canvas = ref(null)
const pickedWord = ref(null)
const pageTitle = props.title || "词云"
const pageDesc = props.group === "material"
  ? "字号越大，出现得越多。括号内是出现次数，点击词语后选择文档打开。"
  : "字号越大，出现得越多。括号内是出现次数，点击词语后选择文档，打开后会在正文里标出这个词。"
const groupWords = wordGroups?.[props.group]
const words = Array.isArray(groupWords) ? groupWords : []

let placed = []
let hoverText = ""
let resizeObserver = null
let drawFrame = 0
let viewWidth = 0
let viewHeight = 0

/** ========================================布局与绘制======================================== */
function palette() {
  const style = getComputedStyle(document.documentElement)
  const pick = (name, fallback) => style.getPropertyValue(name).trim() || fallback
  const colors = [
    pick("--vp-c-brand-1", "#3451b2"),
    pick("--vp-c-brand-2", "#3a5ccc"),
    pick("--vp-c-green-1", "#18794e"),
    pick("--vp-c-yellow-1", "#915930"),
    pick("--vp-c-red-1", "#b8272c"),
    pick("--vp-c-indigo-1", "#3451b2"),
  ]
  return colors.filter((color, index) => color && colors.indexOf(color) === index)
}

function colorOf(text, colors) {
  let hash = 0
  for (const char of text) hash = (hash * 33 + char.codePointAt(0)) >>> 0
  return colors[hash % colors.length]
}

function overlaps(list, x, y, width, height, pad) {
  for (const item of list) {
    const hitX = x < item.x + item.w + pad && x + width + pad > item.x
    const hitY = y < item.y + item.h + pad && y + height + pad > item.y
    if (hitX && hitY) return true
  }
  return false
}

function labelBox(ctx, word, fontSize) {
  ctx.font = `600 ${fontSize}px ${FONT}`
  const wordW = ctx.measureText(word.text).width
  const countSize = Math.max(11, Math.round(fontSize * 0.58))
  ctx.font = `600 ${countSize}px ${FONT}`
  const countText = `(${word.count})`
  return {
    wordW,
    countSize,
    countText,
    boxW: wordW + ctx.measureText(countText).width,
    boxH: fontSize,
  }
}

function layoutWords(ctx, width, height) {
  const list = []
  if (!words.length || width < 40 || height < 40) return list
  // 括号里是出现次数，字号按次数，不按统计权重
  const ordered = [...words].sort((a, b) => (b.count || 0) - (a.count || 0) || b.weight - a.weight)
  const maxCount = ordered[0].count || 1
  const minCount = ordered[ordered.length - 1].count || 0
  const span = maxCount - minCount || 1
  const maxSize = Math.max(26, Math.min(64, width / 14))
  const minSize = Math.max(13, Math.round(maxSize * 0.28))
  const colors = palette()

  for (const word of ordered) {
    const ratio = Math.sqrt(((word.count || 0) - minCount) / span)
    const fontSize = Math.round(minSize + (maxSize - minSize) * ratio)
    const box = labelBox(ctx, word, fontSize)
    const cx = width / 2
    const cy = height / 2
    for (let step = 0; step < 720; step++) {
      const angle = step * 0.38
      const radius = 1.5 * step
      const x = cx + Math.cos(angle) * radius - box.boxW / 2
      const y = cy + Math.sin(angle) * radius - box.boxH / 2
      if (x < 10 || y < 10 || x + box.boxW > width - 10 || y + box.boxH > height - 10) continue
      if (overlaps(list, x, y, box.boxW, box.boxH, 5)) continue
      list.push({
        ...word,
        ...box,
        x,
        y,
        w: box.boxW,
        h: box.boxH,
        fontSize,
        color: colorOf(word.text, colors),
      })
      break
    }
  }
  return list
}

function roundRect(ctx, x, y, width, height, radius) {
  ctx.beginPath()
  ctx.moveTo(x + radius, y)
  ctx.arcTo(x + width, y, x + width, y + height, radius)
  ctx.arcTo(x + width, y + height, x, y + height, radius)
  ctx.arcTo(x, y + height, x, y, radius)
  ctx.arcTo(x, y, x + width, y, radius)
  ctx.closePath()
}

function paint() {
  const el = canvas.value
  if (!el || !viewWidth || !viewHeight) return
  const dpr = window.devicePixelRatio || 1
  const ctx = el.getContext("2d")
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, viewWidth, viewHeight)
  const style = getComputedStyle(document.documentElement)
  const hoverBg = style.getPropertyValue("--vp-c-brand-soft").trim() || "rgba(52, 81, 178, 0.12)"
  for (const item of placed) {
    if (item.text === hoverText) {
      ctx.fillStyle = hoverBg
      roundRect(ctx, item.x - 6, item.y - 2, item.w + 12, item.h + 8, 6)
      ctx.fill()
    }
    ctx.fillStyle = item.color
    ctx.textBaseline = "top"
    ctx.font = `600 ${item.fontSize}px ${FONT}`
    ctx.fillText(item.text, item.x, item.y)
    ctx.font = `600 ${item.countSize}px ${FONT}`
    ctx.fillText(item.countText, item.x + item.wordW, item.y + item.fontSize - item.countSize)
  }
}

function draw(force) {
  const el = canvas.value
  const box = stage.value
  if (!el || !box) return
  const width = box.clientWidth
  const height = box.clientHeight
  const dpr = window.devicePixelRatio || 1
  const pixelWidth = Math.max(1, Math.floor(width * dpr))
  const pixelHeight = Math.max(1, Math.floor(height * dpr))
  const sizeChanged = width !== viewWidth || height !== viewHeight || el.width !== pixelWidth || el.height !== pixelHeight
  if (!force && !sizeChanged) return
  viewWidth = width
  viewHeight = height
  el.width = pixelWidth
  el.height = pixelHeight
  const ctx = el.getContext("2d")
  placed = layoutWords(ctx, viewWidth, viewHeight)
  paint()
}

function scheduleDraw() {
  cancelAnimationFrame(drawFrame)
  drawFrame = requestAnimationFrame(() => draw())
}

/** ========================================点击弹窗======================================== */
function hitWord(event) {
  const el = canvas.value
  if (!el || !viewWidth || !viewHeight) return
  const rect = el.getBoundingClientRect()
  if (!rect.width || !rect.height) return
  const x = (event.clientX - rect.left) * (viewWidth / rect.width)
  const y = (event.clientY - rect.top) * (viewHeight / rect.height)
  return placed.find((item) => x >= item.x && x <= item.x + item.w && y >= item.y && y <= item.y + item.h)
}

function openDialog(word) {
  pickedWord.value = word
  if (hoverText !== word.text) {
    hoverText = word.text
    paint()
  }
}

function closeDialog() {
  if (!pickedWord.value && !hoverText) return
  pickedWord.value = null
  hoverText = ""
  paint()
}

function onMove(event) {
  canvas.value.style.cursor = hitWord(event) ? "pointer" : "default"
}

function onClick(event) {
  const word = hitWord(event)
  if (word) openDialog(word)
}

function onKeydown(event) {
  if (event.key === "Escape") closeDialog()
}

function docHref(doc) {
  const href = withBase(doc.link)
  const word = pickedWord.value?.text || ""
  if (!word) return href
  const hashIndex = href.indexOf("#")
  const hash = hashIndex >= 0 ? href.slice(hashIndex) : ""
  const path = hashIndex >= 0 ? href.slice(0, hashIndex) : href
  const joiner = path.includes("?") ? "&" : "?"
  return `${path}${joiner}mark=${encodeURIComponent(word)}${hash}`
}

function openDoc(event) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
  event.preventDefault()
  const href = event.currentTarget.getAttribute("href")
  if (href) router.go(href)
}

onMounted(() => {
  resizeObserver = new ResizeObserver(() => scheduleDraw())
  if (stage.value) resizeObserver.observe(stage.value)
  draw()
  window.addEventListener("keydown", onKeydown)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(drawFrame)
  resizeObserver?.disconnect()
  window.removeEventListener("keydown", onKeydown)
})

watch(isDark, () => draw(true))
</script>

<template>
  <div class="word_cloud_page">
    <!-- 标题 -->
    <header class="word_cloud_header">
      <h1 class="word_cloud_title">{{ pageTitle }}</h1>
      <p class="word_cloud_desc">{{ pageDesc }}</p>
    </header>

    <!-- 画布 -->
    <div ref="stage" class="word_cloud_stage">
      <canvas ref="canvas" aria-label="文档词云" @mousemove="onMove" @click="onClick" />
      <p v-if="!words.length" class="word_cloud_empty">暂时没有可展示的词语</p>
    </div>

    <!-- 文档列表弹窗 -->
    <div v-if="pickedWord" class="word_cloud_mask" @click.self="closeDialog">
      <div class="word_cloud_dialog" role="dialog" aria-modal="true" :aria-label="pickedWord.text">
        <div class="word_cloud_dialog_head">
          <h2 class="word_cloud_dialog_title">{{ pickedWord.text }}({{ pickedWord.count }})</h2>
          <button type="button" class="word_cloud_dialog_close" @click="closeDialog">关闭</button>
        </div>
        <div class="word_cloud_dialog_list">
          <a
            v-for="doc in pickedWord.docs"
            :key="doc.link"
            class="word_cloud_doc"
            :href="docHref(doc)"
            @click="openDoc"
          >
            <span class="word_cloud_doc_name">{{ doc.where }}</span>
            <span class="word_cloud_doc_count">({{ doc.count }})</span>
          </a>
        </div>
      </div>
    </div>

    <!-- 无画布时仍可点进文档 -->
    <ul class="word_cloud_links">
      <li v-for="word in words" :key="word.text">
        <span>{{ word.text }}({{ word.count }})</span>
        <a v-for="doc in word.docs" :key="doc.link" :href="`${withBase(doc.link)}?mark=${encodeURIComponent(word.text)}`">{{ doc.where }}</a>
      </li>
    </ul>
  </div>
</template>

<style scoped>
/* 词云页 */
.word_cloud_page {
  position: relative;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  max-width: none;
  height: calc(100vh - var(--vp-nav-height) - 24px);
  margin: 0;
  padding: 0;
}

.word_cloud_header {
  flex: none;
  margin-bottom: 12px;
}

.word_cloud_page .word_cloud_title {
  margin: 0 0 6px;
  padding: 0;
  border: none;
  font-size: 32px;
  line-height: 1.35;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.word_cloud_desc {
  margin: 0;
  color: var(--vp-c-text-2);
  font-size: 15px;
  line-height: 1.7;
}

.word_cloud_stage {
  position: relative;
  flex: 1 1 auto;
  min-height: 0;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  overflow: hidden;
}

.word_cloud_stage canvas {
  display: block;
  width: 100%;
  height: 100%;
}

/* 文档列表弹窗 */
.word_cloud_mask {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: var(--vp-backdrop-bg-color);
}

.word_cloud_dialog {
  display: flex;
  flex-direction: column;
  width: min(520px, 100%);
  max-height: min(70vh, 640px);
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg);
  box-shadow: var(--vp-shadow-3);
}

.word_cloud_dialog_head {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  border-bottom: 1px solid var(--vp-c-divider);
}

.word_cloud_page .word_cloud_dialog_title {
  flex: 1;
  min-width: 0;
  margin: 0;
  padding: 0;
  border: none;
  color: var(--vp-c-text-1);
  font-size: 18px;
  font-weight: 600;
  line-height: 1.4;
}

.word_cloud_dialog_close {
  flex: none;
  border: none;
  background: transparent;
  color: var(--vp-c-text-2);
  font-size: 14px;
  line-height: 1.4;
  cursor: pointer;
}

.word_cloud_dialog_close:hover {
  color: var(--vp-c-brand-1);
}

.word_cloud_dialog_list {
  overflow: auto;
  padding: 6px 0;
}

.word_cloud_doc {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 7px 14px;
  color: var(--vp-c-text-1);
  font-size: 13px;
  line-height: 1.5;
  text-decoration: none;
}

.word_cloud_doc:hover {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.word_cloud_doc_name {
  flex: 1;
  min-width: 0;
}

.word_cloud_doc_count {
  flex: none;
  color: var(--vp-c-text-2);
}

.word_cloud_empty {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0;
  color: var(--vp-c-text-2);
}

.word_cloud_links {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  pointer-events: none;
}
</style>
