<template>
  <div class="coding-page">
    <!-- 顶部 Tab 栏 -->
    <header class="ide-topbar">
      <div class="ide-tabs">
        <button
          v-for="tab in tabs"
          :key="tab.name"
          class="ide-tab"
          :class="{ active: activeTab === tab.name }"
          @click="activeTab = tab.name"
        >
          <span class="tab-icon">{{ tab.icon }}</span>
          {{ tab.name }}
          <span v-if="tab.modified" class="tab-dot" />
        </button>
      </div>
      <div class="ide-toolbar">
        <button class="toolbar-btn" title="运行">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
        </button>
        <span class="toolbar-lang">Python</span>
        <span class="ai-badge">
          <span class="ai-dot" /> AI 就绪
        </span>
      </div>
    </header>

    <div class="ide-body">
      <!-- 左侧文件树 -->
      <aside class="file-tree">
        <div class="tree-header">
          <span>资源管理器</span>
        </div>
        <div class="tree-section">
          <div class="tree-project">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z" /><path d="M16 3H8a2 2 0 0 0-2 2v2h12V5a2 2 0 0 0-2-2z" /></svg>
            QWEN-PROJECT
          </div>
          <div
            v-for="file in fileTree"
            :key="file.name"
            class="tree-item"
            :class="{ active: activeTab === file.name, folder: file.isFolder }"
            @click="!file.isFolder && (activeTab = file.name)"
          >
            <span class="tree-indent" />
            <span class="tree-icon">{{ file.isFolder ? '📁' : getFileIcon(file.name) }}</span>
            <span>{{ file.name }}</span>
          </div>
        </div>
      </aside>

      <!-- 中间编辑器 -->
      <main class="code-editor">
        <div class="editor-gutter">
          <span v-for="n in codeLines.length" :key="n" class="line-num">{{ n }}</span>
        </div>
        <div class="editor-content">
          <!-- eslint-disable-next-line vue/no-v-html -->
          <pre class="editor-code"><code v-html="highlightedCode" /></pre>
          <!-- AI 内联建议 -->
          <div class="ai-inline-suggestion">
            <span class="suggestion-label">千问 AI 建议</span>
            <span class="suggestion-text">  # 添加类型注解: data: list[dict] -> str</span>
            <span class="suggestion-keys">Tab 接受</span>
          </div>
        </div>
      </main>

      <!-- 右侧 AI 面板 -->
      <aside class="ai-panel">
        <div class="ai-panel-header">
          <span class="ai-panel-title">千问 AI 助手</span>
          <span class="ai-status">
            <span class="ai-dot pulse" /> 在线
          </span>
        </div>

        <div ref="messagesRef" class="ai-messages">
          <div v-for="msg in messages" :key="msg.id" class="ai-message" :class="msg.role">
            <div class="msg-avatar">{{ msg.role === 'user' ? '你' : 'Q' }}</div>
            <div class="msg-body">
              <pre v-if="msg.isCode" class="msg-code"><code>{{ msg.content }}</code></pre>
              <p v-else>{{ msg.content }}</p>
            </div>
          </div>
          <div v-if="isTyping" class="ai-message assistant">
            <div class="msg-avatar">Q</div>
            <div class="msg-body typing">
              <span /><span /><span />
            </div>
          </div>
        </div>

        <div class="ai-quick-actions">
          <button v-for="action in quickActions" :key="action" class="quick-btn" @click="sendQuick(action)">
            {{ action }}
          </button>
        </div>

        <div class="ai-input-area">
          <textarea
            v-model="inputText"
            class="ai-input"
            placeholder="问千问 AI..."
            rows="3"
            @keydown.enter.ctrl="sendMessage"
          />
          <button class="ai-send-btn" :disabled="!inputText.trim()" @click="sendMessage">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" /></svg>
          </button>
        </div>
      </aside>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, nextTick } from 'vue'

interface Tab { name: string; icon: string; modified: boolean }
interface FileItem { name: string; isFolder: boolean }
interface Message { id: number; role: 'user' | 'assistant'; content: string; isCode: boolean }

const tabs = ref<Tab[]>([
  { name: 'main.py', icon: '🐍', modified: true },
  { name: 'utils.py', icon: '🐍', modified: false },
  { name: 'config.json', icon: '{}', modified: false },
])
const activeTab = ref('main.py')

const fileTree: FileItem[] = [
  { name: 'src', isFolder: true },
  { name: 'main.py', isFolder: false },
  { name: 'utils.py', isFolder: false },
  { name: 'models', isFolder: true },
  { name: 'agent.py', isFolder: false },
  { name: 'config.json', isFolder: false },
  { name: 'requirements.txt', isFolder: false },
]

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
  '        # ✨ AI 自动生成',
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

const highlightedCode = computed(() => {
  return codeLines.map(line => {
    return line
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/(import|from|class|def|return|for|in|if|self)/g, '<span class="kw">$1</span>')
      .replace(/("[^"]*")/g, '<span class="str">$1</span>')
      .replace(/(#.*$)/gm, '<span class="cmt">$1</span>')
      .replace(/(qwen|QwenAgent|Optional)/g, '<span class="cls">$1</span>')
      .replace(/(generate_report|process|__init__|chat)/g, '<span class="fn">$1</span>')
  }).join('\n')
})

function getFileIcon(name: string): string {
  if (name.endsWith('.py')) return '🐍'
  if (name.endsWith('.json')) return '{}'
  if (name.endsWith('.txt')) return '📄'
  return '📄'
}

const messages = ref<Message[]>([
  { id: 1, role: 'user', content: '帮我分析 generate_report 函数并添加类型注解', isCode: false },
  { id: 2, role: 'assistant', content: '分析完成！这个函数遍历数据列表并调用千问 API 处理每个条目。建议添加类型注解：\n\ndef generate_report(self, data: list[dict]) -> str:', isCode: false },
  { id: 3, role: 'assistant', content: 'def generate_report(self, data: list[dict]) -> str:\n    """生成报告，调用千问 API 处理每个数据条目"""\n    result: list[str] = []\n    for item in data:\n        result.append(self.process(item))\n    return "\\n".join(result)', isCode: true },
])

const isTyping = ref(false)
const inputText = ref('')
const messagesRef = ref<HTMLElement | null>(null)
const msgId = ref(10)

const quickActions = ['解释代码', '添加注释', '生成测试', '代码重构', '查找 Bug']

async function sendMessage() {
  if (!inputText.value.trim()) return
  messages.value.push({ id: msgId.value++, role: 'user', content: inputText.value, isCode: false })
  inputText.value = ''
  isTyping.value = true
  await nextTick()
  if (messagesRef.value) messagesRef.value.scrollTop = messagesRef.value.scrollHeight
  setTimeout(() => {
    isTyping.value = false
    messages.value.push({ id: msgId.value++, role: 'assistant', content: '正在分析您的代码，千问大模型理解了您的需求。建议如下...', isCode: false })
  }, 1500)
}

async function sendQuick(action: string) {
  inputText.value = action
  await sendMessage()
}
</script>
