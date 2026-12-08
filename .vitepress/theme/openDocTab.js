// 统计本站已打开的标签。满 10 个后，不再新开标签，提示先关闭几个
const TAB_LIMIT = 10
const STORAGE_KEY = "teamdocs-open-tabs"
const STALE_MS = 12000
const tabId = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
let warnedAt = 0
let timer = 0

function readTabs() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}")
    return data && typeof data === "object" ? data : {}
  } catch {
    return {}
  }
}

function liveTabs() {
  const now = Date.now()
  const tabs = readTabs()
  for (const id of Object.keys(tabs)) {
    if (!tabs[id] || now - tabs[id].at > STALE_MS) delete tabs[id]
  }
  tabs[tabId] = { at: now }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tabs))
  return tabs
}

function tabCount() {
  return Object.keys(liveTabs()).length
}

function warnTooMany(count) {
  const now = Date.now()
  if (now - warnedAt < 800) return
  warnedAt = now
  window.alert(`本站已打开 ${count} 个标签页，最多同时打开 ${TAB_LIMIT} 个。请先关闭几个，再打开新的。`)
}

export function openDocTab(href) {
  const count = tabCount()
  if (count >= TAB_LIMIT) {
    warnTooMany(count)
    return
  }
  const opened = window.open(href, "_blank", "noopener")
  opened?.focus()
}

function sameSite(href) {
  try {
    return new URL(href, location.origin).origin === location.origin
  } catch {
    return false
  }
}

function blockExtraTab(event) {
  const link = event.target?.closest?.("a")
  if (!link?.href || link.hasAttribute("download") || !sameSite(link.href)) return
  const wantsNew = event.button === 1 || event.metaKey || event.ctrlKey || event.shiftKey || link.target === "_blank"
  if (!wantsNew) return
  const count = tabCount()
  if (count < TAB_LIMIT) return
  event.preventDefault()
  event.stopPropagation()
  warnTooMany(count)
}

function removeSelf() {
  const tabs = readTabs()
  delete tabs[tabId]
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tabs))
}

function startTabCount() {
  if (timer) return
  liveTabs()
  timer = window.setInterval(liveTabs, 3000)
  window.addEventListener("pagehide", removeSelf)
  document.addEventListener("click", blockExtraTab, true)
  document.addEventListener("auxclick", blockExtraTab, true)
}

startTabCount()
