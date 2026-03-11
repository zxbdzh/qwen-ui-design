<template>
  <div class="landing-page">
    <HeroSection />
    <BentoGrid />
    <MarqueeSection />
    <CtaSection />
  </div>
</template>

<script setup lang="ts">
import HeroSection from '@/components/landing/HeroSection.vue'
import BentoGrid from '@/components/landing/BentoGrid.vue'
import MarqueeSection from '@/components/landing/MarqueeSection.vue'
import CtaSection from '@/components/landing/CtaSection.vue'
</script>

<style scoped>
.landing-page {
  min-height: 100vh;
}
</style>
