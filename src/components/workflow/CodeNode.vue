<template>
  <div class="workflow-node code-node" :class="{ selected }">
    <div class="node-header">
      <div class="node-icon">
        <Code :size="14" />
      </div>
      <span class="node-title">{{ data.label || '代码执行' }}</span>
    </div>
    <div class="node-body">
      <span class="node-lang">{{ data.language || 'Python' }}</span>
    </div>
    <!-- 输入端口 -->
    <Handle type="target" :position="Position.Left" />
    <!-- 输出端口 -->
    <Handle type="source" :position="Position.Right" />
  </div>
</template>

<script setup lang="ts">
import { Handle, Position } from '@vue-flow/core'
import { Code } from 'lucide-vue-next'

interface Props {
  data: {
    label?: string
    language?: string
    code?: string
  }
  selected?: boolean
}

withDefaults(defineProps<Props>(), {
  selected: false,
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
  border-color: #60a5fa;
  box-shadow: 0 0 0 2px rgba(96, 165, 250, 0.2);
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
  background: rgba(59, 130, 246, 0.15);
  color: #60a5fa;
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
.node-lang {
  font-size: 10px;
  color: var(--text-muted);
  font-family: var(--font-mono);
}
</style>
