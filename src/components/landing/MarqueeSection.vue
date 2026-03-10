<template>
  <div class="marquee-section" aria-label="千行百业落地场景">
    <div class="marquee-label">千行百业 · 已落地场景</div>
    <div class="marquee-track">
      <div class="marquee-inner">
        <span v-for="(item, idx) in doubleList" :key="idx" class="marquee-item">
          {{ item }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const industries: string[] = [
  '自动驾驶', '智慧医疗', '内容创作', '金融科技', '智慧教育',
  '智能制造', '电商零售', '游戏娱乐', '科学研究', '智慧城市',
  '智慧农业', '交通物流', '法律服务', '政务办公', '建筑设计',
]
const doubleList = [...industries, ...industries]
</script>

<style scoped>
.marquee-section {
  padding: var(--space-16) 0;
  border-top: 1px solid var(--border-subtle);
  border-bottom: 1px solid var(--border-subtle);
  overflow: hidden;
  background: var(--bg-surface);
}
.marquee-label {
  text-align: center;
  font-size: var(--text-xs);
  font-weight: var(--weight-semibold);
  color: var(--text-muted);
  letter-spacing: 0.1em;
  text-transform: uppercase;
  margin-bottom: var(--space-6);
}
.marquee-track {
  overflow: hidden;
  width: 100%;
}
.marquee-inner {
  display: flex;
  gap: var(--space-4);
  width: max-content;
  animation: marqueeScroll 120s linear infinite;
  will-change: transform;
}
.marquee-item {
  display: inline-flex;
  align-items: center;
  padding: 6px 16px;
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-full);
  font-size: var(--text-sm);
  font-weight: var(--weight-medium);
  color: var(--text-secondary);
  white-space: nowrap;
  flex-shrink: 0;
}
@keyframes marqueeScroll {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}
</style>
