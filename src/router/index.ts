import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Landing',
    component: () => import('@/pages/LandingPage.vue'),
    meta: { title: 'Qwen AI — 千问大模型' },
  },
  {
    path: '/coding',
    name: 'Coding',
    component: () => import('@/pages/CodingPage.vue'),
    meta: { title: 'AI Coding 助手 — Qwen AI' },
  },
  {
    path: '/workflow',
    name: 'Workflow',
    component: () => import('@/pages/WorkflowPage.vue'),
    meta: { title: 'AI 工作流 — Qwen AI' },
  },
  {
    path: '/chat',
    name: 'Chat',
    component: () => import('@/pages/ChatPage.vue'),
    meta: { title: '千问对话 — Qwen AI' },
  },
  {
    path: '/vision',
    name: 'Vision',
    component: () => import('@/pages/VisionPage.vue'),
    meta: { title: '万相图像 — Qwen AI' },
  },
  {
    path: '/showcase',
    name: 'Showcase',
    component: () => import('@/pages/ShowcasePage.vue'),
    meta: { title: '多模态展示 — Qwen AI' },
  },
  {
    path: '/industries',
    name: 'Industries',
    component: () => import('@/pages/IndustriesPage.vue'),
    meta: { title: '千行百业 — Qwen AI' },
  },
  {
    path: '/product',
    name: 'Product',
    component: () => import('@/pages/ProductPage.vue'),
    meta: { title: '产品详情 — Qwen AI' },
  },
  {
    path: '/mobile',
    name: 'Mobile',
    component: () => import('@/pages/MobilePage.vue'),
    meta: { title: '移动端体验 — Qwen AI' },
  },
  {
    path: '/brand',
    name: 'Brand',
    component: () => import('@/pages/BrandPage.vue'),
    meta: { title: '品牌物料 — Qwen AI' },
  },
  {
    path: '/miniapp',
    name: 'Miniapp',
    component: () => import('@/pages/MiniappPage.vue'),
    meta: { title: '小程序入口 — Qwen AI' },
  },
  {
    path: '/about',
    name: 'About',
    component: () => import('@/pages/AboutPage.vue'),
    meta: { title: '关于我们 — Qwen AI' },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(_to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    return { top: 0, behavior: 'smooth' }
  },
})

// 动态更新页面标题
router.afterEach((to) => {
  const title = to.meta.title as string
  if (title) document.title = title
})

export default router
