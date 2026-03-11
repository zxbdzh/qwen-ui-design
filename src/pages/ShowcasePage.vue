<template>
  <div class="showcase-page">
    <!-- 页面头部 -->
    <header class="page-header">
      <h1 class="page-title">多模态能力展示</h1>
      <p class="page-desc">千问大模型支持语言、视觉、语音、代码等多种模态，为各行各业提供全方位 AI 能力</p>
    </header>

    <!-- Tab 导航 -->
    <nav class="tab-nav">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        class="tab-btn"
        :class="{ active: activeTab === tab.id }"
        @click="activeTab = tab.id"
      >
        <component :is="tab.icon" :size="18" />
        <span>{{ tab.label }}</span>
      </button>
      <div class="tab-indicator" :style="indicatorStyle" />
    </nav>

    <!-- 内容区域 -->
    <main class="showcase-content">
      <!-- 语言模态 -->
      <Transition name="fade" mode="out-in">
        <div v-if="activeTab === 'language'" key="language" class="tab-panel">
          <div class="demo-container">
            <div class="demo-card chat-demo">
              <div class="demo-header">
                <MessageSquare :size="16" />
                <span>多语言对话</span>
              </div>
              <div class="demo-body">
                <div class="chat-bubble user">请用日语介绍千问大模型</div>
                <div class="chat-bubble assistant">
                  千問大モデルは、アリババクラウドが開発した大規模言語モデルです。自然言語処理、コード生成、マルチモーダル理解など、幅広いタスクに対応しています。
                </div>
              </div>
            </div>
            <div class="demo-card translate-demo">
              <div class="demo-header">
                <Languages :size="16" />
                <span>智能翻译</span>
              </div>
              <div class="demo-body">
                <div class="translate-row">
                  <span class="lang-tag">中文</span>
                  <span class="translate-text">人工智能正在改变世界</span>
                </div>
                <div class="translate-arrow">
                  <ArrowDown :size="16" />
                </div>
                <div class="translate-row">
                  <span class="lang-tag">English</span>
                  <span class="translate-text">Artificial Intelligence is changing the world</span>
                </div>
              </div>
            </div>
          </div>
          <div class="capability-stats">
            <div v-for="(stat, idx) in statsData.language" :key="idx" class="stat-item">
              <span class="stat-value">{{ stat.display }}</span>
              <span class="stat-label">{{ ['支持语言', '翻译准确率', '响应延迟'][idx] }}</span>
            </div>
          </div>
        </div>

        <!-- 视觉模态 -->
        <div v-else-if="activeTab === 'vision'" key="vision" class="tab-panel">
          <div class="demo-container vision-demo">
            <div class="demo-card image-understand">
              <div class="demo-header">
                <Eye :size="16" />
                <span>图像理解</span>
              </div>
              <div class="demo-body">
                <div class="image-preview">
                  <img src="https://picsum.photos/400/250?random=vision" alt="示例图片" />
                  <div class="image-label">识别结果：城市天际线，现代建筑群，日落时分</div>
                </div>
              </div>
            </div>
            <div class="demo-card ocr-demo">
              <div class="demo-header">
                <Scan :size="16" />
                <span>OCR 文字识别</span>
              </div>
              <div class="demo-body">
                <div class="ocr-result">
                  <p class="ocr-line"><span class="ocr-label">识别文字：</span>千问大模型</p>
                  <p class="ocr-line"><span class="ocr-label">置信度：</span>99.8%</p>
                  <p class="ocr-line"><span class="ocr-label">语言：</span>中文简体</p>
                </div>
              </div>
            </div>
          </div>
          <div class="capability-stats">
            <div v-for="(stat, idx) in statsData.vision" :key="idx" class="stat-item">
              <span class="stat-value">{{ stat.display }}</span>
              <span class="stat-label">{{ ['最高分辨率', '识别准确率', '支持语言'][idx] }}</span>
            </div>
          </div>
        </div>

        <!-- 语音模态 -->
        <div v-else-if="activeTab === 'audio'" key="audio" class="tab-panel">
          <div class="demo-container audio-demo">
            <div class="demo-card speech-recognition">
              <div class="demo-header">
                <Mic :size="16" />
                <span>语音识别</span>
              </div>
              <div class="demo-body">
                <div class="audio-wave">
                  <span v-for="i in 20" :key="i" class="wave-bar" :style="{ animationDelay: `${i * 0.05}s` }" />
                </div>
                <div class="recognition-result">
                  <span class="result-label">识别结果：</span>
                  <span class="result-text">"你好，千问大模型"</span>
                </div>
              </div>
            </div>
            <div class="demo-card speech-synthesis">
              <div class="demo-header">
                <Volume2 :size="16" />
                <span>语音合成</span>
              </div>
              <div class="demo-body">
                <div class="voice-options">
                  <button v-for="voice in voices" :key="voice.id" class="voice-btn" :class="{ active: selectedVoice === voice.id }" @click="selectedVoice = voice.id">
                    {{ voice.name }}
                  </button>
                </div>
                <div class="synthesis-preview">
                  <span class="preview-text">点击播放试听语音效果</span>
                  <button class="play-btn">
                    <Play :size="16" />
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div class="capability-stats">
            <div v-for="(stat, idx) in statsData.audio" :key="idx" class="stat-item">
              <span class="stat-value">{{ stat.display }}</span>
              <span class="stat-label">{{ ['音色选择', '识别准确率', '流式输出'][idx] }}</span>
            </div>
          </div>
        </div>

        <!-- 代码模态 -->
        <div v-else-if="activeTab === 'code'" key="code" class="tab-panel">
          <div class="demo-container code-demo">
            <div class="demo-card code-generation">
              <div class="demo-header">
                <Code :size="16" />
                <span>代码生成</span>
              </div>
              <div class="demo-body">
                <div class="code-prompt">
                  <span class="prompt-label">需求描述：</span>
                  <span class="prompt-text">写一个 Python 快速排序函数</span>
                </div>
                <pre class="code-output"><code>def quicksort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quicksort(left) + middle + right</code></pre>
              </div>
            </div>
            <div class="demo-card code-debug">
              <div class="demo-header">
                <Bug :size="16" />
                <span>代码调试</span>
              </div>
              <div class="demo-body">
                <div class="debug-issue">
                  <span class="issue-tag error">错误</span>
                  <span class="issue-text">IndexError: list index out of range</span>
                </div>
                <div class="debug-solution">
                  <span class="solution-tag">建议修复：</span>
                  <span class="solution-text">检查列表长度后再访问索引，添加边界条件判断</span>
                </div>
              </div>
            </div>
          </div>
          <div class="capability-stats">
            <div v-for="(stat, idx) in statsData.code" :key="idx" class="stat-item">
              <span class="stat-value">{{ stat.display }}</span>
              <span class="stat-label">{{ ['编程语言', '一次正确率', '开发效率'][idx] }}</span>
            </div>
          </div>
        </div>
      </Transition>
    </main>

    <!-- 视频展示区 -->
    <section class="video-section">
      <h2 class="section-title">万相图像生成演示</h2>
      <div class="video-container">
        <video
          src="@/assets/media/wanxiang-promo.mp4"
          muted
          autoplay
          loop
          playsinline
          class="promo-video"
        />
        <div class="video-overlay">
          <span>阿里云万相 · AI 图像生成</span>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, reactive, onMounted, onUnmounted, watch } from 'vue'
import {
  MessageSquare,
  Languages,
  ArrowDown,
  Eye,
  Scan,
  Mic,
  Volume2,
  Play,
  Code,
  Bug,
} from 'lucide-vue-next'

const tabs = [
  { id: 'language', label: '语言', icon: MessageSquare },
  { id: 'vision', label: '视觉', icon: Eye },
  { id: 'audio', label: '语音', icon: Mic },
  { id: 'code', label: '代码', icon: Code },
]

const activeTab = ref('language')

const indicatorStyle = computed(() => {
  const index = tabs.findIndex(t => t.id === activeTab.value)
  return { transform: `translateX(${index * 100}%)` }
})

const voices = [
  { id: 'zh-female', name: '中文女声' },
  { id: 'zh-male', name: '中文男声' },
  { id: 'en-female', name: '英文女声' },
  { id: 'en-male', name: '英文男声' },
]

const selectedVoice = ref('zh-female')

// 数字动画数据

const statsData = reactive({
  language: [
    { target: 100, display: '0+', suffix: '+', animated: false },
    { target: 98.5, display: '0%', suffix: '%', animated: false },
    { target: 100, display: '<0ms', suffix: 'ms', animated: false },
  ],
  vision: [
    { target: 4, display: '0K', suffix: 'K', animated: false },
    { target: 99.2, display: '0%', suffix: '%', animated: false },
    { target: 50, display: '0+', suffix: '+', animated: false },
  ],
  audio: [
    { target: 20, display: '0+', suffix: '+', animated: false },
    { target: 95, display: '0%', suffix: '%', animated: false },
    { target: 0, display: '实时', suffix: '', animated: false },
  ],
  code: [
    { target: 200, display: '0+', suffix: '+', animated: false },
    { target: 85, display: '0%', suffix: '%', animated: false },
    { target: 10, display: '0x', suffix: 'x', animated: false },
  ],
})

function animateStats(tabId: string) {
  const stats = statsData[tabId as keyof typeof statsData]
  if (!stats) return

  stats.forEach((stat, index) => {
    if (stat.animated) return
    stat.animated = true

    if (stat.target === 0) {
      stat.display = '实时'
      return
    }

    const duration = 1500
    const startTime = window.performance.now()

    function update(currentTime: number) {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 4)
      const current = stat.target * eased

      if (stat.target === 98.5 || stat.target === 99.2) {
        stat.display = current.toFixed(1) + stat.suffix
      } else if (stat.target === 100 && stat.suffix === 'ms') {
        stat.display = '<' + Math.floor(current) + stat.suffix
      } else {
        stat.display = Math.floor(current) + stat.suffix
      }

      if (progress < 1) {
        requestAnimationFrame(update)
      }
    }

    requestAnimationFrame(update)
  })
}

onMounted(() => {
  // 初始加载时触发当前 tab 的动画
  setTimeout(() => animateStats(activeTab.value), 300)
})

onUnmounted(() => {
  // cleanup
})

// 监听 tab 切换
watch(activeTab, newTab => {
  setTimeout(() => animateStats(newTab), 100)
})
</script>

<style scoped>
.showcase-page {
  min-height: calc(100vh - 72px);
  margin-top: 72px;
  padding: var(--space-8) var(--space-6);
  max-width: 1200px;
  margin-left: auto;
  margin-right: auto;
}

/* 页面头部 */
.page-header {
  text-align: center;
  margin-bottom: var(--space-8);
}

.page-title {
  font-size: var(--text-3xl);
  font-weight: var(--weight-bold);
  color: var(--text-primary);
  margin-bottom: var(--space-3);
}

.page-desc {
  font-size: var(--text-base);
  color: var(--text-secondary);
  max-width: 600px;
  margin: 0 auto;
}

/* Tab 导航 */
.tab-nav {
  display: flex;
  justify-content: center;
  margin-bottom: var(--space-8);
  position: relative;
  background: var(--bg-surface);
  padding: 6px;
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-subtle);
}

.tab-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  flex: 1;
  padding: 12px 16px;
  font-size: var(--text-sm);
  font-weight: var(--weight-medium);
  color: var(--text-secondary);
  background: transparent;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all 0.15s;
  position: relative;
  z-index: 1;
}

.tab-btn:hover {
  color: var(--text-primary);
}

.tab-btn.active {
  color: white;
}

.tab-indicator {
  position: absolute;
  top: 6px;
  bottom: 6px;
  left: 6px;
  width: calc(25% - 6px);
  background: var(--color-primary);
  border-radius: var(--radius-md);
  transition: transform 0.3s ease;
}

/* 内容区域 */
.showcase-content {
  min-height: 400px;
}

.tab-panel {
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.demo-container {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-4);
  margin-bottom: var(--space-6);
}

.demo-card {
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  overflow: hidden;
}

.demo-header {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.02);
  border-bottom: 1px solid var(--border-subtle);
  font-size: var(--text-sm);
  font-weight: var(--weight-semibold);
  color: var(--text-secondary);
}

.demo-body {
  padding: 16px;
}

/* 对话演示 */
.chat-demo .demo-body {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.chat-bubble {
  padding: 10px 14px;
  border-radius: var(--radius-md);
  font-size: var(--text-sm);
  max-width: 90%;
}

.chat-bubble.user {
  background: rgba(37, 99, 235, 0.1);
  color: var(--text-primary);
  align-self: flex-end;
}

.chat-bubble.assistant {
  background: var(--bg-elevated);
  color: var(--text-secondary);
  align-self: flex-start;
}

/* 翻译演示 */
.translate-demo .demo-body {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.translate-row {
  display: flex;
  align-items: center;
  gap: 12px;
}

.lang-tag {
  padding: 4px 10px;
  font-size: 10px;
  font-weight: var(--weight-semibold);
  color: var(--color-primary-light);
  background: rgba(37, 99, 235, 0.1);
  border-radius: var(--radius-full);
}

.translate-text {
  font-size: var(--text-sm);
  color: var(--text-primary);
}

.translate-arrow {
  color: var(--text-muted);
}

/* 视觉演示 */
.image-preview {
  position: relative;
}

.image-preview img {
  width: 100%;
  height: 150px;
  object-fit: cover;
  border-radius: var(--radius-sm);
}

.image-label {
  margin-top: 10px;
  font-size: var(--text-xs);
  color: var(--text-secondary);
  padding: 8px 12px;
  background: var(--bg-elevated);
  border-radius: var(--radius-sm);
}

.ocr-result {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ocr-line {
  font-size: var(--text-xs);
  color: var(--text-secondary);
}

.ocr-label {
  color: var(--text-muted);
  margin-right: 8px;
}

/* 语音演示 */
.audio-wave {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 3px;
  height: 60px;
  margin-bottom: 12px;
}

.wave-bar {
  width: 4px;
  height: 20px;
  background: var(--color-primary);
  border-radius: 2px;
  animation: wave 1s ease-in-out infinite;
  animation-duration: 0.5s !important;
}

@keyframes wave {
  0%, 100% {
    height: 20px;
  }
  50% {
    height: 50px;
  }
}

.recognition-result {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: var(--text-sm);
}

.result-label {
  color: var(--text-muted);
}

.result-text {
  color: var(--text-primary);
}

.voice-options {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
}

.voice-btn {
  padding: 6px 12px;
  font-size: var(--text-xs);
  color: var(--text-secondary);
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-full);
  cursor: pointer;
  transition: all 0.15s;
}

.voice-btn:hover,
.voice-btn.active {
  color: var(--color-primary-light);
  border-color: var(--color-primary);
  background: rgba(37, 99, 235, 0.1);
}

.synthesis-preview {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 14px;
  background: var(--bg-elevated);
  border-radius: var(--radius-sm);
}

.preview-text {
  font-size: var(--text-xs);
  color: var(--text-muted);
}

.play-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  color: white;
  background: var(--color-primary);
  border-radius: var(--radius-full);
  cursor: pointer;
}

/* 代码演示 */
.code-prompt {
  margin-bottom: 12px;
}

.prompt-label {
  font-size: var(--text-xs);
  color: var(--text-muted);
}

.prompt-text {
  font-size: var(--text-sm);
  color: var(--text-primary);
}

.code-output {
  margin: 0;
  padding: 12px;
  background: #0d0d0d;
  border-radius: var(--radius-sm);
  overflow-x: auto;
}

.code-output code {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: #e2e8f0;
  line-height: 1.6;
}

.debug-issue,
.debug-solution {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 10px 14px;
  border-radius: var(--radius-sm);
  margin-bottom: 10px;
}

.debug-issue {
  background: rgba(239, 68, 68, 0.1);
}

.issue-tag {
  padding: 2px 8px;
  font-size: 10px;
  font-weight: var(--weight-semibold);
  border-radius: var(--radius-sm);
  flex-shrink: 0;
}

.issue-tag.error {
  color: #ef4444;
  background: rgba(239, 68, 68, 0.2);
}

.issue-text {
  font-size: var(--text-xs);
  color: var(--text-secondary);
}

.debug-solution {
  background: rgba(34, 197, 94, 0.1);
}

.solution-tag {
  font-size: var(--text-xs);
  color: #22c55e;
  font-weight: var(--weight-semibold);
}

.solution-text {
  font-size: var(--text-xs);
  color: var(--text-secondary);
}

/* 能力统计 */
.capability-stats {
  display: flex;
  justify-content: center;
  gap: var(--space-8);
  padding: var(--space-4);
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.stat-value {
  font-size: var(--text-2xl);
  font-weight: var(--weight-bold);
  color: var(--color-primary-light);
}

.stat-label {
  font-size: var(--text-xs);
  color: var(--text-muted);
}

/* 视频展示区 */
.video-section {
  margin-top: var(--space-8);
}

.section-title {
  font-size: var(--text-xl);
  font-weight: var(--weight-semibold);
  color: var(--text-primary);
  margin-bottom: var(--space-4);
  text-align: center;
}

.video-container {
  position: relative;
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: #0a0a0a;
}

.promo-video {
  width: 100%;
  height: 300px;
  object-fit: cover;
}

.video-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 16px;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.8));
}

.video-overlay span {
  font-size: var(--text-sm);
  color: var(--text-secondary);
}

/* 动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* 响应式 */
@media (max-width: 768px) {
  .showcase-page {
    margin-top: 60px;
    padding: var(--space-4);
  }

  .tab-nav {
    flex-wrap: wrap;
  }

  .tab-btn {
    padding: 10px 16px;
    font-size: var(--text-xs);
  }

  .tab-indicator {
    display: none;
  }

  .tab-btn.active {
    background: var(--color-primary);
    color: white;
  }

  .demo-container {
    grid-template-columns: 1fr;
  }

  .capability-stats {
    flex-wrap: wrap;
    gap: var(--space-4);
  }

  .stat-item {
    min-width: 80px;
  }
}
</style>
