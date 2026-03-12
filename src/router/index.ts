import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import DefaultLayout from '@/layouts/DefaultLayout.vue'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: DefaultLayout,
    children: [
      {
        path: '',
        name: 'Landing',
        component: () => import('@/pages/LandingPage.vue'),
        meta: { title: '千问 — 千问大模型' },
      },
      {
        path: 'coding',
        name: 'Coding',
        component: () => import('@/pages/CodingPage.vue'),
        meta: { title: 'AI 编程助手 — 千问' },
      },
      {
        path: 'workflow',
        name: 'Workflow',
        component: () => import('@/pages/WorkflowPage.vue'),
        meta: { title: 'AI 工作流 — 千问' },
      },
      {
        path: 'chat',
        name: 'Chat',
        component: () => import('@/pages/ChatPage.vue'),
        meta: { title: '千问对话 — 千问' },
      },
      {
        path: 'vision',
        name: 'Vision',
        component: () => import('@/pages/VisionPage.vue'),
        meta: { title: '万相图像 — 千问' },
      },
      {
        path: 'showcase',
        name: 'Showcase',
        component: () => import('@/pages/ShowcasePage.vue'),
        meta: { title: '多模态展示 — 千问' },
      },
      {
        path: 'industries',
        name: 'Industries',
        component: () => import('@/pages/IndustriesPage.vue'),
        meta: { title: '千行百业 — 千问' },
      },
      {
        path: 'price',
        name: 'Price',
        component: () => import('@/pages/PricePage.vue'),
        meta: { title: '产品定价 — 千问' },
      },
      {
        path: 'mobile',
        name: 'Mobile',
        component: () => import('@/pages/MobilePage.vue'),
        meta: { title: '移动端体验 — 千问' },
      },
      {
        path: 'brand',
        name: 'Brand',
        component: () => import('@/pages/BrandPage.vue'),
        meta: { title: '品牌物料 — 千问' },
      },
      {
        path: 'miniapp',
        name: 'Miniapp',
        component: () => import('@/pages/MiniappPage.vue'),
        meta: { title: '小程序入口 — 千问' },
      },
      {
        path: 'about',
        name: 'About',
        component: () => import('@/pages/AboutPage.vue'),
        meta: { title: '关于我们 — 千问' },
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.VITE_BASE_PATH), // 从环境变量中获取基础路径
  routes,
  scrollBehavior(_to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    return { top: 0, behavior: 'smooth' }
  },
})

// 动态更新页面标题
router.afterEach(to => {
  const title = to.meta.title as string
  if (title) document.title = title
})

export default router
