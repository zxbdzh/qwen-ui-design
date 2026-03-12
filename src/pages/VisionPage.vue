<template>
  <div class="vision-page">
    <!-- 移动端图片按钮（可拖动） -->
    <button
      v-if="isMobile && !showPanel"
      class="mobile-gallery-btn"
      :style="{ left: galleryBtnPos.x + 'px', top: galleryBtnPos.y + 'px' }"
      @click="handleGalleryBtnClick"
      @mousedown="startDrag"
      @touchstart="startDrag"
    >
      <Image :size="20" />
    </button>

    <!-- 移动端遮罩 -->
    <Transition name="fade">
      <div v-if="isMobile && showPanel" class="mobile-overlay" @click="showPanel = false" />
    </Transition>

    <!-- 左侧生成面板 -->
    <aside class="generate-panel" :class="{ 'mobile-open': isMobile && showPanel }">
      <div class="panel-header">
        <Image :size="16" />
        <span>万相图像生成</span>
        <button v-if="isMobile && showPanel" class="panel-close-btn" @click="showPanel = false">
          <X :size="16" />
        </button>
      </div>

      <!-- 提示词输入区 -->
      <div class="prompt-section">
        <label class="section-label">描述你想要的图像</label>
        <textarea
          v-model="prompt"
          class="prompt-input"
          placeholder="例如：一只可爱的猫咪坐在窗台上，阳光透过窗户洒落，温馨的室内场景..."
          rows="4"
        />
        <div class="prompt-tips">
          <span class="tip-label">快捷标签：</span>
          <div class="tag-list">
            <button v-for="tag in quickTags" :key="tag" class="tag-btn" @click="addTag(tag)">
              {{ tag }}
            </button>
          </div>
        </div>
      </div>

      <!-- 参数设置 -->
      <div class="params-section">
        <div class="param-group">
          <label class="param-label">图像尺寸</label>
          <div class="size-options">
            <button
              v-for="size in sizeOptions"
              :key="size.value"
              class="size-btn"
              :class="{ active: selectedSize === size.value }"
              @click="selectedSize = size.value"
            >
              {{ size.label }}
            </button>
          </div>
        </div>

        <div class="param-group">
          <label class="param-label">生成数量</label>
          <div class="count-selector">
            <button class="count-btn" :disabled="imageCount <= 1" @click="imageCount--">
              <Minus :size="14" />
            </button>
            <span class="count-value">{{ imageCount }}</span>
            <button class="count-btn" :disabled="imageCount >= 4" @click="imageCount++">
              <Plus :size="14" />
            </button>
          </div>
        </div>

        <div class="param-group">
          <label class="param-label">风格模式</label>
          <select v-model="styleMode" class="style-select">
            <option value="auto">自动</option>
            <option value="realistic">写实风格</option>
            <option value="anime">动漫风格</option>
            <option value="oil-painting">油画风格</option>
            <option value="watercolor">水彩风格</option>
          </select>
        </div>
      </div>

      <!-- 生成按钮 -->
      <button
        class="generate-btn"
        :class="{ generating: isGenerating }"
        :disabled="!prompt.trim() || isGenerating"
        @click="generateImages"
      >
        <Loader2 v-if="isGenerating" :size="18" class="spinning" />
        <Sparkles v-else :size="18" />
        <span>{{ isGenerating ? '生成中...' : '开始生成' }}</span>
      </button>

      <!-- 视频演示区 -->
      <div class="video-section">
        <label class="section-label">功能演示</label>
        <div class="video-container">
          <video
            src="/src/assets/media/wanxiang-promo.mp4"
            muted
            autoplay
            loop
            playsinline
            class="demo-video"
          />
          <div class="video-overlay">
            <span>万相图像生成演示</span>
          </div>
        </div>
      </div>
    </aside>

    <!-- 右侧画廊区 -->
    <main class="gallery-main">
      <header class="gallery-header">
        <h1 class="gallery-title">生成结果</h1>
        <div class="gallery-actions">
          <button
            class="action-btn"
            :class="{ active: viewMode === 'grid' }"
            @click="viewMode = 'grid'"
          >
            <Grid3X3 :size="16" />
          </button>
          <button
            class="action-btn"
            :class="{ active: viewMode === 'masonry' }"
            @click="viewMode = 'masonry'"
          >
            <LayoutGrid :size="16" />
          </button>
        </div>
      </header>

      <!-- 空状态 -->
      <div v-if="generatedImages.length === 0" class="empty-state">
        <Image :size="48" />
        <h2 class="empty-title">开始创作</h2>
        <p class="empty-desc">在左侧输入描述，生成你的第一张图像</p>
      </div>

      <!-- 图片画廊 -->
      <div v-else class="gallery-grid" :class="{ masonry: viewMode === 'masonry' }">
        <div
          v-for="img in generatedImages"
          :key="img.id"
          class="gallery-item"
          :style="viewMode === 'masonry' ? { gridRowEnd: `span ${img.span}` } : {}"
          @click="previewImage(img)"
        >
          <img :src="img.url" :alt="img.prompt" class="gallery-image" />
          <div class="image-overlay">
            <button class="overlay-btn" title="下载" @click.stop="downloadImage(img)">
              <Download :size="16" />
            </button>
            <button class="overlay-btn" title="重新生成" @click.stop="regenerateImage(img)">
              <RefreshCw :size="16" />
            </button>
          </div>
          <div class="image-info">
            <span class="image-prompt">{{ img.prompt.slice(0, 30) }}...</span>
            <span class="image-size">{{ img.size }}</span>
          </div>
        </div>
      </div>

      <!-- 历史记录 -->
      <div v-if="historyImages.length > 0" class="history-section">
        <h3 class="history-title">历史生成</h3>
        <div class="history-grid">
          <div
            v-for="img in historyImages"
            :key="img.id"
            class="history-item"
            @click="loadFromHistory(img)"
          >
            <img :src="img.url" :alt="img.prompt" class="history-thumb" />
          </div>
        </div>
      </div>
    </main>

    <!-- 图片预览弹窗 -->
    <Teleport to="body">
      <Transition name="preview">
        <div v-if="previewingImage" class="preview-modal" @click="previewingImage = null">
          <div class="preview-content" @click.stop>
            <button class="preview-close" @click="previewingImage = null">
              <X :size="20" />
            </button>
            <img :src="previewingImage.url" :alt="previewingImage.prompt" class="preview-image" />
            <div class="preview-info">
              <p class="preview-prompt">{{ previewingImage.prompt }}</p>
              <div class="preview-meta">
                <span>{{ previewingImage.size }}</span>
                <span>{{ previewingImage.style }}</span>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
/* eslint-disable @typescript-eslint/ban-ts-comment */
import { ref, onMounted } from 'vue'
import {
  Image,
  Sparkles,
  Loader2,
  Plus,
  Minus,
  Grid3X3,
  LayoutGrid,
  Download,
  RefreshCw,
  X,
} from 'lucide-vue-next'

interface GeneratedImage {
  id: string
  url: string
  prompt: string
  size: string
  style: string
  span?: number
}

// 提示词
const prompt = ref('')
const quickTags = ['写实', '动漫', '风景', '人像', '科幻', '奇幻', '极简', '复古']

// 移动端状态
const isMobile = ref(false)
const showPanel = ref(false)
const galleryBtnPos = ref({ x: 16, y: 80 })
let isDragging = false
let dragStart = { x: 0, y: 0 }
let dragDistance = 0

// 参数
const selectedSize = ref('1024x1024')
const imageCount = ref(2)
const styleMode = ref('auto')

const sizeOptions = [
  { label: '1:1', value: '1024x1024' },
  { label: '16:9', value: '1920x1080' },
  { label: '9:16', value: '1080x1920' },
  { label: '4:3', value: '1024x768' },
]

// 生成状态
const isGenerating = ref(false)
const generatedImages = ref<GeneratedImage[]>([])
const historyImages = ref<GeneratedImage[]>([
  {
    id: 'h1',
    url: 'https://picsum.photos/400/500?random=1',
    prompt: '森林中的小屋',
    size: '1024x1024',
    style: '写实',
  },
  {
    id: 'h2',
    url: 'https://picsum.photos/400/300?random=2',
    prompt: '海边日落',
    size: '1920x1080',
    style: '写实',
  },
  {
    id: 'h3',
    url: 'https://picsum.photos/400/600?random=3',
    prompt: '城市夜景',
    size: '1080x1920',
    style: '动漫',
  },
])

// 视图模式
const viewMode = ref<'grid' | 'masonry'>('masonry')

// 预览
const previewingImage = ref<GeneratedImage | null>(null)

// 添加标签
const addTag = (tag: string) => {
  if (prompt.value) {
    prompt.value += `，${tag}风格`
  } else {
    prompt.value = `${tag}风格`
  }
}

// 生成图片
const generateImages = async () => {
  if (!prompt.value.trim() || isGenerating.value) return

  isGenerating.value = true

  // 模拟生成
  await new Promise(resolve => setTimeout(resolve, 2000))

  const newImages: GeneratedImage[] = []
  for (let i = 0; i < imageCount.value; i++) {
    const heights = [300, 400, 500, 350, 450]
    const height = heights[Math.floor(Math.random() * heights.length)]
    newImages.push({
      id: `img-${Date.now()}-${i}`,
      url: `https://picsum.photos/400/${height}?random=${Date.now() + i}`,
      prompt: prompt.value,
      size: selectedSize.value,
      style: styleMode.value === 'auto' ? '自动' : styleMode.value,
      span: Math.ceil(height / 150),
    })
  }

  generatedImages.value = [...newImages, ...generatedImages.value]
  historyImages.value = [...newImages, ...historyImages.value].slice(0, 10)
  isGenerating.value = false
}

// 预览图片
const previewImage = (img: GeneratedImage) => {
  previewingImage.value = img
}

// 下载图片
const downloadImage = (img: GeneratedImage) => {
  const link = document.createElement('a')
  link.href = img.url
  link.download = `wanxiang-${img.id}.png`
  link.click()
}

// 重新生成
const regenerateImage = (img: GeneratedImage) => {
  prompt.value = img.prompt
  selectedSize.value = img.size
  generateImages()
}

// 从历史加载
const loadFromHistory = (img: GeneratedImage) => {
  prompt.value = img.prompt
  selectedSize.value = img.size
}

// 移动端检测
onMounted(() => {
  isMobile.value = window.innerWidth < 768
  window.addEventListener('resize', () => {
    isMobile.value = window.innerWidth < 768
  })
})

// 拖动按钮
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const startDrag = (e: any) => {
  isDragging = true
  dragDistance = 0
  const clientX = e instanceof MouseEvent ? e.clientX : e.touches[0].clientX
  const clientY = e instanceof MouseEvent ? e.clientY : e.touches[0].clientY
  dragStart = { x: clientX - galleryBtnPos.value.x, y: clientY - galleryBtnPos.value.y }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const moveFn = (moveEvent: any) => {
    if (!isDragging) return
    const moveClientX = moveEvent instanceof MouseEvent ? moveEvent.clientX : moveEvent.touches[0].clientX
    const moveClientY = moveEvent instanceof MouseEvent ? moveEvent.clientY : moveEvent.touches[0].clientY
    const deltaX = moveClientX - dragStart.x - galleryBtnPos.value.x
    const deltaY = moveClientY - dragStart.y - galleryBtnPos.value.y
    dragDistance = Math.sqrt(deltaX * deltaX + deltaY * deltaY)

    // 限制在视口范围内（clientY 已经是相对于视口的）
    const newX = moveClientX - dragStart.x
    const newY = moveClientY - dragStart.y

    galleryBtnPos.value.x = Math.max(0, Math.min(window.innerWidth - 56, newX))
    galleryBtnPos.value.y = Math.max(60, Math.min(window.innerHeight - 56, newY))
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
const handleGalleryBtnClick = () => {
  if (dragDistance < 5) {
    showPanel.value = true
  }
}
</script>

<style scoped>
.vision-page {
  display: flex;
  flex-direction: row;
  height: calc(100vh - 72px);
  margin-top: 72px;
  background: var(--bg-base);
}

/* 左侧生成面板 */
.generate-panel {
  width: 320px;
  display: flex;
  flex-direction: column;
  background: var(--bg-surface);
  border-right: 1px solid var(--border-subtle);
  flex-shrink: 0;
  overflow-y: auto;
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

.panel-close-btn {
  margin-left: auto;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  color: var(--text-secondary);
  background: transparent;
  border: none;
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: all 0.15s;
}

.panel-close-btn:hover {
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.08);
}

.prompt-section {
  padding: 16px;
  border-bottom: 1px solid var(--border-subtle);
}

.section-label {
  display: block;
  font-size: var(--text-xs);
  font-weight: var(--weight-medium);
  color: var(--text-secondary);
  margin-bottom: 8px;
}

.prompt-input {
  width: 100%;
  padding: 12px;
  font-size: var(--text-sm);
  color: var(--text-primary);
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  resize: vertical;
  outline: none;
  transition: border-color 0.15s;
}

.prompt-input:focus {
  border-color: var(--color-primary);
}

.prompt-input::placeholder {
  color: var(--text-muted);
}

.prompt-tips {
  margin-top: 12px;
}

.tip-label {
  font-size: 10px;
  color: var(--text-muted);
}

.tag-list {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 6px;
}

.tag-btn {
  padding: 4px 10px;
  font-size: 10px;
  color: var(--text-secondary);
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-full);
  cursor: pointer;
  transition: all 0.15s;
}

.tag-btn:hover {
  color: var(--color-primary-light);
  border-color: rgba(37, 99, 235, 0.3);
  background: rgba(37, 99, 235, 0.1);
}

/* 参数设置 */
.params-section {
  padding: 16px;
  border-bottom: 1px solid var(--border-subtle);
}

.param-group {
  margin-bottom: 16px;
}

.param-group:last-child {
  margin-bottom: 0;
}

.param-label {
  display: block;
  font-size: var(--text-xs);
  font-weight: var(--weight-medium);
  color: var(--text-secondary);
  margin-bottom: 8px;
}

.size-options {
  display: flex;
  gap: 6px;
}

.size-btn {
  flex: 1;
  padding: 8px;
  font-size: var(--text-xs);
  color: var(--text-secondary);
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: all 0.15s;
}

.size-btn:hover {
  border-color: var(--border-default);
}

.size-btn.active {
  color: var(--color-primary-light);
  border-color: var(--color-primary);
  background: rgba(37, 99, 235, 0.1);
}

.count-selector {
  display: flex;
  align-items: center;
  gap: 12px;
}

.count-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  color: var(--text-secondary);
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: all 0.15s;
}

.count-btn:hover:not(:disabled) {
  color: var(--text-primary);
  border-color: var(--border-default);
}

.count-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.count-value {
  font-size: var(--text-lg);
  font-weight: var(--weight-semibold);
  color: var(--text-primary);
  min-width: 24px;
  text-align: center;
}

.style-select {
  width: 100%;
  padding: 10px 12px;
  font-size: var(--text-xs);
  color: var(--text-primary);
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-sm);
  cursor: pointer;
}

/* 生成按钮 */
.generate-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin: 16px;
  padding: 14px;
  font-size: var(--text-sm);
  font-weight: var(--weight-semibold);
  color: white;
  background: var(--gradient-cta);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all 0.15s;
}

.generate-btn:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 4px 16px rgba(249, 115, 22, 0.4);
}

.generate-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.generate-btn.generating {
  background: var(--bg-elevated);
  color: var(--text-secondary);
}

.spinning {
  animation: spin 1s linear infinite;
  animation-duration: 0.5s !important;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

/* 视频演示 */
.video-section {
  padding: 16px;
  margin-top: auto;
}

.video-container {
  position: relative;
  border-radius: var(--radius-md);
  overflow: hidden;
  background: #0a0a0a;
}

.demo-video {
  width: 100%;
  height: 120px;
  object-fit: cover;
  opacity: 0.8;
}

.video-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 8px;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.8));
  font-size: 10px;
  color: var(--text-secondary);
}

/* 右侧画廊区 */
.gallery-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
  width: 100%;
}

.gallery-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 24px;
  border-bottom: 1px solid var(--border-subtle);
  background: var(--bg-surface);
  flex-shrink: 0;
}

.gallery-title {
  font-size: var(--text-lg);
  font-weight: var(--weight-semibold);
  color: var(--text-primary);
}

.gallery-actions {
  display: flex;
  gap: 4px;
}

.action-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  color: var(--text-muted);
  background: var(--bg-elevated);
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: all 0.15s;
}

.action-btn:hover,
.action-btn.active {
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.1);
}

/* 空状态 */
.empty-state {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: var(--text-muted);
}

.empty-title {
  font-size: var(--text-lg);
  font-weight: var(--weight-semibold);
  color: var(--text-secondary);
  margin-top: var(--space-3);
}

.empty-desc {
  font-size: var(--text-sm);
  color: var(--text-muted);
  margin-top: var(--space-1);
}

/* 画廊网格 */
.gallery-grid {
  flex: 1;
  overflow-y: auto;
  padding: 24px;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
  grid-auto-rows: max-content;
}

.gallery-grid.masonry {
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  grid-auto-rows: 150px;
}

.gallery-item {
  position: relative;
  border-radius: var(--radius-md);
  overflow: hidden;
  background: var(--bg-surface);
  cursor: pointer;
  transition: transform 0.2s;
}

.gallery-item:hover {
  transform: translateY(-4px);
}

.gallery-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.image-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  opacity: 0;
  transition: opacity 0.15s;
}

.gallery-item:hover .image-overlay {
  opacity: 1;
}

.overlay-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  color: white;
  background: rgba(255, 255, 255, 0.2);
  border-radius: var(--radius-full);
  cursor: pointer;
  transition: all 0.15s;
}

.overlay-btn:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: scale(1.1);
}

.image-info {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 8px;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.8));
}

.image-prompt {
  display: block;
  font-size: 10px;
  color: var(--text-secondary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.image-size {
  font-size: 9px;
  color: var(--text-muted);
}

/* 历史记录 */
.history-section {
  padding: 16px 24px;
  border-top: 1px solid var(--border-subtle);
  background: var(--bg-surface);
}

.history-title {
  font-size: var(--text-xs);
  font-weight: var(--weight-semibold);
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 12px;
}

.history-grid {
  display: flex;
  gap: 8px;
  overflow-x: auto;
}

.history-item {
  flex-shrink: 0;
  width: 60px;
  height: 60px;
  border-radius: var(--radius-sm);
  overflow: hidden;
  cursor: pointer;
  opacity: 0.7;
  transition: opacity 0.15s;
}

.history-item:hover {
  opacity: 1;
}

.history-thumb {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* 预览弹窗 */
.preview-modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
}

.preview-content {
  position: relative;
  max-width: 90vw;
  max-height: 90vh;
}

.preview-close {
  position: absolute;
  top: -40px;
  right: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  color: white;
  background: rgba(255, 255, 255, 0.1);
  border-radius: var(--radius-full);
  cursor: pointer;
  transition: all 0.15s;
}

.preview-close:hover {
  background: rgba(255, 255, 255, 0.2);
}

.preview-image {
  max-width: 100%;
  max-height: 80vh;
  border-radius: var(--radius-md);
}

.preview-info {
  padding: 16px 0;
  text-align: center;
}

.preview-prompt {
  font-size: var(--text-sm);
  color: white;
  margin-bottom: 8px;
}

.preview-meta {
  display: flex;
  justify-content: center;
  gap: 16px;
  font-size: var(--text-xs);
  color: var(--text-muted);
}

/* 动画 */
.preview-enter-active,
.preview-leave-active {
  transition: all 0.2s ease;
  animation-duration: 0.5s !important;
}

.preview-enter-from,
.preview-leave-to {
  opacity: 0;
}

/* 响应式 */
@media (max-width: 768px) {
  .vision-page {
    flex-direction: column;
    position: relative;
    height: calc(100vh - 60px);
    margin-top: 60px;
  }

  .mobile-gallery-btn {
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

  .mobile-gallery-btn:active {
    cursor: grabbing;
    background: rgba(10, 10, 10, 0.8);
    transform: scale(1.05);
  }

  .mobile-gallery-btn:hover {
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

  .generate-panel {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100vh;
    z-index: 150;
    transform: translateY(100%);
    transition: transform 0.3s ease;
    border-right: none;
    border-bottom: none;
  }

  .generate-panel.mobile-open {
    transform: translateY(0);
  }

  .gallery-main {
    width: 100%;
    height: 100%;
  }

  .gallery-header {
    padding: 12px 16px;
  }

  .gallery-title {
    font-size: var(--text-base);
  }

  .gallery-grid {
    padding: 12px;
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }

  .gallery-grid.masonry {
    grid-template-columns: repeat(2, 1fr);
    grid-auto-rows: 120px;
  }

  .gallery-item {
    border-radius: var(--radius-md);
  }

  .image-overlay {
    gap: 4px;
  }

  .overlay-btn {
    width: 32px;
    height: 32px;
  }

  .image-info {
    padding: 6px;
  }

  .image-prompt {
    font-size: 9px;
  }

  .image-size {
    font-size: 8px;
  }

  .history-section {
    padding: 12px 16px;
  }

  .history-grid {
    gap: 6px;
  }

  .history-item {
    width: 50px;
    height: 50px;
  }

  .empty-state {
    padding: 40px 16px;
  }

  .empty-title {
    font-size: var(--text-lg);
  }

  .empty-desc {
    font-size: var(--text-xs);
  }

  .preview-close {
    top: -36px;
    width: 32px;
    height: 32px;
  }

  .preview-image {
    max-height: 70vh;
  }

  .preview-info {
    padding: 12px 0;
  }

  .preview-prompt {
    font-size: var(--text-xs);
  }

  .preview-meta {
    font-size: 9px;
    gap: 12px;
  }
}

/* 动画 */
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
