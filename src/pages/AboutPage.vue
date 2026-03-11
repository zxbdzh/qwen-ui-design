<template>
  <div class="about-page">
    <!-- Hero 区 -->
    <header class="hero-section">
      <div class="hero-logo">
        <img src="@/assets/photo/qwen-logo.png" alt="千问大模型" />
      </div>
      <h1 class="hero-title">千问大模型</h1>
      <p class="hero-subtitle">AI 时代的操作系统</p>
      <p class="hero-desc">
        千问是阿里云自主研发的超大规模语言模型，融合达摩院多年技术积累，为企业和开发者提供强大的 AI 能力。
      </p>
    </header>

    <!-- 阿里云背书 -->
    <section class="endorsement-section">
      <div class="endorsement-card">
        <div class="endorsement-icon">
          <Cloud :size="32" />
        </div>
        <div class="endorsement-content">
          <h3>阿里云自主研发</h3>
          <p>
            千问大模型由阿里云达摩院团队自主研发，依托阿里云强大的算力基础设施和海量数据处理能力，持续迭代升级。
          </p>
        </div>
      </div>
      <div class="endorsement-card">
        <div class="endorsement-icon">
          <Shield :size="32" />
        </div>
        <div class="endorsement-content">
          <h3>安全可信</h3>
          <p>
            符合国家信息安全标准，数据安全有保障。支持私有化部署，满足企业数据合规需求。
          </p>
        </div>
      </div>
      <div class="endorsement-card">
        <div class="endorsement-icon">
          <Users :size="32" />
        </div>
        <div class="endorsement-content">
          <h3>百万企业信赖</h3>
          <p>
            已服务超过 100 万家企业客户，覆盖金融、医疗、教育、制造等多个行业，助力企业智能化转型。
          </p>
        </div>
      </div>
    </section>

    <!-- 愿景使命 -->
    <section class="vision-section">
      <h2 class="section-title">愿景与使命</h2>
      <div class="vision-content">
        <div class="vision-item">
          <h3>我们的愿景</h3>
          <p>让每一个企业和开发者都能平等地使用 AI 能力，让 AI 成为推动社会进步的基础设施。</p>
        </div>
        <div class="vision-item">
          <h3>我们的使命</h3>
          <p>打造"AI 时代的操作系统"，为千行百业提供智能化的技术底座，赋能企业实现 AI 驱动的业务创新。</p>
        </div>
      </div>
    </section>

    <!-- 技术实力 -->
    <section class="tech-section">
      <h2 class="section-title">技术实力</h2>
      <div class="tech-stats">
        <div v-for="stat in techStats" :key="stat.label" class="tech-stat">
          <span class="tech-value">{{ stat.display }}</span>
          <span class="tech-label">{{ stat.label }}</span>
        </div>
      </div>
      <div class="tech-features">
        <div class="tech-feature">
          <Cpu :size="24" />
          <h4>万亿参数规模</h4>
          <p>采用先进的 Transformer 架构，模型参数规模达万亿级别，具备强大的理解和生成能力。</p>
        </div>
        <div class="tech-feature">
          <Database :size="24" />
          <h4>海量训练数据</h4>
          <p>基于多语言、多领域的高质量训练数据，覆盖互联网、书籍、代码等多种来源。</p>
        </div>
        <div class="tech-feature">
          <Zap :size="24" />
          <h4>高效推理引擎</h4>
          <p>自研推理加速引擎，支持分布式推理，响应延迟低于 100ms，支持高并发场景。</p>
        </div>
        <div class="tech-feature">
          <Lock :size="24" />
          <h4>安全合规</h4>
          <p>通过多项安全认证，支持内容安全过滤，保障输出内容的合规性和安全性。</p>
        </div>
      </div>
    </section>

    <!-- 发展历程 -->
    <section class="timeline-section">
      <h2 class="section-title">发展历程</h2>
      <div class="timeline">
        <div v-for="(event, index) in timeline" :key="index" class="timeline-item">
          <div class="timeline-dot" />
          <div class="timeline-content">
            <span class="timeline-date">{{ event.date }}</span>
            <h4 class="timeline-title">{{ event.title }}</h4>
            <p class="timeline-desc">{{ event.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 荣誉认证 -->
    <section class="honors-section">
      <h2 class="section-title">荣誉与认证</h2>
      <div class="honors-grid">
        <div v-for="honor in honors" :key="honor.title" class="honor-card">
          <Award :size="28" class="honor-icon" />
          <h4>{{ honor.title }}</h4>
          <p>{{ honor.desc }}</p>
        </div>
      </div>
    </section>

    <!-- 联系方式 -->
    <section class="contact-section">
      <h2 class="section-title">联系我们</h2>
      <div class="contact-links">
        <a href="https://www.aliyun.com" target="_blank" class="contact-link">
          <Globe :size="20" />
          <span>阿里云官网</span>
        </a>
        <a href="https://github.com/QwenLM" target="_blank" class="contact-link">
          <Github :size="20" />
          <span>GitHub 开源</span>
        </a>
        <a href="https://help.aliyun.com" target="_blank" class="contact-link">
          <BookOpen :size="20" />
          <span>开发者文档</span>
        </a>
        <a href="https://qwenlm.github.io" target="_blank" class="contact-link">
          <MessageCircle :size="20" />
          <span>开发者社区</span>
        </a>
      </div>
    </section>

    <!-- CTA -->
    <section class="cta-section">
      <h2 class="cta-title">加入千问生态</h2>
      <p class="cta-desc">与百万开发者一起，探索 AI 的无限可能</p>
      <div class="cta-buttons">
        <RouterLink to="/coding" class="cta-btn primary">立即体验</RouterLink>
        <RouterLink to="/pricing" class="cta-btn secondary">查看定价</RouterLink>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { reactive, onMounted, onUnmounted } from 'vue'
import {
  Cloud,
  Shield,
  Users,
  Cpu,
  Database,
  Zap,
  Lock,
  Award,
  Globe,
  Github,
  BookOpen,
  MessageCircle,
} from 'lucide-vue-next'

// 技术数据动画
const techStats = reactive([
  { target: 72, display: '0B', label: '模型参数', suffix: 'B', animated: false },
  { target: 8, display: '0T', label: '训练数据', suffix: 'T', animated: false },
  { target: 100, display: '0+', label: '支持语言', suffix: '+', animated: false },
  { target: 99.9, display: '0%', label: '服务可用性', suffix: '%', animated: false },
])

function animateStats() {
  techStats.forEach(stat => {
    if (stat.animated) return
    stat.animated = true

    const duration = 2000
    const startTime = window.performance.now()

    function update(currentTime: number) {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 4)
      const current = stat.target * eased

      if (stat.target === 99.9) {
        stat.display = current.toFixed(1) + stat.suffix
      } else {
        stat.display = Math.floor(current) + stat.suffix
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
  const techSection = document.querySelector('.tech-section')
  if (techSection) {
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
    observer.observe(techSection)
  }
})

onUnmounted(() => {
  observer?.disconnect()
})

const timeline = [
  { date: '2023年4月', title: '千问大模型发布', desc: '阿里云正式发布千问大模型，开启 AI 新时代' },
  { date: '2023年8月', title: '开源千问-7B', desc: '开源 7B 参数模型，登顶 HuggingFace 榜单' },
  { date: '2023年11月', title: '千问-72B 发布', desc: '发布 72B 参数大模型，性能达到国际领先水平' },
  { date: '2024年2月', title: '千问-Max 上线', desc: '千问-Max 模型上线，支持 32K 长文本理解' },
  { date: '2024年6月', title: '多模态能力升级', desc: '支持图像理解、语音交互等多模态能力' },
]

const honors = [
  { title: 'HuggingFace 开源榜首', desc: '千问系列模型多次登顶 HuggingFace 开源榜单' },
  { title: 'C-Eval 榜单第一', desc: '在中文综合能力评测中名列前茅' },
  { title: '国家高新技术企业', desc: '阿里云达摩院获国家高新技术企业认证' },
  { title: '信通院可信 AI 认证', desc: '通过中国信通院可信 AI 评测认证' },
]
</script>

<style scoped>
.about-page {
  min-height: calc(100vh - 72px);
  margin-top: 72px;
  padding: var(--space-8) var(--space-6);
  max-width: 1000px;
  margin-left: auto;
  margin-right: auto;
}

/* Hero 区 */
.hero-section {
  text-align: center;
  padding: var(--space-12) 0;
  margin-bottom: var(--space-8);
}

.hero-logo {
  width: 80px;
  height: 80px;
  margin: 0 auto var(--space-6);
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: rgba(255, 255, 255, 0.06);
  display: flex;
  align-items: center;
  justify-content: center;
}

.hero-logo img {
  width: 60px;
  height: 60px;
  object-fit: contain;
}

.hero-title {
  font-size: var(--text-4xl);
  font-weight: var(--weight-bold);
  color: var(--text-primary);
  margin-bottom: var(--space-2);
}

.hero-subtitle {
  font-size: var(--text-xl);
  color: var(--color-primary-light);
  margin-bottom: var(--space-4);
}

.hero-desc {
  font-size: var(--text-base);
  color: var(--text-secondary);
  max-width: 600px;
  margin: 0 auto;
  line-height: var(--leading-relaxed);
}

/* 阿里云背书 */
.endorsement-section {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-4);
  margin-bottom: var(--space-12);
}

.endorsement-card {
  display: flex;
  gap: var(--space-4);
  padding: var(--space-6);
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
}

.endorsement-icon {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.06);
  border-radius: var(--radius-md);
  color: var(--color-primary-light);
  flex-shrink: 0;
}

.endorsement-content h3 {
  font-size: var(--text-base);
  font-weight: var(--weight-semibold);
  color: var(--text-primary);
  margin-bottom: var(--space-2);
}

.endorsement-content p {
  font-size: var(--text-xs);
  color: var(--text-secondary);
  line-height: var(--leading-relaxed);
}

/* 愿景使命 */
.vision-section {
  margin-bottom: var(--space-12);
}

.section-title {
  font-size: var(--text-xl);
  font-weight: var(--weight-semibold);
  color: var(--text-primary);
  margin-bottom: var(--space-6);
  text-align: center;
}

.vision-content {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-6);
}

.vision-item {
  padding: var(--space-6);
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
}

.vision-item h3 {
  font-size: var(--text-base);
  font-weight: var(--weight-semibold);
  color: var(--color-primary-light);
  margin-bottom: var(--space-3);
}

.vision-item p {
  font-size: var(--text-sm);
  color: var(--text-secondary);
  line-height: var(--leading-relaxed);
}

/* 技术实力 */
.tech-section {
  margin-bottom: var(--space-12);
}

.tech-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-4);
  margin-bottom: var(--space-8);
}

.tech-stat {
  text-align: center;
  padding: var(--space-4);
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
}

.tech-value {
  display: block;
  font-size: var(--text-2xl);
  font-weight: var(--weight-bold);
  color: var(--color-primary-light);
  margin-bottom: var(--space-1);
}

.tech-label {
  font-size: var(--text-xs);
  color: var(--text-muted);
}

.tech-features {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-4);
}

.tech-feature {
  padding: var(--space-5);
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
}

.tech-feature svg {
  color: var(--color-primary-light);
  margin-bottom: var(--space-3);
}

.tech-feature h4 {
  font-size: var(--text-sm);
  font-weight: var(--weight-semibold);
  color: var(--text-primary);
  margin-bottom: var(--space-2);
}

.tech-feature p {
  font-size: var(--text-xs);
  color: var(--text-secondary);
  line-height: var(--leading-relaxed);
}

/* 发展历程 */
.timeline-section {
  margin-bottom: var(--space-12);
}

.timeline {
  position: relative;
  padding-left: 24px;
}

.timeline::before {
  content: '';
  position: absolute;
  left: 6px;
  top: 0;
  bottom: 0;
  width: 2px;
  background: var(--border-subtle);
}

.timeline-item {
  position: relative;
  padding-bottom: var(--space-6);
}

.timeline-item:last-child {
  padding-bottom: 0;
}

.timeline-dot {
  position: absolute;
  left: -20px;
  top: 4px;
  width: 12px;
  height: 12px;
  background: var(--color-primary);
  border-radius: 50%;
  border: 2px solid var(--bg-base);
}

.timeline-date {
  font-size: var(--text-xs);
  color: var(--color-primary-light);
  font-weight: var(--weight-semibold);
}

.timeline-title {
  font-size: var(--text-sm);
  font-weight: var(--weight-semibold);
  color: var(--text-primary);
  margin: var(--space-1) 0;
}

.timeline-desc {
  font-size: var(--text-xs);
  color: var(--text-secondary);
}

/* 荣誉认证 */
.honors-section {
  margin-bottom: var(--space-12);
}

.honors-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-4);
}

.honor-card {
  text-align: center;
  padding: var(--space-5);
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
}

.honor-icon {
  color: var(--color-primary-light);
  margin-bottom: var(--space-3);
}

.honor-card h4 {
  font-size: var(--text-sm);
  font-weight: var(--weight-semibold);
  color: var(--text-primary);
  margin-bottom: var(--space-2);
}

.honor-card p {
  font-size: var(--text-xs);
  color: var(--text-secondary);
}

/* 联系方式 */
.contact-section {
  margin-bottom: var(--space-12);
}

.contact-links {
  display: flex;
  justify-content: center;
  gap: var(--space-4);
  flex-wrap: wrap;
}

.contact-link {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 20px;
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  color: var(--text-secondary);
  font-size: var(--text-sm);
  text-decoration: none;
  transition: all 0.15s;
}

.contact-link:hover {
  border-color: var(--color-primary);
  color: var(--color-primary-light);
}

/* CTA */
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
  text-decoration: none;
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
@media (max-width: 900px) {
  .endorsement-section {
    grid-template-columns: 1fr;
  }

  .tech-stats {
    grid-template-columns: repeat(2, 1fr);
  }

  .tech-features {
    grid-template-columns: 1fr;
  }

  .honors-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .about-page {
    margin-top: 60px;
    padding: var(--space-4);
  }

  .vision-content {
    grid-template-columns: 1fr;
  }

  .tech-stats {
    grid-template-columns: repeat(2, 1fr);
  }

  .honors-grid {
    grid-template-columns: 1fr;
  }

  .contact-links {
    flex-direction: column;
    align-items: center;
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
