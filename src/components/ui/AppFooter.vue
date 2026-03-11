<template>
  <footer class="footer">
    <div class="container footer-inner">
      <!-- Brand -->
      <div class="footer-brand">
        <RouterLink to="/" class="footer-logo" aria-label="千问大模型 首页">
          <img src="/src/assets/photo/qwen-logo.png" alt="千问大模型" class="logo-img" />
        </RouterLink>
        <p class="footer-tagline">
          AI 时代的操作系统
          <br />
          助力千行百业的 AI 应用创新实现
        </p>
      </div>

      <!-- Links -->
      <div class="footer-links">
        <div v-for="group in linkGroups" :key="group.title" class="link-group">
          <h4 class="link-group-title">{{ group.title }}</h4>
          <ul>
            <li v-for="link in group.links" :key="link.label">
              <RouterLink :to="link.path" class="footer-link">{{ link.label }}</RouterLink>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <div class="footer-bottom">
      <div class="container">
        <p class="footer-copy">© 2025 千问 Design Project</p>
        <p class="footer-powered">Powered by 阿里云千问大模型</p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'

interface NavLink {
  label: string
  path: string
}
interface LinkGroup {
  title: string
  links: NavLink[]
}

const linkGroups: LinkGroup[] = [
  {
    title: '产品',
    links: [
      { label: 'AI Coding 助手', path: '/coding' },
      { label: 'AI 工作流', path: '/workflow' },
      { label: '千问对话', path: '/chat' },
      { label: '万相图像', path: '/vision' },
    ],
  },
  {
    title: '探索',
    links: [
      { label: '多模态展示', path: '/showcase' },
      { label: '千行百业', path: '/industries' },
      { label: '产品详情', path: '/product' },
      { label: '关于我们', path: '/about' },
    ],
  },
]
</script>

<style scoped>
.footer {
  background-color: var(--bg-surface);
  border-top: 1px solid var(--border-subtle);
  padding-top: var(--space-16);
}

.footer-inner {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: var(--space-12);
  padding-bottom: var(--space-12);
}

/* Brand */
.footer-brand {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.footer-logo {
  display: inline-flex;
  align-items: center;
  text-decoration: none;
  transition: opacity 0.2s;
}

.footer-logo:hover {
  opacity: 0.85;
}

.logo-img {
  height: 32px;
  width: auto;
  object-fit: contain;
  display: block;
}

.footer-tagline {
  font-size: var(--text-sm);
  line-height: var(--leading-relaxed);
  color: var(--text-muted);
}

/* Links */
.footer-links {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-8);
}

.link-group-title {
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: var(--weight-semibold);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-muted);
  margin-bottom: var(--space-4);
}

.link-group ul {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.footer-link {
  font-size: var(--text-sm);
  color: var(--text-secondary);
  transition: color 0.2s;
}

.footer-link:hover {
  color: var(--text-primary);
}

/* Bottom bar */
.footer-bottom {
  border-top: 1px solid var(--border-subtle);
  padding: var(--space-6) 0;
}

.footer-bottom .container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--space-4);
}

.footer-copy,
.footer-powered {
  font-size: var(--text-xs);
  color: var(--text-muted);
}

/* Responsive */
@media (max-width: 768px) {
  .footer-inner {
    grid-template-columns: 1fr;
    gap: var(--space-8);
  }

  .footer-bottom .container {
    flex-direction: column;
    text-align: center;
  }
}
</style>
