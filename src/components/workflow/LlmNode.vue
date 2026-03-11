<template>
  <div class="workflow-node llm-node" :class="{ selected, [status]: true }">
    <div class="node-header">
      <div class="node-icon">
        <Brain :size="14" />
      </div>
      <span class="node-title">{{ data.label || '千问 LLM' }}</span>
      <span v-if="status === 'running'" class="status-indicator running" />
      <span v-else-if="status === 'success'" class="status-indicator success">
        <Check :size="10" />
      </span>
      <span v-else-if="status === 'error'" class="status-indicator error">
        <X :size="10" />
      </span>
    </div>
    <div class="node-body">
      <span class="node-model">{{ data.model || 'Qwen-Max' }}</span>
      <span class="node-temp">温度: {{ data.temperature ?? 0.7 }}</span>
    </div>
    <!-- 输入端口 -->
    <Handle type="target" :position="Position.Left" />
    <!-- 输出端口 -->
    <Handle type="source" :position="Position.Right" />
  </div>
</template>

<script setup lang="ts">
import { Handle, Position } from '@vue-flow/core'
import { Brain, Check, X } from 'lucide-vue-next'

interface Props {
  data: {
    label?: string
    model?: string
    temperature?: number
    systemPrompt?: string
  }
  selected?: boolean
  status?: 'idle' | 'running' | 'success' | 'error'
}

withDefaults(defineProps<Props>(), {
  selected: false,
  status: 'idle',
})
</script>

<style scoped>
.workflow-node {
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  min-width: 160px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  transition: all 0.15s;
}
.workflow-node:hover {
  border-color: var(--border-default);
}
.workflow-node.selected {
  border-color: #fb923c;
  box-shadow: 0 0 0 2px rgba(251, 146, 60, 0.2);
}
.workflow-node.running {
  border-color: #f59e0b;
  animation: pulse-border 1s infinite;
  animation-duration: 0.5s !important;
}
.workflow-node.success {
  border-color: #22c55e;
}
.workflow-node.error {
  border-color: #ef4444;
}
@keyframes pulse-border {
  0%, 100% { box-shadow: 0 0 0 2px rgba(245, 158, 11, 0.2); }
  50% { box-shadow: 0 0 0 4px rgba(245, 158, 11, 0.4); }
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
  background: rgba(249, 115, 22, 0.15);
  color: #fb923c;
  border-radius: var(--radius-sm);
}
.node-title {
  font-size: var(--text-xs);
  font-weight: var(--weight-semibold);
  color: var(--text-primary);
  flex: 1;
}
.status-indicator {
  width: 16px;
  height: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  font-size: 10px;
}
.status-indicator.running {
  background: rgba(245, 158, 11, 0.2);
  color: #f59e0b;
  animation: spin 1s linear infinite;
  animation-duration: 0.5s !important;
}
.status-indicator.success {
  background: rgba(34, 197, 94, 0.2);
  color: #22c55e;
}
.status-indicator.error {
  background: rgba(239, 68, 68, 0.2);
  color: #ef4444;
}
@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
.node-body {
  padding: 8px 12px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.node-model {
  font-size: 10px;
  color: var(--text-secondary);
}
.node-temp {
  font-size: 10px;
  color: var(--text-muted);
}
</style>
