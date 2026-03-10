<template>
  <section class="industries" aria-labelledby="ind-title">
    <div class="container">
      <div class="section-header">
        <span class="section-tag">千行百业</span>
        <h2 id="ind-title" class="section-title">
          AI 正在<span class="text-gradient">重塑每个行业</span>
        </h2>
      </div>
      <div class="industry-grid">
        <div
          v-for="(item, idx) in industries"
          :key="item.name"
          class="industry-card"
          :style="{ animationDelay: idx * 60 + 'ms' }"
        >
          <span class="industry-icon">{{ item.icon }}</span>
          <span class="industry-name">{{ item.name }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
interface Industry { icon: string; name: string }
const industries: Industry[] = [
  { icon: '🚗', name: '自动驾驶' },
  { icon: '🏥', name: '智慧医疗' },
  { icon: '🎬', name: '内容创作' },
  { icon: '🏦', name: '金融科技' },
  { icon: '🎓', name: '智慧教育' },
  { icon: '🏭', name: '智能制造' },
  { icon: '🛒', name: '电商零售' },
  { icon: '🎮', name: '游戏娱乐' },
  { icon: '🔬', name: '科学研究' },
  { icon: '🏗', name: '智慧城市' },
  { icon: '🌾', name: '智慧农业' },
  { icon: '✈', name: '交通物流' },
]
</script>

<style scoped>
.industries { padding: var(--space-24) 0; background: var(--bg-surface); }
.section-header { text-align: center; margin-bottom: var(--space-16); display: flex; flex-direction: column; align-items: center; gap: var(--space-4); }
.section-tag { display: inline-block; padding: var(--space-1) var(--space-4); background: rgba(10,132,255,0.1); border: 1px solid rgba(10,132,255,0.25); border-radius: var(--radius-full); font-size: var(--text-xs); font-weight: var(--weight-semibold); color: var(--color-primary-light); letter-spacing: 0.08em; text-transform: uppercase; }
.section-title { font-family: var(--font-display); font-size: var(--text-4xl); font-weight: var(--weight-black); letter-spacing: -0.02em; }
.industry-grid { display: grid; grid-template-columns: repeat(6, 1fr); gap: var(--space-4); }
.industry-card {
  display: flex; flex-direction: column; align-items: center; gap: var(--space-2);
  padding: var(--space-6) var(--space-4);
  background: var(--bg-elevated); border: 1px solid var(--border-subtle); border-radius: var(--radius-lg);
  transition: border-color 0.25s, transform 0.25s;
  animation: fadeInUp 0.5s var(--ease-out) both;
  cursor: default;
}
.industry-card:hover { border-color: var(--border-default); transform: translateY(-2px); }
.industry-icon { font-size: 2rem; }
.industry-name { font-size: var(--text-sm); font-weight: var(--weight-medium); color: var(--text-secondary); text-align: center; }
@media (max-width: 1024px) { .industry-grid { grid-template-columns: repeat(4, 1fr); } }
@media (max-width: 640px)  { .industry-grid { grid-template-columns: repeat(3, 1fr); } }
@media (max-width: 375px)  { .industry-grid { grid-template-columns: repeat(2, 1fr); } }
</style>
