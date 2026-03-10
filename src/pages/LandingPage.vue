<template>
  <DefaultLayout>
    <HeroSection />
    <BentoGrid />
    <MarqueeSection />
    <CtaSection />
  </DefaultLayout>
</template>

<script setup lang="ts">
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import HeroSection from '@/components/landing/HeroSection.vue'
import BentoGrid from '@/components/landing/BentoGrid.vue'
import MarqueeSection from '@/components/landing/MarqueeSection.vue'
import CtaSection from '@/components/landing/CtaSection.vue'
</script>
