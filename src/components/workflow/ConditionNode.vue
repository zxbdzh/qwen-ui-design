<template>
  <div class="workflow-node condition-node" :class="{ selected }">
    <div class="node-header">
      <div class="node-icon">
        <GitBranch :size="14" />
      </div>
      <span class="node-title">{{ data.label || '条件分支' }}</span>
    </div>
    <div class="node-body">
      <span class="node-condition">{{ data.condition || '设置条件...' }}</span>
    </div>
    <!-- 输入端口 -->
    <Handle type="target" :position="Position.Left" />
    <!-- True 输出端口 -->
    <Handle type="source" :position="Position.Right" id="true" class="true-handle" />
    <!-- False 输出端口 -->
    <Handle type="source" :position="Position.Bottom" id="false" class="false-handle" />
  </div>
</template>

<script setup lang="ts">
import { Handle, Position } from '@vue-flow/core'
import { GitBranch } from 'lucide-vue-next'

interface Props {
  data: {
    label?: string
    condition?: string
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
  border-color: #c084fc;
  box-shadow: 0 0 0 2px rgba(192, 132, 252, 0.2);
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
  background: rgba(168, 85, 247, 0.15);
  color: #c084fc;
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
.node-condition {
  font-size: 10px;
  color: var(--text-muted);
  font-family: var(--font-mono);
}
.true-handle {
  background: #22c55e !important;
}
.false-handle {
  background: #ef4444 !important;
}
</style>
