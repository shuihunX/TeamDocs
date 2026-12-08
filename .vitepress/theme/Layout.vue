<!-- 自定义布局：更新日期显示在标题下；侧边栏和页面导航可拖动调整宽度 -->
<script setup>
import DefaultTheme, { useSidebar } from "vitepress/theme"
import { onContentUpdated, useData, useRoute, useRouter } from "vitepress"
import { MATERIAL_GROUP, MATERIAL_NAME } from "../constants.js"
import { setSidebarClickHandler } from "./sidebarClick.js"
import AiSearch from "./AiSearch.vue"
import { openDocTab } from "./openDocTab.js"
import { ref, onMounted, onBeforeUnmount, watch, nextTick } from "vue"

const { theme, page, lang, frontmatter, site } = useData()
const { hasSidebar } = useSidebar()
const route = useRoute()
const router = useRouter()
const datetime = ref("")
let insertedEl = null
let projectHomeEl = null

function formatLastUpdated(ts) {
  if (!ts) return ""
  return new Intl.DateTimeFormat(
    theme.value.lastUpdated?.formatOptions?.forceLocale ? lang.value : undefined,
    theme.value.lastUpdated?.formatOptions ?? {
      dateStyle: "long",
    },
  ).format(new Date(ts))
}

/** 开发态实时读 Git，避免提交后必须重启 dev 才出现更新日期 */
async function resolveLastUpdatedTs() {
  if (import.meta.env.DEV && page.value.relativePath) {
    try {
      const res = await fetch(`/__last_updated?path=${encodeURIComponent(page.value.relativePath)}`, {
        cache: "no-store",
      })
      if (res.ok) {
        const data = await res.json()
        if (data.lastUpdated) return data.lastUpdated
      }
    } catch {
      // 回退到页面内置 lastUpdated
    }
  }
  return page.value.lastUpdated || 0
}

function clearInserted() {
  insertedEl?.remove()
  insertedEl = null
}

function clearProjectHome() {
  projectHomeEl?.remove()
  projectHomeEl = null
}

function projectHomeFrom(rel) {
  const matched = String(rel || "")
    .replaceAll("\\", "/")
    .match(/^项目资料\/各项目仓库\/([^/]+)\/(.+)$/)
  if (!matched) return null
  const name = matched[1]
  const rest = matched[2].replace(/\/+$/, "")
  if (rest === "index.md" || rest === "index") return null
  const base = (site.value.base || "/").replace(/\/?$/, "/")
  return {
    name,
    href: `${base}项目资料/${encodeURIComponent("各项目仓库")}/${encodeURIComponent(name)}/`,
  }
}

function materialFileHomeFrom(rel) {
  const normalized = String(rel || "").replaceAll("\\", "/")
  const prefix = `${MATERIAL_GROUP}/${MATERIAL_NAME}/`
  if (!normalized.startsWith(prefix)) return null
  let rest = normalized.slice(prefix.length)
  const isFile = rest.endsWith(".source.md")
  if (isFile) rest = rest.slice(0, -".source.md".length)
  else if (rest.endsWith("/index.md")) rest = rest.slice(0, -"/index.md".length)
  else return null
  const parts = rest.split("/").filter(Boolean)
  if (!parts.length) return null
  const base = (site.value.base || "/").replace(/\/?$/, "/")
  const root = `${base}${encodeURIComponent(MATERIAL_GROUP)}/${encodeURIComponent(MATERIAL_NAME)}/`
  // 资料根目录上的文件，回到资料首页
  if (parts.length === 1 && isFile) return { name: MATERIAL_NAME, href: root }
  // 已经在第一层文件夹，不再显示返回
  if (parts.length === 1) return null
  const top = parts[0]
  return { name: top, href: `${root}${encodeURIComponent(top)}/` }
}

function placeProjectHome() {
  clearProjectHome()
  if (frontmatter.value.layout === "home") return
  const rel = page.value.relativePath || ""
  const home = projectHomeFrom(rel) || materialFileHomeFrom(rel)
  if (!home) return
  const h1 = document.querySelector(".VPDoc .vp-doc h1")
  if (!h1) return
  const el = document.createElement("p")
  el.className = "doc_project_home"
  const link = document.createElement("a")
  link.href = home.href
  link.textContent = `返回 ${home.name}`
  el.appendChild(link)
  h1.insertAdjacentElement("beforebegin", el)
  projectHomeEl = el
}

async function placeLastUpdated() {
  await nextTick()
  placeProjectHome()
  clearInserted()
  if (frontmatter.value.layout === "home") return

  const ts = await resolveLastUpdatedTs()
  datetime.value = formatLastUpdated(ts)
  if (!datetime.value) return

  const h1 = document.querySelector(".VPDoc .vp-doc h1")
  if (!h1) return

  const el = document.createElement("blockquote")
  el.className = "doc_last_updated"
  const p = document.createElement("p")
  const rel = page.value.relativePath || route.path || ""
  const label = rel.includes("前端仓库文档") ? "文档同步日期" : theme.value.lastUpdated?.text || "更新日期"
  p.textContent = `${label}：${datetime.value}`
  el.appendChild(p)
  h1.insertAdjacentElement("afterend", el)
  insertedEl = el
}

watch(
  () => [route.path, page.value.relativePath, page.value.lastUpdated],
  () => {
    placeLastUpdated()
    nextTick(updateBackTop)
  },
  { flush: "post" },
)

onMounted(() => {
  placeLastUpdated()
  updateBackTop()
  window.addEventListener("scroll", updateBackTop, { passive: true })
  window.addEventListener("focus", placeLastUpdated)
  applySidebarWidth(readSavedSidebarWidth())
  applyAsideWidth(readSavedAsideWidth())
  updateCanResize()
  window.addEventListener("resize", updateCanResize)
  bindSidebarAccordion()
  revealActiveSidebarItem()
  watchSidebarScrollbar()
  setupOutlineCollapse()
  document.addEventListener("click", onSearchResultClick, true)
  document.addEventListener("keydown", onSearchResultKeydown, true)
})
onContentUpdated(() =>
  nextTick(() => {
    setupOutlineCollapse()
    applyMarkQuery()
    if (pendingQuery) scheduleHighlight()
  }),
)
onBeforeUnmount(() => {
  clearInserted()
  clearProjectHome()
  window.removeEventListener("scroll", updateBackTop)
  window.removeEventListener("focus", placeLastUpdated)
  window.removeEventListener("resize", updateCanResize)
  stopResize?.()
  stopAsideResize?.()
  sidebarResizeObserver?.disconnect()
  sidebarEl?.removeEventListener("click", onSidebarFolderClick, true)
  outlineObserver?.disconnect()
  document.removeEventListener("click", onSearchResultClick, true)
  document.removeEventListener("keydown", onSearchResultKeydown, true)
  clearSearchHighlight()
})

/** ========================================返回顶部======================================== */
const showBackTop = ref(false)

function updateBackTop() {
  showBackTop.value = window.scrollY > 240
}

function backToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" })
}

/** ========================================侧边栏拖动改宽度======================================== */
const SIDEBAR_WIDTH_KEY = "teamdocs-sidebar-width"
const SIDEBAR_MAX_WIDTH = 520
const SIDEBAR_DEFAULT_WIDTH = 240
// 放下「202510-智能建造平台」：文字约 150px，加上缩进、箭头、内边距和滚动条
const SIDEBAR_MIN_WIDTH = 220

const canResize = ref(false)
const isResizing = ref(false)
const sidebarHasScrollbar = ref(false)
let stopResize = null
let sidebarResizeObserver = null

function clampSidebarWidth(width) {
  const maxWidth = Math.min(SIDEBAR_MAX_WIDTH, window.innerWidth - 420)
  return Math.round(Math.min(Math.max(width, SIDEBAR_MIN_WIDTH), Math.max(maxWidth, SIDEBAR_MIN_WIDTH)))
}

function readSavedSidebarWidth() {
  const saved = Number(localStorage.getItem(SIDEBAR_WIDTH_KEY))
  if (!saved) return SIDEBAR_DEFAULT_WIDTH
  return clampSidebarWidth(saved)
}

function applySidebarWidth(width) {
  document.documentElement.style.setProperty("--vp-sidebar-width", `${width}px`)
}

function readCurrentSidebarWidth() {
  const raw = getComputedStyle(document.documentElement).getPropertyValue("--vp-sidebar-width")
  const width = parseFloat(raw)
  if (!width) return SIDEBAR_DEFAULT_WIDTH
  return width
}

function updateCanResize() {
  canResize.value = window.innerWidth >= 960 && !!document.querySelector(".VPContent.has-sidebar")
  canResizeAside.value = window.innerWidth >= 1280 && !!document.querySelector(".VPDoc.has-aside .aside")
}

function syncSidebarScrollbar() {
  const sidebar = document.querySelector(".VPSidebar")
  if (!sidebar) {
    sidebarHasScrollbar.value = false
    return
  }
  sidebarHasScrollbar.value = sidebar.scrollHeight > sidebar.clientHeight + 1
}

function watchSidebarScrollbar() {
  sidebarResizeObserver?.disconnect()
  sidebarResizeObserver = null
  const sidebar = document.querySelector(".VPSidebar")
  syncSidebarScrollbar()
  if (!sidebar || typeof ResizeObserver === "undefined") return
  sidebarResizeObserver = new ResizeObserver(() => syncSidebarScrollbar())
  sidebarResizeObserver.observe(sidebar)
  const nav = sidebar.querySelector(".nav")
  if (nav) sidebarResizeObserver.observe(nav)
}

function onResizeStart(event) {
  if (!canResize.value) return
  event.preventDefault()
  isResizing.value = true
  const handle = event.currentTarget
  const startX = event.clientX
  const startWidth = readCurrentSidebarWidth()
  handle.setPointerCapture(event.pointerId)
  document.body.classList.add("sidebar_resizing")

  function onMove(moveEvent) {
    applySidebarWidth(clampSidebarWidth(startWidth + moveEvent.clientX - startX))
  }

  function onUp(upEvent) {
    const width = clampSidebarWidth(startWidth + upEvent.clientX - startX)
    applySidebarWidth(width)
    localStorage.setItem(SIDEBAR_WIDTH_KEY, String(width))
    isResizing.value = false
    document.body.classList.remove("sidebar_resizing")
    handle.removeEventListener("pointermove", onMove)
    handle.removeEventListener("pointerup", onUp)
    handle.removeEventListener("pointercancel", onUp)
    stopResize = null
  }

  stopResize = () => onUp(event)
  handle.addEventListener("pointermove", onMove)
  handle.addEventListener("pointerup", onUp)
  handle.addEventListener("pointercancel", onUp)
}

/** ========================================页面导航拖动改宽度======================================== */
const ASIDE_WIDTH_KEY = "teamdocs-aside-width"
const ASIDE_MAX_WIDTH = 480
const ASIDE_DEFAULT_WIDTH = 280
const ASIDE_MIN_WIDTH = 200

const canResizeAside = ref(false)
const isResizingAside = ref(false)
let stopAsideResize = null

function clampAsideWidth(width) {
  const sidebarWidth = readCurrentSidebarWidth()
  const maxByViewport = window.innerWidth - sidebarWidth - 520
  const maxWidth = Math.min(ASIDE_MAX_WIDTH, Math.max(ASIDE_MIN_WIDTH, maxByViewport))
  return Math.round(Math.min(Math.max(width, ASIDE_MIN_WIDTH), maxWidth))
}

function readSavedAsideWidth() {
  const saved = Number(localStorage.getItem(ASIDE_WIDTH_KEY))
  if (!saved) return ASIDE_DEFAULT_WIDTH
  return clampAsideWidth(saved)
}

function applyAsideWidth(width) {
  document.documentElement.style.setProperty("--doc-aside-width", `${width}px`)
}

function readCurrentAsideWidth() {
  const raw = getComputedStyle(document.documentElement).getPropertyValue("--doc-aside-width")
  const width = parseFloat(raw)
  if (!width) return ASIDE_DEFAULT_WIDTH
  return width
}

function onAsideResizeStart(event) {
  if (!canResizeAside.value) return
  event.preventDefault()
  isResizingAside.value = true
  const handle = event.currentTarget
  const startX = event.clientX
  const startWidth = readCurrentAsideWidth()
  handle.setPointerCapture(event.pointerId)
  document.body.classList.add("aside_resizing")

  function onMove(moveEvent) {
    applyAsideWidth(clampAsideWidth(startWidth + startX - moveEvent.clientX))
  }

  function onUp(upEvent) {
    const width = clampAsideWidth(startWidth + startX - upEvent.clientX)
    applyAsideWidth(width)
    localStorage.setItem(ASIDE_WIDTH_KEY, String(width))
    isResizingAside.value = false
    document.body.classList.remove("aside_resizing")
    handle.removeEventListener("pointermove", onMove)
    handle.removeEventListener("pointerup", onUp)
    handle.removeEventListener("pointercancel", onUp)
    stopAsideResize = null
  }

  stopAsideResize = () => onUp(event)
  handle.addEventListener("pointermove", onMove)
  handle.addEventListener("pointerup", onUp)
  handle.addEventListener("pointercancel", onUp)
}

watch(
  () => route.path,
  () =>
    nextTick(() => {
      updateCanResize()
      bindSidebarAccordion()
      revealActiveSidebarItem()
      watchSidebarScrollbar()
      applyMarkQuery()
      if (pendingQuery) scheduleHighlight()
      else clearSearchHighlight()
    }),
)

/** ========================================同级目录只展开一个======================================== */
let sidebarEl = null
let isSyncingFolders = false
let pendingFolderToggle = null

function siblingFolders(itemEl) {
  const parent = itemEl.parentElement
  if (!parent) return []
  if (parent.classList.contains("group")) {
    const nav = parent.parentElement
    if (!nav) return []
    return [...nav.querySelectorAll(":scope > .group > .VPSidebarItem.collapsible")]
  }
  return [...parent.querySelectorAll(":scope > .VPSidebarItem.collapsible")]
}

function collapseFolder(itemEl) {
  itemEl.querySelector(":scope > .item > .caret")?.click()
}

function closeOtherFolders(itemEl) {
  const opened = siblingFolders(itemEl).filter((el) => el !== itemEl && !el.classList.contains("collapsed"))
  if (!opened.length) return
  isSyncingFolders = true
  opened.forEach(collapseFolder)
  isSyncingFolders = false
}

function openedFoldersIn(list) {
  const folders = list.classList.contains("nav")
    ? [...list.querySelectorAll(":scope > .group > .VPSidebarItem.collapsible")]
    : [...list.querySelectorAll(":scope > .VPSidebarItem.collapsible")]
  return folders.filter((el) => !el.classList.contains("collapsed"))
}

function scrollActiveSidebarItem() {
  const sidebar = document.querySelector(".VPSidebar")
  if (!sidebar) return
  const actives = [...sidebar.querySelectorAll(".VPSidebarItem.is-active > .item")]
  const active = actives[actives.length - 1]
  if (!active) return
  const sidebarRect = sidebar.getBoundingClientRect()
  const itemRect = active.getBoundingClientRect()
  const offset = itemRect.top - sidebarRect.top
  const visible = offset >= 0 && offset + itemRect.height <= sidebar.clientHeight
  if (visible) return
  sidebar.scrollTop = Math.max(0, sidebar.scrollTop + offset - (sidebar.clientHeight - itemRect.height) / 2)
}

function revealActiveSidebarItem() {
  nextTick(() => {
    collapseExtraFolders()
    applyPendingFolderToggle()
    nextTick(scrollActiveSidebarItem)
  })
}

function collapseExtraFolders() {
  const sidebar = document.querySelector(".VPSidebar")
  if (!sidebar) return
  const lists = [...sidebar.querySelectorAll(".items"), sidebar.querySelector(".nav")].filter(Boolean)
  isSyncingFolders = true
  lists.forEach((list) => {
    const opened = openedFoldersIn(list)
    if (opened.length <= 1) return
    const keep =
      opened.find((el) => el.classList.contains("has-active") || el.classList.contains("is-active")) || opened[0]
    opened.forEach((el) => {
      if (el !== keep) collapseFolder(el)
    })
  })
  isSyncingFolders = false
}

function materialFolderHref(itemEl) {
  const names = []
  let node = itemEl
  while (node && sidebarEl?.contains(node)) {
    const text = node.querySelector(":scope > .item .text")?.textContent?.trim()
    if (text) names.unshift(text)
    node = node.parentElement?.closest(".VPSidebarItem")
  }
  if (names[0] !== MATERIAL_NAME) return ""
  const parts = names.slice(1)
  if (!parts.length) return ""
  const encoded = parts.map((part) => encodeURIComponent(part)).join("/")
  const base = site.value.base || "/"
  return `${base}${MATERIAL_GROUP}/${MATERIAL_NAME}/${encoded}/`.replace(/([^:])\/{2,}/g, "$1/")
}

function sidebarPath(href) {
  try {
    return decodeURIComponent(new URL(href, location.origin).pathname).replace(/\/$/, "") || "/"
  } catch {
    return ""
  }
}

function isCurrentPage(href) {
  const current = decodeURIComponent(location.pathname).replace(/\/$/, "") || "/"
  return sidebarPath(href) === current
}

function findFolderByHref(href) {
  const target = sidebarPath(href)
  if (!target || !sidebarEl) return null
  const links = sidebarEl.querySelectorAll(".VPSidebarItem.collapsible > .item > a.link")
  for (const link of links) {
    if (sidebarPath(link.getAttribute("href") || "") === target) return link.closest(".VPSidebarItem")
  }
  return null
}

function toggleFolder(itemEl, collapse) {
  const isCollapsed = itemEl.classList.contains("collapsed")
  if (collapse !== isCollapsed) itemEl.querySelector(":scope > .item > .caret")?.click()
  if (collapse) return
  nextTick(() => {
    if (isSyncingFolders || !itemEl.isConnected || itemEl.classList.contains("collapsed")) return
    closeOtherFolders(itemEl)
  })
}

function applyPendingFolderToggle() {
  const pending = pendingFolderToggle
  if (!pending) return
  pendingFolderToggle = null
  if (!isCurrentPage(pending.href)) return
  const itemEl = pending.itemEl?.isConnected ? pending.itemEl : findFolderByHref(pending.href)
  if (!itemEl?.isConnected) return
  toggleFolder(itemEl, pending.collapse)
}

function onSidebarFolderClick(event) {
  if (isSyncingFolders) return
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  const itemEl = event.target.closest(".VPSidebarItem.collapsible")
  if (!itemEl || !sidebarEl?.contains(itemEl)) return
  const row = itemEl.querySelector(":scope > .item")
  if (!row?.contains(event.target)) return
  if (event.target.closest(".caret")) return
  const link = row.querySelector(":scope > a.link")
  if (link?.getAttribute("target") === "_blank") return
  const href = link?.getAttribute("href") || materialFolderHref(itemEl) || ""
  const collapse = !itemEl.classList.contains("collapsed")
  // 没有目录页的分组：名称点击只切换展开，并收起同级其它文件夹
  if (!href) {
    nextTick(() => {
      if (isSyncingFolders || !itemEl.isConnected || itemEl.classList.contains("collapsed")) return
      closeOtherFolders(itemEl)
    })
    return
  }
  // 点名称回到该目录页，并切换展开和折叠
  event.preventDefault()
  event.stopPropagation()
  event.stopImmediatePropagation()
  if (isCurrentPage(href)) {
    pendingFolderToggle = null
    toggleFolder(itemEl, collapse)
    return
  }
  pendingFolderToggle = { href, collapse, itemEl }
  router.go(href)
}

setSidebarClickHandler(onSidebarFolderClick)

/** ========================================页面导航折叠======================================== */
let outlineObserver = null
let outlineObserved = null

function setOutlineCollapsed(li, collapsed) {
  li.classList.toggle("outline_collapsed", collapsed)
  li.querySelector(":scope > .outline_caret")?.setAttribute("aria-label", collapsed ? "展开" : "折叠")
}

function collapseOutlineSiblings(li) {
  li.parentElement?.querySelectorAll(":scope > li.outline_collapsible").forEach((sibling) => {
    if (sibling !== li) setOutlineCollapsed(sibling, true)
  })
}

function openOutlineBranch(li) {
  const outline = li?.closest(".VPDocAsideOutline")
  let node = li
  while (node && outline?.contains(node)) {
    if (node.classList.contains("outline_collapsible")) {
      setOutlineCollapsed(node, false)
      collapseOutlineSiblings(node)
    }
    node = node.parentElement?.closest("li")
  }
}

function toggleOutlineItem(li) {
  if (li.classList.contains("outline_collapsed")) openOutlineBranch(li)
  else setOutlineCollapsed(li, true)
}

function expandActiveOutlineParents(expandRootIfNone) {
  const outline = document.querySelector(".VPDocAsideOutline")
  if (!outline) return
  const active = outline.querySelector(".outline-link.active")
  if (!active) {
    if (!expandRootIfNone) return
    const first = outline.querySelector(".VPDocOutlineItem.root > li.outline_collapsible")
    if (first) openOutlineBranch(first)
    return
  }
  const node = active.closest("li")
  if (node) openOutlineBranch(node)
}

function setupOutlineCollapse() {
  const outline = document.querySelector(".VPDocAsideOutline")
  if (!outline) return
  let freshlyBound = false
  outline.querySelectorAll(".VPDocOutlineItem > li").forEach((li) => {
    if (!li.querySelector(":scope > .VPDocOutlineItem")) return
    if (li.querySelector(":scope > .outline_caret")) return
    freshlyBound = true
    li.classList.add("outline_collapsible", "outline_collapsed")
    const caret = document.createElement("button")
    caret.type = "button"
    caret.className = "outline_caret"
    caret.setAttribute("aria-label", "展开")
    caret.addEventListener("click", (event) => {
      event.preventDefault()
      event.stopPropagation()
      toggleOutlineItem(li)
    })
    const link = li.querySelector(":scope > .outline-link")
    link?.addEventListener("click", (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const collapsed = li.classList.contains("outline_collapsed")
      if (!collapsed) event.preventDefault()
      toggleOutlineItem(li)
    })
    li.insertBefore(caret, li.firstChild)
  })
  if (freshlyBound) expandActiveOutlineParents(true)
  if (outlineObserved === outline) return
  outlineObserver?.disconnect()
  outlineObserved = outline
  outlineObserver = new MutationObserver((mutations) => {
    if (!mutations.some((item) => item.target.classList?.contains("outline-link"))) return
    expandActiveOutlineParents(false)
  })
  outlineObserver.observe(outline, { subtree: true, attributes: true, attributeFilter: ["class"] })
}

function bindSidebarAccordion() {
  const sidebar = document.querySelector(".VPSidebar")
  if (!sidebar || sidebar === sidebarEl) return
  sidebarEl = sidebar
}

/** ========================================搜索词在正文中高亮======================================== */
const activeQuery = ref("")
const hitCount = ref(0)
const hitCursor = ref(0)
let pendingQuery = ""
let pendingHash = ""
let hitRanges = []
let usingCssHighlight = false

function readMark() {
  try {
    return new URL(location.href).searchParams.get("mark")?.trim() || ""
  } catch {
    return ""
  }
}

// 词云点进文档时地址带 mark，和搜索结果一样在正文里标出这个词
function applyMarkQuery() {
  const mark = readMark()
  if (!mark) return
  pendingQuery = mark
  pendingHash = ""
}

function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

function openSearchResult(link) {
  const query = document.querySelector("#localsearch-input")?.value?.trim() || ""
  const url = new URL(link.href, location.origin)
  if (query) url.searchParams.set("mark", query)
  openDocTab(url.href)
}

function onSearchResultClick(event) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  const link = event.target.closest?.("a.result")
  if (!link || !link.closest("#localsearch-list")) return
  event.preventDefault()
  event.stopPropagation()
  openSearchResult(link)
}

function onSearchResultKeydown(event) {
  if (event.key !== "Enter" || event.isComposing) return
  if (!document.querySelector("#localsearch-input")) return
  if (event.target instanceof HTMLButtonElement && event.target.type !== "submit") return
  const link = document.querySelector("#localsearch-list .result.selected")
  if (!link) return
  event.preventDefault()
  event.stopPropagation()
  openSearchResult(link)
}

function scheduleHighlight() {
  const query = pendingQuery
  const hash = pendingHash
  if (!query) return
  let tries = 0
  const run = () => {
    if (pendingQuery !== query) return
    const root = document.querySelector(".VPDoc .vp-doc")
    if (!root && tries < 10) {
      tries += 1
      requestAnimationFrame(run)
      return
    }
    if (!root || pendingQuery !== query) return
    pendingQuery = ""
    pendingHash = ""
    paintHits(root, query, hash)
  }
  nextTick(run)
}

function collectRanges(root, regex) {
  const ranges = []
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.nodeValue) return NodeFilter.FILTER_REJECT
      const parent = node.parentElement
      if (!parent || parent.closest("script, style")) return NodeFilter.FILTER_REJECT
      return NodeFilter.FILTER_ACCEPT
    },
  })
  let node = walker.nextNode()
  while (node) {
    const text = node.nodeValue
    regex.lastIndex = 0
    let match = regex.exec(text)
    while (match) {
      if (match[0]) {
        const range = document.createRange()
        range.setStart(node, match.index)
        range.setEnd(node, match.index + match[0].length)
        ranges.push(range)
      }
      match = regex.exec(text)
    }
    node = walker.nextNode()
  }
  return ranges
}

function matchIndexForAnchor(ranges, hash) {
  if (!hash || !ranges.length) return 0
  const heading = document.getElementById(decodeURIComponent(hash.replace(/^#/, "")))
  if (!heading) return 0
  const headingTop = heading.getBoundingClientRect().top + window.scrollY
  const level = Number(heading.tagName.slice(1))
  const headings = [...heading.closest(".vp-doc").querySelectorAll("h1, h2, h3, h4, h5, h6")]
  let nextTop = Infinity
  for (let i = headings.indexOf(heading) + 1; i < headings.length; i += 1) {
    if (Number(headings[i].tagName.slice(1)) <= level) {
      nextTop = headings[i].getBoundingClientRect().top + window.scrollY
      break
    }
  }
  const found = ranges.findIndex((range) => {
    const top = range.getBoundingClientRect().top + window.scrollY
    return top >= headingTop - 4 && top < nextTop
  })
  return found >= 0 ? found : 0
}

function paintHits(root, query, hash) {
  clearSearchHighlight()
  const terms = [...new Set(query.split(/\s+/).filter(Boolean))].sort((a, b) => b.length - a.length)
  if (!terms.length) return
  const ranges = collectRanges(root, new RegExp(terms.map(escapeRegExp).join("|"), "gi"))
  if (!ranges.length) return
  const current = matchIndexForAnchor(ranges, hash)
  activeQuery.value = query
  hitCount.value = ranges.length
  hitCursor.value = current + 1
  if (window.Highlight && CSS.highlights) {
    usingCssHighlight = true
    hitRanges = ranges
    applyCssHighlight()
  } else {
    usingCssHighlight = false
    hitRanges = []
    wrapRanges(ranges, current)
  }
  requestAnimationFrame(() => scrollToHit(current))
}

function applyCssHighlight() {
  const all = new Highlight()
  const current = new Highlight()
  hitRanges.forEach((range, index) => {
    if (index === hitCursor.value - 1) current.add(range)
    else all.add(range)
  })
  CSS.highlights.set("teamdocs-search", all)
  CSS.highlights.set("teamdocs-search-current", current)
}

function wrapRanges(ranges, current) {
  for (let i = ranges.length - 1; i >= 0; i -= 1) {
    const mark = document.createElement("mark")
    mark.className = i === current ? "search_hit is_current" : "search_hit"
    mark.dataset.hitIndex = String(i)
    ranges[i].surroundContents(mark)
  }
}

function scrollToHit(index) {
  const navHeight = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--vp-nav-height")) || 64
  const rect = usingCssHighlight
    ? hitRanges[index]?.getBoundingClientRect()
    : document.querySelector(`mark.search_hit[data-hit-index="${index}"]`)?.getBoundingClientRect()
  if (!rect) return
  const top = window.scrollY + rect.top - navHeight - 24
  window.scrollTo({ top: Math.max(0, top), behavior: "smooth" })
}

function stepHit(step) {
  if (!hitCount.value) return
  hitCursor.value = ((hitCursor.value - 1 + step + hitCount.value) % hitCount.value) + 1
  if (usingCssHighlight) applyCssHighlight()
  else {
    document.querySelectorAll("mark.search_hit").forEach((el) => {
      el.classList.toggle("is_current", Number(el.dataset.hitIndex) === hitCursor.value - 1)
    })
  }
  scrollToHit(hitCursor.value - 1)
}

function clearSearchHighlight() {
  CSS.highlights?.delete("teamdocs-search")
  CSS.highlights?.delete("teamdocs-search-current")
  document.querySelectorAll("mark.search_hit").forEach((el) => {
    el.replaceWith(document.createTextNode(el.textContent || ""))
  })
  hitRanges = []
  usingCssHighlight = false
  hitCount.value = 0
  hitCursor.value = 0
  activeQuery.value = ""
}
</script>

<template>
  <DefaultTheme.Layout>
    <!-- AI 搜索 -->
    <template #nav-bar-content-before>
      <AiSearch />
    </template>
    <!-- 带侧边栏时默认页脚不显示，补到上一页 / 下一页下方 -->
    <template #doc-after>
      <p v-if="hasSidebar && theme.footer?.message" class="doc_disclaimer">{{ theme.footer.message }}</p>
    </template>
  </DefaultTheme.Layout>
  <div
    v-show="canResize"
    class="sidebar_resizer"
    :class="{ is_dragging: isResizing, has_scrollbar: sidebarHasScrollbar }"
    title="拖动调整侧边栏宽度"
    @pointerdown="onResizeStart" />
  <div
    v-show="canResizeAside"
    class="aside_resizer"
    :class="{ is_dragging: isResizingAside }"
    title="拖动调整页面导航宽度"
    @pointerdown="onAsideResizeStart" />
  <button v-show="showBackTop" type="button" class="back_top" aria-label="返回顶部" title="返回顶部" @click="backToTop" />
  <div v-show="hitCount > 0" class="search_hit_bar">
    <span class="search_hit_query" :title="activeQuery">{{ activeQuery }}</span>
    <span class="search_hit_count">{{ hitCursor }} / {{ hitCount }}</span>
    <button type="button" @click="stepHit(-1)">上一处</button>
    <button type="button" @click="stepHit(1)">下一处</button>
    <button type="button" @click="clearSearchHighlight">关闭</button>
  </div>
</template>
