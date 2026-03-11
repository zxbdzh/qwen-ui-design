<template>
  <div class="workflow-page" @contextmenu="onContextMenu">
    <!-- 顶部工具栏 -->
    <header class="workflow-toolbar">
      <div class="toolbar-left">
        <h1 class="workflow-title">AI 工作流</h1>
        <span class="workflow-status" :class="runStatus">
          <span class="status-dot" :class="runStatus" />
          {{ statusText }}
        </span>
      </div>
      <div class="toolbar-center">
        <button class="toolbar-btn run" :disabled="runStatus === 'running'" @click="runWorkflow">
          <Play :size="14" />
          运行
        </button>
        <button class="toolbar-btn" :disabled="runStatus !== 'running'" @click="pauseWorkflow">
          <Pause :size="14" />
          暂停
        </button>
        <button class="toolbar-btn danger" @click="clearCanvas">
          <Trash2 :size="14" />
          清空
        </button>
      </div>
      <div class="toolbar-right">
        <button class="toolbar-btn icon" title="缩小" @click="zoomOut">
          <ZoomOut :size="16" />
        </button>
        <span class="zoom-level">{{ Math.round(zoom * 100) }}%</span>
        <button class="toolbar-btn icon" title="放大" @click="zoomIn">
          <ZoomIn :size="16" />
        </button>
        <button class="toolbar-btn icon" title="适应画布" @click="fitView">
          <Maximize :size="16" />
        </button>
      </div>
    </header>

    <div class="workflow-body">
      <!-- 移动端节点面板切换按钮 -->
      <button
        v-if="isMobile"
        class="mobile-panel-toggle"
        :class="{ active: showMobilePanel }"
        @click="showMobilePanel = !showMobilePanel"
      >
        <Layers :size="18" />
      </button>

      <!-- 左侧节点面板 -->
      <aside class="node-panel" :class="{ 'mobile-open': showMobilePanel }">
        <div class="panel-header">
          <Layers :size="14" />
          <span>节点库</span>
          <button v-if="isMobile" class="panel-close-btn" @click="showMobilePanel = false">
            <X :size="14" />
          </button>
        </div>
        <div class="node-list">
          <div
            v-for="node in nodeTypes"
            :key="node.type"
            class="node-item"
            draggable="true"
            @dragstart="onDragStart($event, node.type)"
            @touchstart="onTouchStart($event, node.type)"
            @touchmove="onTouchMove"
            @touchend="onTouchEnd"
          >
            <div class="node-icon" :class="node.type">
              <component :is="node.icon" :size="16" />
            </div>
            <div class="node-info">
              <span class="node-name">{{ node.name }}</span>
              <span class="node-desc">{{ node.desc }}</span>
            </div>
          </div>
        </div>
      </aside>

      <!-- 触摸拖拽时的幽灵节点 -->
      <div
        v-if="touchDrag.active"
        class="ghost-node"
        :style="{ left: touchDrag.x + 'px', top: touchDrag.y + 'px' }"
      >
        <div class="ghost-icon" :class="touchDrag.type">
          <component :is="getNodeIcon(touchDrag.type)" :size="16" />
        </div>
        <span>{{ getNodeName(touchDrag.type) }}</span>
      </div>

      <!-- 中央画布 -->
      <main ref="canvasRef" class="canvas-container" @drop="onDrop" @dragover="onDragOver">
        <VueFlow
          v-model:nodes="nodes"
          v-model:edges="edges"
          :default-viewport="{ zoom: 1 }"
          :min-zoom="0.5"
          :max-zoom="2"
          :edges-updatable="true"
          :show-controls="false"
          fit-view-on-init
          @node-click="onNodeClick"
          @pane-click="onPaneClick"
          @connect="onConnect"
          @viewport-change="onViewportChange"
          @edge-click="onEdgeClick"
          @pane-context-menu="onPaneContextMenu"
        >
          <template #node-trigger="nodeProps">
            <TriggerNode :data="nodeProps.data" :selected="nodeProps.selected" />
          </template>
          <template #node-llm="nodeProps">
            <LlmNode
              :data="nodeProps.data"
              :selected="nodeProps.selected"
              :status="getNodeStatus(nodeProps.id)"
            />
          </template>
          <template #node-condition="nodeProps">
            <ConditionNode :data="nodeProps.data" :selected="nodeProps.selected" />
          </template>
          <template #node-code="nodeProps">
            <CodeNode :data="nodeProps.data" :selected="nodeProps.selected" />
          </template>
          <template #node-output="nodeProps">
            <OutputNode :data="nodeProps.data" :selected="nodeProps.selected" />
          </template>

          <Background :gap="20" :size="1" pattern-color="rgba(255, 255, 255, 0.05)" />

          <!-- 自定义左下角缩放控件 -->
          <div class="custom-controls">
            <button class="control-btn" title="缩小" @click="zoomOut">
              <ZoomOut :size="14" />
            </button>
            <button class="control-btn" title="放大" @click="zoomIn">
              <ZoomIn :size="14" />
            </button>
            <button class="control-btn" title="适应画布" @click="fitView">
              <Maximize :size="14" />
            </button>
          </div>
        </VueFlow>

        <!-- 空状态提示 -->
        <div v-if="nodes.length === 0" class="empty-hint">
          <GitBranch :size="32" />
          <p>从左侧拖拽节点到画布开始构建工作流</p>
        </div>
      </main>

      <!-- 右侧属性面板 -->
      <aside
        v-show="selectedNode"
        class="property-panel"
        :class="{ 'mobile-open': selectedNode && isMobile }"
      >
        <template v-if="selectedNode">
          <div class="panel-header">
            <Settings :size="14" />
            <span>节点配置</span>
            <button class="panel-close" @click="selectedNode = null">
              <X :size="14" />
            </button>
          </div>
          <div class="property-content">
            <div class="property-group">
              <label>节点名称</label>
              <input v-model="selectedNode.data.label" type="text" class="property-input" />
            </div>
            <div class="property-group">
              <label>节点类型</label>
              <span class="property-type">{{ getNodeTypeLabel(selectedNode.type) }}</span>
            </div>

            <!-- LLM 节点配置 -->
            <template v-if="selectedNode.type === 'llm'">
              <div class="property-group">
                <label>模型选择</label>
                <select v-model="selectedNode.data.model" class="property-select">
                  <option value="qwen-max">Qwen-Max</option>
                  <option value="qwen-plus">Qwen-Plus</option>
                  <option value="qwen-coder">Qwen-Coder</option>
                </select>
              </div>
              <div class="property-group">
                <label>系统提示词</label>
                <textarea
                  v-model="selectedNode.data.systemPrompt"
                  class="property-textarea"
                  placeholder="输入系统提示词..."
                  rows="3"
                />
              </div>
              <div class="property-group">
                <label>温度 (Temperature)</label>
                <input
                  v-model.number="selectedNode.data.temperature"
                  type="range"
                  min="0"
                  max="2"
                  step="0.1"
                  class="property-slider"
                />
                <span class="slider-value">{{ selectedNode.data.temperature }}</span>
              </div>
            </template>

            <!-- 触发器节点配置 -->
            <template v-if="selectedNode.type === 'trigger'">
              <div class="property-group">
                <label>触发方式</label>
                <select v-model="selectedNode.data.triggerType" class="property-select">
                  <option value="manual">手动触发</option>
                  <option value="schedule">定时触发</option>
                  <option value="webhook">Webhook</option>
                </select>
              </div>
              <div v-if="selectedNode.data.triggerType === 'schedule'" class="property-group">
                <label>Cron 表达式</label>
                <input
                  v-model="selectedNode.data.cron"
                  type="text"
                  class="property-input"
                  placeholder="0 0 * * *"
                />
              </div>
            </template>

            <!-- 代码节点配置 -->
            <template v-if="selectedNode.type === 'code'">
              <div class="property-group">
                <label>编程语言</label>
                <select v-model="selectedNode.data.language" class="property-select">
                  <option value="python">Python</option>
                  <option value="javascript">JavaScript</option>
                </select>
              </div>
              <div class="property-group">
                <label>代码</label>
                <textarea
                  v-model="selectedNode.data.code"
                  class="property-textarea code"
                  placeholder="# 在这里编写代码..."
                  rows="6"
                />
              </div>
            </template>

            <!-- 条件节点配置 -->
            <template v-if="selectedNode.type === 'condition'">
              <div class="property-group">
                <label>条件表达式</label>
                <input
                  v-model="selectedNode.data.condition"
                  type="text"
                  class="property-input"
                  placeholder="{{ input.value > 0 }}"
                />
              </div>
            </template>

            <!-- 输出节点配置 -->
            <template v-if="selectedNode.type === 'output'">
              <div class="property-group">
                <label>输出类型</label>
                <select v-model="selectedNode.data.outputType" class="property-select">
                  <option value="result">最终结果</option>
                  <option value="api">API 响应</option>
                  <option value="file">文件输出</option>
                </select>
              </div>
            </template>
          </div>
        </template>
      </aside>
    </div>

    <!-- 右键菜单 -->
    <Teleport to="body">
      <Transition name="context-menu">
        <div
          v-if="contextMenu.show"
          class="context-menu"
          :style="{ left: contextMenu.x + 'px', top: contextMenu.y + 'px' }"
        >
          <!-- 节点菜单 -->
          <template v-if="contextMenu.type === 'node'">
            <button class="menu-item" @click="duplicateNode">
              <Copy :size="14" />
              <span>复制节点</span>
            </button>
            <button class="menu-item" @click="disconnectNode">
              <Unlink :size="14" />
              <span>断开连接</span>
            </button>
            <div class="menu-divider" />
            <button class="menu-item danger" @click="deleteNode">
              <Trash2 :size="14" />
              <span>删除节点</span>
            </button>
          </template>
          <!-- 连线菜单 -->
          <template v-else-if="contextMenu.type === 'edge'">
            <button class="menu-item" @click="deleteEdge">
              <Trash2 :size="14" />
              <span>删除连线</span>
            </button>
          </template>
          <!-- 画布菜单 -->
          <template v-else-if="contextMenu.type === 'pane'">
            <div class="menu-section">添加节点</div>
            <button
              v-for="node in nodeTypes"
              :key="node.type"
              class="menu-item"
              @click="addNodeAtPosition(node.type)"
            >
              <div class="menu-icon" :class="node.type">
                <component :is="node.icon" :size="14" />
              </div>
              <span>{{ node.name }}</span>
            </button>
          </template>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, markRaw, onMounted, onUnmounted } from 'vue'
import {
  VueFlow,
  useVueFlow,
  type Node,
  type Edge,
  type Connection,
  type NodeMouseEvent,
  type EdgeMouseEvent,
} from '@vue-flow/core'
import { Background } from '@vue-flow/background'
import '@vue-flow/core/dist/style.css'
import '@vue-flow/core/dist/theme-default.css'
import {
  Play,
  Pause,
  Trash2,
  ZoomIn,
  ZoomOut,
  Maximize,
  Layers,
  Settings,
  X,
  Zap,
  Brain,
  GitBranch,
  Code,
  Download,
  Copy,
  Unlink,
} from 'lucide-vue-next'
import TriggerNode from '@/components/workflow/TriggerNode.vue'
import LlmNode from '@/components/workflow/LlmNode.vue'
import ConditionNode from '@/components/workflow/ConditionNode.vue'
import CodeNode from '@/components/workflow/CodeNode.vue'
import OutputNode from '@/components/workflow/OutputNode.vue'

// 节点类型定义
const nodeTypes = [
  { type: 'trigger', name: '触发器', desc: '启动工作流', icon: markRaw(Zap) },
  { type: 'llm', name: '千问 LLM', desc: '调用大模型', icon: markRaw(Brain) },
  { type: 'condition', name: '条件分支', desc: 'If/Else 判断', icon: markRaw(GitBranch) },
  { type: 'code', name: '代码执行', desc: 'Python/JS', icon: markRaw(Code) },
  { type: 'output', name: '输出结果', desc: '输出数据', icon: markRaw(Download) },
]

// Vue Flow 实例
const { project, fitView: doFitView, zoomTo, getViewport, addNodes } = useVueFlow()
const viewport = getViewport()

// 画布引用
const canvasRef = ref<HTMLElement | null>(null)

// 状态
const nodes = ref<Node[]>([])
const edges = ref<Edge[]>([])
const selectedNode = ref<Node | null>(null)
const runStatus = ref<'idle' | 'running' | 'paused' | 'completed'>('idle')
const zoom = ref(1)
const nodeStatusMap = ref<Record<string, 'idle' | 'running' | 'success' | 'error'>>({})

// 移动端状态
const isMobile = ref(false)
const showMobilePanel = ref(false)

// 触摸拖拽状态
const touchDrag = ref({
  active: false,
  type: '',
  x: 0,
  y: 0,
})

// 右键菜单状态
const contextMenu = ref({
  show: false,
  x: 0,
  y: 0,
  type: 'pane' as 'node' | 'edge' | 'pane',
  targetId: '',
  position: { x: 0, y: 0 },
})

// 暂停控制
let isPaused = false
let currentExecution: Promise<void> | null = null

// 拖拽状态
let draggedType = ''

// 检测移动端
const checkMobile = () => {
  isMobile.value = window.innerWidth < 768
}

onMounted(() => {
  checkMobile()
  window.addEventListener('resize', checkMobile)
  zoom.value = viewport.zoom
  // 点击其他地方关闭菜单
  document.addEventListener('click', closeContextMenu)
  // 长按检测
  document.addEventListener('touchstart', detectLongPress, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('resize', checkMobile)
  document.removeEventListener('click', closeContextMenu)
  document.removeEventListener('touchstart', detectLongPress)
})

// 获取节点图标
const getNodeIcon = (type: string) => {
  const node = nodeTypes.find(n => n.type === type)
  return node?.icon || Zap
}

// 获取节点名称
const getNodeName = (type: string) => {
  const node = nodeTypes.find(n => n.type === type)
  return node?.name || type
}

// 计算属性
const statusText = computed(() => {
  const map = {
    idle: '就绪',
    running: '运行中',
    paused: '已暂停',
    completed: '已完成',
  }
  return map[runStatus.value]
})

// 获取节点状态
const getNodeStatus = (nodeId: string) => {
  return nodeStatusMap.value[nodeId] || 'idle'
}

// 获取节点类型标签
const getNodeTypeLabel = (type: string) => {
  const node = nodeTypes.find(n => n.type === type)
  return node?.name || type
}

// ========== 触摸拖拽支持 ==========
const onTouchStart = (event: globalThis.TouchEvent, nodeType: string) => {
  if (!isMobile.value) return

  const touch = event.touches[0]
  if (!touch) return
  touchDrag.value = {
    active: true,
    type: nodeType,
    x: touch.clientX,
    y: touch.clientY,
  }
  showMobilePanel.value = false
}

const onTouchMove = (event: globalThis.TouchEvent) => {
  if (!touchDrag.value.active) return

  const touch = event.touches[0]
  if (!touch) return
  touchDrag.value.x = touch.clientX
  touchDrag.value.y = touch.clientY
}

const onTouchEnd = (event: globalThis.TouchEvent) => {
  if (!touchDrag.value.active) return

  const touch = event.changedTouches[0]
  if (!touch) {
    touchDrag.value.active = false
    return
  }
  const canvas = canvasRef.value
  if (canvas) {
    const rect = canvas.getBoundingClientRect()
    // 检查是否在画布区域内
    if (
      touch.clientX >= rect.left &&
      touch.clientX <= rect.right &&
      touch.clientY >= rect.top &&
      touch.clientY <= rect.bottom
    ) {
      const position = project({
        x: touch.clientX - rect.left,
        y: touch.clientY - rect.top,
      })

      const newNode: Node = {
        id: `${touchDrag.value.type}-${Date.now()}`,
        type: touchDrag.value.type,
        position,
        data: getDefaultData(touchDrag.value.type),
      }

      nodes.value.push(newNode)
    }
  }

  touchDrag.value.active = false
}

// ========== 右键菜单 ==========
const onContextMenu = (event: MouseEvent) => {
  event.preventDefault()

  const target = event.target as HTMLElement
  const nodeEl = target.closest('.vue-flow__node')
  const edgeEl = target.closest('.vue-flow__edge')

  const canvas = canvasRef.value
  if (!canvas) return
  const rect = canvas.getBoundingClientRect()
  const position = project({
    x: event.clientX - rect.left,
    y: event.clientY - rect.top,
  })

  if (nodeEl) {
    // 节点右键菜单
    const nodeId = nodeEl.getAttribute('data-id') ?? ''
    contextMenu.value = {
      show: true,
      x: event.clientX,
      y: event.clientY,
      type: 'node',
      targetId: nodeId,
      position: { x: 0, y: 0 },
    }
  } else if (edgeEl) {
    // 连线右键菜单
    const edgeId = edgeEl.getAttribute('data-id') ?? ''
    contextMenu.value = {
      show: true,
      x: event.clientX,
      y: event.clientY,
      type: 'edge',
      targetId: edgeId,
      position: { x: 0, y: 0 },
    }
  } else {
    // 画布右键菜单
    contextMenu.value = {
      show: true,
      x: event.clientX,
      y: event.clientY,
      type: 'pane',
      targetId: '',
      position,
    }
  }
}

const onPaneContextMenu = (event: MouseEvent) => {
  event.preventDefault()
}

const closeContextMenu = () => {
  contextMenu.value.show = false
}

// 长按检测（移动端）
let longPressTimer: ReturnType<typeof setTimeout> | null = null
const detectLongPress = (event: globalThis.TouchEvent) => {
  const target = event.target as HTMLElement

  // 排除连接点（handle）的触发，避免连线时误触
  if (target.closest('.vue-flow__handle')) {
    return
  }

  const nodeEl = target.closest('.vue-flow__node')
  const edgeEl = target.closest('.vue-flow__edge')

  if (nodeEl || edgeEl) {
    longPressTimer = setTimeout(() => {
      const touch = event.touches[0]
      if (touch && nodeEl) {
        const nodeId = nodeEl.getAttribute('data-id') || ''
        contextMenu.value = {
          show: true,
          x: touch.clientX,
          y: touch.clientY,
          type: 'node',
          targetId: nodeId,
          position: { x: 0, y: 0 },
        }
      } else if (touch && edgeEl) {
        const edgeId = edgeEl.getAttribute('data-id') || ''
        contextMenu.value = {
          show: true,
          x: touch.clientX,
          y: touch.clientY,
          type: 'edge',
          targetId: edgeId,
          position: { x: 0, y: 0 },
        }
      }
    }, 500)
  }
}

// 菜单操作
const duplicateNode = () => {
  const node = nodes.value.find(n => n.id === contextMenu.value.targetId)
  if (!node) return

  const newNode: Node = {
    id: `${node.type}-${Date.now()}`,
    type: node.type,
    position: { x: node.position.x + 50, y: node.position.y + 50 },
    data: { ...node.data },
  }
  nodes.value.push(newNode)
  closeContextMenu()
}

const disconnectNode = () => {
  const nodeId = contextMenu.value.targetId
  edges.value = edges.value.filter(e => e.source !== nodeId && e.target !== nodeId)
  closeContextMenu()
}

const deleteNode = () => {
  const nodeId = contextMenu.value.targetId
  nodes.value = nodes.value.filter(n => n.id !== nodeId)
  edges.value = edges.value.filter(e => e.source !== nodeId && e.target !== nodeId)
  if (selectedNode.value?.id === nodeId) {
    selectedNode.value = null
  }
  closeContextMenu()
}

const deleteEdge = () => {
  const edgeId = contextMenu.value.targetId
  edges.value = edges.value.filter(e => e.id !== edgeId)
  closeContextMenu()
}

const addNodeAtPosition = (type: string) => {
  const newNode: Node = {
    id: `${type}-${Date.now()}`,
    type,
    position: contextMenu.value.position,
    data: getDefaultData(type),
  }
  nodes.value.push(newNode)
  closeContextMenu()
}

// ========== 拖拽功能 ==========
const onDragStart = (event: globalThis.DragEvent, nodeType: string) => {
  draggedType = nodeType
  if (event.dataTransfer) {
    event.dataTransfer.setData('application/vueflow', nodeType)
    event.dataTransfer.effectAllowed = 'move'
  }
}

const onDragOver = (event: globalThis.DragEvent) => {
  event.preventDefault()
  if (event.dataTransfer) {
    event.dataTransfer.dropEffect = 'move'
  }
}

const onDrop = (event: globalThis.DragEvent) => {
  const type = event.dataTransfer?.getData('application/vueflow') || draggedType
  if (!type) return

  const target = event.target as HTMLElement | null
  const rect = target ? target.getBoundingClientRect() : { left: 0, top: 0 }
  const position = project({
    x: event.clientX - rect.left,
    y: event.clientY - rect.top,
  })

  const newNode: Node = {
    id: `${type}-${Date.now()}`,
    type,
    position,
    data: getDefaultData(type),
  }

  nodes.value.push(newNode)
  draggedType = ''
  showMobilePanel.value = false
}

// 获取节点默认数据
const getDefaultData = (type: string): Record<string, unknown> => {
  const defaults: Record<string, Record<string, unknown>> = {
    trigger: { label: '触发器', triggerType: 'manual' },
    llm: { label: '千问 LLM', model: 'qwen-max', temperature: 0.7, systemPrompt: '' },
    condition: { label: '条件分支', condition: '' },
    code: { label: '代码执行', language: 'python', code: '' },
    output: { label: '输出结果', outputType: 'result' },
  }
  return defaults[type] || {}
}

// 节点点击
const onNodeClick = (event: { node: Node }) => {
  selectedNode.value = event.node
}

// 画布点击
const onPaneClick = () => {
  selectedNode.value = null
}

// 边点击
const onEdgeClick = (event: { edge: Edge }) => {
  const edgeId = event.edge.id
  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Delete' || e.key === 'Backspace') {
      edges.value = edges.value.filter(edge => edge.id !== edgeId)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }
  window.addEventListener('keydown', handleKeyDown)
  setTimeout(() => {
    window.removeEventListener('keydown', handleKeyDown)
  }, 3000)
}

// 连接节点
const onConnect = (params: Connection) => {
  if (!params.source || !params.target) return
  const sourceId = params.source
  const targetId = params.target
  const newEdge: Edge = {
    id: `e-${sourceId}-${targetId}`,
    source: sourceId,
    target: targetId,
    sourceHandle: params.sourceHandle,
    targetHandle: params.targetHandle,
    animated: true,
    style: { stroke: '#3b82f6' },
  }
  edges.value.push(newEdge)
}

// 运行工作流
const runWorkflow = async () => {
  if (runStatus.value === 'paused') {
    isPaused = false
    runStatus.value = 'running'
    return
  }

  runStatus.value = 'running'
  isPaused = false

  for (const node of nodes.value) {
    if (isPaused) break

    nodeStatusMap.value[node.id] = 'running'

    await new Promise<void>(resolve => {
      const timeout = setTimeout(() => {
        if (!isPaused) {
          nodeStatusMap.value[node.id] = 'success'
        }
        resolve()
      }, 800)

      currentExecution = new Promise<void>(r => {
        const checkPause = setInterval(() => {
          if (isPaused) {
            clearTimeout(timeout)
            clearInterval(checkPause)
            r()
          }
        }, 50)
      })
    })
  }

  if (!isPaused) {
    runStatus.value = 'completed'
    setTimeout(() => {
      runStatus.value = 'idle'
      nodeStatusMap.value = {}
    }, 2000)
  }
}

// 暂停工作流
const pauseWorkflow = () => {
  isPaused = true
  runStatus.value = 'paused'
  for (const nodeId in nodeStatusMap.value) {
    if (nodeStatusMap.value[nodeId] === 'running') {
      nodeStatusMap.value[nodeId] = 'idle'
    }
  }
}

// 清空画布
const clearCanvas = () => {
  nodes.value = []
  edges.value = []
  selectedNode.value = null
  nodeStatusMap.value = {}
  runStatus.value = 'idle'
  isPaused = false
}

// 缩放控制
const zoomIn = () => {
  zoom.value = Math.min(2, zoom.value + 0.1)
  zoomTo(zoom.value)
}

const zoomOut = () => {
  zoom.value = Math.max(0.5, zoom.value - 0.1)
  zoomTo(zoom.value)
}

const fitView = () => {
  doFitView()
  zoom.value = viewport.zoom
}

// 视口变化时同步缩放值
const onViewportChange = (newViewport: { x: number; y: number; zoom: number }) => {
  zoom.value = newViewport.zoom
}
</script>

<style scoped>
.workflow-page {
  display: flex;
  flex-direction: column;
  height: calc(100vh - 72px);
  margin-top: 72px;
  background: var(--bg-base);
  overflow: hidden;
}

/* 顶部工具栏 */
.workflow-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 var(--space-4);
  height: 48px;
  background: var(--bg-surface);
  border-bottom: 1px solid var(--border-subtle);
  flex-shrink: 0;
}
.toolbar-left {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}
.workflow-title {
  font-size: var(--text-base);
  font-weight: var(--weight-semibold);
  color: var(--text-primary);
}
.workflow-status {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  background: var(--bg-elevated);
  border-radius: var(--radius-full);
  font-size: var(--text-xs);
  color: var(--text-secondary);
  transition: all 0.15s;
}
.workflow-status.running {
  background: rgba(245, 158, 11, 0.1);
  color: #f59e0b;
}
.workflow-status.completed {
  background: rgba(34, 197, 94, 0.1);
  color: #22c55e;
}
.workflow-status.paused {
  background: rgba(239, 68, 68, 0.1);
  color: #ef4444;
}
.status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--text-muted);
}
.status-dot.idle {
  background: var(--text-muted);
  animation: breathe 2s ease-in-out infinite;
  animation-duration: 0.5s !important;
}
.status-dot.running {
  background: #f59e0b;
  animation: pulse 1s infinite;
  animation-duration: 0.5s !important;
}
.status-dot.completed {
  background: #22c55e;
}
.status-dot.paused {
  background: #ef4444;
}
@keyframes breathe {
  0%,
  100% {
    opacity: 0.4;
    transform: scale(1);
  }
  50% {
    opacity: 1;
    transform: scale(1.2);
  }
}
@keyframes pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

.toolbar-center,
.toolbar-right {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}
.toolbar-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  font-size: var(--text-xs);
  font-weight: var(--weight-medium);
  color: var(--text-secondary);
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all 0.15s;
}
.toolbar-btn:hover:not(:disabled) {
  color: var(--text-primary);
  border-color: var(--border-default);
}
.toolbar-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.toolbar-btn.run {
  color: #22c55e;
  border-color: rgba(34, 197, 94, 0.3);
}
.toolbar-btn.run:hover:not(:disabled) {
  background: rgba(34, 197, 94, 0.1);
}
.toolbar-btn.danger {
  color: #ef4444;
}
.toolbar-btn.danger:hover {
  background: rgba(239, 68, 68, 0.1);
}
.toolbar-btn.icon {
  padding: 6px;
}
.zoom-level {
  font-size: var(--text-xs);
  color: var(--text-muted);
  min-width: 40px;
  text-align: center;
}

/* 工作流主体 */
.workflow-body {
  display: flex;
  flex: 1;
  overflow: hidden;
  position: relative;
}

/* 移动端节点面板切换按钮 */
.mobile-panel-toggle {
  position: fixed;
  left: 12px;
  bottom: 24px;
  width: 44px;
  height: 44px;
  display: none;
  align-items: center;
  justify-content: center;
  background: var(--color-primary);
  color: white;
  border-radius: var(--radius-full);
  box-shadow: 0 4px 16px rgba(37, 99, 235, 0.4);
  z-index: 50;
  cursor: pointer;
  transition: all 0.15s;
}
.mobile-panel-toggle.active {
  background: var(--color-primary-hover);
}

/* 幽灵节点（触摸拖拽时显示） */
.ghost-node {
  position: fixed;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  background: var(--bg-surface);
  border: 2px dashed var(--color-primary);
  border-radius: var(--radius-md);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
  z-index: 1000;
  pointer-events: none;
  transform: translate(-50%, -50%);
}
.ghost-icon {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-sm);
}
.ghost-icon.trigger {
  background: rgba(34, 197, 94, 0.15);
  color: #4ade80;
}
.ghost-icon.llm {
  background: rgba(249, 115, 22, 0.15);
  color: #fb923c;
}
.ghost-icon.condition {
  background: rgba(168, 85, 247, 0.15);
  color: #c084fc;
}
.ghost-icon.code {
  background: rgba(59, 130, 246, 0.15);
  color: #60a5fa;
}
.ghost-icon.output {
  background: rgba(236, 72, 153, 0.15);
  color: #f472b6;
}
.ghost-node span {
  font-size: var(--text-xs);
  font-weight: var(--weight-semibold);
  color: var(--text-primary);
}

/* 左侧节点面板 */
.node-panel {
  width: 220px;
  background: var(--bg-surface);
  border-right: 1px solid var(--border-subtle);
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
}
.panel-header {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 14px;
  font-size: var(--text-xs);
  font-weight: var(--weight-semibold);
  color: var(--text-muted);
  letter-spacing: 0.05em;
  text-transform: uppercase;
  border-bottom: 1px solid var(--border-subtle);
}
.panel-close-btn {
  margin-left: auto;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  color: var(--text-muted);
  border-radius: var(--radius-sm);
  cursor: pointer;
}
.panel-close-btn:hover {
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.05);
}
.node-list {
  flex: 1;
  overflow-y: auto;
  padding: var(--space-2);
}
.node-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  margin-bottom: 8px;
  cursor: grab;
  transition: all 0.15s;
  -webkit-user-select: none;
  user-select: none;
}
.node-item:hover {
  border-color: var(--border-default);
  transform: translateY(-1px);
}
.node-item:active {
  cursor: grabbing;
}
.node-icon {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-sm);
  flex-shrink: 0;
}
.node-icon.trigger {
  background: rgba(34, 197, 94, 0.15);
  color: #4ade80;
}
.node-icon.llm {
  background: rgba(249, 115, 22, 0.15);
  color: #fb923c;
}
.node-icon.condition {
  background: rgba(168, 85, 247, 0.15);
  color: #c084fc;
}
.node-icon.code {
  background: rgba(59, 130, 246, 0.15);
  color: #60a5fa;
}
.node-icon.output {
  background: rgba(236, 72, 153, 0.15);
  color: #f472b6;
}
.node-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.node-name {
  font-size: var(--text-xs);
  font-weight: var(--weight-semibold);
  color: var(--text-primary);
}
.node-desc {
  font-size: 10px;
  color: var(--text-muted);
}

/* 中央画布 */
.canvas-container {
  flex: 1;
  position: relative;
  background: var(--bg-base);
}
.empty-hint {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-3);
  color: var(--text-muted);
  pointer-events: none;
}
.empty-hint p {
  font-size: var(--text-sm);
}

/* 右侧属性面板 */
.property-panel {
  width: 280px;
  background: var(--bg-surface);
  border-left: 1px solid var(--border-subtle);
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
}
.panel-close {
  margin-left: auto;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  color: var(--text-muted);
  border-radius: var(--radius-sm);
  cursor: pointer;
}
.panel-close:hover {
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.05);
}
.property-content {
  flex: 1;
  overflow-y: auto;
  padding: var(--space-3);
}
.property-group {
  margin-bottom: var(--space-4);
}
.property-group label {
  display: block;
  font-size: var(--text-xs);
  font-weight: var(--weight-medium);
  color: var(--text-secondary);
  margin-bottom: 6px;
}
.property-input,
.property-select,
.property-textarea {
  width: 100%;
  padding: 8px 10px;
  font-size: var(--text-xs);
  color: var(--text-primary);
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-sm);
  outline: none;
  transition: border-color 0.15s;
}
.property-input:focus,
.property-select:focus,
.property-textarea:focus {
  border-color: var(--color-primary);
}
.property-textarea {
  resize: vertical;
  font-family: var(--font-mono);
}
.property-textarea.code {
  background: #0d0d0d;
}
.property-type {
  font-size: var(--text-xs);
  color: var(--text-muted);
  padding: 6px 10px;
  background: var(--bg-elevated);
  border-radius: var(--radius-sm);
}
.property-slider {
  width: calc(100% - 40px);
  vertical-align: middle;
}
.slider-value {
  display: inline-block;
  width: 36px;
  text-align: right;
  font-size: var(--text-xs);
  color: var(--text-secondary);
}

/* Vue Flow 样式覆盖 */
:deep(.vue-flow) {
  background: var(--bg-base);
  height: 100%;
}
:deep(.vue-flow__edge-path) {
  stroke-width: 2;
}
:deep(.vue-flow__edge.animated path) {
  stroke-dasharray: 5;
  animation: flowDash 0.5s linear infinite;
  animation-duration: 0.5s !important;
}
@keyframes flowDash {
  to {
    stroke-dashoffset: -10;
  }
}
:deep(.vue-flow__handle) {
  width: 10px !important;
  height: 10px !important;
  background: var(--color-primary) !important;
  border: 2px solid var(--bg-surface) !important;
  border-radius: 50% !important;
}

/* 自定义左下角缩放控件 */
.custom-controls {
  position: absolute;
  bottom: 16px;
  left: 16px;
  display: none;
  flex-direction: column;
  gap: 1px;
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  z-index: 10;
}
.control-btn {
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-surface);
  color: var(--text-secondary);
  border: none;
  cursor: pointer;
  transition: all 0.15s;
}
.control-btn:first-child {
  border-top-left-radius: var(--radius-sm);
  border-top-right-radius: var(--radius-sm);
}
.control-btn:last-child {
  border-bottom-left-radius: var(--radius-sm);
  border-bottom-right-radius: var(--radius-sm);
}
.control-btn:hover {
  background: var(--bg-elevated);
  color: var(--text-primary);
}

/* 右键菜单 */
.context-menu {
  position: fixed;
  min-width: 160px;
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
  z-index: 9999;
  padding: 4px;
}
.menu-item {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 8px 12px;
  font-size: var(--text-xs);
  color: var(--text-secondary);
  background: transparent;
  border: none;
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: all 0.15s;
  text-align: left;
}
.menu-item:hover {
  background: rgba(255, 255, 255, 0.05);
  color: var(--text-primary);
}
.menu-item.danger {
  color: #ef4444;
}
.menu-item.danger:hover {
  background: rgba(239, 68, 68, 0.1);
}
.menu-icon {
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
}
.menu-icon.trigger {
  background: rgba(34, 197, 94, 0.15);
  color: #4ade80;
}
.menu-icon.llm {
  background: rgba(249, 115, 22, 0.15);
  color: #fb923c;
}
.menu-icon.condition {
  background: rgba(168, 85, 247, 0.15);
  color: #c084fc;
}
.menu-icon.code {
  background: rgba(59, 130, 246, 0.15);
  color: #60a5fa;
}
.menu-icon.output {
  background: rgba(236, 72, 153, 0.15);
  color: #f472b6;
}
.menu-divider {
  height: 1px;
  background: var(--border-subtle);
  margin: 4px 0;
}
.menu-section {
  padding: 6px 12px;
  font-size: 10px;
  font-weight: var(--weight-semibold);
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

/* 右键菜单动画 */
.context-menu-enter-active,
.context-menu-leave-active {
  transition: all 0.15s ease;
}
.context-menu-enter-from,
.context-menu-leave-to {
  opacity: 0;
  transform: scale(0.95);
}

/* 响应式 */
@media (max-width: 768px) {
  .workflow-toolbar {
    padding: 0 var(--space-3);
  }
  .toolbar-center {
    gap: var(--space-2);
  }
  .toolbar-btn {
    padding: 8px;
    font-size: 10px;
    min-width: 36px;
    justify-content: center;
  }
  .toolbar-right {
    display: none;
  }

  .mobile-panel-toggle {
    display: flex;
  }

  .node-panel {
    position: fixed;
    left: 0;
    top: 72px;
    height: calc(100vh - 72px);
    z-index: 100;
    transform: translateX(-100%);
    transition: transform 0.3s ease;
  }
  .node-panel.mobile-open {
    transform: translateX(0);
    box-shadow: 4px 0 16px rgba(0, 0, 0, 0.3);
  }

  .property-panel {
    position: fixed;
    right: 0;
    top: 72px;
    height: calc(100vh - 72px);
    width: 280px;
    max-width: 85vw;
    z-index: 100;
    box-shadow: -4px 0 16px rgba(0, 0, 0, 0.3);
  }

  .custom-controls {
    display: flex;
    left: 16px;
    bottom: 76px;
  }

  .workflow-page {
    height: calc(100vh - 60px);
    margin-top: 60px;
  }
}
</style>
