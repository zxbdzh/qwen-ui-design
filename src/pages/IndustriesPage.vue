<template>
  <div class="industries-page">
    <!-- 页面头部 -->
    <header class="page-header">
      <h1 class="page-title">千行百业，智启未来</h1>
      <p class="page-desc">千问大模型已深入赋能各行各业，助力企业实现智能化转型升级</p>
    </header>

    <!-- 数据统计 -->
    <section class="stats-section">
      <div v-for="stat in stats" :key="stat.label" class="stat-card">
        <span class="stat-number">{{ stat.display }}</span>
        <span class="stat-label">{{ stat.label }}</span>
      </div>
    </section>

    <!-- 行业卡片 Masonry 布局 -->
    <section class="industries-grid">
      <div
        v-for="industry in industries"
        :key="industry.id"
        class="industry-card"
      >
        <div class="card-image">
          <img :src="industry.image" :alt="industry.name" />
          <div class="card-overlay" />
        </div>
        <div class="card-content">
          <div class="card-icon">
            <component :is="industry.icon" :size="24" />
          </div>
          <h3 class="card-title">{{ industry.name }}</h3>
          <p class="card-desc">{{ industry.description }}</p>
          <ul class="card-features">
            <li v-for="feature in industry.features" :key="feature">{{ feature }}</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- 视频展示区 -->
    <section class="video-section">
      <h2 class="section-title">千问赋能千行百业</h2>
      <div class="video-container">
        <video
          src="@/assets/media/qwen-promo.mp4"
          muted
          autoplay
          loop
          playsinline
          class="promo-video"
        />
        <div class="video-overlay">
          <span>阿里云千问 · 智能赋能各行各业</span>
        </div>
      </div>
    </section>

    <!-- 底部 CTA -->
    <section class="cta-section">
      <h2 class="cta-title">开启您的智能化之旅</h2>
      <p class="cta-desc">立即体验千问大模型，探索 AI 为您的行业带来的无限可能</p>
      <div class="cta-buttons">
        <RouterLink to="/coding" class="cta-btn primary">立即体验</RouterLink>
        <RouterLink to="/about" class="cta-btn secondary">了解更多</RouterLink>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { reactive, onMounted, onUnmounted } from 'vue'
import {
  Car,
  HeartPulse,
  Palette,
  Landmark,
  GraduationCap,
  Factory,
  Truck,
  ShoppingBag,
  Leaf,
  Cpu,
} from 'lucide-vue-next'

interface Industry {
  id: string
  name: string
  description: string
  features: string[]
  icon: typeof Car
  image: string
}

// 数字动画数据
const stats = reactive([
  { target: 1000000, display: '0', label: '企业用户', animated: false },
  { target: 400, display: '0+', label: '模型能力', animated: false },
  { target: 50, display: '0+', label: '行业覆盖', animated: false },
  { target: 99.9, display: '0%', label: '服务可用性', animated: false },
])

function animateStats() {
  stats.forEach(stat => {
    if (stat.animated) return
    stat.animated = true

    const duration = 2000
    const startTime = window.performance.now()

    function update(currentTime: number) {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 4)
      const current = stat.target * eased

      if (stat.target >= 10000) {
        stat.display = Math.floor(current / 10000) + '万+'
      } else if (stat.target === 99.9) {
        stat.display = current.toFixed(1) + '%'
      } else {
        stat.display = Math.floor(current) + '+'
      }

      if (progress < 1) {
        requestAnimationFrame(update)
      }
    }

    requestAnimationFrame(update)
  })
}

let observer: IntersectionObserver | null = null

onMounted(() => {
  const statsSection = document.querySelector('.stats-section')
  if (statsSection) {
    observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateStats()
            observer?.disconnect()
          }
        })
      },
      { threshold: 0.3 }
    )
    observer.observe(statsSection)
  }
})

onUnmounted(() => {
  observer?.disconnect()
})

const industries: Industry[] = [
  {
    id: 'auto',
    name: '自动驾驶',
    description: '千问大模型为智能驾驶提供环境感知、路径规划与决策控制能力',
    features: ['环境感知理解', '路径智能规划', '实时决策控制'],
    icon: Car,
    image: 'https://picsum.photos/400/300?random=auto',
  },
  {
    id: 'medical',
    name: '智慧医疗',
    description: 'AI 辅助诊断、药物研发加速、智能健康管理',
    features: ['医学影像分析', '药物分子设计', '健康风险评估'],
    icon: HeartPulse,
    image: 'https://picsum.photos/400/400?random=medical',
  },
  {
    id: 'creative',
    name: '内容创作',
    description: '文案生成、图像设计、视频制作，释放创意生产力',
    features: ['智能文案生成', 'AI 图像创作', '视频自动剪辑'],
    icon: Palette,
    image: 'https://picsum.photos/400/280?random=creative',
  },
  {
    id: 'finance',
    name: '金融科技',
    description: '智能风控、量化投顾、反欺诈检测',
    features: ['风险智能评估', '智能投资顾问', '实时欺诈检测'],
    icon: Landmark,
    image: 'https://picsum.photos/400/350?random=finance',
  },
  {
    id: 'education',
    name: '智慧教育',
    description: '个性化学习路径、智能批改、知识图谱构建',
    features: ['个性化学习方案', '作业智能批改', '知识图谱构建'],
    icon: GraduationCap,
    image: 'https://picsum.photos/400/320?random=education',
  },
  {
    id: 'manufacture',
    name: '智能制造',
    description: '质量检测、预测性维护、供应链优化',
    features: ['视觉质量检测', '设备预测维护', '供应链优化'],
    icon: Factory,
    image: 'https://picsum.photos/400/380?random=manufacture',
  },
  {
    id: 'logistics',
    name: '智慧物流',
    description: '路径优化、仓储管理、配送调度智能化',
    features: ['配送路径优化', '仓储智能管理', '运力智能调度'],
    icon: Truck,
    image: 'https://picsum.photos/400/300?random=logistics',
  },
  {
    id: 'retail',
    name: '智慧零售',
    description: '智能推荐、库存管理、客户洞察',
    features: ['个性化推荐', '智能库存管理', '客户行为分析'],
    icon: ShoppingBag,
    image: 'https://picsum.photos/400/340?random=retail',
  },
  {
    id: 'agriculture',
    name: '智慧农业',
    description: '作物监测、病虫害识别、产量预测',
    features: ['作物生长监测', '病虫害智能识别', '产量精准预测'],
    icon: Leaf,
    image: 'https://picsum.photos/400/360?random=agriculture',
  },
  {
    id: 'tech',
    name: '科技研发',
    description: '代码生成、技术文档、研发效能提升',
    features: ['智能代码生成', '技术文档编写', '研发效能提升'],
    icon: Cpu,
    image: 'https://picsum.photos/400/290?random=tech',
  },
]

</script>

<style scoped>
.industries-page {
  min-height: calc(100vh - 72px);
  margin-top: 72px;
  padding: var(--space-8) var(--space-6);
  max-width: 1400px;
  margin-left: auto;
  margin-right: auto;
}

/* 页面头部 */
.page-header {
  text-align: center;
  margin-bottom: var(--space-8);
}

.page-title {
  font-size: var(--text-4xl);
  font-weight: var(--weight-bold);
  color: var(--text-primary);
  margin-bottom: var(--space-3);
  background: linear-gradient(135deg, var(--text-primary) 0%, var(--color-primary-light) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.page-desc {
  font-size: var(--text-lg);
  color: var(--text-secondary);
  max-width: 600px;
  margin: 0 auto;
}

/* 数据统计 */
.stats-section {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-4);
  margin-bottom: var(--space-8);
}

.stat-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: var(--space-6);
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  text-align: center;
}

.stat-number {
  font-size: var(--text-3xl);
  font-weight: var(--weight-bold);
  color: var(--color-primary-light);
  margin-bottom: var(--space-1);
}

.stat-label {
  font-size: var(--text-sm);
  color: var(--text-muted);
}

/* 行业卡片网格 */
.industries-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-4);
  margin-bottom: var(--space-8);
}

.industry-card {
  position: relative;
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  transition: transform 0.3s, box-shadow 0.3s;
}

.industry-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.3);
}

.card-image {
  position: relative;
  width: 100%;
  height: 160px;
  overflow: hidden;
}

.card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}

.industry-card:hover .card-image img {
  transform: scale(1.05);
}

.card-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(transparent 40%, rgba(0, 0, 0, 0.8));
}

.card-content {
  padding: var(--space-4);
}

.card-icon {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  color: var(--color-primary-light);
  margin-bottom: var(--space-3);
}

.card-title {
  font-size: var(--text-lg);
  font-weight: var(--weight-semibold);
  color: var(--text-primary);
  margin-bottom: var(--space-2);
}

.card-desc {
  font-size: var(--text-sm);
  color: var(--text-secondary);
  line-height: var(--leading-relaxed);
  margin-bottom: var(--space-3);
}

.card-features {
  list-style: none;
  padding: 0;
  margin: 0;
}

.card-features li {
  position: relative;
  padding-left: 16px;
  font-size: var(--text-xs);
  color: var(--text-muted);
  margin-bottom: 4px;
}

.card-features li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 6px;
  width: 6px;
  height: 6px;
  background: var(--color-primary);
  border-radius: 50%;
}

/* 视频展示区 */
.video-section {
  margin-bottom: var(--space-8);
}

.section-title {
  font-size: var(--text-xl);
  font-weight: var(--weight-semibold);
  color: var(--text-primary);
  margin-bottom: var(--space-4);
  text-align: center;
}

.video-container {
  position: relative;
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: #0a0a0a;
}

.promo-video {
  width: 100%;
  height: 350px;
  object-fit: cover;
}

.video-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 20px;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.8));
}

.video-overlay span {
  font-size: var(--text-sm);
  color: var(--text-secondary);
}

/* CTA 区域 */
.cta-section {
  text-align: center;
  padding: var(--space-8);
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
}

.cta-title {
  font-size: var(--text-2xl);
  font-weight: var(--weight-bold);
  color: var(--text-primary);
  margin-bottom: var(--space-2);
}

.cta-desc {
  font-size: var(--text-base);
  color: var(--text-secondary);
  margin-bottom: var(--space-6);
}

.cta-buttons {
  display: flex;
  justify-content: center;
  gap: var(--space-3);
}

.cta-btn {
  padding: 12px 28px;
  font-size: var(--text-sm);
  font-weight: var(--weight-semibold);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all 0.15s;
}

.cta-btn.primary {
  color: white;
  background: var(--color-cta);
}

.cta-btn.primary:hover {
  background: var(--color-cta-hover);
  transform: translateY(-2px);
  box-shadow: var(--shadow-glow-cta);
}

.cta-btn.secondary {
  color: var(--text-secondary);
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
}

.cta-btn.secondary:hover {
  color: var(--text-primary);
  border-color: var(--border-default);
}

/* 响应式 */
@media (max-width: 1200px) {
  .industries-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 900px) {
  .stats-section {
    grid-template-columns: repeat(2, 1fr);
  }

  .industries-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .industries-page {
    margin-top: 60px;
    padding: var(--space-4);
  }

  .page-title {
    font-size: var(--text-2xl);
  }

  .stats-section {
    grid-template-columns: repeat(2, 1fr);
    gap: var(--space-2);
  }

  .stat-card {
    padding: var(--space-4);
  }

  .stat-number {
    font-size: var(--text-xl);
  }

  .industries-grid {
    grid-template-columns: 1fr;
  }

  .cta-buttons {
    flex-direction: column;
  }

  .cta-btn {
    width: 100%;
    text-align: center;
  }
}
</style>
