<template>
  <div class="coding-page">
    <header class="ide-topbar">
      <div class="ide-tabs" role="tablist">
        <div
          v-for="tab in tabs"
          :key="tab.name"
          role="tab"
          class="ide-tab"
          :class="{ active: activeTab === tab.name }"
          :aria-selected="activeTab === tab.name"
          tabindex="0"
          @click="activeTab = tab.name"
          @keydown.enter="activeTab = tab.name"
        >
          <span class="tab-lang-dot" :class="tab.lang" />
          <span class="tab-name">{{ tab.name }}</span>
          <span v-if="tab.modified" class="tab-modified" />
          <button
            class="tab-close"
            :aria-label="'关闭 ' + tab.name"
            @click.stop="closeTab(tab.name)"
          >
            <X :size="10" />
          </button>
        </div>
        <button class="tab-add" aria-label="新建文件" @click="addTab">
          <Plus :size="14" />
        </button>
      </div>
      <div class="ide-toolbar">
        <button class="toolbar-btn run-btn" title="运行代码">
          <Play :size="13" />
          <span>运行</span>
        </button>
        <div class="toolbar-divider" />
        <span class="toolbar-lang">
          <FileCode :size="13" />
          Python 3.11
        </span>
        <div class="ai-ready-badge">
          <span class="ai-dot" />
          <span>Qwen 就绪</span>
        </div>
      </div>
    </header>

    <!-- 移动端视图切换器 -->
    <div v-if="isMobile" class="mobile-view-switcher">
      <button
        class="switcher-tab"
        :class="{ active: mobileView === 'chat' }"
        @click="mobileView = 'chat'"
      >
        <MessageCircle :size="14" />
        <span>AI 助手</span>
      </button>
      <button
        class="switcher-tab"
        :class="{ active: mobileView === 'code' }"
        @click="mobileView = 'code'"
      >
        <Code2 :size="14" />
        <span>编辑器</span>
      </button>
    </div>

    <div class="ide-body">
      <aside v-show="showCodeEditor" class="file-tree" aria-label="文件浏览器">
        <div class="tree-header">
          <FolderOpen :size="13" />
          <span>资源管理器</span>
          <div class="tree-header-actions">
            <button class="tree-action" title="新建文件"><FilePlus :size="13" /></button>
            <button class="tree-action" title="新建文件夹"><FolderPlus :size="13" /></button>
          </div>
        </div>
        <div class="tree-scroll">
          <div class="tree-root-label" @click="rootOpen = !rootOpen">
            <component :is="rootOpen ? ChevronDown : ChevronRight" :size="11" class="chevron" />
            <Folder :size="13" class="folder-icon" />
            <span>QWEN-PROJECT</span>
          </div>
          <template v-if="rootOpen">
            <template v-for="item in fileTree" :key="item.id">
              <div
                v-if="item.type === 'folder'"
                class="tree-item tree-folder"
                :style="{ paddingLeft: item.depth * 14 + 8 + 'px' }"
                @click="item.open = !item.open"
              >
                <component
                  :is="item.open ? ChevronDown : ChevronRight"
                  :size="10"
                  class="chevron"
                />
                <component :is="item.open ? FolderOpen : Folder" :size="13" class="folder-icon" />
                <span>{{ item.name }}</span>
              </div>
              <div
                v-else-if="isFileVisible(item)"
                class="tree-item tree-file"
                :class="{ active: activeTab === item.name }"
                :style="{ paddingLeft: item.depth * 14 + 8 + 'px' }"
                @click="openFile(item)"
              >
                <span class="file-lang-dot" :class="item.lang" />
                <span>{{ item.name }}</span>
                <span v-if="item.modified" class="tree-modified" />
              </div>
            </template>
          </template>
          <div class="tree-divider" />
          <div class="git-section-label">
            <GitBranch :size="13" />
            <span>源代码管理</span>
            <span class="git-badge">3</span>
          </div>
          <div v-for="gf in gitFiles" :key="gf.name" class="git-file">
            <span class="git-status" :class="gf.status">{{ gf.char }}</span>
            <span>{{ gf.name }}</span>
          </div>
        </div>
      </aside>
      <main v-show="showCodeEditor" class="code-editor" aria-label="代码编辑器">
        <div class="editor-breadcrumb">
          <span class="bc">qwen-project</span>
          <ChevronRight :size="11" class="bc-sep" />
          <span class="bc">src</span>
          <ChevronRight :size="11" class="bc-sep" />
          <span class="bc active">{{ activeTab }}</span>
        </div>
        <div class="editor-scroll-area">
          <div class="editor-gutter" aria-hidden="true">
            <div
              v-for="(_, idx) in codeLines"
              :key="idx"
              class="line-num"
              :class="{ active: activeLine === idx + 1 }"
            >
              {{ idx + 1 }}
            </div>
          </div>
          <div class="editor-content" @click="handleEditorClick">
            <div
              v-for="(line, idx) in codeLines"
              :key="idx"
              class="code-line"
              :class="{
                'line-active': activeLine === idx + 1,
                'line-ai': aiLines.includes(idx + 1),
              }"
            >
              <!-- eslint-disable-next-line vue/no-v-html -->
              <span class="line-text" v-html="highlightLine(line)" />
              <div v-if="idx + 1 === 9 && showSuggestion" class="inline-suggestion">
                <span class="sug-badge">Qwen AI</span>
                <span class="sug-text">data: list[dict]</span>
                <kbd class="sug-key">Tab</kbd>
                <span class="sug-sep">接受</span>
                <kbd class="sug-key">Esc</kbd>
                <span class="sug-sep">忽略</span>
              </div>
            </div>
          </div>
        </div>
        <div class="editor-ai-bar">
          <div class="ai-bar-label">
            <img :src="qwenLogo" alt="Qwen" class="qwen-icon-sm" />
            千问 AI
          </div>
          <button v-for="a in editorAiActions" :key="a" class="ai-bar-btn" @click="sendToPanel(a)">
            {{ a }}
          </button>
        </div>
        <div class="editor-statusbar">
          <span class="st">
            <GitBranch :size="11" />
            main
          </span>
          <span class="st ok">
            <Check :size="11" />
            无错误
          </span>
          <span class="st warn">
            <AlertTriangle :size="11" />
            1 个警告
          </span>
          <span class="st ml-auto">行 {{ activeLine }}，列 1</span>
          <span class="st">UTF-8</span>
          <span class="st">Python</span>
        </div>
      </main>

      <aside v-show="showAiPanel" class="ai-panel" aria-label="AI 对话面板">
        <div class="ai-panel-header">
          <div class="ai-identity">
            <div class="qwen-avatar">
              <img :src="qwenLogo" alt="Qwen" class="qwen-icon-avatar" />
            </div>
            <div>
              <div class="panel-title">千问 AI 助手</div>
              <div class="panel-sub">Qwen-Max · 代码模式</div>
            </div>
          </div>
          <div class="panel-btns">
            <button class="panel-icon-btn" title="清空对话" @click="clearMessages">
              <Trash2 :size="14" />
            </button>
            <button class="panel-icon-btn" title="设置"><Settings :size="14" /></button>
          </div>
        </div>
        <div class="model-selector">
          <button
            v-for="m in models"
            :key="m.id"
            class="model-btn"
            :class="{ active: activeModel === m.id }"
            @click="activeModel = m.id"
          >
            {{ m.label }}
          </button>
        </div>
        <div ref="messagesRef" class="ai-messages">
          <div v-if="messages.length === 0" class="welcome-card">
            <img :src="qwenLogo" alt="Qwen" class="welcome-icon" />
            <p class="welcome-title">千问 AI 代码助手</p>
            <p class="welcome-desc">分析代码 · 添加注释 · 生成测试 · 重构逻辑</p>
          </div>
          <TransitionGroup name="msg" tag="div" class="msg-list">
            <div v-for="msg in messages" :key="msg.id" class="ai-message" :class="msg.role">
              <div class="msg-avatar" :class="msg.role">
                <img
                  v-if="msg.role === 'assistant'"
                  :src="qwenLogo"
                  alt="Qwen"
                  class="qwen-icon-msg"
                />
                <User v-else :size="11" />
              </div>
              <div class="msg-body">
                <div class="msg-meta">
                  <span class="msg-sender">{{ msg.role === 'user' ? '你' : 'Qwen AI' }}</span>
                  <span class="msg-time">{{ msg.time }}</span>
                </div>
                <div v-if="msg.isCode" class="msg-code-block">
                  <div class="code-block-header">
                    <span class="code-lang">{{ msg.lang || 'python' }}</span>
                    <button class="copy-btn" @click="copyCode(msg.content)">
                      <Copy :size="11" />
                      复制
                    </button>
                  </div>
                  <pre class="msg-code"><code>{{ msg.content }}</code></pre>
                </div>
                <p v-else class="msg-text">{{ msg.content }}</p>
              </div>
            </div>
          </TransitionGroup>
          <div v-if="isTyping" class="ai-message assistant">
            <div class="msg-avatar assistant">
              <img :src="qwenLogo" alt="Qwen" class="qwen-icon-msg" />
            </div>
            <div class="msg-body">
              <div class="typing-dots">
                <span />
                <span />
                <span />
              </div>
            </div>
          </div>
        </div>
        <div class="ai-quick-actions">
          <button
            v-for="qa in quickActions"
            :key="qa.label"
            class="quick-btn"
            @click="sendQuick(qa.prompt)"
          >
            <component :is="qa.icon" :size="12" />
            {{ qa.label }}
          </button>
        </div>
        <div class="ai-input-area">
          <div v-if="contextHint" class="context-hint">
            <Code :size="11" />
            已引用第 {{ activeLine }} 行作为上下文
            <button @click="contextHint = false"><X :size="10" /></button>
          </div>
          <div class="input-wrapper">
            <textarea
              v-model="inputText"
              class="ai-input"
              placeholder="问千问 AI……（Ctrl+Enter 发送）"
              rows="3"
              @keydown.enter.ctrl.prevent="sendMessage"
            />
            <button
              class="send-btn"
              :class="{ active: inputText.trim() }"
              :disabled="!inputText.trim()"
              @click="sendMessage"
            >
              <Send :size="15" />
            </button>
          </div>
        </div>
      </aside>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, nextTick, computed } from 'vue'
import {
  X,
  Plus,
  Play,
  FileCode,
  Folder,
  FolderOpen,
  FolderPlus,
  FilePlus,
  ChevronDown,
  ChevronRight,
  GitBranch,
  Check,
  AlertTriangle,
  Trash2,
  Settings,
  User,
  Copy,
  Code,
  Send,
  MessageSquare,
  TestTube,
  RotateCcw,
  Bug,
  Wrench,
  Code2,
  MessageCircle,
} from 'lucide-vue-next'
import qwenLogoUrl from '@/assets/photo/qwen-logo.png'

const qwenLogo = qwenLogoUrl

interface Tab {
  name: string
  lang: string
  modified: boolean
}
interface FileNode {
  id: number
  name: string
  type: 'file' | 'folder'
  lang: string
  depth: number
  open?: boolean
  modified?: boolean
  parentId?: number
}
interface Message {
  id: number
  role: 'user' | 'assistant'
  content: string
  isCode: boolean
  lang?: string
  time: string
}
interface GitFile {
  name: string
  status: string
  char: string
}

const tabs = ref<Tab[]>([
  { name: 'main.py', lang: 'py', modified: true },
  { name: 'utils.py', lang: 'py', modified: false },
  { name: 'config.json', lang: 'json', modified: false },
])
const activeTab = ref('main.py')

function closeTab(name: string) {
  tabs.value = tabs.value.filter(t => t.name !== name)
  if (activeTab.value === name && tabs.value.length)
    activeTab.value = tabs.value[tabs.value.length - 1].name
}
function addTab() {
  const newName = `new_${tabs.value.length + 1}.py`
  tabs.value.push({ name: newName, lang: 'py', modified: false })
  activeTab.value = newName
}

const rootOpen = ref(true)
const fileTree = ref<FileNode[]>([
  { id: 1, name: 'src', type: 'folder', lang: '', depth: 1, open: true },
  { id: 2, name: 'main.py', type: 'file', lang: 'py', depth: 2, modified: true, parentId: 1 },
  { id: 3, name: 'utils.py', type: 'file', lang: 'py', depth: 2, parentId: 1 },
  { id: 4, name: 'models', type: 'folder', lang: '', depth: 2, open: true, parentId: 1 },
  { id: 5, name: 'agent.py', type: 'file', lang: 'py', depth: 3, parentId: 4 },
  { id: 6, name: 'config.json', type: 'file', lang: 'json', depth: 1 },
  { id: 7, name: 'requirements.txt', type: 'file', lang: 'txt', depth: 1 },
])

function isFileVisible(item: FileNode): boolean {
  if (!item.parentId) return true
  const parent = fileTree.value.find(f => f.id === item.parentId)
  if (!parent) return true
  if (!parent.open) return false
  return isFileVisible(parent)
}
function openFile(item: FileNode) {
  const existing = tabs.value.find(t => t.name === item.name)
  if (!existing) tabs.value.push({ name: item.name, lang: item.lang, modified: !!item.modified })
  activeTab.value = item.name
}

const gitFiles: GitFile[] = [
  { name: 'main.py', status: 'modified', char: 'M' },
  { name: 'agent.py', status: 'added', char: 'A' },
  { name: 'config.json', status: 'modified', char: 'M' },
]

const activeLine = ref(9)
const showSuggestion = ref(true)
const aiLines = [9, 10, 11]

const codeLines = [
  'import qwen',
  'from typing import Optional',
  '',
  'class QwenAgent:',
  '    def __init__(self, model: str = "qwen-max"):',
  '        self.model = model',
  '        self.client = qwen.Client()',
  '',
  '    def generate_report(self, data) -> str:',
  '        # Qwen AI 自动生成',
  '        result = ""',
  '        for item in data:',
  '            result += self.process(item)',
  '        return result',
  '',
  '    def process(self, item: dict) -> str:',
  '        response = self.client.chat(',
  '            model=self.model,',
  '            messages=[{"role": "user", "content": str(item)}]',
  '        )',
  '        return response.choices[0].message.content',
]

function highlightLine(line: string): string {
  if (!line.trim()) return '&nbsp;'
  return line
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(
      /\b(import|from|class|def|return|for|in|if|self|str|dict|list)\b/g,
      '<span class="kw">$1</span>'
    )
    .replace(/"([^"]*)"/g, '<span class="str">"$1"</span>')
    .replace(/(#.*$)/gm, '<span class="cmt">$1</span>')
    .replace(/\b(qwen|QwenAgent|Optional|Client)\b/g, '<span class="cls">$1</span>')
    .replace(
      /\b(generate_report|process|__init__|chat|choices|message|content)\b/g,
      '<span class="fn">$1</span>'
    )
}

function handleEditorClick(e: MouseEvent) {
  const lineEl = (e.target as HTMLElement).closest('.code-line') as HTMLElement | null
  if (!lineEl) return
  const parent = lineEl.parentElement
  if (!parent) return
  activeLine.value = Array.from(parent.children).indexOf(lineEl) + 1
}

const editorAiActions = ['解释代码', '添加注释', '生成测试', '代码重构', '查找 Bug']

function sendToPanel(action: string) {
  inputText.value = action
  sendMessage()
}

const activeModel = ref('max')
const models = [
  { id: 'max', label: 'Qwen-Max' },
  { id: 'plus', label: 'Qwen-Plus' },
  { id: 'coder', label: 'Qwen-Coder' },
]

const messagesRef = ref<HTMLElement | null>(null)
const messages = ref<Message[]>([
  {
    id: 1,
    role: 'user',
    content: '帮我分析 generate_report 函数并添加类型注解',
    isCode: false,
    time: '14:22',
  },
  {
    id: 2,
    role: 'assistant',
    content: '分析完成！这个函数遍历数据列表并调用千问 API 处理每个条目。建议添加类型注解如下：',
    isCode: false,
    time: '14:22',
  },
  {
    id: 3,
    role: 'assistant',
    content:
      'def generate_report(self, data: list[dict]) -> str:\n    result: list[str] = []\n    for item in data:\n        result.append(self.process(item))\n    return "\\n".join(result)',
    isCode: true,
    lang: 'python',
    time: '14:22',
  },
])

const isTyping = ref(false)
const inputText = ref('')
const contextHint = ref(true)
let msgId = 10

// 移动端视图切换
const mobileView = ref<'chat' | 'code'>('chat')
const isMobile = ref(false)

// 检测移动端
if (typeof window !== 'undefined') {
  const checkMobile = () => {
    isMobile.value = window.innerWidth < 768
  }
  checkMobile()
  window.addEventListener('resize', checkMobile)
}

const showCodeEditor = computed(() => !isMobile.value || mobileView.value === 'code')
const showAiPanel = computed(() => !isMobile.value || mobileView.value === 'chat')

const quickActions = [
  { label: '解释代码', prompt: '请解释当前选中的代码', icon: MessageSquare },
  { label: '生成测试', prompt: '为当前函数生成单元测试', icon: TestTube },
  { label: '重构代码', prompt: '重构并优化代码结构', icon: RotateCcw },
  { label: '查找 Bug', prompt: '分析代码中可能存在的 Bug', icon: Bug },
  { label: '添加注释', prompt: '为代码添加详细注释', icon: Wrench },
]

function nowTime(): string {
  return new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
}

async function sendMessage() {
  const text = inputText.value.trim()
  if (!text) return
  messages.value.push({ id: msgId++, role: 'user', content: text, isCode: false, time: nowTime() })
  inputText.value = ''
  contextHint.value = false
  isTyping.value = true
  await nextTick()
  if (messagesRef.value) messagesRef.value.scrollTop = messagesRef.value.scrollHeight
  setTimeout(() => {
    isTyping.value = false
    messages.value.push({
      id: msgId++,
      role: 'assistant',
      content: '正在分析您的代码……千问大模型已理解您的需求，建议如下优化方案。',
      isCode: false,
      time: nowTime(),
    })
    nextTick(() => {
      if (messagesRef.value) messagesRef.value.scrollTop = messagesRef.value.scrollHeight
    })
  }, 1500)
}

async function sendQuick(prompt: string) {
  inputText.value = prompt
  await sendMessage()
}

function clearMessages() {
  messages.value = []
}
function copyCode(content: string) {
  navigator.clipboard.writeText(content).catch(() => {})
}
</script>

<style scoped>
.coding-page {
  display: flex;
  flex-direction: column;
  height: calc(100vh - 88px);
  margin-top: 88px;
  background: var(--bg-base);
  overflow: hidden;
}
.ide-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 40px;
  min-height: 40px;
  background: var(--bg-surface);
  border-bottom: 1px solid var(--border-subtle);
  flex-shrink: 0;
}
.ide-tabs {
  display: flex;
  align-items: stretch;
  height: 100%;
  overflow-x: auto;
  scrollbar-width: none;
  flex: 1;
  min-width: 0;
}
.ide-tabs::-webkit-scrollbar {
  display: none;
}
.ide-tab {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 0 14px;
  height: 100%;
  font-size: var(--text-xs);
  font-family: var(--font-mono);
  color: var(--text-muted);
  border-right: 1px solid var(--border-subtle);
  white-space: nowrap;
  cursor: pointer;
  transition:
    color 0.15s,
    background 0.15s;
}
.ide-tab:hover {
  color: var(--text-secondary);
  background: rgba(255, 255, 255, 0.03);
}
.ide-tab.active {
  color: var(--text-primary);
  background: var(--bg-elevated);
  border-bottom: 2px solid var(--color-primary);
}
.tab-lang-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}
.tab-lang-dot.py {
  background: #3b82f6;
}
.tab-lang-dot.json {
  background: #f59e0b;
}
.tab-lang-dot.txt {
  background: var(--text-muted);
}
.tab-modified {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--color-warning);
  flex-shrink: 0;
}
.tab-close {
  opacity: 0;
  color: var(--text-muted);
  border-radius: 3px;
  padding: 2px;
  transition: opacity 0.15s;
  cursor: pointer;
}
.ide-tab:hover .tab-close,
.ide-tab.active .tab-close {
  opacity: 1;
}
.tab-close:hover {
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.1);
}
.tab-add {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  color: var(--text-muted);
  cursor: pointer;
  flex-shrink: 0;
  transition: color 0.15s;
}
.tab-add:hover {
  color: var(--text-secondary);
}
.ide-toolbar {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: 0 var(--space-4);
  flex-shrink: 0;
}
.toolbar-btn {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 4px 10px;
  font-size: var(--text-xs);
  color: var(--text-secondary);
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition:
    color 0.15s,
    background 0.15s;
}
.toolbar-btn:hover {
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.06);
}
.run-btn {
  color: var(--color-success);
}
.run-btn:hover {
  background: var(--color-success-dim);
}
.toolbar-divider {
  width: 1px;
  height: 18px;
  background: var(--border-subtle);
}
.toolbar-lang {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: var(--text-xs);
  color: var(--text-muted);
  font-family: var(--font-mono);
}
.ai-ready-badge {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 3px 10px;
  font-size: var(--text-xs);
  color: var(--color-success);
  background: var(--color-success-dim);
  border: 1px solid rgba(34, 197, 94, 0.2);
  border-radius: var(--radius-full);
}
.ai-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--color-success);
  animation: pulse-dot 0.5s ease-in-out infinite;
  animation-duration: 0.5s !important;
  animation-fill-mode: both;
}
@keyframes pulse-dot {
  0% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
  100% {
    opacity: 1;
  }
}
.ide-body {
  display: flex;
  flex: 1;
  overflow: hidden;
  min-height: 0;
}
.file-tree {
  width: 240px;
  min-width: 200px;
  display: flex;
  flex-direction: column;
  background: var(--bg-surface);
  border-right: 1px solid var(--border-subtle);
  overflow: hidden;
  flex-shrink: 0;
}
.tree-header {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 10px;
  font-size: var(--text-xs);
  font-weight: var(--weight-semibold);
  color: var(--text-muted);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  border-bottom: 1px solid var(--border-subtle);
  flex-shrink: 0;
}
.tree-header-actions {
  display: flex;
  align-items: center;
  gap: 2px;
  margin-left: auto;
}
.tree-action {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  color: var(--text-muted);
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition:
    color 0.15s,
    background 0.15s;
}
.tree-action:hover {
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.06);
}
.tree-scroll {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  scrollbar-width: thin;
  scrollbar-color: rgba(255, 255, 255, 0.08) transparent;
  padding-bottom: var(--space-4);
}
.tree-scroll::-webkit-scrollbar {
  width: 4px;
}
.tree-scroll::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.08);
  border-radius: 2px;
}
.tree-root-label {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 6px 8px;
  font-size: var(--text-xs);
  font-weight: var(--weight-semibold);
  color: var(--text-secondary);
  cursor: pointer;
}
.tree-root-label:hover {
  background: rgba(255, 255, 255, 0.03);
}
.chevron {
  color: var(--text-muted);
  transition: transform 0.15s;
  flex-shrink: 0;
}
.chevron.open {
  transform: rotate(90deg);
}
.folder-icon {
  color: #f59e0b;
  flex-shrink: 0;
}
.tree-item {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 4px 8px;
  font-size: var(--text-xs);
  color: var(--text-secondary);
  cursor: pointer;
  border-radius: 4px;
  margin: 1px 4px;
  transition:
    color 0.15s,
    background 0.15s;
}
.tree-item:hover {
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.04);
}
.tree-item.active {
  color: var(--text-primary);
  background: rgba(37, 99, 235, 0.12);
}
.file-lang-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  flex-shrink: 0;
}
.file-lang-dot.py {
  background: #3b82f6;
}
.file-lang-dot.json {
  background: #f59e0b;
}
.file-lang-dot.txt {
  background: var(--text-muted);
}
.tree-modified {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--color-warning);
  margin-left: auto;
  flex-shrink: 0;
}
.tree-divider {
  height: 1px;
  background: var(--border-subtle);
  margin: 8px 0;
}
.git-section-label {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 4px 10px;
  font-size: var(--text-xs);
  font-weight: var(--weight-semibold);
  color: var(--text-muted);
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.git-badge {
  margin-left: auto;
  padding: 1px 6px;
  font-size: 10px;
  background: rgba(37, 99, 235, 0.2);
  color: var(--color-primary-light);
  border-radius: var(--radius-full);
}
.git-file {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 3px 10px;
  font-size: var(--text-xs);
  color: var(--text-secondary);
  font-family: var(--font-mono);
}
.git-status {
  font-size: 10px;
  font-weight: var(--weight-bold);
  width: 14px;
  text-align: center;
}
.git-status.modified {
  color: var(--color-warning);
}
.git-status.added {
  color: var(--color-success);
}
.code-editor {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
  background: var(--bg-elevated);
  overflow: hidden;
}
.editor-breadcrumb {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 6px 12px;
  font-size: var(--text-xs);
  border-bottom: 1px solid var(--border-subtle);
  flex-shrink: 0;
  background: var(--bg-surface);
}
.bc {
  color: var(--text-muted);
}
.bc.active {
  color: var(--text-secondary);
}
.bc-sep {
  color: var(--text-muted);
}
.editor-scroll-area {
  flex: 1;
  display: flex;
  overflow-y: auto;
  overflow-x: auto;
  scrollbar-width: thin;
  scrollbar-color: rgba(255, 255, 255, 0.08) transparent;
  min-height: 0;
}
.editor-scroll-area::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}
.editor-scroll-area::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.08);
  border-radius: 3px;
}
.editor-gutter {
  min-width: 48px;
  padding: 12px 0;
  background: var(--bg-elevated);
  border-right: 1px solid var(--border-subtle);
  user-select: none;
  flex-shrink: 0;
  position: sticky;
  left: 0;
  z-index: 1;
}
.line-num {
  display: block;
  padding: 0 10px 0 8px;
  height: 22px;
  line-height: 22px;
  font-size: var(--text-xs);
  font-family: var(--font-mono);
  color: var(--text-muted);
  text-align: right;
  transition: color 0.1s;
}
.line-num.active {
  color: var(--text-primary);
}
.editor-content {
  flex: 1;
  padding: 12px 0;
  min-width: 0;
}
.code-line {
  display: block;
  height: 22px;
  line-height: 22px;
  padding: 0 16px;
  white-space: pre;
  font-size: var(--text-sm);
  font-family: var(--font-mono);
  color: #e2e8f0;
  cursor: text;
  position: relative;
  transition: background 0.1s;
}
.code-line:hover {
  background: rgba(255, 255, 255, 0.02);
}
.code-line.line-active {
  background: rgba(37, 99, 235, 0.08);
}
.code-line.line-ai {
  background: rgba(34, 197, 94, 0.05);
}
:deep(.kw) {
  color: #c084fc;
}
:deep(.str) {
  color: #86efac;
}
:deep(.cmt) {
  color: #6b7280;
  font-style: italic;
}
:deep(.cls) {
  color: #60a5fa;
}
:deep(.fn) {
  color: #fbbf24;
}
.inline-suggestion {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-left: 12px;
  padding: 2px 8px;
  background: rgba(37, 99, 235, 0.15);
  border: 1px solid rgba(37, 99, 235, 0.3);
  border-radius: var(--radius-sm);
  font-size: 11px;
  vertical-align: middle;
  animation: fadeIn 0.2s;
  animation-duration: 0.5s !important;
}
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateX(8px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}
.sug-badge {
  font-size: 10px;
  color: var(--color-primary-light);
  font-weight: var(--weight-semibold);
}
.sug-text {
  color: #86efac;
  font-family: var(--font-mono);
}
.sug-key {
  padding: 1px 5px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 3px;
  font-size: 10px;
  color: var(--text-secondary);
  font-family: var(--font-mono);
}
.sug-sep {
  color: var(--text-muted);
  font-size: 10px;
}
.editor-ai-bar {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: 6px 12px;
  background: var(--bg-surface);
  border-top: 1px solid var(--border-subtle);
  flex-shrink: 0;
}
.ai-bar-label {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: var(--text-xs);
  font-weight: var(--weight-semibold);
  color: var(--color-primary-light);
  margin-right: var(--space-2);
  flex-shrink: 0;
}
.ai-bar-btn {
  padding: 3px 10px;
  font-size: var(--text-xs);
  color: var(--text-secondary);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-full);
  cursor: pointer;
  transition: all 0.15s;
  white-space: nowrap;
}
.ai-bar-btn:hover {
  color: var(--text-primary);
  background: rgba(37, 99, 235, 0.1);
  border-color: rgba(37, 99, 235, 0.3);
}
.editor-statusbar {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: 4px 12px;
  background: var(--color-primary);
  flex-shrink: 0;
}
.st {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  color: rgba(255, 255, 255, 0.8);
}
.st.ok {
  color: #86efac;
}
.st.warn {
  color: #fde68a;
}
.ml-auto {
  margin-left: auto;
}
.ai-panel {
  width: 360px;
  min-width: 300px;
  display: flex;
  flex-direction: column;
  background: var(--bg-surface);
  border-left: 1px solid var(--border-subtle);
  overflow: hidden;
  flex-shrink: 0;
}
.ai-panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 14px 10px;
  border-bottom: 1px solid var(--border-subtle);
  flex-shrink: 0;
}
.ai-identity {
  display: flex;
  align-items: center;
  gap: 10px;
}
.qwen-avatar {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  flex-shrink: 0;
}
.panel-title {
  font-size: var(--text-sm);
  font-weight: var(--weight-semibold);
  color: var(--text-primary);
}
.panel-sub {
  font-size: 11px;
  color: var(--text-muted);
  margin-top: 1px;
}
.panel-btns {
  display: flex;
  align-items: center;
  gap: 4px;
}
.panel-icon-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  color: var(--text-muted);
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition:
    color 0.15s,
    background 0.15s;
}
.panel-icon-btn:hover {
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.06);
}
.model-selector {
  display: flex;
  gap: 4px;
  padding: 8px 12px;
  border-bottom: 1px solid var(--border-subtle);
  flex-shrink: 0;
}
.model-btn {
  flex: 1;
  padding: 4px 8px;
  font-size: 11px;
  color: var(--text-muted);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all 0.15s;
}
.model-btn:hover {
  color: var(--text-secondary);
  border-color: var(--border-default);
}
.model-btn.active {
  color: var(--color-primary-light);
  background: rgba(37, 99, 235, 0.12);
  border-color: rgba(37, 99, 235, 0.3);
}
.ai-messages {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-height: 0;
  scrollbar-width: thin;
  scrollbar-color: rgba(255, 255, 255, 0.08) transparent;
}
.ai-messages::-webkit-scrollbar {
  width: 4px;
}
.ai-messages::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.08);
  border-radius: 2px;
}
.welcome-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: var(--space-8) var(--space-4);
  text-align: center;
}
.welcome-icon {
  width: 44px;
  height: 44px;
  object-fit: contain;
  opacity: 0.9;
}
.qwen-icon-sm {
  width: 13px;
  height: 13px;
  object-fit: contain;
}
.qwen-icon-avatar {
  width: 18px;
  height: 18px;
  object-fit: contain;
}
.qwen-icon-msg {
  width: 14px;
  height: 14px;
  object-fit: contain;
}
.welcome-title {
  font-size: var(--text-sm);
  font-weight: var(--weight-semibold);
  color: var(--text-secondary);
}
.welcome-desc {
  font-size: var(--text-xs);
  color: var(--text-muted);
}
.msg-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.ai-message {
  display: flex;
  gap: 8px;
  align-items: flex-start;
  animation: msgIn 0.2s;
  animation-duration: 0.5s !important;
}
@keyframes msgIn {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.ai-message.user {
  flex-direction: row-reverse;
}
.msg-avatar {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.msg-avatar.assistant {
  color: white;
}
.msg-avatar.user {
  background: rgba(249, 115, 22, 0.2);
  color: var(--color-cta);
}
.msg-body {
  max-width: 85%;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.ai-message.user .msg-body {
  align-items: flex-end;
}
.msg-meta {
  display: flex;
  align-items: center;
  gap: 6px;
}
.msg-sender {
  font-size: 11px;
  font-weight: var(--weight-semibold);
  color: var(--text-muted);
}
.msg-time {
  font-size: 10px;
  color: var(--text-muted);
}
.msg-text {
  font-size: var(--text-xs);
  line-height: var(--leading-normal);
  color: var(--text-secondary);
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  padding: 8px 10px;
}
.ai-message.user .msg-text {
  background: rgba(37, 99, 235, 0.12);
  border-color: rgba(37, 99, 235, 0.2);
  color: var(--text-primary);
}
.msg-code-block {
  border-radius: var(--radius-md);
  overflow: hidden;
  border: 1px solid var(--border-subtle);
}
.code-block-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 5px 10px;
  background: var(--bg-border-area);
  border-bottom: 1px solid var(--border-subtle);
}
.code-lang {
  font-size: 11px;
  color: var(--text-muted);
  font-family: var(--font-mono);
}
.copy-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  color: var(--text-muted);
  cursor: pointer;
  transition: color 0.15s;
}
.copy-btn:hover {
  color: var(--text-primary);
}
.msg-code {
  margin: 0;
  padding: 10px 12px;
  font-size: 12px;
  font-family: var(--font-mono);
  color: #e2e8f0;
  background: var(--bg-elevated);
  overflow-x: auto;
  line-height: 1.7;
  white-space: pre;
}
.typing-dots {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 8px 12px;
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
}
.typing-dots span {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--text-muted);
  animation: blink 1.2s infinite;
  animation-duration: 0.5s !important;
}
.typing-dots span:nth-child(2) {
  animation-delay: 0.2s;
}
.typing-dots span:nth-child(3) {
  animation-delay: 0.4s;
}
@keyframes blink {
  0% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.3;
    transform: scale(0.8);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}
.msg-enter-active {
  transition: all 0.2s;
}
.msg-enter-from {
  opacity: 0;
  transform: translateY(8px);
}
.ai-quick-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  padding: 8px 12px;
  border-top: 1px solid var(--border-subtle);
  flex-shrink: 0;
}
.quick-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 10px;
  font-size: 11px;
  color: var(--text-secondary);
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-full);
  cursor: pointer;
  transition: all 0.15s;
  white-space: nowrap;
}
.quick-btn:hover {
  color: var(--text-primary);
  background: rgba(37, 99, 235, 0.1);
  border-color: rgba(37, 99, 235, 0.3);
}
.ai-input-area {
  padding: 10px 12px 12px;
  border-top: 1px solid var(--border-subtle);
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.context-hint {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 4px 8px;
  font-size: 11px;
  color: var(--color-primary-light);
  background: rgba(37, 99, 235, 0.08);
  border: 1px solid rgba(37, 99, 235, 0.2);
  border-radius: var(--radius-sm);
}
.context-hint button {
  margin-left: auto;
  color: var(--text-muted);
  cursor: pointer;
  display: flex;
  align-items: center;
}
.context-hint button:hover {
  color: var(--text-primary);
}
.input-wrapper {
  position: relative;
  display: flex;
  align-items: flex-end;
  gap: 6px;
}
.ai-input {
  flex: 1;
  resize: none;
  padding: 8px 10px;
  font-size: var(--text-xs);
  font-family: var(--font-body);
  color: var(--text-primary);
  background: var(--bg-elevated);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-md);
  outline: none;
  line-height: var(--leading-normal);
  transition:
    border-color 0.15s,
    box-shadow 0.15s;
  scrollbar-width: thin;
}
.ai-input:focus {
  border-color: var(--border-focus);
  box-shadow: 0 0 0 2px var(--color-primary-glow);
}
.ai-input::placeholder {
  color: var(--text-muted);
}
.send-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: var(--radius-md);
  background: var(--bg-border-area);
  color: var(--text-muted);
  cursor: not-allowed;
  flex-shrink: 0;
  transition: all 0.15s;
}
.send-btn.active {
  background: var(--color-primary);
  color: white;
  cursor: pointer;
}
.send-btn.active:hover {
  background: var(--color-primary-hover);
  box-shadow: var(--shadow-glow-blue);
  transform: translateY(-1px);
}
@media (max-width: 1024px) {
  .file-tree {
    width: 200px;
  }
  .ai-panel {
    width: 300px;
  }
}
/* 移动端视图切换器 */
.mobile-view-switcher {
  display: none;
  position: fixed;
  bottom: 88px;
  left: 50%;
  transform: translateX(-50%);
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-full);
  padding: 4px;
  z-index: 100;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
}
.switcher-tab {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  font-size: var(--text-xs);
  font-weight: var(--weight-medium);
  color: var(--text-muted);
  border-radius: var(--radius-full);
  transition: all 0.2s ease;
}
.switcher-tab.active {
  background: var(--color-primary);
  color: white;
  box-shadow: 0 2px 8px rgba(37, 99, 235, 0.3);
}
.switcher-tab:not(.active):active {
  background: rgba(255, 255, 255, 0.05);
}

@media (max-width: 768px) {
  .mobile-view-switcher {
    display: flex;
  }
  .file-tree {
    display: none;
  }
  .ai-panel {
    width: 100% !important;
    min-width: 100% !important;
    border-left: none;
  }
  .code-editor {
    width: 100% !important;
  }
  .coding-page {
    height: calc(100vh - 72px - 56px);
    margin-top: 72px;
    padding-bottom: 56px;
  }
  .ide-topbar {
    padding: 0 8px;
  }
  .ide-toolbar {
    display: none;
  }
  .ide-tabs {
    max-width: 100%;
  }
  .editor-ai-bar {
    overflow-x: auto;
    padding-bottom: 8px;
  }
  .ai-bar-btn {
    flex-shrink: 0;
  }
  .editor-statusbar {
    overflow-x: auto;
  }
  .ai-panel-header {
    padding: 10px 12px;
  }
  .ai-messages {
    padding: 8px;
  }
  .ai-quick-actions {
    overflow-x: auto;
    flex-wrap: nowrap;
    padding-bottom: 10px;
  }
  .quick-btn {
    flex-shrink: 0;
  }
  .ai-input {
    font-size: 16px; /* 防止iOS缩放 */
  }
}
</style>
