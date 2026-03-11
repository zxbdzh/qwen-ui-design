<template>
  <section class="hero">
    <!-- 视频背景 -->
    <div class="hero-video-wrap" aria-hidden="true">
      <video
        class="hero-video"
        src="/src/assets/media/qwen-promo.mp4"
        muted
        autoplay
        loop
        playsinline
        preload="none"
      />
      <div class="hero-video-mask" />
    </div>

    <div class="container hero-content">
      <!-- Badge -->
      <div class="hero-badge animate-fade-in-up" style="animation-delay: 0ms">
        <span class="badge-dot" />
        第18届大广赛 · 阿里云命题 · UI 类
      </div>

      <!-- Title -->
      <h1 class="hero-title animate-fade-in-up" style="animation-delay: 100ms">
        千问大模型
        <br />
        <span class="text-gradient-blue">AI 时代的操作系统</span>
      </h1>

      <!-- Subtitle -->
      <p class="hero-sub animate-fade-in-up" style="animation-delay: 200ms">
        助力千行百业的 AI 应用创新实现
        <br />
        让每一个想象力，都能在 AI 时代变为现实
      </p>

      <!-- CTA -->
      <div class="hero-cta animate-fade-in-up" style="animation-delay: 300ms">
        <RouterLink to="/coding" class="cta-orange">
          立即体验
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </RouterLink>
        <RouterLink to="/showcase" class="cta-ghost">探索能力</RouterLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<style scoped>
.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  overflow: hidden;
  padding-top: 88px;
}
.hero-video-wrap {
  position: absolute;
  inset: 0;
  z-index: 0;
}
.hero-video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.18;
}
.hero-video-mask {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to bottom,
    rgba(0, 0, 0, 0.3) 0%,
    rgba(0, 0, 0, 0.6) 60%,
    var(--bg-base) 100%
  );
}
.hero-content {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: var(--space-8);
  padding-block: var(--space-24);
}
.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: 5px 14px;
  background: rgba(37, 99, 235, 0.1);
  border: 1px solid rgba(37, 99, 235, 0.25);
  border-radius: var(--radius-full);
  font-size: var(--text-xs);
  font-weight: var(--weight-semibold);
  color: var(--color-primary-light);
  letter-spacing: 0.04em;
  width: fit-content;
}
.badge-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--color-cta);
  animation: pulseGlow 2s ease-in-out infinite;
}
.hero-title {
  font-family: var(--font-display);
  font-size: var(--text-hero);
  font-weight: var(--weight-bold);
  line-height: var(--leading-tight);
  letter-spacing: -0.03em;
  max-width: 12em;
}
.hero-sub {
  font-size: var(--text-xl);
  color: var(--text-secondary);
  line-height: var(--leading-relaxed);
  max-width: 32em;
}
.hero-cta {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  flex-wrap: wrap;
}
.cta-orange {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: 12px 24px;
  font-size: var(--text-base);
  font-weight: var(--weight-semibold);
  color: white;
  background: var(--color-cta);
  border-radius: var(--radius-md);
  transition:
    background 0.15s,
    transform 0.15s,
    box-shadow 0.15s;
  cursor: pointer;
}
.cta-orange:hover {
  background: var(--color-cta-hover);
  transform: translateY(-2px);
  box-shadow: var(--shadow-glow-cta);
}
.cta-ghost {
  padding: 12px 24px;
  font-size: var(--text-base);
  font-weight: var(--weight-medium);
  color: var(--text-secondary);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-md);
  transition:
    color 0.15s,
    border-color 0.15s,
    background 0.15s;
  cursor: pointer;
}
.cta-ghost:hover {
  color: var(--text-primary);
  border-color: var(--border-strong);
  background: rgba(255, 255, 255, 0.04);
}
@media (max-width: 768px) {
  .hero-title {
    font-size: var(--text-4xl);
  }
  .hero-sub {
    font-size: var(--text-base);
  }
}
</style>
