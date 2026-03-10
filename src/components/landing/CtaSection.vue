<template>
  <section class="cta-section">
    <div class="cta-glow" aria-hidden="true"></div>
    <div class="container cta-inner">
      <span class="cta-tag">立即开始</span>
      <h2 class="cta-title">
        现在就用 AI<br />
        <span class="text-gradient-warm">创造你的未来</span>
      </h2>
      <p class="cta-desc">千问大模型，让 AI 能力触手可及</p>
      <div class="cta-actions">
        <RouterLink to="/coding" class="btn-cta-lg">
          免费体验
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </RouterLink>
        <RouterLink to="/about" class="btn-ghost-lg">了解更多</RouterLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<style scoped>
.cta-section {
  position: relative;
  padding: var(--space-24) 0;
  overflow: hidden;
  text-align: center;
}
.cta-glow {
  position: absolute;
  width: 600px; height: 300px;
  background: radial-gradient(ellipse, rgba(249,115,22,0.12) 0%, transparent 70%);
  top: 50%; left: 50%; transform: translate(-50%, -50%);
  pointer-events: none;
}
.cta-inner {
  position: relative; z-index: 1;
  display: flex; flex-direction: column;
  align-items: center; gap: var(--space-6);
}
.cta-tag {
  display: inline-block; padding: 3px 12px;
  background: rgba(249,115,22,0.1); border: 1px solid rgba(249,115,22,0.25);
  border-radius: var(--radius-full); font-size: var(--text-xs);
  font-weight: var(--weight-semibold); color: #FB923C;
  letter-spacing: 0.06em; text-transform: uppercase;
}
.cta-title {
  font-family: var(--font-display);
  font-size: var(--text-5xl);
  font-weight: var(--weight-bold);
  line-height: var(--leading-tight);
  letter-spacing: -0.03em;
}
.cta-desc { font-size: var(--text-xl); color: var(--text-secondary); }
.cta-actions { display: flex; gap: var(--space-4); flex-wrap: wrap; justify-content: center; margin-top: var(--space-2); }
.btn-cta-lg {
  display: inline-flex; align-items: center; gap: var(--space-2);
  padding: 14px 32px; font-size: var(--text-lg); font-weight: var(--weight-semibold);
  color: white; background: var(--color-cta); border-radius: var(--radius-md);
  transition: background 0.15s, transform 0.15s, box-shadow 0.15s;
  cursor: pointer;
}
.btn-cta-lg:hover { background: var(--color-cta-hover); transform: translateY(-2px); box-shadow: var(--shadow-glow-cta); }
.btn-ghost-lg {
  padding: 14px 32px; font-size: var(--text-lg); font-weight: var(--weight-medium);
  color: var(--text-secondary); border: 1px solid var(--border-default);
  border-radius: var(--radius-md);
  transition: color 0.15s, border-color 0.15s, background 0.15s;
  cursor: pointer;
}
.btn-ghost-lg:hover { color: var(--text-primary); border-color: var(--border-strong); background: rgba(255,255,255,0.04); }
@media (max-width: 768px) {
  .cta-title { font-size: var(--text-4xl); }
  .cta-desc { font-size: var(--text-base); }
}
</style>
