<template>
  <div class="marquee-container">
    <div class="marquee-title">千行百业 · 已落地场景</div>
    
    <!-- 核心：给视口加cursor，确保鼠标事件能触发 -->
    <div 
      ref="viewportRef" 
      class="marquee-viewport"
      style="cursor: pointer;"
      @mouseenter="isPaused = true"
      @mouseleave="isPaused = false"
    >
      <div ref="trackRef" class="marquee-track">
        <div ref="contentRef" class="marquee-content">
          <span v-for="(item, index) in industryList" :key="`first-${index}`" class="marquee-tag">
            {{ item }}
          </span>
        </div>
        <div class="marquee-content" aria-hidden="true">
          <span v-for="(item, index) in industryList" :key="`second-${index}`" class="marquee-tag">
            {{ item }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const industryList = [
  '自动驾驶', '智慧医疗', '内容创作', '金融科技', '智慧教育',
  '智能制造', '电商零售', '游戏娱乐', '科学研究', '智慧城市',
  '智慧农业', '交通物流', '法律服务', '政务办公', '建筑设计',
]

const viewportRef = ref<HTMLElement | null>(null)
const trackRef = ref<HTMLElement | null>(null)
const contentRef = ref<HTMLElement | null>(null)

const isPaused = ref(false)
let currentX = 0
let animationId: number | null = null

// 🌟 速度控制：0.8=慢，1.5=快，按需改
const SPEED = 0.8

const animate = () => {
  // 1. 暂停时，只维持动画循环，不更新位置
  if (isPaused.value) {
    animationId = requestAnimationFrame(animate)
    return
  }

  // 2. 非暂停时，正常更新滚动位置
  if (contentRef.value && trackRef.value) {
    currentX -= SPEED
    if (Math.abs(currentX) >= contentRef.value.offsetWidth) {
      currentX = 0
    }
    trackRef.value.style.transform = `translateX(${currentX}px)`
  }

  // 3. 持续请求动画帧，保证暂停后能恢复
  animationId = requestAnimationFrame(animate)
}

onMounted(() => {
  animate() // 挂载后直接启动，不绕弯
})

onUnmounted(() => {
  if (animationId) cancelAnimationFrame(animationId)
})
</script>

<style scoped>
.marquee-container {
  width: 100%;
  padding: 24px 0;
  background: #000;
  border-top: 1px solid #222;
  border-bottom: 1px solid #222;
}

.marquee-title {
  text-align: center;
  font-size: 14px;
  color: #999;
  letter-spacing: 0.1em;
  margin-bottom: 16px;
}

.marquee-viewport {
  width: 100%;
  overflow: hidden;
  user-select: none;
  /* 关键：确保鼠标能触发事件，不被遮挡 */
  pointer-events: auto !important;
}

.marquee-track {
  display: flex;
  width: fit-content;
  /* 关键：让标签能接收鼠标事件 */
  pointer-events: none;
}

.marquee-content {
  display: flex;
  gap: 12px;
  flex-shrink: 0;
}

.marquee-tag {
  display: inline-flex;
  align-items: center;
  padding: 6px 18px;
  background: #121212;
  border: 1px solid #333;
  border-radius: 999px;
  font-size: 14px;
  color: #ccc;
  white-space: nowrap;
  /* 关键：标签能触发hover暂停 */
  pointer-events: auto !important;
  /* 可选：标签hover视觉反馈（边框变色） */
  transition: border-color 0.2s;
}

/* 可选：标签hover样式（增强感知） */
.marquee-tag:hover {
  border-color: #666;
  color: #fff;
}
</style>