<template>
  <section class="bento-section">
    <div class="container">
      <div class="section-header">
        <span class="section-tag">核心能力</span>
        <h2 class="section-title">
          一个模型，
          <span class="text-gradient-blue">无所不能</span>
        </h2>
      </div>

      <div class="bento-grid">
        <!-- 大卡 1：AI Coding -->
        <RouterLink to="/coding" class="bento-card bento-large" style="animation-delay: 0ms">
          <div class="card-content">
            <span class="card-tag">AI Coding</span>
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
            <pre
              class="code-block"
            ><code><span class="tok-keyword">def</span> <span class="tok-fn">generate_report</span>(data):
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
          class="bento-card bento-large bento-dark"
          style="animation-delay: 60ms"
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
        <RouterLink to="/chat" class="bento-card bento-medium" style="animation-delay: 120ms">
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
              <!-- 左→右三个点，依次跳动 -->
              <span :ref="collectDot" class="typing-dot" />
              <span :ref="collectDot" class="typing-dot" />
              <span :ref="collectDot" class="typing-dot" />
              这是一个递归函数...
            </div>
          </div>
        </RouterLink>

        <!-- 中卡：万相 -->
        <RouterLink
          to="/vision"
          class="bento-card bento-medium bento-vision"
          style="animation-delay: 180ms"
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

        <!-- 小卡：数据 1 -->
        <div class="bento-card bento-small" style="animation-delay: 240ms">
          <span class="stat-num text-gradient-blue">100万+</span>
          <span class="stat-label">企业客户</span>
        </div>

        <!-- 小卡：数据 2 -->
        <div class="bento-card bento-small" style="animation-delay: 300ms">
          <span class="stat-num text-gradient-warm">400+</span>
          <span class="stat-label">开源模型</span>
        </div>

        <!-- 小卡：数据 3 -->
        <div class="bento-card bento-small" style="animation-delay: 360ms">
          <span class="stat-num text-gradient-blue">#1</span>
          <span class="stat-label">全球开源榜首</span>
        </div>

        <!-- 小卡：数据 4 -->
        <div class="bento-card bento-small" style="animation-delay: 420ms">
          <span class="stat-num text-gradient-warm">20万+</span>
          <span class="stat-label">衍生模型</span>
        </div>

        <!-- 小卡：数据 5 -->
        <div class="bento-card bento-small" style="animation-delay: 480ms">
          <span class="stat-num text-gradient-warm">99%</span>
          <span class="stat-label">用户满意度</span>
        </div>

        <!-- 小卡：数据 6 -->
        <div class="bento-card bento-small" style="animation-delay: 540ms">
          <span class="stat-num text-gradient-blue">7×24h</span>
          <span class="stat-label">全天候服务</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, onBeforeUpdate } from 'vue'
import { RouterLink } from 'vue-router'

// 🌟 速度控制：数字越大，动画越慢（单位：毫秒）
// 2000 = 2秒循环一次，3000=3秒（更慢），1000=1秒（更快）
const ANIMATION_DURATION = 1000

// 存储3个打字点的DOM元素（左→右顺序）
const dotRefs = ref<HTMLSpanElement[]>([])

// 收集3个点的DOM，保证顺序是 左→中→右
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const collectDot = (el: any) => {
  if (el) dotRefs.value.push(el)
}

// 组件更新前清空，避免重复收集
onBeforeUpdate(() => {
  dotRefs.value = []
})

let animationId: number | null = null

// 🌟 修复：左→右依次跳动的核心动画逻辑
const runAnimation = () => {
  // 没拿到3个点就继续等
  if (dotRefs.value.length !== 3) {
    animationId = requestAnimationFrame(runAnimation)
    return
  }

  const now = Date.now()
  // 每个点的延迟时间：左点0延迟，中点延迟1/3周期，右点延迟2/3周期
  const delayPerDot = ANIMATION_DURATION / 3

  // 逐个控制3个点（左→中→右）
  dotRefs.value.forEach((dot, index) => {
    // 核心：越靠右的点，延迟越久，实现左到右依次跳
    const dotDelay = index * delayPerDot
    // 计算当前点的相对时间，处理负数（延迟未到的情况）
    let relativeTime = (now - dotDelay) % ANIMATION_DURATION
    if (relativeTime < 0) relativeTime += ANIMATION_DURATION
    const dotProgress = relativeTime / ANIMATION_DURATION

    // 计算透明度和上下位移
    let opacity = 0.2
    let translateY = 0

    // 0~30% 时间：从暗到亮，向上弹起
    if (dotProgress < 0.3) {
      const t = dotProgress / 0.3
      opacity = 0.2 + 0.8 * t
      translateY = -4 * t
    }
    // 30%~60% 时间：从亮到暗，落回原位
    else if (dotProgress < 0.6) {
      const t = (dotProgress - 0.3) / 0.3
      opacity = 1 - 0.8 * t
      translateY = -4 * (1 - t)
    }
    // 60%~100% 时间：保持暗的静止状态

    // 应用样式到DOM
    dot.style.opacity = opacity.toString()
    dot.style.transform = `translateY(${translateY}px)`
  })

  // 持续循环动画
  animationId = requestAnimationFrame(runAnimation)
}

// 挂载后启动动画
onMounted(() => {
  runAnimation()
})

// 组件销毁时清除动画，避免内存泄漏
onUnmounted(() => {
  if (animationId) {
    cancelAnimationFrame(animationId)
  }
})
</script>

<style scoped>
.bento-section {
  padding: var(--space-24) 0;
}
.section-header {
  text-align: center;
  margin-bottom: var(--space-12);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-3);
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
  animation: fadeInUp 0.5s var(--ease-out) both;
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
}

/* 打字点只保留基础样式，动画完全由JS控制 */
.typing-dot {
  display: inline-block;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #60a5fa;
  flex-shrink: 0;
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

/* 卡片入场动画保留 */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
