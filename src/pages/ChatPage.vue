<template>
  <div class="chat-page">
    <!-- 移动端历史按钮（可拖动） -->
    <button
      v-if="isMobile && !showHistory"
      class="mobile-history-btn"
      :style="{ left: historyBtnPos.x + 'px', top: historyBtnPos.y + 'px' }"
      @click="handleHistoryBtnClick"
      @mousedown="startDrag"
      @touchstart="startDrag"
    >
      <Clock :size="20" />
    </button>

    <!-- 移动端遮罩 -->
    <Transition name="fade">
      <div v-if="isMobile && showHistory" class="mobile-overlay" @click="showHistory = false" />
    </Transition>

    <!-- 左侧历史面板 -->
    <aside class="history-panel" :class="{ 'mobile-open': isMobile && showHistory }">
      <div class="panel-header">
        <MessageSquare :size="16" />
        <span>对话历史</span>
        <button class="new-chat-btn" title="新建对话" @click="newChat">
          <Plus :size="14" />
        </button>
        <button v-if="isMobile" class="panel-close-btn" @click="showHistory = false">
          <X :size="14" />
        </button>
      </div>
      <div class="history-list">
        <div
          v-for="chat in chatHistory"
          :key="chat.id"
          class="history-item"
          :class="{ active: currentChatId === chat.id }"
          @click="selectChat(chat.id)"
        >
          <div class="history-icon">
            <MessageSquare :size="12" />
          </div>
          <div class="history-info">
            <span class="history-title">{{ chat.title }}</span>
            <span class="history-time">{{ chat.time }}</span>
          </div>
          <button class="history-delete" @click.stop="deleteChat(chat.id)">
            <Trash2 :size="12" />
          </button>
        </div>
      </div>
      <div class="panel-footer">
        <div class="model-selector">
          <span class="model-label">当前模型</span>
          <select v-model="currentModel" class="model-select">
            <option value="qwen-max">Qwen-Max</option>
            <option value="qwen-plus">Qwen-Plus</option>
            <option value="qwen-coder">Qwen-Coder</option>
          </select>
        </div>
      </div>
    </aside>

    <!-- 右侧对话区 -->
    <main class="chat-main">
      <!-- 对话头部 -->
      <header class="chat-header">
        <div class="chat-title-area">
          <h1 class="chat-title">{{ currentChat?.title || '新对话' }}</h1>
          <span class="chat-model-badge">{{ modelLabels[currentModel] }}</span>
        </div>
        <div class="chat-actions">
          <button class="action-btn" title="清空对话" @click="clearMessages">
            <Trash2 :size="16" />
          </button>
          <button class="action-btn" title="导出对话">
            <Download :size="16" />
          </button>
        </div>
      </header>

      <!-- 消息流 -->
      <div ref="messagesRef" class="messages-container">
        <!-- 欢迎卡片 -->
        <div v-if="messages.length === 0" class="welcome-section">
          <div class="welcome-avatar">
            <img src="@/assets/photo/qwen-logo.png" alt="Qwen" class="avatar-logo" />
          </div>
          <h2 class="welcome-title">你好，我是千问 AI 助手</h2>
          <p class="welcome-desc">
            我可以帮助你解答问题、编写代码、分析数据、创作内容等。请输入你的问题开始对话。
          </p>
          <div class="quick-prompts">
            <button
              v-for="prompt in quickPrompts"
              :key="prompt.text"
              class="quick-prompt-btn"
              @click="sendQuickPrompt(prompt.text)"
            >
              <component :is="prompt.icon" :size="14" />
              <span>{{ prompt.text }}</span>
            </button>
          </div>
        </div>

        <!-- 消息列表 -->
        <div v-else class="messages-list">
          <div
            v-for="msg in messages"
            :key="msg.id"
            class="message"
            :class="msg.role"
          >
            <div class="message-avatar" :class="msg.role">
              <img v-if="msg.role === 'assistant'" src="@/assets/photo/qwen-logo.png" alt="Qwen" class="avatar-logo" />
              <User v-else :size="18" />
            </div>
            <div class="message-content">
              <div class="message-header">
                <span class="message-sender">{{ msg.role === 'user' ? '你' : '千问 AI' }}</span>
                <span class="message-time">{{ msg.time }}</span>
              </div>
              <!-- AI 消息内容渲染 -->
              <div v-if="msg.role === 'assistant'" class="message-body markdown-body">
                <template v-for="(block, idx) in parseMessage(msg.content)" :key="idx">
                  <!-- eslint-disable-next-line vue/no-v-html -->
                  <div v-if="block.type === 'text'" class="text-block" v-html="block.content" />
                  <div v-else-if="block.type === 'code'" class="code-block">
                    <div class="code-header">
                      <span class="code-lang">{{ block.lang }}</span>
                      <button class="copy-btn" @click="copyCode(block.content)">
                        <Copy :size="12" />
                        复制
                      </button>
                    </div>
                    <pre><code>{{ block.content }}</code></pre>
                  </div>
                </template>
              </div>
              <!-- 用户消息 -->
              <div v-else class="message-body">
                <p>{{ msg.content }}</p>
              </div>
            </div>
          </div>

          <!-- 打字指示器 -->
          <div v-if="isTyping" class="message assistant">
            <div class="message-avatar assistant">
              <img src="@/assets/photo/qwen-logo.png" alt="Qwen" class="avatar-logo" />
            </div>
            <div class="message-content">
              <div class="typing-indicator">
                <span class="typing-dot" />
                <span class="typing-dot" />
                <span class="typing-dot" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 输入区 -->
      <div class="input-area">
        <div class="input-container">
          <textarea
            v-model="inputText"
            class="chat-input"
            placeholder="输入你的问题... (Shift+Enter 换行，Enter 发送)"
            rows="1"
            @keydown.enter.exact.prevent="sendMessage"
            @input="autoResize"
          />
          <button
            class="send-btn"
            :class="{ active: inputText.trim() }"
            :disabled="!inputText.trim() || isTyping"
            @click="sendMessage"
          >
            <Send :size="18" />
          </button>
        </div>
        <div class="input-hint">
          <span>千问 AI 可能会产生不准确的信息，请注意甄别</span>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, nextTick, onMounted } from 'vue'
import { marked } from 'marked'
import {
  MessageSquare,
  Plus,
  Trash2,
  Download,
  User,
  Send,
  Copy,
  Code,
  Sparkles,
  FileText,
  Lightbulb,
  Menu,
  X,
  Clock,
} from 'lucide-vue-next'

interface Message {
  id: number
  role: 'user' | 'assistant'
  content: string
  time: string
}

interface Chat {
  id: string
  title: string
  time: string
  messages: Message[]
}

interface MessageBlock {
  type: 'text' | 'code'
  content: string
  lang?: string
}

// 模型配置
const currentModel = ref('qwen-max')
const modelLabels: Record<string, string> = {
  'qwen-max': 'Qwen-Max',
  'qwen-plus': 'Qwen-Plus',
  'qwen-coder': 'Qwen-Coder',
}

// 移动端状态
const isMobile = ref(false)
const showHistory = ref(false)
const historyBtnPos = ref({ x: 16, y: 80 })
let isDragging = false
let dragStart = { x: 0, y: 0 }
let dragDistance = 0

// 对话历史（预设数据）
const chatHistory = ref<Chat[]>([
  {
    id: '1',
    title: 'Vue 3 组合式 API 详解',
    time: '今天 14:30',
    messages: [
      { id: 1, role: 'user' as const, content: '请解释一下 Vue 3 的组合式 API', time: '14:20' },
      { id: 2, role: 'assistant' as const, content: 'Vue 3 组合式 API 是一种新的组件逻辑组织方式。它使用 `setup()` 函数，让相关逻辑集中在一起，便于复用和维护。\n\n核心概念包括：\n1. **ref** - 创建响应式引用\n2. **reactive** - 创建响应式对象\n3. **computed** - 计算属性\n4. **watch** - 侦听器', time: '14:21' },
      { id: 3, role: 'user' as const, content: 'ref 和 reactive 有什么区别？', time: '14:25' },
      { id: 4, role: 'assistant' as const, content: '主要区别：\n\n- **ref** 用于基本类型，访问时需要 `.value`\n- **reactive** 用于对象，直接访问属性\n\n```javascript\nconst count = ref(0)\nconsole.log(count.value)\n\nconst state = reactive({ name: \'Qwen\' })\nconsole.log(state.name)\n```', time: '14:26' },
    ],
  },
  {
    id: '2',
    title: 'Python 数据分析入门',
    time: '昨天',
    messages: [
      { id: 1, role: 'user' as const, content: '如何用 Python 读取 CSV 文件？', time: '10:15' },
      { id: 2, role: 'assistant' as const, content: '推荐使用 pandas 库：\n\n```python\nimport pandas as pd\n\n# 读取 CSV\ndf = pd.read_csv(\'data.csv\')\n\n# 查看前5行\nprint(df.head())\n```\n\npandas 提供了强大的数据处理能力。', time: '10:16' },
    ],
  },
  {
    id: '3',
    title: '如何优化 React 性能',
    time: '3天前',
    messages: [
      { id: 1, role: 'user' as const, content: 'React 应用性能优化的方法有哪些？', time: '09:30' },
      { id: 2, role: 'assistant' as const, content: 'React 性能优化的常见方法：\n\n1. **React.memo** - 避免不必要的重渲染\n2. **useMemo / useCallback** - 缓存计算结果和函数\n3. **代码分割** - 使用 React.lazy 和 Suspense\n4. **虚拟列表** - 处理大量数据\n5. **避免内联函数** - 减少子组件重渲染', time: '09:31' },
    ],
  },
  {
    id: '4',
    title: '机器学习基础概念',
    time: '上周',
    messages: [
      { id: 1, role: 'user' as const, content: '什么是监督学习和无监督学习？', time: '15:00' },
      { id: 2, role: 'assistant' as const, content: '**监督学习**：使用带标签的数据训练模型，如分类和回归任务。\n\n**无监督学习**：使用无标签数据，让模型自行发现模式，如聚类和降维。\n\n常见算法：\n- 监督：线性回归、决策树、神经网络\n- 无监督：K-means、PCA', time: '15:01' },
    ],
  },
])
const currentChatId = ref('1')

// 当前对话
const currentChat = computed(() => chatHistory.value.find(c => c.id === currentChatId.value))

// 消息列表
const messages = ref<Message[]>([])
const messagesRef = ref<HTMLElement | null>(null)

// 输入状态
const inputText = ref('')
const isTyping = ref(false)
let messageId = 1

// 快捷提示
const quickPrompts = [
  { text: '帮我写一段 Python 代码', icon: Code },
  { text: '解释什么是机器学习', icon: Lightbulb },
  { text: '帮我润色这段文字', icon: FileText },
  { text: '给我一些创意建议', icon: Sparkles },
]

// 获取当前时间
const getTime = () => {
  return new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
}

// 配置 marked
marked.setOptions({
  breaks: true,
  gfm: true,
})

// 解析消息内容（识别代码块）
const parseMessage = (content: string): MessageBlock[] => {
  const blocks: MessageBlock[] = []
  const codeBlockRegex = /```(\w+)?\n([\s\S]*?)```/g
  let lastIndex = 0
  let match

  while ((match = codeBlockRegex.exec(content)) !== null) {
    // 添加代码块前的文本
    if (match.index > lastIndex) {
      const text = content.slice(lastIndex, match.index).trim()
      if (text) {
        blocks.push({ type: 'text', content: marked.parse(text) as string })
      }
    }
    // 添加代码块
    blocks.push({
      type: 'code',
      content: match[2].trim(),
      lang: match[1] || 'text',
    })
    lastIndex = match.index + match[0].length
  }

  // 添加剩余文本
  if (lastIndex < content.length) {
    const text = content.slice(lastIndex).trim()
    if (text) {
      blocks.push({ type: 'text', content: marked.parse(text) as string })
    }
  }

  return blocks.length > 0 ? blocks : [{ type: 'text', content: '' }]
}

// 发送消息
const sendMessage = async () => {
  const text = inputText.value.trim()
  if (!text || isTyping.value) return

  // 添加用户消息
  messages.value.push({
    id: messageId++,
    role: 'user',
    content: text,
    time: getTime(),
  })

  inputText.value = ''
  isTyping.value = true

  await nextTick()
  scrollToBottom()

  // 模拟 AI 响应
  setTimeout(() => {
    const responses = [
      '这是一个很好的问题！让我来详细解答。\n\n首先，我们需要理解核心概念...',
      '我来帮你分析这个问题。\n\n```python\ndef example():\n    print("Hello, World!")\n    return True\n```\n\n这段代码展示了基本的函数定义。',
      '根据你的需求，我建议采用以下方案：\n\n1. 第一步：明确需求\n2. 第二步：设计方案\n3. 第三步：实施验证\n\n希望这些建议对你有帮助！',
    ]

    messages.value.push({
      id: messageId++,
      role: 'assistant',
      content: responses[Math.floor(Math.random() * responses.length)],
      time: getTime(),
    })

    isTyping.value = false
    nextTick(() => scrollToBottom())
  }, 1500)
}

// 快捷提示发送
const sendQuickPrompt = (text: string) => {
  inputText.value = text
  sendMessage()
}

// 滚动到底部
const scrollToBottom = () => {
  if (messagesRef.value) {
    messagesRef.value.scrollTop = messagesRef.value.scrollHeight
  }
}

// 自动调整输入框高度
const autoResize = (event: Event) => {
  const target = event.target as HTMLTextAreaElement
  target.style.height = 'auto'
  target.style.height = Math.min(target.scrollHeight, 200) + 'px'
}

// 复制代码
const copyCode = (code: string) => {
  navigator.clipboard.writeText(code)
}

// 新建对话
const newChat = () => {
  const id = Date.now().toString()
  chatHistory.value.unshift({
    id,
    title: '新对话',
    time: '刚刚',
    messages: [],
  })
  currentChatId.value = id
  messages.value = []
}

// 选择对话
const selectChat = (id: string) => {
  currentChatId.value = id
  const chat = chatHistory.value.find(c => c.id === id)
  if (chat) {
    messages.value = [...chat.messages]
  }
}

// 删除对话
const deleteChat = (id: string) => {
  chatHistory.value = chatHistory.value.filter(c => c.id !== id)
  if (currentChatId.value === id && chatHistory.value.length > 0) {
    currentChatId.value = chatHistory.value[0].id
  }
}

// 清空消息
const clearMessages = () => {
  messages.value = []
}

onMounted(() => {
  scrollToBottom()
  // 检测移动端
  isMobile.value = window.innerWidth < 768
  window.addEventListener('resize', () => {
    isMobile.value = window.innerWidth < 768
  })
})

// 拖动按钮
const startDrag = (e: MouseEvent | TouchEvent) => {
  isDragging = true
  dragDistance = 0
  const clientX = e instanceof MouseEvent ? e.clientX : e.touches[0].clientX
  const clientY = e instanceof MouseEvent ? e.clientY : e.touches[0].clientY
  dragStart = { x: clientX - historyBtnPos.value.x, y: clientY - historyBtnPos.value.y }

  const moveFn = (moveEvent: MouseEvent | TouchEvent) => {
    if (!isDragging) return
    const moveClientX = moveEvent instanceof MouseEvent ? moveEvent.clientX : moveEvent.touches[0].clientX
    const moveClientY = moveEvent instanceof MouseEvent ? moveEvent.clientY : moveEvent.touches[0].clientY
    const deltaX = moveClientX - dragStart.x - historyBtnPos.value.x
    const deltaY = moveClientY - dragStart.y - historyBtnPos.value.y
    dragDistance = Math.sqrt(deltaX * deltaX + deltaY * deltaY)
    
    // 限制在视口范围内（clientY 已经是相对于视口的）
    const newX = moveClientX - dragStart.x
    const newY = moveClientY - dragStart.y
    
    historyBtnPos.value.x = Math.max(0, Math.min(window.innerWidth - 56, newX))
    historyBtnPos.value.y = Math.max(60, Math.min(window.innerHeight - 56, newY))
  }

  const endFn = () => {
    isDragging = false
    document.removeEventListener('mousemove', moveFn)
    document.removeEventListener('touchmove', moveFn)
    document.removeEventListener('mouseup', endFn)
    document.removeEventListener('touchend', endFn)
  }

  document.addEventListener('mousemove', moveFn)
  document.addEventListener('touchmove', moveFn)
  document.addEventListener('mouseup', endFn)
  document.addEventListener('touchend', endFn)
}

// 处理按钮点击（拖动距离小于5px时才触发）
const handleHistoryBtnClick = () => {
  if (dragDistance < 5) {
    showHistory.value = true
  }
}
</script>

<style scoped>
.chat-page {
  display: flex;
  height: calc(100vh - 72px);
  margin-top: 72px;
  background: var(--bg-base);
}

/* 左侧历史面板 */
.history-panel {
  width: 280px;
  display: flex;
  flex-direction: column;
  background: var(--bg-surface);
  border-right: 1px solid var(--border-subtle);
  flex-shrink: 0;
}

.panel-header {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 16px;
  border-bottom: 1px solid var(--border-subtle);
  font-size: var(--text-sm);
  font-weight: var(--weight-semibold);
  color: var(--text-secondary);
}

.new-chat-btn {
  margin-left: auto;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  color: var(--text-muted);
  background: var(--bg-elevated);
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: all 0.15s;
}

.new-chat-btn:hover {
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.1);
}

.panel-close-btn {
  display: none;
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-muted);
  background: var(--bg-elevated);
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: all 0.15s;
}

.panel-close-btn:hover {
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.1);
}

.history-list {
  flex: 1;
  overflow-y: auto;
  padding: 8px;
}

.history-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all 0.15s;
}

.history-item:hover {
  background: rgba(255, 255, 255, 0.04);
}

.history-item.active {
  background: rgba(37, 99, 235, 0.1);
}

.history-icon {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-elevated);
  border-radius: var(--radius-sm);
  color: var(--text-muted);
}

.history-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.history-title {
  font-size: var(--text-xs);
  font-weight: var(--weight-medium);
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.history-time {
  font-size: 10px;
  color: var(--text-muted);
}

.history-delete {
  opacity: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  color: var(--text-muted);
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: all 0.15s;
}

.history-item:hover .history-delete {
  opacity: 1;
}

.history-delete:hover {
  color: #ef4444;
  background: rgba(239, 68, 68, 0.1);
}

.panel-footer {
  padding: 12px;
  border-top: 1px solid var(--border-subtle);
}

.model-selector {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.model-label {
  font-size: 10px;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.model-select {
  width: 100%;
  padding: 8px 10px;
  font-size: var(--text-xs);
  color: var(--text-primary);
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-sm);
  cursor: pointer;
  direction: rtl;
}

.model-select option {
  direction: ltr;
  background: var(--bg-elevated);
  color: var(--text-primary);
}

/* 右侧对话区 */
.chat-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.chat-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 24px;
  border-bottom: 1px solid var(--border-subtle);
  background: var(--bg-surface);
  flex-shrink: 0;
}

.chat-title-area {
  display: flex;
  align-items: center;
  gap: 12px;
}

.chat-title {
  font-size: var(--text-lg);
  font-weight: var(--weight-semibold);
  color: var(--text-primary);
}

.chat-model-badge {
  padding: 4px 10px;
  font-size: 10px;
  font-weight: var(--weight-semibold);
  color: var(--color-primary-light);
  background: rgba(37, 99, 235, 0.1);
  border: 1px solid rgba(37, 99, 235, 0.2);
  border-radius: var(--radius-full);
}

.chat-actions {
  display: flex;
  gap: 8px;
}

.action-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  color: var(--text-muted);
  background: var(--bg-elevated);
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: all 0.15s;
}

.action-btn:hover {
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.1);
}

/* 消息容器 */
.messages-container {
  flex: 1;
  overflow-y: auto;
  padding: 24px;
}

/* 欢迎区域 */
.welcome-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 60px 24px;
  max-width: 600px;
  margin: 0 auto;
}

.welcome-avatar {
  width: 72px;
  height: 72px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-lg);
  margin-bottom: var(--space-4);
}

.avatar-logo {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.welcome-title {
  font-size: var(--text-2xl);
  font-weight: var(--weight-bold);
  color: var(--text-primary);
  margin-bottom: var(--space-2);
}

.welcome-desc {
  font-size: var(--text-sm);
  color: var(--text-secondary);
  line-height: var(--leading-relaxed);
  margin-bottom: var(--space-6);
}

.quick-prompts {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: center;
}

.quick-prompt-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  font-size: var(--text-xs);
  color: var(--text-secondary);
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-full);
  cursor: pointer;
  transition: all 0.15s;
}

.quick-prompt-btn:hover {
  color: var(--text-primary);
  border-color: var(--border-default);
  background: var(--bg-elevated);
}

/* 消息列表 */
.messages-list {
  max-width: 800px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.message {
  display: flex;
  gap: 12px;
}

.message.user {
  flex-direction: row-reverse;
}

.message-avatar {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-sm);
  flex-shrink: 0;
}

.message-avatar.user {
  background: rgba(249, 115, 22, 0.15);
  color: var(--color-cta);
}

.message-avatar.assistant {
  padding: 4px;
}

.message-avatar .avatar-logo {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.message-content {
  flex: 1;
  min-width: 0;
}

.message-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;
}

.message.user .message-header {
  flex-direction: row-reverse;
}

.message-sender {
  font-size: var(--text-xs);
  font-weight: var(--weight-semibold);
  color: var(--text-secondary);
}

.message-time {
  font-size: 10px;
  color: var(--text-muted);
}

.message-body {
  font-size: var(--text-sm);
  color: var(--text-secondary);
  line-height: var(--leading-relaxed);
}

.message.user .message-body {
  display: inline-flex;
  align-items: center;
  padding: 12px 16px;
  background: rgba(37, 99, 235, 0.1);
  border-radius: var(--radius-lg);
  color: var(--text-primary);
  min-height: 44px;
}

/* 代码块样式 */
.text-block {
  word-break: break-word;
}

/* Markdown 样式 */
.markdown-body :deep(p) {
  margin: 0 0 12px;
}

.markdown-body :deep(p:last-child) {
  margin-bottom: 0;
}

.markdown-body :deep(strong) {
  font-weight: var(--weight-bold);
  color: var(--text-primary);
}

.markdown-body :deep(em) {
  font-style: italic;
}

.markdown-body :deep(ul),
.markdown-body :deep(ol) {
  margin: 8px 0;
  padding-left: 20px;
}

.markdown-body :deep(li) {
  margin: 4px 0;
}

.markdown-body :deep(code:not(pre code)) {
  padding: 2px 6px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
  font-family: var(--font-mono);
  font-size: 0.9em;
}

.markdown-body :deep(h1),
.markdown-body :deep(h2),
.markdown-body :deep(h3) {
  margin: 16px 0 8px;
  font-weight: var(--weight-bold);
  color: var(--text-primary);
}

.markdown-body :deep(h1) { font-size: 1.4em; }
.markdown-body :deep(h2) { font-size: 1.2em; }
.markdown-body :deep(h3) { font-size: 1.1em; }

.code-block {
  margin: 12px 0;
  border-radius: var(--radius-md);
  overflow: hidden;
  background: #0d0d0d;
  border: 1px solid var(--border-subtle);
}

.code-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  background: rgba(255, 255, 255, 0.03);
  border-bottom: 1px solid var(--border-subtle);
}

.code-lang {
  font-size: 10px;
  color: var(--text-muted);
  font-family: var(--font-mono);
  text-transform: uppercase;
}

.copy-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 10px;
  color: var(--text-muted);
  cursor: pointer;
  transition: color 0.15s;
}

.copy-btn:hover {
  color: var(--text-primary);
}

.code-block pre {
  margin: 0;
  padding: 12px;
  overflow-x: auto;
}

.code-block code {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: #e2e8f0;
  line-height: 1.6;
}

/* 打字指示器 */
.typing-indicator {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 12px 16px;
  background: var(--bg-surface);
  border-radius: var(--radius-lg);
}

.typing-dot {
  width: 6px;
  height: 6px;
  background: var(--text-muted);
  border-radius: 50%;
  animation: typingBounce 1.4s infinite ease-in-out;
  animation-duration: 0.5s !important;
}

.typing-dot:nth-child(1) { animation-delay: 0s; }
.typing-dot:nth-child(2) { animation-delay: 0.2s; }
.typing-dot:nth-child(3) { animation-delay: 0.4s; }

@keyframes typingBounce {
  0%, 60%, 100% { transform: translateY(0); }
  30% { transform: translateY(-4px); }
}

/* 输入区 */
.input-area {
  padding: 16px 24px 24px;
  background: var(--bg-base);
  flex-shrink: 0;
}

.input-container {
  max-width: 800px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  transition: border-color 0.15s;
}

.input-container:focus-within {
  border-color: var(--color-primary);
}

.chat-input {
  flex: 1;
  resize: none;
  font-size: var(--text-sm);
  color: var(--text-primary);
  background: transparent;
  border: none;
  outline: none;
  line-height: 1.5;
  max-height: 200px;
  vertical-align: middle;
  display: inline-block;
}

.chat-input::placeholder {
  color: var(--text-muted);
}

.send-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background: var(--bg-elevated);
  color: var(--text-muted);
  border-radius: var(--radius-md);
  cursor: not-allowed;
  transition: all 0.15s;
  flex-shrink: 0;
}

.send-btn.active {
  background: var(--color-primary);
  color: white;
  cursor: pointer;
}

.send-btn.active:hover {
  background: var(--color-primary-hover);
  transform: translateY(-1px);
}

.input-hint {
  max-width: 800px;
  margin: 8px auto 0;
  font-size: 10px;
  color: var(--text-muted);
  text-align: center;
}

/* 响应式 */
@media (max-width: 768px) {
  .chat-page {
    position: relative;
    height: calc(100vh - 60px);
    margin-top: 60px;
  }

  .mobile-history-btn {
    position: fixed;
    z-index: 150;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 48px;
    height: 48px;
    background: rgba(10, 10, 10, 0.6);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: var(--radius-full);
    color: var(--text-secondary);
    cursor: grab;
    backdrop-filter: blur(10px);
    transition: all 0.15s;
    touch-action: none;
  }

  .mobile-history-btn:active {
    cursor: grabbing;
    background: rgba(10, 10, 10, 0.8);
    transform: scale(1.05);
  }

  .mobile-history-btn:hover {
    color: var(--text-primary);
    background: rgba(10, 10, 10, 0.8);
    border-color: rgba(255, 255, 255, 0.15);
  }

  .mobile-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 140;
  }

  .history-panel {
    position: fixed;
    top: 0;
    left: 0;
    width: 280px;
    height: 100vh;
    z-index: 150;
    transform: translateX(-100%);
    transition: transform 0.3s ease;
  }

  .history-panel.mobile-open {
    transform: translateX(0);
  }

  .panel-close-btn {
    display: flex !important;
  }

  .chat-header {
    padding: 12px 16px;
  }

  .chat-title {
    font-size: var(--text-base);
  }

  .chat-model-badge {
    font-size: 9px;
    padding: 3px 8px;
  }

  .messages-container {
    padding: 16px;
  }

  .messages-list {
    max-width: 100%;
  }

  .message-body {
    font-size: var(--text-xs);
  }

  .message.user .message-body {
    padding: 10px 12px;
    min-height: 40px;
  }

  .message-avatar {
    width: 32px;
    height: 32px;
  }

  .code-block {
    margin: 8px 0;
  }

  .code-header {
    padding: 6px 10px;
  }

  .code-lang {
    font-size: 9px;
  }

  .copy-btn {
    font-size: 9px;
  }

  .code-block pre {
    padding: 10px;
  }

  .code-block code {
    font-size: 11px;
  }

  .input-area {
    padding: 12px 16px 16px;
  }

  .input-container {
    padding: 10px 12px;
  }

  .chat-input {
    font-size: var(--text-xs);
  }

  .send-btn {
    width: 36px;
    height: 36px;
  }

  .input-hint {
    font-size: 9px;
  }

  .quick-prompts {
    flex-direction: column;
    gap: 6px;
  }

  .quick-prompt-btn {
    width: 100%;
    justify-content: flex-start;
    font-size: 11px;
  }

  .welcome-section {
    padding: 40px 16px;
  }

  .welcome-avatar {
    width: 56px;
    height: 56px;
    margin-bottom: 12px;
  }

  .welcome-title {
    font-size: var(--text-lg);
  }

  .welcome-desc {
    font-size: var(--text-xs);
  }
}

/* 动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
  animation-duration: 0.5s !important;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
