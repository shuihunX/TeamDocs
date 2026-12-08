<!-- 导航栏 AI 搜索：提问后展示回答和文档出处 -->
<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref } from "vue"
import { openDocTab } from "./openDocTab.js"

const HISTORY_LIMIT = 4

const isOpen = ref(false)
const query = ref("")
const turns = ref([])
const isLoading = ref(false)
const inputEl = ref(null)
const bodyEl = ref(null)
let requestSeq = 0

function answerBlocks(text) {
  return String(text || "")
    .split(/\n{2,}/)
    .filter((paragraph) => paragraph.trim())
    .map((paragraph) => {
      const parts = []
      const re = /\[([^\]]+)\]\(([^)\s]+)\)/g
      let last = 0
      let match = re.exec(paragraph)
      while (match) {
        if (match.index > last) parts.push({ type: "text", text: plainText(paragraph.slice(last, match.index)) })
        const href = match[2]
        if (href.startsWith("/") || href.startsWith("http://") || href.startsWith("https://")) {
          parts.push({ type: "link", text: match[1], href })
        } else {
          parts.push({ type: "text", text: plainText(match[0]) })
        }
        last = match.index + match[0].length
        match = re.exec(paragraph)
      }
      if (last < paragraph.length) parts.push({ type: "text", text: plainText(paragraph.slice(last)) })
      return parts
    })
}

function openDoc(event) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  openDocTab(event.currentTarget.href)
}

function plainText(text) {
  return text.replace(/\*\*(.+?)\*\*/g, "$1").replace(/`([^`]+)`/g, "$1")
}

function sourceCrumbs(item) {
  const crumbs = Array.isArray(item.crumbs) ? item.crumbs.slice() : []
  if (item.title && crumbs[crumbs.length - 1] !== item.title) crumbs.push(item.title)
  return crumbs
}

function resetChat() {
  requestSeq += 1
  isLoading.value = false
  query.value = ""
  turns.value = []
}

function chatHistory() {
  const items = []
  for (const turn of turns.value) {
    if (turn.isPending || turn.error) continue
    const answer = turn.answer || turn.notice
    if (!turn.query || !answer) continue
    items.push({ query: turn.query, answer })
  }
  return items.slice(-HISTORY_LIMIT)
}

async function scrollToLatestQuestion() {
  await nextTick()
  const root = bodyEl.value
  if (!root) return
  const questions = root.querySelectorAll(".ai_search_question")
  const question = questions[questions.length - 1]
  if (!question) return
  const gap = 12
  const delta = question.getBoundingClientRect().top - root.getBoundingClientRect().top
  root.scrollTop = Math.max(0, root.scrollTop + delta - gap)
}

function open() {
  resetChat()
  isOpen.value = true
  nextTick(() => inputEl.value?.focus())
}

function clearQuery() {
  query.value = ""
  nextTick(() => inputEl.value?.focus())
}

function close() {
  resetChat()
  isOpen.value = false
}

async function confirm() {
  const text = query.value.trim()
  if (!text || isLoading.value) return
  const seq = ++requestSeq
  const history = chatHistory()
  const turn = {
    query: text,
    answer: "",
    sources: [],
    notice: "",
    mode: "answer",
    error: "",
    isPending: true,
  }
  turns.value.push(turn)
  query.value = ""
  isLoading.value = true
  scrollToLatestQuestion()
  try {
    const res = await fetch("/__ai_search", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: text, history }),
    })
    const data = await res.json()
    if (seq !== requestSeq) return
    turn.isPending = false
    if (!res.ok) {
      turn.error = data.error || "搜索失败"
      return
    }
    turn.answer = data.answer || ""
    turn.sources = Array.isArray(data.sources) ? data.sources : []
    turn.notice = data.notice || ""
    turn.mode = data.mode === "retrieval" ? "retrieval" : "answer"
  } catch {
    if (seq !== requestSeq) return
    turn.isPending = false
    turn.error = "无法连接 AI 搜索"
  } finally {
    if (seq === requestSeq) {
      isLoading.value = false
      scrollToLatestQuestion()
    }
  }
}

function onKeydown(event) {
  if (event.key === "Escape" && isOpen.value) {
    close()
    return
  }
  if (event.key.toLowerCase() !== "j" || event.altKey || event.shiftKey) return
  if (!event.metaKey && !event.ctrlKey) return
  event.preventDefault()
  open()
}

onMounted(() => window.addEventListener("keydown", onKeydown))
onBeforeUnmount(() => window.removeEventListener("keydown", onKeydown))
</script>

<template>
  <button type="button" class="ai_search_button" aria-label="AI 搜索" @click="open">
    <svg class="ai_search_icon" viewBox="0 0 20 20" aria-hidden="true">
      <path
        fill="currentColor"
        d="M10 1.6 11.3 6.7 16.4 8 11.3 9.3 10 14.4 8.7 9.3 3.6 8 8.7 6.7 10 1.6Zm5.1 9 .65 2.45 2.45.65-2.45.65L15.1 16.8l-.65-2.45-2.45-.65 2.45-.65.65-2.45Z" />
    </svg>
    <span class="ai_search_label">AI 搜索</span>
    <span class="ai_search_hotkey" aria-hidden="true">
      <kbd class="ai_search_key">Ctrl</kbd>
      <kbd class="ai_search_key">J</kbd>
    </span>
  </button>
  <Teleport to="body">
    <div v-if="isOpen" class="ai_search_mask">
      <div class="ai_search_backdrop" @click="close" />
      <div class="ai_search_shell" role="dialog" aria-label="AI 搜索" :aria-busy="isLoading">
        <div v-if="turns.length" ref="bodyEl" class="ai_search_body">
          <div v-for="(turn, turnIndex) in turns" :key="turnIndex" class="ai_search_turn">
            <p class="ai_search_question">{{ turn.query }}</p>
            <p v-if="turn.isPending" class="ai_search_status" aria-live="polite">
              <span class="ai_search_spinner" aria-hidden="true"></span>
              <span>正在查找文档</span>
            </p>
            <p v-if="turn.error" class="ai_search_error">{{ turn.error }}</p>
            <p v-if="turn.notice" class="ai_search_notice">{{ turn.notice }}</p>
            <div v-if="turn.answer" class="ai_search_answer">
              <p v-for="(parts, index) in answerBlocks(turn.answer)" :key="index">
                <template v-for="(part, partIndex) in parts" :key="partIndex">
                  <a v-if="part.type === 'link'" :href="part.href" @click="openDoc">{{ part.text }}</a>
                  <template v-else>{{ part.text }}</template>
                </template>
              </p>
            </div>
            <div v-if="turn.sources.length" class="ai_search_sources">
              <p class="ai_search_sources_label">{{ turn.mode === "retrieval" ? "相关文档" : "依据" }}</p>
              <a v-for="(item, index) in turn.sources" :key="item.url + index" :href="item.url" @click="openDoc">
                <span v-if="turn.mode !== 'retrieval'" class="ai_search_source_mark">[{{ item.index || index + 1 }}]</span>
                <span class="ai_search_source_main">
                  <span class="ai_search_crumbs">
                    <template v-for="(crumb, crumbIndex) in sourceCrumbs(item)" :key="crumbIndex">
                      <span v-if="crumbIndex" class="ai_search_crumb_sep">/</span>
                      <span class="ai_search_crumb" :class="{ is_last: crumbIndex === sourceCrumbs(item).length - 1 }">{{
                        crumb
                      }}</span>
                    </template>
                  </span>
                  <span v-if="turn.mode === 'retrieval' && item.snippet" class="ai_search_snippet">{{ item.snippet }}</span>
                </span>
              </a>
            </div>
          </div>
        </div>
        <form class="ai_search_bar" @submit.prevent="confirm">
          <span class="ai_search_bar_icon" aria-hidden="true">
            <svg viewBox="0 0 20 20">
              <path
                fill="currentColor"
                d="M10 1.6 11.3 6.7 16.4 8 11.3 9.3 10 14.4 8.7 9.3 3.6 8 8.7 6.7 10 1.6Zm5.1 9 .65 2.45 2.45.65-2.45.65L15.1 16.8l-.65-2.45-2.45-.65 2.45-.65.65-2.45Z" />
            </svg>
          </span>
          <input
            ref="inputEl"
            v-model="query"
            class="ai_search_input"
            type="text"
            maxlength="500"
            :placeholder="turns.length ? '继续提问' : '例如：智能建造的后台地址是什么'"
            :disabled="isLoading" />
          <div class="ai_search_actions">
            <button
              type="button"
              class="ai_search_action"
              title="清空"
              aria-label="清空"
              :disabled="!query || isLoading"
              @click="clearQuery">
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path
                  fill="none"
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-width="1.6"
                  d="M6.5 6.5l7 7M13.5 6.5l-7 7" />
              </svg>
            </button>
          </div>
        </form>
        <div class="ai_search_keys">
          <span><kbd>↵</kbd> 提问</span>
          <span><kbd>esc</kbd> 关闭</span>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style>
/* AI 搜索 */
.ai_search_button {
  display: flex;
  align-items: center;
  justify-content: center;
  order: 1;
  flex-shrink: 0;
  width: 48px;
  height: 55px;
  margin: 0;
  padding: 0;
  border: 1px solid transparent;
  border-radius: 8px;
  background: transparent;
  color: var(--vp-c-text-1);
  font-size: 13px;
  font-weight: 500;
  line-height: 1;
  cursor: pointer;
  transition:
    border-color 0.25s,
    color 0.5s;

  .ai_search_icon {
    width: 16px;
    height: 16px;
  }

  .ai_search_label,
  .ai_search_hotkey {
    display: none;
  }
}

.VPNavBar .menu,
.VPNavBar .translations,
.VPNavBar .appearance,
.VPNavBar .social-links,
.VPNavBar .extra,
.VPNavBar .hamburger {
  order: 2;
}

@media (min-width: 768px) {
  .VPNavBar .search {
    flex-grow: 0;
  }

  .ai_search_button {
    justify-content: flex-start;
    width: auto;
    height: 40px;
    margin-left: 8px;
    margin-right: auto;
    padding: 0 10px 0 12px;
    background: var(--vp-c-bg-alt);
    color: var(--vp-c-text-2);

    &:hover {
      border-color: var(--vp-c-brand-1);
      color: var(--vp-c-text-1);
    }

    .ai_search_icon {
      width: 14px;
      height: 14px;
      margin-right: 8px;
    }

    .ai_search_label {
      display: inline;
      margin-top: 2px;
      padding-right: 16px;
    }

    .ai_search_hotkey {
      display: flex;
      align-items: center;
    }

    .ai_search_key {
      display: block;
      margin: 2px 0 0;
      min-width: 0;
      height: 22px;
      padding-left: 6px;
      border: 1px solid var(--vp-c-divider);
      border-right: 0;
      border-radius: 4px 0 0 4px;
      color: var(--vp-c-text-2);
      font-family: var(--vp-font-family-base);
      font-size: 12px;
      font-weight: 500;
      line-height: 22px;
    }

    .ai_search_key + .ai_search_key {
      padding-right: 6px;
      padding-left: 2px;
      border-right: 1px solid var(--vp-c-divider);
      border-left: 0;
      border-radius: 0 4px 4px 0;
    }

    .ai_search_key:first-child {
      font-size: 0;
    }

    .ai_search_key:first-child::after {
      content: "Ctrl";
      color: var(--vp-c-text-2);
      font-size: 12px;
      letter-spacing: normal;
    }
  }
}

.mac .ai_search_button .ai_search_key:first-child::after {
  content: "⌘";
}

.ai_search_mask {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  align-items: flex-start;

  .ai_search_backdrop {
    position: absolute;
    inset: 0;
    background: var(--vp-backdrop-bg-color);
  }

  .ai_search_shell {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 16px;
    width: min(100vw - 60px, 900px);
    max-height: min(100vh - 128px, 900px);
    margin: 64px auto;
    padding: 12px;
    border-radius: 6px;
    background: var(--vp-local-search-bg);
  }

  .ai_search_bar {
    display: flex;
    align-items: center;
    padding: 0 12px;
    border: 1px solid var(--vp-c-divider);
    border-radius: 4px;

    &:focus-within {
      border-color: var(--vp-c-brand-1);
    }
  }

  .ai_search_bar_icon {
    display: flex;
    margin: 8px;
    color: var(--vp-c-text-1);

    svg {
      width: 18px;
      height: 18px;
    }
  }

  .ai_search_input {
    width: 100%;
    padding: 6px 12px;
    border: 0;
    background: transparent;
    color: var(--vp-c-text-1);
    font-size: inherit;
    outline: none;
  }

  .ai_search_actions {
    display: flex;
    gap: 4px;
  }

  .ai_search_action {
    display: flex;
    padding: 8px;
    border: 0;
    background: transparent;
    color: var(--vp-c-text-1);
    cursor: pointer;

    svg {
      width: 18px;
      height: 18px;
    }

    &:not(:disabled):hover {
      color: var(--vp-c-brand-1);
    }

    &:disabled {
      opacity: 0.37;
      cursor: default;
    }
  }

  .ai_search_body {
    display: flex;
    flex-direction: column;
    gap: 16px;
    min-height: 0;
    max-height: min(60vh, 520px);
    overflow: auto;
  }

  .ai_search_turn {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .ai_search_question {
    align-self: flex-end;
    max-width: 85%;
    margin: 0;
    padding: 8px 12px;
    border-radius: 4px;
    background: var(--vp-c-bg-alt);
    color: var(--vp-c-text-1);
    font-size: 14px;
    line-height: 1.6;
  }

  .ai_search_status,
  .ai_search_error {
    margin: 0;
    font-size: 14px;
  }

  .ai_search_status {
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--vp-c-text-2);
  }

  .ai_search_spinner {
    width: 14px;
    height: 14px;
    border: 2px solid var(--vp-c-divider);
    border-top-color: var(--vp-c-brand-1);
    border-radius: 50%;
    animation: ai_search_spin 0.8s linear infinite;
  }

  .ai_search_error {
    color: var(--vp-c-danger-1);
  }

  .ai_search_notice {
    margin: 0;
    color: var(--vp-c-text-2);
    font-size: 13px;
    line-height: 1.6;
  }

  .ai_search_answer,
  .ai_search_sources a {
    border: 2px solid var(--vp-local-search-result-border);
    border-radius: 4px;
  }

  .ai_search_answer {
    padding: 12px;
    color: var(--vp-c-text-1);
    font-size: 15px;
    line-height: 1.7;
    white-space: pre-wrap;

    p {
      margin: 0 0 8px;
    }

    a {
      color: var(--vp-c-brand-1);
    }
  }

  .ai_search_sources {
    display: flex;
    flex-direction: column;
    gap: 6px;

    .ai_search_sources_label {
      margin: 4px 0 0;
      color: var(--vp-c-text-2);
      font-size: 13px;
    }

    a {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      padding: 12px;
      color: var(--vp-c-text-1);
      line-height: 1.5;
    }

    a:hover {
      border-color: var(--vp-c-brand-1);
      color: var(--vp-c-brand-1);
    }
  }

  .ai_search_source_mark {
    flex-shrink: 0;
    min-width: 32px;
    color: var(--vp-c-brand-1);
    font-variant-numeric: tabular-nums;
  }

  .ai_search_source_main {
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
  }

  .ai_search_snippet {
    color: var(--vp-c-text-2);
    font-size: 13px;
    line-height: 1.6;
  }

  .ai_search_crumbs {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px;
  }

  .ai_search_crumb {
    color: var(--vp-c-text-2);
  }

  .ai_search_crumb.is_last {
    color: var(--vp-c-text-1);
  }

  .ai_search_crumb_sep {
    color: var(--vp-c-text-3);
  }

  .ai_search_keys {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    font-size: 0.8rem;
    line-height: 14px;
    opacity: 0.75;

    span {
      display: flex;
      align-items: center;
      gap: 4px;
    }

    kbd {
      display: inline-block;
      min-width: 24px;
      padding: 3px 6px;
      border: 1px solid rgba(128, 128, 128, 0.15);
      border-radius: 4px;
      background: rgba(128, 128, 128, 0.1);
      box-shadow: 0 2px 2px 0 rgba(0, 0, 0, 0.1);
      text-align: center;
    }
  }
}

@keyframes ai_search_spin {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .ai_search_spinner {
    animation: none;
  }
}

@media (max-width: 767px) {
  .ai_search_mask .ai_search_shell {
    width: 100vw;
    max-height: 100vh;
    margin: 0;
    border-radius: 0;
  }

  .ai_search_mask .ai_search_keys {
    display: none;
  }
}
</style>
