<!--
 * Agent 可视化工作流编排组件
 *
 * <p>提供 Agent 工作流的可视化编排能力，支持节点拖拽、连线、缩放、节点配置等。
 *
 * @path apps/agent-web\src\views\dag\components\workflow-designer.vue
 * @author ydsz-team
 * @since 1.0.0
-->
<script lang="ts" setup>
import { $t } from '@ydsz/locales';
defineOptions({
  name: 'WorkflowDesigner',
});
/**
 * Agent 可视化工作流编排
 * <p>支持 LLM、工具、条件分支、并行执行、人工审批等节点类型的可视化编排。
 *
 * @author ydsz-team
 * @since 1.0.0
 */
import {
  YdForm,
  YdFormItem,
  YdInput,
  YdNumberFieldInput,
  YdSelectItem,
  YdSelect,
  YdSlider,
  YdButton,
  YdDialog,
  YdDialogContent,
  YdDialogHeader,
  YdDialogTitle,
  YdTabs,
  YdTabsContent,
  YdTabsList,
  YdTabsTrigger,
  YdTooltip,
  YdTooltipContent,
  YdTooltipTrigger,
} from '@ydsz-core/ydsz-ui';
import { Loader2 } from '@ydsz/icons';
import { computed, nextTick, ref } from 'vue';

import { showToast } from '@ydsz/notification';

/** 工作流节点 */
interface WorkflowNode {
  id: string;
  type: string;
  label: string;
  x: number;
  y: number;
  width: number;
  height: number;
  config: Record<string, unknown>;
}

/** 工作流连线 */
interface WorkflowEdge {
  id: string;
  source: string;
  target: string;
  condition?: string;
}

/** 弹窗可见性 */
const visible = ref(false);

/** 画布容器引用 */
const canvasRef = ref<HTMLDivElement | null>(null);

/** 工作流名称 */
const workflowName = ref('');

/** 工作流描述 */
const workflowDescription = ref('');

/** 节点列表 */
const nodes = ref<WorkflowNode[]>([]);

/** 连线列表 */
const edges = ref<WorkflowEdge[]>([]);

/** 选中的节点 */
const selectedNode = ref<WorkflowNode | null>(null);

/** 缩放比例 */
const zoom = ref(100);

/** 拖拽状态 */
const isDragging = ref(false);
const dragOffset = ref({ x: 0, y: 0 });

/** 连线状态 */
const isConnecting = ref(false);
const connectStart = ref<string | null>(null);

/** 加载状态 */
const loading = ref(false);

/** 保存状态 */
const saving = ref(false);

/** 当前激活的标签页 */
const activeTab = ref('designer');

/** 节点类型选项 */
const nodeTypeOptions = [
  { label: '开始节点', value: 'START', color: '#67c23a', icon: '▶' },
  { label: 'LLM 节点', value: 'LLM', color: '#409eff', icon: '🤖' },
  { label: '工具调用', value: 'TOOL', color: '#e6a23c', icon: '🔧' },
  { label: '条件分支', value: 'CONDITION', color: '#909399', icon: '◆' },
  { label: '并行执行', value: 'PARALLEL', color: '#8e7cc3', icon: '⫴' },
  { label: '人工审批', value: 'APPROVAL', color: '#f56c6c', icon: '👤' },
  { label: '知识检索', value: 'RAG', color: '#00b894', icon: '📚' },
  { label: '结束节点', value: 'END', color: '#303133', icon: '⏹' },
];

/** 计算画布样式 */
const canvasStyle = computed(() => ({
  transform: `scale(${zoom.value / 100})`,
  transformOrigin: 'center center',
}));

/** 获取节点类型配置 */
function getNodeConfig(type: string) {
  return nodeTypeOptions.find((opt) => opt.value === type) ?? nodeTypeOptions[0];
}

/** 打开弹窗 */
async function open(): Promise<void> {
  visible.value = true;
  await nextTick();
  if (nodes.value.length === 0) {
    initDefaultWorkflow();
  }
}

/** 关闭弹窗 */
function close(): void {
  visible.value = false;
  resetState();
}

/** 重置状态 */
function resetState(): void {
  nodes.value = [];
  edges.value = [];
  selectedNode.value = null;
  workflowName.value = '';
  workflowDescription.value = '';
  zoom.value = 100;
  isDragging.value = false;
  isConnecting.value = false;
  connectStart.value = null;
}

/** 初始化默认工作流 */
function initDefaultWorkflow(): void {
  const startNode: WorkflowNode = {
    id: 'node_start',
    type: 'START',
    label: '开始',
    x: 100,
    y: 100,
    width: 120,
    height: 50,
    config: {},
  };
  const endNode: WorkflowNode = {
    id: 'node_end',
    type: 'END',
    label: '结束',
    x: 400,
    y: 100,
    width: 120,
    height: 50,
    config: {},
  };
  nodes.value = [startNode, endNode];
  edges.value = [{ id: 'edge_1', source: 'node_start', target: 'node_end' }];
}

/** 添加节点 */
function addNode(nodeType: string): void {
  const config = getNodeConfig(nodeType);
  const newNode: WorkflowNode = {
    id: `node_${Date.now()}`,
    type: nodeType,
    label: config.label,
    x: 200 + nodes.value.length * 20,
    y: 150 + nodes.value.length * 20,
    width: 140,
    height: 60,
    config: {},
  };
  nodes.value.push(newNode);
}

/** 删除节点 */
function deleteNode(nodeId: string): void {
  nodes.value = nodes.value.filter((n) => n.id !== nodeId);
  edges.value = edges.value.filter((e) => e.source !== nodeId && e.target !== nodeId);
  if (selectedNode.value?.id === nodeId) {
    selectedNode.value = null;
  }
}

/** 选择节点 */
function selectNode(node: WorkflowNode): void {
  selectedNode.value = node;
}

/** 节点拖拽开始 */
function handleNodeMouseDown(event: MouseEvent, node: WorkflowNode): void {
  event.preventDefault();
  event.stopPropagation();
  isDragging.value = true;
  selectNode(node);
  dragOffset.value = {
    x: event.clientX / (zoom.value / 100) - node.x,
    y: event.clientY / (zoom.value / 100) - node.y,
  };
}

/** 节点拖拽移动 */
function handleCanvasMouseMove(event: MouseEvent): void {
  if (!isDragging.value || !selectedNode.value) return;
  selectedNode.value.x = event.clientX / (zoom.value / 100) - dragOffset.value.x;
  selectedNode.value.y = event.clientY / (zoom.value / 100) - dragOffset.value.y;
}

/** 节点拖拽结束 */
function handleCanvasMouseUp(): void {
  isDragging.value = false;
}

/** 开始连线 */
function startConnect(nodeId: string): void {
  isConnecting.value = true;
  connectStart.value = nodeId;
}

/** 完成连线 */
function finishConnect(targetId: string): void {
  if (!connectStart.value || connectStart.value === targetId) {
    isConnecting.value = false;
    connectStart.value = null;
    return;
  }
  const exists = edges.value.some((e) => e.source === connectStart.value && e.target === targetId);
  if (!exists) {
    edges.value.push({
      id: `edge_${Date.now()}`,
      source: connectStart.value,
      target: targetId,
    });
  }
  isConnecting.value = false;
  connectStart.value = null;
}

/** 删除连线 */
function deleteEdge(edge: WorkflowEdge): void {
  edges.value = edges.value.filter((e) => e !== edge);
}

/** 获取节点中心点位置 */
function getNodeCenter(node: WorkflowNode): { x: number; y: number } {
  return {
    x: node.x + node.width / 2,
    y: node.y + node.height / 2,
  };
}

/** 获取连线 SVG 路径字符串 */
function getEdgePath(edge: WorkflowEdge): string {
  const sourceNode = nodes.value.find((n) => n.id === edge.source);
  const targetNode = nodes.value.find((n) => n.id === edge.target);
  if (!sourceNode || !targetNode) return '';
  const source = getNodeCenter(sourceNode);
  const target = getNodeCenter(targetNode);
  const midX = (source.x + target.x) / 2;
  return `M ${source.x} ${source.y} C ${midX} ${source.y}, ${midX} ${target.y}, ${target.x} ${target.y}`;
}

/** 生成 DSL */
function generateDsl(): string {
  let dsl = `workflow "${workflowName.value || '未命名工作流'}"\n`;
  dsl += `  description: "${workflowDescription.value}"\n\n`;

  nodes.value.forEach((node) => {
    dsl += `  node ${node.id} {\n`;
    dsl += `    type: ${node.type}\n`;
    dsl += `    label: "${node.label}"\n`;
    if (node.type === 'LLM') {
      dsl += `    model: "${(node.config.model as string) ?? 'gpt-4'}"\n`;
      dsl += `    prompt: "${(node.config.prompt as string) ?? ''}"\n`;
    } else if (node.type === 'TOOL') {
      dsl += `    tool: "${(node.config.tool as string) ?? ''}"\n`;
    } else if (node.type === 'CONDITION') {
      dsl += `    condition: "${(node.config.condition as string) ?? ''}"\n`;
    }
    dsl += `  }\n\n`;
  });

  edges.value.forEach((edge) => {
    dsl += `  edge ${edge.source} -> ${edge.target}`;
    if (edge.condition) {
      dsl += ` when ${edge.condition}`;
    }
    dsl += `\n`;
  });

  dsl += `end`;
  return dsl;
}

/** 保存工作流 */
async function handleSave(): Promise<void> {
  if (!workflowName.value.trim()) {
    showToast.warning($t('validation.required.workflowName'));
    return;
  }
  saving.value = true;
  try {
    const dsl = generateDsl();
    const layoutJson = JSON.stringify({
      nodes: nodes.value.map((n) => ({ id: n.id, x: n.x, y: n.y })),
      zoom: zoom.value,
    });
    const result = await saveDagWorkflow({
      workflowName: workflowName.value,
      description: workflowDescription.value,
      dslContent: dsl,
      layoutJson,
      category: 'default',
    });
    if (result) {
      showToast.success($t('operation.save.success'));
    }
  } catch {
    // 错误提示由请求拦截器统一处理
  } finally {
    saving.value = false;
  }
}

/** 导出 DSL */
function handleExportDsl(): void {
  const dsl = generateDsl();
  navigator.clipboard
    .writeText(dsl)
    .then(() => {
      showToast.success('DSL 已复制到剪贴板');
    })
    .catch(() => {
      showToast.error($t('operation.copy.failed'));
    });
}

defineExpose({ open, close });
</script>

<template>
  <YdDialog v-model:open="visible">
    <YdDialogContent class="sm:max-w-[1200px]">
      <YdDialogHeader>
        <YdDialogTitle>{{ $t('business.workflowDesigner.title') }}</YdDialogTitle>
      </YdDialogHeader>

      <div v-loading="loading" class="designer-container">
        <YdTabs v-model="activeTab">
          <YdTabsList>
            <YdTabsTrigger value="designer">{{ $t('business.workflowDesigner.tabs.designer') }}</YdTabsTrigger>
            <YdTabsTrigger value="dsl">{{ $t('business.workflowDesigner.tabs.dslPreview') }}</YdTabsTrigger>
          </YdTabsList>

          <!-- 设计器标签页 -->
          <YdTabsContent value="designer">
            <!-- 工具栏 -->
            <div class="toolbar">
              <div class="toolbar-left">
                <YdButton size="sm" :disabled="saving" @click="handleSave">
                  <Loader2 v-if="saving" class="mr-1 h-3 w-3 animate-spin" />
                  {{ $t('business.workflowDesigner.toolbar.save') }}
                </YdButton>
                <YdButton size="sm" variant="outline" @click="handleExportDsl">{{
                  $t('business.workflowDesigner.toolbar.exportDsl')
                }}</YdButton>
              </div>
              <div class="toolbar-center">
                <span class="text-muted-foreground text-xs">{{
                  $t('business.workflowDesigner.toolbar.addNode')
                }}</span>
                <YdButton
                  v-for="opt in nodeTypeOptions"
                  :key="opt.value"
                  size="sm"
                  variant="outline"
                  :style="{ borderColor: opt.color, color: opt.color }"
                  @click="addNode(opt.value)"
                >
                  {{ opt.icon }} {{ opt.label }}
                </YdButton>
              </div>
              <div class="toolbar-right">
                <YdSlider v-model="zoom" :min="50" :max="200" :step="10" show-input class="w-32" />
              </div>
            </div>

            <!-- 主体区域 -->
            <div class="designer-body">
              <!-- 画布区域 -->
              <div
                ref="canvasRef"
                class="canvas"
                :style="canvasStyle"
                @mousemove="handleCanvasMouseMove"
                @mouseup="handleCanvasMouseUp"
                @mouseleave="handleCanvasMouseUp"
              >
                <!-- 连线 SVG -->
                <svg class="edges-layer">
                  <path
                    v-for="edge in edges"
                    :key="edge.id"
                    :d="getEdgePath(edge)"
                    stroke="hsl(var(--muted-foreground))"
                    stroke-width="2"
                    fill="none"
                    marker-end="url(#arrowhead)"
                    class="edge-path"
                    @click="deleteEdge(edge)"
                  />
                  <defs>
                    <marker
                      id="arrowhead"
                      markerWidth="10"
                      markerHeight="7"
                      refX="9"
                      refY="3.5"
                      orient="auto"
                    >
                      <polygon points="0 0, 10 3.5, 0 7" fill="hsl(var(--muted-foreground))" />
                    </marker>
                  </defs>
                </svg>

                <!-- 节点 -->
                <div
                  v-for="node in nodes"
                  :key="node.id"
                  class="workflow-node"
                  :class="{
                    selected: selectedNode?.id === node.id,
                    'connecting-target': isConnecting && connectStart !== node.id,
                  }"
                  :style="{
                    left: `${node.x}px`,
                    top: `${node.y}px`,
                    width: `${node.width}px`,
                    height: `${node.height}px`,
                    borderColor: getNodeConfig(node.type).color,
                  }"
                  @mousedown="handleNodeMouseDown($event, node)"
                  @click.stop="finishConnect(node.id)"
                >
                  <div
                    class="node-header"
                    :style="{ backgroundColor: getNodeConfig(node.type).color }"
                  >
                    <span class="node-icon">{{ getNodeConfig(node.type).icon }}</span>
                    <span class="node-label">{{ node.label }}</span>
                  </div>
                  <div class="node-body">
                    <span class="text-muted-foreground text-xs">{{ node.type }}</span>
                  </div>
                  <!-- 节点操作按钮 -->
                  <div class="node-actions">
                    <YdTooltip>
                      <YdTooltipTrigger as-child>
                        <YdButton
                          size="icon"
                          variant="ghost"
                          class="h-6 w-6"
                          @click.stop="startConnect(node.id)"
                        >
                          <span class="text-xs">→</span>
                        </YdButton>
                      </YdTooltipTrigger>
                      <YdTooltipContent>
                        <p>{{ $t('business.workflowDesigner.node.connect') }}</p>
                      </YdTooltipContent>
                    </YdTooltip>
                    <YdTooltip>
                      <YdTooltipTrigger as-child>
                        <YdButton
                          size="icon"
                          variant="destructive"
                          class="h-6 w-6"
                          @click.stop="deleteNode(node.id)"
                        >
                          <span class="text-xs">×</span>
                        </YdButton>
                      </YdTooltipTrigger>
                      <YdTooltipContent>
                        <p>{{ $t('business.workflowDesigner.node.delete') }}</p>
                      </YdTooltipContent>
                    </YdTooltip>
                  </div>
                </div>

                <!-- 空状态 -->
                <div v-if="nodes.length === 0" class="empty-state">
                  <p class="text-muted-foreground">
                    {{ $t('business.workflowDesigner.canvas.empty') }}
                  </p>
                </div>
              </div>

              <!-- 属性面板 -->
              <div class="property-panel">
                <div class="panel-header">{{ $t('business.workflowDesigner.property.title') }}</div>
                <div v-if="selectedNode" class="panel-content">
                  <YdForm label-width="60px" size="small">
                    <YdFormItem :label="$t('business.workflowDesigner.property.name')">
                      <YdInput
                        v-model="selectedNode.label"
                        :placeholder="$t('business.workflowDesigner.property.namePlaceholder')"
                      />
                    </YdFormItem>
                    <YdFormItem :label="$t('business.workflowDesigner.property.type')">
                      <YdSelect
                        v-model="selectedNode.type"
                        :placeholder="$t('business.workflowDesigner.property.typePlaceholder')"
                        @change="selectedNode.label = getNodeConfig(selectedNode.type).label"
                      >
                        <YdSelectItem
                          v-for="opt in nodeTypeOptions"
                          :key="opt.value"
                          :label="opt.label"
                          :value="opt.value"
                        />
                      </YdSelect>
                    </YdFormItem>
                    <!-- LLM 节点配置 -->
                    <template v-if="selectedNode.type === 'LLM'">
                      <YdFormItem :label="$t('business.workflowDesigner.property.model')">
                        <YdSelect
                          v-model="selectedNode.config.model"
                          :placeholder="$t('business.workflowDesigner.property.modelPlaceholder')"
                        >
                          <YdSelectItem label="GPT-4" value="gpt-4" />
                          <YdSelectItem label="GPT-3.5" value="gpt-3.5-turbo" />
                          <YdSelectItem label="Claude" value="claude-3" />
                          <YdSelectItem label="Gemini" value="gemini-pro" />
                        </YdSelect>
                      </YdFormItem>
                      <YdFormItem :label="$t('business.workflowDesigner.property.prompt')">
                        <YdInput
                          v-model="selectedNode.config.prompt"
                          type="textarea"
                          :rows="3"
                          :placeholder="$t('business.workflowDesigner.property.promptPlaceholder')"
                        />
                      </YdFormItem>
                      <YdFormItem :label="$t('business.workflowDesigner.property.temperature')">
                        <YdNumberFieldInput
                          v-model="selectedNode.config.temperature"
                          :min="0"
                          :max="2"
                          :step="0.1"
                        />
                      </YdFormItem>
                    </template>
                    <!-- 工具节点配置 -->
                    <template v-if="selectedNode.type === 'TOOL'">
                      <YdFormItem :label="$t('business.workflowDesigner.property.tool')">
                        <YdInput
                          v-model="selectedNode.config.tool"
                          :placeholder="$t('business.workflowDesigner.property.toolPlaceholder')"
                        />
                      </YdFormItem>
                      <YdFormItem :label="$t('business.workflowDesigner.property.params')">
                        <YdInput
                          v-model="selectedNode.config.params"
                          type="textarea"
                          :rows="2"
                          :placeholder="$t('business.workflowDesigner.property.paramsPlaceholder')"
                        />
                      </YdFormItem>
                    </template>
                    <!-- 条件节点配置 -->
                    <template v-if="selectedNode.type === 'CONDITION'">
                      <YdFormItem :label="$t('business.workflowDesigner.property.condition')">
                        <YdInput
                          v-model="selectedNode.config.condition"
                          type="textarea"
                          :rows="2"
                          :placeholder="$t('business.workflowDesigner.property.conditionPlaceholder')"
                        />
                      </YdFormItem>
                    </template>
                    <YdFormItem :label="$t('business.workflowDesigner.property.xCoord')">
                      <YdNumberFieldInput v-model="selectedNode.x" :step="10" />
                    </YdFormItem>
                    <YdFormItem :label="$t('business.workflowDesigner.property.yCoord')">
                      <YdNumberFieldInput v-model="selectedNode.y" :step="10" />
                    </YdFormItem>
                  </YdForm>
                </div>
                <div v-else class="panel-empty">
                  <p class="text-muted-foreground text-xs">
                    {{ $t('business.workflowDesigner.property.selectNode') }}
                  </p>
                </div>
              </div>
            </div>
          </YdTabsContent>

          <!-- DSL 预览标签页 -->
          <YdTabsContent value="dsl">
            <div class="mt-3">
              <YdForm label-width="80px" class="mb-4">
                <YdFormItem :label="$t('business.workflowDesigner.dsl.workflowName')">
                  <YdInput v-model="workflowName" :placeholder="$t('validation.required.workflowName')" />
                </YdFormItem>
                <YdFormItem :label="$t('business.workflowDesigner.dsl.description')">
                  <YdInput
                    v-model="workflowDescription"
                    type="textarea"
                    :rows="2"
                    :placeholder="$t('business.workflowDesigner.dsl.descriptionPlaceholder')"
                  />
                </YdFormItem>
              </YdForm>
              <pre class="bg-muted max-h-96 overflow-auto rounded border p-5 text-xs">{{
                generateDsl()
              }}</pre>
            </div>
          </YdTabsContent>
        </YdTabs>
      </div>
    </YdDialogContent>
  </YdDialog>
</template>

<style scoped>
.designer-container {
  height: 600px;
}

.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  border-bottom: 1px solid hsl(var(--border-default));
  background: #fafafa;
}

.toolbar-left,
.toolbar-center,
.toolbar-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.designer-body {
  display: flex;
  height: calc(100% - 50px);
  overflow: hidden;
}

.canvas {
  position: relative;
  flex: 1;
  background: #f5f7fa;
  background-image: radial-gradient(circle, #dcdfe6 1px, transparent 1px);
  background-size: 20px 20px;
  overflow: auto;
}

.edges-layer {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.edge-path {
  pointer-events: stroke;
  cursor: pointer;
}

.edge-path:hover {
  stroke: #f56c6c;
  stroke-width: 3;
}

.workflow-node {
  position: absolute;
  display: flex;
  flex-direction: column;
  border: 2px solid;
  border-radius: 6px;
  background: white;
  cursor: move;
  transition: box-shadow 0.2s;
}

.workflow-node:hover {
  box-shadow: 0 4px 12px rgb(0 0 0 / 15%);
}

.workflow-node.selected {
  box-shadow:
    0 0 0 2px #409eff,
    0 4px 12px rgb(0 0 0 / 15%);
}

.workflow-node.connecting-target {
  border-style: dashed;
}

.node-header {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  color: white;
  font-size: 12px;
  font-weight: 500;
  border-radius: 4px 4px 0 0;
}

.node-icon {
  font-size: 14px;
}

.node-label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.node-body {
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  padding: 8px;
}

.node-actions {
  position: absolute;
  top: -12px;
  right: -8px;
  display: none;
  gap: 4px;
}

.workflow-node:hover .node-actions {
  display: flex;
}

.empty-state {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.property-panel {
  width: 260px;
  border-left: 1px solid hsl(var(--border-default));
  background: white;
}

.panel-header {
  padding: 12px;
  font-weight: 500;
  border-bottom: 1px solid hsl(var(--border-default));
}

.panel-content {
  padding: 12px;
  max-height: 500px;
  overflow-y: auto;
}

.panel-empty {
  padding: 24px 12px;
  text-align: center;
}
</style>
