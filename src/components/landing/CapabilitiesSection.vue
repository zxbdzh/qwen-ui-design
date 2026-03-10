<template>
  <section class="capabilities" aria-labelledby="cap-title">
    <div class="container">
      <div class="section-header">
        <span class="section-tag">核心能力</span>
        <h2 id="cap-title" class="section-title">
          全栈 AI，<span class="text-gradient">无所不能</span>
        </h2>
        <p class="section-desc">千问大模型覆盖语言、视觉、语音、代码等多模态能力，一个模型驱动所有场景</p>
      </div>

      <div class="cap-grid">
        <RouterLink
          v-for="(cap, idx) in capabilities"
          :key="cap.title"
          :to="cap.route"
          class="cap-card"
          :style="{ animationDelay: idx * 80 + 'ms' }"
        >
          <div class="cap-icon" :style="{ color: cap.color }">{{ cap.icon }}</div>
          <h3 class="cap-title">{{ cap.title }}</h3>
          <p class="cap-desc">{{ cap.desc }}</p>
          <span class="cap-arrow">→</span>
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'

interface Capability {
  icon: string
  title: string
  desc: string
  route: string
  color: string
}

const capabilities: Capability[] = [
  { icon: '⌨', title: 'AI Coding 助手', desc: '代码生成、补全、重构、解释，让编程效率提升 10 倍', route: '/coding', color: 'var(--color-primary-light)' },
  { icon: '⚡', title: 'AI 工作流编排', desc: '可视化节点编排，将复杂 AI 流程变为拖拽操作', route: '/workflow', color: 'var(--color-accent)' },
  { icon: '💬', title: '千问智能对话', desc: '多轮对话、长文本理解、专业领域问答，无所不知', route: '/chat', color: 'var(--color-primary)' },
  { icon: '🎨', title: '万相图像生成', desc: '文生图、图生图、视频创作，创意无限可能', route: '/vision', color: '#FF6B6B' },
  { icon: '🔮', title: '多模态理解', desc: '视觉 + 语言 + 语音全融合，感知真实世界', route: '/showcase', color: '#A78BFA' },
  { icon: '🏭', title: '千行百业落地', desc: '已服务超过 100 万家企业，覆盖各行各业', route: '/industries', color: 'var(--color-accent-dark)' },
]
</script>

<style scoped>
.capabilities {
  padding: var(--space-24) 0;
  position: relative;
}
.section-header {
  text-align: center;
  margin-bottom: var(--space-16);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-4);
}
.section-tag {
  display: inline-block;
  padding: var(--space-1) var(--space-4);
  background: rgba(0,212,180,0.1);
  border: 1px solid rgba(0,212,180,0.25);
  border-radius: var(--radius-full);
  font-size: var(--text-xs);
  font-weight: var(--weight-semibold);
  color: var(--color-accent);
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.section-title {
  font-family: var(--font-display);
  font-size: var(--text-4xl);
  font-weight: var(--weight-black);
  letter-spacing: -0.02em;
}
.section-desc {
  font-size: var(--text-lg);
  color: var(--text-secondary);
  max-width: 40em;
}
.cap-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-6);
}
.cap-card {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  padding: var(--space-8);
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: border-color 0.25s, transform 0.25s, box-shadow 0.25s;
  animation: fadeInUp 0.6s var(--ease-out) both;
  text-decoration: none;
}
.cap-card:hover {
  border-color: var(--border-default);
  transform: translateY(-4px);
  box-shadow: var(--shadow-md);
}
.cap-icon { font-size: 2rem; line-height: 1; }
.cap-title {
  font-family: var(--font-display);
  font-size: var(--text-xl);
  font-weight: var(--weight-semibold);
  color: var(--text-primary);
}
.cap-desc { font-size: var(--text-sm); color: var(--text-secondary); line-height: var(--leading-relaxed); flex: 1; }
.cap-arrow {
  font-size: var(--text-lg);
  color: var(--text-muted);
  transition: color 0.25s, transform 0.25s;
  align-self: flex-end;
}
.cap-card:hover .cap-arrow { color: var(--color-primary-light); transform: translateX(4px); }
@media (max-width: 1024px) { .cap-grid { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 640px)  { .cap-grid { grid-template-columns: 1fr; } }
</style>
