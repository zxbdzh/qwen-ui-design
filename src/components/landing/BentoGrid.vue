<template>
  <section class="bento-section">
    <div class="container">
      <div class="section-header" ref="headerRef">
        <span class="section-tag">核心能力</span>
        <h2 class="section-title">
          一个模型，
          <span class="text-gradient-blue">无所不能</span>
        </h2>
      </div>

      <div class="bento-grid">
        <!-- 大卡 1：AI Coding -->
        <RouterLink
          to="/coding"
          class="bento-card bento-large reveal-item"
          :style="{ '--delay': '0ms' }"
        >
          <div class="card-content">
            <span class="card-tag">AI编程</span>
            <h3 class="card-title">
              AI 驱动的
              <br />
              智能编程助手
            </h3>
            <p class="card-desc">代码生成、补全、重构、解释，让编程效率提升 10 倍</p>
            <span class="card-link">
              探索功能
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </span>
          </div>
          <div class="card-visual code-preview" aria-hidden="true">
            <pre class="code-block"><code><span class="tok-keyword">def</span> <span class="tok-fn">generate_report</span>(data):
  <span class="tok-comment"># AI 自动生成</span>
  result = <span class="tok-string">""</span>
  <span class="tok-keyword">for</span> item <span class="tok-keyword">in</span> data:
    result += process(item)
  <span class="tok-keyword">return</span> result</code></pre>
            <div class="ai-suggestion">
              <span class="ai-dot" />
              <span>AI 建议：添加类型注解和错误处理</span>
            </div>
          </div>
        </RouterLink>

        <!-- 大卡 2：Workflow -->
        <RouterLink
          to="/workflow"
          class="bento-card bento-large bento-dark reveal-item"
          :style="{ '--delay': '100ms' }"
        >
          <div class="card-content">
            <span class="card-tag card-tag-green">Workflow</span>
            <h3 class="card-title">
              AI 工作流
              <br />
              可视化编排
            </h3>
            <p class="card-desc">拖拽节点，连接 AI 能力，构建自动化流程</p>
            <span class="card-link">
              开始编排
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </span>
          </div>
          <div class="card-visual workflow-preview dot-grid" aria-hidden="true">
            <div class="wf-node wf-node-trigger">触发器</div>
            <div class="wf-arrow">→</div>
            <div class="wf-node wf-node-llm">千问 LLM</div>
            <div class="wf-arrow">→</div>
            <div class="wf-node wf-node-output">输出</div>
          </div>
        </RouterLink>

        <!-- 中卡：对话 -->
        <RouterLink
          to="/chat"
          class="bento-card bento-medium reveal-item"
          :style="{ '--delay': '200ms' }"
        >
          <div class="card-content">
            <span class="card-tag">千问对话</span>
            <h3 class="card-title">
              智能问答
              <br />
              无所不知
            </h3>
          </div>
          <div class="card-visual chat-preview" aria-hidden="true">
            <div class="chat-msg user">帮我分析这段代码</div>
            <div class="chat-msg ai">
              <span v-if="showTypingDots" class="typing-dots">
                <span class="typing-dot" />
                <span class="typing-dot" />
                <span class="typing-dot" />
              </span>
              <span v-if="streamedText" class="streamed-text">{{ streamedText }}</span>
            </div>
          </div>
        </RouterLink>

        <!-- 中卡：万相 -->
        <RouterLink
          to="/vision"
          class="bento-card bento-medium bento-vision reveal-item"
          :style="{ '--delay': '300ms' }"
        >
          <div class="card-content">
            <span class="card-tag card-tag-warm">万相图像</span>
            <h3 class="card-title">
              文生图
              <br />
              无限创意
            </h3>
          </div>
          <div class="card-visual vision-preview" aria-hidden="true">
            <video
              src="/src/assets/media/wanxiang-promo.mp4"
              muted
              autoplay
              loop
              playsinline
              preload="none"
              class="vision-video"
            />
          </div>
        </RouterLink>

        <!-- 小卡：数据 1-6 -->
        <div
          v-for="(stat, index) in stats"
          :key="stat.label"
          :ref="el => statRefs[index] = el as HTMLElement"
          class="bento-card bento-small reveal-item"
          :style="{ '--delay': `${400 + index * 50}ms` }"
        >
          <span class="stat-num" :class="stat.colorClass">{{ stat.display }}</span>
          <span class="stat-label">{{ stat.label }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'

// 滚动触发动画
const headerRef = ref<HTMLElement | null>(null)
let headerObserver: IntersectionObserver | null = null
let cardObserver: IntersectionObserver | null = null

// 流式输出状态
const showTypingDots = ref(false)
const streamedText = ref('')
const fullText = '这是一个递归函数，用于遍历数据结构...'

// 流式输出控制
let streamTimeout: ReturnType<typeof setTimeout> | null = null
let charIndex = 0

// 统计数据
const statRefs = ref<HTMLElement[]>([])
const stats = reactive([
  { target: 1000000, display: '0', label: '企业客户', colorClass: 'text-gradient-blue', animated: false },
  { target: 400, display: '0+', label: '开源模型', colorClass: 'text-gradient-warm', animated: false },
  { target: 1, display: '#0', label: '全球开源榜首', colorClass: 'text-gradient-blue', animated: false },
  { target: 200000, display: '0', label: '衍生模型', colorClass: 'text-gradient-warm', animated: false },
  { target: 99, display: '0%', label: '用户满意度', colorClass: 'text-gradient-warm', animated: false },
  { target: 24, display: '7×0h', label: '全天候服务', colorClass: 'text-gradient-blue', animated: false },
])

// 数字动画
function animateNumber(stat: typeof stats[0]) {
  if (stat.animated) return
  stat.animated = true

  const duration = 2000
  const startTime = window.performance.now()

  function update(currentTime: number) {
    const elapsed = currentTime - startTime
    const progress = Math.min(elapsed / duration, 1)
    const eased = 1 - Math.pow(1 - progress, 4)

    const current = Math.floor(stat.target * eased)

    if (stat.target >= 10000) {
      stat.display = Math.floor(current / 10000) + '万+'
    } else if (stat.label === '全球开源榜首') {
      stat.display = '#' + current
    } else if (stat.label === '用户满意度') {
      stat.display = current + '%'
    } else if (stat.label === '全天候服务') {
      stat.display = '7×24h'
    } else {
      stat.display = current + '+'
    }

    if (progress < 1) {
      requestAnimationFrame(update)
    }
  }

  requestAnimationFrame(update)
}

const startStreaming = () => {
  // 先显示打字点
  showTypingDots.value = true

  // 1.5秒后开始流式输出
  setTimeout(() => {
    showTypingDots.value = false
    streamNextChar()
  }, 1500)
}

const streamNextChar = () => {
  if (charIndex < fullText.length) {
    streamedText.value += fullText[charIndex]
    charIndex++
    streamTimeout = setTimeout(streamNextChar, 50 + Math.random() * 30)
  }
}

onMounted(() => {
  // 标题入场动画
  if (headerRef.value) {
    headerObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed')
          }
        })
      },
      { threshold: 0.2 }
    )
    headerObserver.observe(headerRef.value)
  }

  // 卡片入场动画
  const cards = document.querySelectorAll('.reveal-item')
  cardObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed')

          // 检测到对话卡片进入视口，启动流式输出
          if (entry.target.classList.contains('bento-medium')) {
            const tag = entry.target.querySelector('.card-tag')
            if (tag?.textContent === '千问对话' && !showTypingDots.value && !streamedText.value) {
              startStreaming()
            }
          }

          // 检测统计卡片，启动数字动画
          if (entry.target.classList.contains('bento-small')) {
            const index = Array.from(cards).indexOf(entry.target)
            const visibleStats = cards.length - stats.length
            if (index >= visibleStats) {
              const statIndex = index - visibleStats
              if (statIndex >= 0 && statIndex < stats.length) {
                animateNumber(stats[statIndex])
              }
            }
          }
        }
      })
    },
    { threshold: 0.3 }
  )
  cards.forEach(card => cardObserver?.observe(card))
})

onUnmounted(() => {
  headerObserver?.disconnect()
  cardObserver?.disconnect()
  if (streamTimeout) clearTimeout(streamTimeout)
})
</script>

<style scoped>
.bento-section {
  padding: var(--space-24) 0;
}

/* 标题入场动画 */
.section-header {
  text-align: center;
  margin-bottom: var(--space-12);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-3);
  opacity: 0;
  transform: translateY(30px);
  transition:
    opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1),
    transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
  animation-duration: 0.5s !important;
}
.section-header.revealed {
  opacity: 1;
  transform: translateY(0);
}

.section-tag {
  display: inline-block;
  padding: 3px 12px;
  background: rgba(37, 99, 235, 0.1);
  border: 1px solid rgba(37, 99, 235, 0.2);
  border-radius: var(--radius-full);
  font-size: var(--text-xs);
  font-weight: var(--weight-semibold);
  color: var(--color-primary-light);
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.section-title {
  font-family: var(--font-display);
  font-size: var(--text-4xl);
  font-weight: var(--weight-bold);
  letter-spacing: -0.02em;
}

/* 卡片入场动画 - 苹果风格 */
.reveal-item {
  opacity: 0;
  transform: translateY(40px) scale(0.96);
  transition:
    opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1) var(--delay),
    transform 0.5s cubic-bezier(0.16, 1, 0.3, 1) var(--delay);
  animation-duration: 0.5s !important;
}
.reveal-item.revealed {
  opacity: 1;
  transform: translateY(0) scale(1);
}

.bento-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}
.bento-card {
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  overflow: hidden;
  cursor: pointer;
  text-decoration: none;
  color: inherit;
  display: flex;
  flex-direction: column;
  transition:
    border-color 0.2s,
    transform 0.2s,
    box-shadow 0.2s;
}
.bento-card:hover {
  border-color: var(--border-default);
  transform: translateY(-3px);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
}
.bento-dark {
  background: var(--bg-elevated);
}
.bento-large {
  grid-column: span 2;
  min-height: 280px;
}
.bento-medium {
  grid-column: span 1;
  min-height: 280px;
}
.bento-small {
  grid-column: span 1;
  min-height: 120px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  cursor: default;
}
.bento-small:hover {
  transform: none;
}
.card-content {
  padding: var(--space-6);
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  flex-shrink: 0;
}
.card-tag {
  display: inline-block;
  padding: 2px 10px;
  background: rgba(37, 99, 235, 0.12);
  border: 1px solid rgba(37, 99, 235, 0.2);
  border-radius: var(--radius-full);
  font-size: var(--text-xs);
  font-weight: var(--weight-semibold);
  color: var(--color-primary-light);
  width: fit-content;
}
.card-tag-green {
  background: rgba(34, 197, 94, 0.12);
  border-color: rgba(34, 197, 94, 0.2);
  color: #4ade80;
}
.card-tag-warm {
  background: rgba(249, 115, 22, 0.12);
  border-color: rgba(249, 115, 22, 0.2);
  color: #fb923c;
}
.card-title {
  font-family: var(--font-display);
  font-size: var(--text-2xl);
  font-weight: var(--weight-bold);
  line-height: var(--leading-tight);
  color: var(--text-primary);
}
.card-desc {
  font-size: var(--text-sm);
  color: var(--text-secondary);
  line-height: var(--leading-relaxed);
}
.card-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: var(--text-sm);
  font-weight: var(--weight-semibold);
  color: var(--color-primary-light);
  margin-top: var(--space-2);
  transition: gap 0.15s;
}
.bento-card:hover .card-link {
  gap: 10px;
}
.card-visual {
  flex: 1;
  padding: var(--space-4);
  overflow: hidden;
}
.code-preview {
  background: #0d0d0d;
}
.code-block {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  line-height: 1.7;
  color: #abb2bf;
  white-space: pre;
  overflow: hidden;
}
.tok-keyword {
  color: #c678dd;
}
.tok-fn {
  color: #61afef;
}
.tok-string {
  color: #98c379;
}
.tok-comment {
  color: #5c6370;
  font-style: italic;
}
.ai-suggestion {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  margin-top: var(--space-3);
  padding: 6px 10px;
  background: rgba(37, 99, 235, 0.1);
  border: 1px solid rgba(37, 99, 235, 0.2);
  border-radius: var(--radius-sm);
  font-size: var(--text-xs);
  color: var(--color-primary-light);
}
.ai-dot {
  width: 6px;
  height: 6px;
  background: var(--color-primary-light);
  border-radius: 50%;
  flex-shrink: 0;
}
.workflow-preview {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  padding: var(--space-6);
  flex: 1;
}
.wf-node {
  padding: 8px 14px;
  border-radius: var(--radius-md);
  font-size: var(--text-xs);
  font-weight: var(--weight-semibold);
  border: 1px solid;
}
.wf-node-trigger {
  background: rgba(37, 99, 235, 0.15);
  border-color: rgba(37, 99, 235, 0.3);
  color: var(--color-primary-light);
}
.wf-node-llm {
  background: rgba(249, 115, 22, 0.15);
  border-color: rgba(249, 115, 22, 0.3);
  color: #fb923c;
}
.wf-node-output {
  background: rgba(34, 197, 94, 0.15);
  border-color: rgba(34, 197, 94, 0.3);
  color: #4ade80;
}
.wf-arrow {
  color: var(--text-muted);
  font-size: var(--text-lg);
}
.chat-preview {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  padding: var(--space-4);
  flex: 1;
}
.chat-msg {
  padding: 8px 12px;
  border-radius: var(--radius-md);
  font-size: var(--text-xs);
  max-width: 85%;
  line-height: 1.5;
}
.chat-msg.user {
  background: rgba(37, 99, 235, 0.15);
  border: 1px solid rgba(37, 99, 235, 0.2);
  color: var(--color-primary-light);
  align-self: flex-end;
}
.chat-msg.ai {
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  color: var(--text-secondary);
  align-self: flex-start;
  display: flex;
  align-items: center;
  gap: 4px;
  flex-wrap: wrap;
  min-height: 32px;
}

/* 打字点动画 */
.typing-dots {
  display: flex;
  align-items: center;
  gap: 4px;
}
.typing-dot {
  display: inline-block;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--text-muted);
  flex-shrink: 0;
  animation: blink 1.2s infinite;
  animation-duration: 0.5s !important;
}
.typing-dot:nth-child(2) {
  animation-delay: 0.2s;
}
.typing-dot:nth-child(3) {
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

/* 流式输出文字 */
.streamed-text {
  animation: fadeIn 0.3s ease;
  animation-duration: 0.5s !important;
}
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.bento-vision {
  background: #0a0a0a;
}
.vision-preview {
  flex: 1;
  position: relative;
  overflow: hidden;
  min-height: 120px;
}
.vision-video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.7;
}
.stat-num {
  font-family: var(--font-display);
  font-size: var(--text-3xl);
  font-weight: var(--weight-bold);
  line-height: 1;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent;
}
.stat-label {
  font-size: var(--text-xs);
  color: var(--text-muted);
}

@media (max-width: 1024px) {
  .bento-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .bento-large {
    grid-column: span 2;
  }
  .bento-medium,
  .bento-small {
    grid-column: span 1;
  }
}
@media (max-width: 640px) {
  .bento-grid {
    grid-template-columns: 1fr;
  }
  .bento-large,
  .bento-medium,
  .bento-small {
    grid-column: span 1;
  }
  .bento-large {
    min-height: 220px;
  }
}
</style>
