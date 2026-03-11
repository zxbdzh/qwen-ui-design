<template>
  <header class="navbar" :class="{ scrolled: isScrolled }">
    <div class="navbar-inner">
      <nav class="navbar-nav" aria-label="主导航">
        <RouterLink
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          class="nav-link"
          :class="{ active: $route.path === item.path }"
        >
          {{ item.label }}
        </RouterLink>
      </nav>

      <button
        class="mobile-toggle"
        :aria-expanded="menuOpen"
        aria-label="切换菜单"
        @click="menuOpen = !menuOpen"
      >
        <span class="bar" />
        <span class="bar mid" :class="{ open: menuOpen }" />
        <span class="bar" />
      </button>
    </div>

    <Transition name="drawer">
      <div v-if="menuOpen" class="mobile-drawer">
        <RouterLink
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          class="drawer-link"
          @click="menuOpen = false"
        >
          {{ item.label }}
        </RouterLink>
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

interface NavItem {
  path: string
  label: string
}
const navItems: NavItem[] = [
  { path: '/', label: '首页' },
  { path: '/coding', label: 'AI 编程' },
  { path: '/workflow', label: '工作流' },
  { path: '/chat', label: '千问对话' },
  { path: '/vision', label: '万相图像' },
  { path: '/price', label: '定价' },
  { path: '/about', label: '关于' },
]

function onScroll() {
  isScrolled.value = window.scrollY > 10
}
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
  transition:
    background 0.3s,
    border-color 0.3s,
    box-shadow 0.3s;
}
.navbar.scrolled {
  background: rgba(10, 10, 10, 0.92);
  border-color: var(--border-default);
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.5);
}
.navbar-inner {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px var(--space-6);
  height: 56px;
}
.navbar-nav {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 2px;
}
.nav-link {
  padding: 6px 12px;
  font-size: var(--text-sm);
  font-weight: var(--weight-medium);
  color: var(--text-secondary);
  border-radius: var(--radius-md);
  transition:
    color 0.15s,
    background-color 0.15s;
  cursor: pointer;
}
.nav-link:hover {
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.06);
}
.nav-link.active {
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.08);
}
.mobile-toggle {
  display: none;
  flex-direction: column;
  gap: 5px;
  padding: var(--space-2);
  cursor: pointer;
  border-radius: var(--radius-sm);
  transition: background 0.15s;
}
.mobile-toggle:hover {
  background: rgba(255, 255, 255, 0.06);
}
.bar {
  display: block;
  width: 20px;
  height: 2px;
  background: var(--text-secondary);
  border-radius: 2px;
  transition: opacity 0.2s;
}
.bar.mid.open {
  opacity: 0;
}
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
  transition:
    color 0.15s,
    background 0.15s;
  cursor: pointer;
}
.drawer-link:hover {
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.06);
}
.drawer-enter-active,
.drawer-leave-active {
  transition:
    opacity 0.2s,
    transform 0.2s;
}
.drawer-enter-from,
.drawer-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
@media (max-width: 768px) {
  .navbar-nav {
    display: none;
  }
  .mobile-toggle {
    display: flex;
  }
}
</style>
