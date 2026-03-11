<template>
  <div class="workflow-node trigger-node" :class="{ selected }">
    <div class="node-header">
      <div class="node-icon">
        <Zap :size="14" />
      </div>
      <span class="node-title">{{ data.label || '触发器' }}</span>
    </div>
    <div class="node-body">
      <span class="node-type">{{ triggerTypeLabel }}</span>
    </div>
    <!-- 输出端口 -->
    <Handle type="source" :position="Position.Right" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Handle, Position } from '@vue-flow/core'
import { Zap } from 'lucide-vue-next'

interface Props {
  data: {
    label?: string
    triggerType?: string
  }
  selected?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  selected: false,
})

const triggerTypeLabel = computed(() => {
  const types: Record<string, string> = {
    manual: '手动触发',
    schedule: '定时触发',
    webhook: 'Webhook',
  }
  return types[props.data.triggerType || 'manual'] || '手动触发'
})
</script>

<style scoped>
.workflow-node {
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  min-width: 140px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  transition: all 0.15s;
}
.workflow-node:hover {
  border-color: var(--border-default);
}
.workflow-node.selected {
  border-color: #4ade80;
  box-shadow: 0 0 0 2px rgba(74, 222, 128, 0.2);
}
.node-header {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border-bottom: 1px solid var(--border-subtle);
}
.node-icon {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(34, 197, 94, 0.15);
  color: #4ade80;
  border-radius: var(--radius-sm);
}
.node-title {
  font-size: var(--text-xs);
  font-weight: var(--weight-semibold);
  color: var(--text-primary);
}
.node-body {
  padding: 8px 12px;
}
.node-type {
  font-size: 10px;
  color: var(--text-muted);
}
</style>
