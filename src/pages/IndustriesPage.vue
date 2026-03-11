<template>
  <DefaultLayout><section class="coming-soon">
    <h1 class="text-gradient">千行百业场景</h1>
    <p>Phase 6 开发中</p>
  </section></DefaultLayout>
</template>
<script setup lang="ts">
import DefaultLayout from "@/layouts/DefaultLayout.vue";
</script>
<style scoped>
.coming-soon {
  min-height: 80vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-4);
  text-align: center;
}
.coming-soon h1 {
  font-size: var(--text-4xl);
}
.coming-soon p {
  color: var(--text-secondary);
}
</style>
