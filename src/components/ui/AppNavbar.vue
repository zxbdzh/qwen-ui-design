<template>
  <header class="navbar" :class="{ scrolled: isScrolled }">
    <div class="navbar-inner">
      <!-- Logo -->
      <RouterLink to="/" class="navbar-logo" aria-label="Qwen AI 首页">
        <img src="/src/assets/logo/qwen-logo.png" alt="千问" class="logo-img" />
        <span class="logo-text">Qwen <span class="logo-ai">AI</span></span>
      </RouterLink>

      <!-- Desktop Nav -->
      <nav class="navbar-nav" aria-label="主导航">
        <RouterLink
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          class="nav-link"
          :class="{ active: $route.path === item.path }"
        >{{ item.label }}</RouterLink>
      </nav>

      <!-- Actions -->
      <div class="navbar-actions">
        <RouterLink to="/coding" class="btn-ghost">登录</RouterLink>
        <RouterLink to="/coding" class="btn-cta">立即体验</RouterLink>
      </div>

      <!-- Mobile Toggle -->
      <button
        class="mobile-toggle"
        :aria-expanded="menuOpen"
        aria-label="切换菜单"
        @click="menuOpen = !menuOpen"
      >
        <span class="bar" :class="{ open: menuOpen }" />
        <span class="bar mid" :class="{ open: menuOpen }" />
        <span class="bar" :class="{ open: menuOpen }" />
      </button>
    </div>

    <!-- Mobile Drawer -->
    <Transition name="drawer">
      <div v-if="menuOpen" class="mobile-drawer">
        <RouterLink
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          class="drawer-link"
          @click="menuOpen = false"
        >{{ item.label }}</RouterLink>
        <RouterLink to="/coding" class="btn-cta drawer-cta" @click="menuOpen = false">立即体验</RouterLink>
      </div>
    </Transition>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

const $route = useRoute()
const menuOpen = ref(false)
const isScrolled = ref(false)

interface NavItem { path: string; label: string }
const navItems: NavItem[] = [
  { path: '/',           label: '首页' },
  { path: '/coding',     label: 'AI Coding' },
  { path: '/workflow',   label: '工作流' },
  { path: '/chat',       label: '千问对话' },
  { path: '/showcase',   label: '能力展示' },
  { path: '/industries', label: '千行百业' },
]

function onScroll() { isScrolled.value = window.scrollY > 10 }
onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 16px;
  left: 16px;
  right: 16px;
  z-index: var(--z-float);
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-subtle);
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  transition: background 0.3s, border-color 0.3s, box-shadow 0.3s;
}
.navbar.scrolled {
  background: rgba(10, 10, 10, 0.92);
  border-color: var(--border-default);
  box-shadow: 0 4px 24px rgba(0,0,0,0.5);
}
.navbar-inner {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  padding: 10px var(--space-6);
  height: 56px;
}
/* Logo */
.navbar-logo {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  flex-shrink: 0;
}
.logo-img {
  height: 24px;
  width: auto;
  object-fit: contain;
}
.logo-text {
  font-family: var(--font-display);
  font-size: var(--text-lg);
  font-weight: var(--weight-bold);
  color: var(--text-primary);
  letter-spacing: -0.02em;
}
.logo-ai {
  background: var(--gradient-text-blue);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
/* Nav links */
.navbar-nav {
  display: flex;
  align-items: center;
  gap: 2px;
  margin-inline: auto;
}
.nav-link {
  padding: 6px 12px;
  font-size: var(--text-sm);
  font-weight: var(--weight-medium);
  color: var(--text-secondary);
  border-radius: var(--radius-md);
  transition: color 0.15s, background-color 0.15s;
  cursor: pointer;
}
.nav-link:hover { color: var(--text-primary); background: rgba(255,255,255,0.06); }
.nav-link.active { color: var(--text-primary); background: rgba(255,255,255,0.08); }
/* Actions */
.navbar-actions { display: flex; align-items: center; gap: var(--space-2); flex-shrink: 0; }
.btn-ghost {
  padding: 6px 14px;
  font-size: var(--text-sm);
  font-weight: var(--weight-medium);
  color: var(--text-secondary);
  border-radius: var(--radius-md);
  transition: color 0.15s, background 0.15s;
  cursor: pointer;
}
.btn-ghost:hover { color: var(--text-primary); background: rgba(255,255,255,0.06); }
.btn-cta {
  padding: 7px 18px;
  font-size: var(--text-sm);
  font-weight: var(--weight-semibold);
  color: white;
  background: var(--color-cta);
  border-radius: var(--radius-md);
  transition: background 0.15s, transform 0.15s, box-shadow 0.15s;
  cursor: pointer;
  white-space: nowrap;
}
.btn-cta:hover {
  background: var(--color-cta-hover);
  transform: translateY(-1px);
  box-shadow: var(--shadow-glow-cta);
}
/* Mobile */
.mobile-toggle {
  display: none;
  flex-direction: column;
  gap: 5px;
  padding: var(--space-2);
  margin-left: auto;
  cursor: pointer;
  border-radius: var(--radius-sm);
  transition: background 0.15s;
}
.mobile-toggle:hover { background: rgba(255,255,255,0.06); }
.bar {
  display: block;
  width: 20px;
  height: 2px;
  background: var(--text-secondary);
  border-radius: 2px;
  transition: transform 0.2s, opacity 0.2s;
}
.bar.mid.open { opacity: 0; }
.mobile-drawer {
  position: fixed;
  top: 80px;
  left: 16px;
  right: 16px;
  background: var(--bg-elevated);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-lg);
  padding: var(--space-4);
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  z-index: calc(var(--z-float) - 1);
}
.drawer-link {
  padding: 10px var(--space-4);
  font-size: var(--text-base);
  color: var(--text-secondary);
  border-radius: var(--radius-md);
  transition: color 0.15s, background 0.15s;
  cursor: pointer;
}
.drawer-link:hover { color: var(--text-primary); background: rgba(255,255,255,0.06); }
.drawer-cta { margin-top: var(--space-2); text-align: center; padding: 12px; }
/* Transition */
.drawer-enter-active, .drawer-leave-active { transition: opacity 0.2s, transform 0.2s; }
.drawer-enter-from, .drawer-leave-to { opacity: 0; transform: translateY(-8px); }
/* Responsive */
@media (max-width: 768px) {
  .navbar-nav, .navbar-actions { display: none; }
  .mobile-toggle { display: flex; }
}
</style>
