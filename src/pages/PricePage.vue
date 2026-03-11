<template>
  <div class="pricing-page">
    <!-- Hero 区 -->
    <header class="page-header">
      <h1 class="page-title">灵活定价，按需付费</h1>
      <p class="page-desc">千问大模型提供多种套餐，满足不同规模的企业和开发者需求</p>
    </header>

    <!-- 套餐卡片 -->
    <section class="pricing-cards">
      <div
        v-for="plan in plans"
        :key="plan.name"
        class="plan-card"
        :class="{ popular: plan.popular }"
      >
        <div v-if="plan.popular" class="popular-badge">最受欢迎</div>
        <h3 class="plan-name">{{ plan.name }}</h3>
        <div class="plan-price">
          <span class="price-amount">{{ plan.price }}</span>
          <span class="price-unit">{{ plan.priceUnit }}</span>
        </div>
        <p class="plan-desc">{{ plan.description }}</p>
        <ul class="plan-features">
          <li v-for="feature in plan.features" :key="feature">
            <Check :size="14" class="check-icon" />
            {{ feature }}
          </li>
        </ul>
        <button class="plan-btn" :class="{ primary: plan.popular }">
          {{ plan.cta }}
        </button>
      </div>
    </section>

    <!-- 功能对比表 -->
    <section class="comparison-section">
      <h2 class="section-title">功能对比</h2>
      <div class="comparison-table-wrapper">
        <table class="comparison-table">
          <thead>
            <tr>
              <th>功能</th>
              <th>免费版</th>
              <th>标准版</th>
              <th>专业版</th>
              <th>企业版</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in comparisonData" :key="row.feature">
              <td class="feature-name">{{ row.feature }}</td>
              <td>
                <Check v-if="row.free" :size="16" class="check" />
                <X v-else :size="16" class="x" />
              </td>
              <td>
                <Check v-if="row.standard" :size="16" class="check" />
                <X v-else :size="16" class="x" />
              </td>
              <td>
                <Check v-if="row.pro" :size="16" class="check" />
                <X v-else :size="16" class="x" />
              </td>
              <td>
                <Check v-if="row.enterprise" :size="16" class="check" />
                <X v-else :size="16" class="x" />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- 用量计算器 -->
    <section class="calculator-section">
      <h2 class="section-title">用量计算器</h2>
      <div class="calculator-card">
        <div class="calc-input">
          <label>每月调用量（万 tokens）</label>
          <input
            v-model="tokenUsage"
            type="range"
            min="100"
            max="10000"
            step="100"
            class="range-slider"
          />
          <div class="range-value">{{ tokenUsage }} 万 tokens</div>
        </div>
        <div class="calc-result">
          <div class="result-item">
            <span class="result-label">推荐套餐</span>
            <span class="result-value">{{ recommendedPlan }}</span>
          </div>
          <div class="result-item">
            <span class="result-label">预估月费</span>
            <span class="result-value highlight">{{ estimatedCost }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="faq-section">
      <h2 class="section-title">常见问题</h2>
      <div class="faq-list">
        <div
          v-for="(faq, index) in faqs"
          :key="index"
          class="faq-item"
          :class="{ open: openFaq === index }"
          @click="openFaq = openFaq === index ? -1 : index"
        >
          <div class="faq-question">
            <span>{{ faq.question }}</span>
            <ChevronDown :size="18" class="faq-arrow" />
          </div>
          <div class="faq-answer">{{ faq.answer }}</div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="cta-section">
      <h2 class="cta-title">准备好开始了吗？</h2>
      <p class="cta-desc">立即注册，获得 100 万 tokens 免费额度</p>
      <RouterLink to="/coding" class="cta-btn">免费开始</RouterLink>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Check, X, ChevronDown } from 'lucide-vue-next'

const plans = [
  {
    name: '免费版',
    price: '¥0',
    priceUnit: '/月',
    description: '适合个人开发者和小型项目体验',
    features: ['100万 tokens/月', '基础模型访问', '社区支持', 'API 调用'],
    cta: '免费开始',
    popular: false,
  },
  {
    name: '标准版',
    price: '¥99',
    priceUnit: '/月',
    description: '适合中小型企业和团队使用',
    features: ['500万 tokens/月', '全部模型访问', '邮件工单支持', '优先响应', '数据统计'],
    cta: '立即订阅',
    popular: true,
  },
  {
    name: '专业版',
    price: '¥299',
    priceUnit: '/月',
    description: '适合大型企业和高频使用场景',
    features: ['2000万 tokens/月', '全部模型访问', '专属技术支持', '最高优先级', '定制微调'],
    cta: '立即订阅',
    popular: false,
  },
  {
    name: '企业版',
    price: '定制',
    priceUnit: '',
    description: '适合有特殊需求的大型企业',
    features: ['无限 tokens', '私有化部署', '专属客户经理', 'SLA 保障', '定制开发'],
    cta: '联系销售',
    popular: false,
  },
]

const comparisonData = [
  { feature: '基础模型', free: true, standard: true, pro: true, enterprise: true },
  { feature: '高级模型', free: false, standard: true, pro: true, enterprise: true },
  { feature: '代码模型', free: true, standard: true, pro: true, enterprise: true },
  { feature: '视觉模型', free: false, standard: true, pro: true, enterprise: true },
  { feature: 'API 调用', free: true, standard: true, pro: true, enterprise: true },
  { feature: '优先响应', free: false, standard: true, pro: true, enterprise: true },
  { feature: '定制微调', free: false, standard: false, pro: true, enterprise: true },
  { feature: '私有部署', free: false, standard: false, pro: false, enterprise: true },
  { feature: 'SLA 保障', free: false, standard: false, pro: true, enterprise: true },
]

const tokenUsage = ref(500)

const recommendedPlan = computed(() => {
  if (tokenUsage.value <= 100) return '免费版'
  if (tokenUsage.value <= 500) return '标准版'
  if (tokenUsage.value <= 2000) return '专业版'
  return '企业版'
})

const estimatedCost = computed(() => {
  if (tokenUsage.value <= 100) return '¥0'
  if (tokenUsage.value <= 500) return '¥99'
  if (tokenUsage.value <= 2000) return '¥299'
  return '联系销售'
})

const faqs = [
  {
    question: 'tokens 是什么？',
    answer:
      'Token 是文本处理的基本单位，通常 1 个中文字约等于 1-2 个 tokens，1 个英文单词约等于 1 个 token。',
  },
  {
    question: '超出套餐用量怎么办？',
    answer: '超出部分按 ¥0.02/万 tokens 计费，也可升级到更高套餐获得更多额度。',
  },
  {
    question: '可以随时升级或降级吗？',
    answer: '可以随时升级，立即生效；降级将在当前计费周期结束后生效。',
  },
  {
    question: '企业版如何定价？',
    answer: '企业版根据具体需求定制，包括用量、部署方式、服务级别等，请联系销售获取报价。',
  },
]

const openFaq = ref(-1)
</script>

<style scoped>
.pricing-page {
  min-height: calc(100vh - 72px);
  margin-top: 72px;
  padding: var(--space-8) var(--space-6);
  max-width: 1200px;
  margin-left: auto;
  margin-right: auto;
}

/* 页面头部 */
.page-header {
  text-align: center;
  margin-bottom: var(--space-8);
}

.page-title {
  font-size: var(--text-3xl);
  font-weight: var(--weight-bold);
  color: var(--text-primary);
  margin-bottom: var(--space-3);
}

.page-desc {
  font-size: var(--text-base);
  color: var(--text-secondary);
  max-width: 600px;
  margin: 0 auto;
}

/* 套餐卡片 */
.pricing-cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-4);
  margin-bottom: var(--space-12);
}

.plan-card {
  position: relative;
  padding: var(--space-6);
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  display: flex;
  flex-direction: column;
  transition:
    transform 0.2s,
    border-color 0.2s;
}

.plan-card:hover {
  transform: translateY(-4px);
  border-color: var(--border-default);
}

.plan-card.popular {
  border-color: var(--color-primary);
  background: rgba(37, 99, 235, 0.05);
}

.popular-badge {
  position: absolute;
  top: -10px;
  left: 50%;
  transform: translateX(-50%);
  padding: 4px 12px;
  font-size: 10px;
  font-weight: var(--weight-semibold);
  color: white;
  background: var(--color-primary);
  border-radius: var(--radius-full);
}

.plan-name {
  font-size: var(--text-lg);
  font-weight: var(--weight-semibold);
  color: var(--text-primary);
  margin-bottom: var(--space-2);
}

.plan-price {
  margin-bottom: var(--space-2);
}

.price-amount {
  font-size: var(--text-3xl);
  font-weight: var(--weight-bold);
  color: var(--text-primary);
}

.price-unit {
  font-size: var(--text-sm);
  color: var(--text-muted);
}

.plan-desc {
  font-size: var(--text-xs);
  color: var(--text-secondary);
  margin-bottom: var(--space-4);
  line-height: var(--leading-relaxed);
}

.plan-features {
  list-style: none;
  padding: 0;
  margin: 0 0 var(--space-6) 0;
  flex: 1;
}

.plan-features li {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: var(--text-xs);
  color: var(--text-secondary);
  margin-bottom: 8px;
}

.check-icon {
  color: var(--color-success);
  flex-shrink: 0;
}

.plan-btn {
  width: 100%;
  padding: 10px;
  font-size: var(--text-sm);
  font-weight: var(--weight-semibold);
  color: var(--text-secondary);
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all 0.15s;
}

.plan-btn:hover {
  border-color: var(--border-default);
  color: var(--text-primary);
}

.plan-btn.primary {
  color: white;
  background: var(--color-primary);
  border-color: var(--color-primary);
}

.plan-btn.primary:hover {
  background: var(--color-primary-hover);
}

/* 功能对比表 */
.comparison-section {
  margin-bottom: var(--space-12);
}

.section-title {
  font-size: var(--text-xl);
  font-weight: var(--weight-semibold);
  color: var(--text-primary);
  margin-bottom: var(--space-6);
  text-align: center;
}

.comparison-table-wrapper {
  overflow-x: auto;
}

.comparison-table {
  width: 100%;
  border-collapse: collapse;
  background: var(--bg-surface);
  border-radius: var(--radius-lg);
  overflow: hidden;
}

.comparison-table th,
.comparison-table td {
  padding: 12px 16px;
  text-align: center;
  border-bottom: 1px solid var(--border-subtle);
}

.comparison-table th {
  font-size: var(--text-sm);
  font-weight: var(--weight-semibold);
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.02);
}

.comparison-table td {
  font-size: var(--text-sm);
  color: var(--text-secondary);
}

.feature-name {
  text-align: left !important;
  color: var(--text-primary);
}

.check {
  color: var(--color-success);
}

.x {
  color: var(--text-muted);
}

/* 用量计算器 */
.calculator-section {
  margin-bottom: var(--space-12);
}

.calculator-card {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-8);
  padding: var(--space-8);
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
}

.calc-input label {
  display: block;
  font-size: var(--text-sm);
  color: var(--text-secondary);
  margin-bottom: var(--space-4);
}

.range-slider {
  width: 100%;
  height: 8px;
  background: var(--bg-elevated);
  border-radius: 4px;
  appearance: none;
  cursor: pointer;
}

.range-slider::-webkit-slider-thumb {
  appearance: none;
  width: 20px;
  height: 20px;
  background: var(--color-primary);
  border-radius: 50%;
  cursor: pointer;
}

.range-value {
  text-align: center;
  font-size: var(--text-lg);
  font-weight: var(--weight-bold);
  color: var(--color-primary-light);
  margin-top: var(--space-4);
}

.calc-result {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: var(--space-4);
}

.result-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--space-4);
  background: var(--bg-elevated);
  border-radius: var(--radius-md);
}

.result-label {
  font-size: var(--text-sm);
  color: var(--text-muted);
}

.result-value {
  font-size: var(--text-lg);
  font-weight: var(--weight-semibold);
  color: var(--text-primary);
}

.result-value.highlight {
  color: var(--color-primary-light);
}

/* FAQ */
.faq-section {
  margin-bottom: var(--space-12);
}

.faq-list {
  max-width: 800px;
  margin: 0 auto;
}

.faq-item {
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  margin-bottom: var(--space-2);
  cursor: pointer;
  transition: border-color 0.15s;
}

.faq-item:hover {
  border-color: var(--border-default);
}

.faq-item.open {
  border-color: var(--color-primary);
}

.faq-question {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  font-size: var(--text-sm);
  font-weight: var(--weight-medium);
  color: var(--text-primary);
}

.faq-arrow {
  color: var(--text-muted);
  transition: transform 0.2s;
}

.faq-item.open .faq-arrow {
  transform: rotate(180deg);
}

.faq-answer {
  padding: 0 16px 16px;
  font-size: var(--text-sm);
  color: var(--text-secondary);
  line-height: var(--leading-relaxed);
  display: none;
}

.faq-item.open .faq-answer {
  display: block;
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

.cta-btn {
  display: inline-block;
  padding: 12px 32px;
  font-size: var(--text-sm);
  font-weight: var(--weight-semibold);
  color: white;
  background: var(--color-cta);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all 0.15s;
}

.cta-btn:hover {
  background: var(--color-cta-hover);
  transform: translateY(-2px);
  box-shadow: var(--shadow-glow-cta);
}

/* 响应式 */
@media (max-width: 1024px) {
  .pricing-cards {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .pricing-page {
    margin-top: 60px;
    padding: var(--space-4);
  }

  .pricing-cards {
    grid-template-columns: 1fr;
  }

  .calculator-card {
    grid-template-columns: 1fr;
  }

  .comparison-table {
    font-size: var(--text-xs);
  }

  .comparison-table th,
  .comparison-table td {
    padding: 8px;
  }
}
</style>
