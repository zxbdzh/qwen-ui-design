<template>
  <div class="workflow-node output-node" :class="{ selected }">
    <div class="node-header">
      <div class="node-icon">
        <Download :size="14" />
      </div>
      <span class="node-title">{{ data.label || '输出结果' }}</span>
    </div>
    <div class="node-body">
      <span class="node-type">{{ outputTypeLabel }}</span>
    </div>
    <!-- 输入端口 -->
    <Handle type="target" :position="Position.Left" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Handle, Position } from '@vue-flow/core'
import { Download } from 'lucide-vue-next'

interface Props {
  data: {
    label?: string
    outputType?: string
  }
  selected?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  selected: false,
})

const outputTypeLabel = computed(() => {
  const types: Record<string, string> = {
    result: '最终结果',
    api: 'API 响应',
    file: '文件输出',
  }
  return types[props.data.outputType || 'result'] || '最终结果'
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
  border-color: #f472b6;
  box-shadow: 0 0 0 2px rgba(244, 114, 182, 0.2);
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
  background: rgba(236, 72, 153, 0.15);
  color: #f472b6;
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
