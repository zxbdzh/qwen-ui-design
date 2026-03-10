<template>
  <section class="stats-section" aria-labelledby="stats-title">
    <div class="container">
      <h2 id="stats-title" class="section-title">
        数字说明<span class="text-gradient">一切</span>
      </h2>
      <div class="stats-grid">
        <div v-for="(stat, idx) in statsData" :key="stat.label" class="stat-card" :style="{ animationDelay: idx * 100 + 'ms' }">
          <span class="stat-num text-gradient">{{ stat.value }}</span>
          <span class="stat-unit">{{ stat.unit }}</span>
          <p class="stat-desc">{{ stat.label }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
interface StatData { value: string; unit: string; label: string }
const statsData: StatData[] = [
  { value: '100',  unit: '万+', label: '企业客户' },
  { value: '400',  unit: '+',   label: '开源模型' },
  { value: '20',   unit: '万+', label: '衍生模型' },
  { value: '10',   unit: '亿+', label: '全球下载量' },
  { value: '29',   unit: '个',  label: '全球地域' },
  { value: '92',   unit: '个',  label: '可用区' },
]
</script>

<style scoped>
.stats-section { padding: var(--space-24) 0; }
.section-title { font-family: var(--font-display); font-size: var(--text-4xl); font-weight: var(--weight-black); text-align: center; margin-bottom: var(--space-16); letter-spacing: -0.02em; }
.stats-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-6); }
.stat-card {
  display: flex; flex-direction: column; align-items: center; gap: var(--space-2);
  padding: var(--space-8);
  background: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: var(--radius-lg);
  animation: fadeInUp 0.6s var(--ease-out) both;
  text-align: center;
}
.stat-num { font-family: var(--font-display); font-size: var(--text-5xl); font-weight: var(--weight-black); line-height: 1; }
.stat-unit { font-size: var(--text-2xl); font-weight: var(--weight-bold); color: var(--text-secondary); }
.stat-desc { font-size: var(--text-sm); color: var(--text-muted); }
@media (max-width: 768px) { .stats-grid { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 375px) { .stats-grid { grid-template-columns: 1fr; } }
</style>
