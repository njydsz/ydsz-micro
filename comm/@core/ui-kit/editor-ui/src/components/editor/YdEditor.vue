<script lang="ts" setup>
/**
 * YdEditor —— 轻量编辑器（P1-8c：Markdown 模式 + 安全预览）。
 *
 * <p>模式：
 * - `markdown`：工具栏命令（加粗/斜体/删除线/标题/列表/引用）+ 可选预览；
 *   预览经 `escapeHtml` + 白名单渲染，禁止注入原始 HTML。
 * - `richtext`：受控 textarea 占位，完整富文本内核（TipTap）作为可选增强路径，
 *   见包 README。
 *
 * @path comm\@core\ui-kit\editor-ui\src\components\editor\YdEditor.vue
 * @author ydsz-team
 * @since 0.1.0
 */
import type { EditorProps } from './types';

import { computed, ref } from 'vue';

import {
  prefixLines,
  renderMarkdownPreview,
  wrapSelection,
} from '../../composables/markdown-utils';

defineOptions({ name: 'YdEditor' });

const props = withDefaults(defineProps<EditorProps & {
  /** 是否显示 Markdown 预览（仅 markdown 模式生效） */
  preview?: boolean;
}>(), {
  modelValue: '',
  placeholder: '',
  mode: 'markdown',
  readonly: false,
  preview: false,
});

const emit = defineEmits<{
  /** 输入变化（v-model） */
  (e: 'update:modelValue', value: string): void;
}>();

const textareaRef = ref<HTMLTextAreaElement | null>(null);

/** 预览 HTML（已转义 + 白名单渲染，可安全 v-html） */
const previewHtml = computed(() => (props.preview ? renderMarkdownPreview(props.modelValue) : ''));

function commit(next: { value: string; start: number; end: number }): void {
  emit('update:modelValue', next.value);
  // 保持选区：DOM 更新后恢复光标位置
  requestAnimationFrame(() => {
    const el = textareaRef.value;
    if (!el) return;
    el.focus();
    el.setSelectionRange(next.start, next.end);
  });
}

/** 执行行内命令（加粗/斜体/删除线/行内代码） */
function inlineCommand(kind: 'bold' | 'italic' | 'strike' | 'code'): void {
  const el = textareaRef.value;
  if (!el) return;
  const markers = {
    bold: ['**', '**'],
    italic: ['*', '*'],
    strike: ['~~', '~~'],
    code: ['`', '`'],
  } as const;
  const [before, after] = markers[kind];
  commit(wrapSelection(props.modelValue, el.selectionStart, el.selectionEnd, before, after));
}

/** 执行行首命令（标题/无序列表/引用） */
function lineCommand(prefix: string): void {
  const el = textareaRef.value;
  if (!el) return;
  commit(prefixLines(props.modelValue, el.selectionStart, el.selectionEnd, prefix));
}

function onInput(event: Event): void {
  const target = event.target as HTMLTextAreaElement;
  emit('update:modelValue', target.value);
}

interface ToolbarCommand {
  key: string;
  label: string;
  handler: () => void;
}

/** 工具栏命令清单 */
const toolbarCommands: ToolbarCommand[] = [
  { key: 'bold', label: 'B', handler: () => inlineCommand('bold') },
  { key: 'italic', label: 'I', handler: () => inlineCommand('italic') },
  { key: 'strike', label: 'S', handler: () => inlineCommand('strike') },
  { key: 'code', label: '</>', handler: () => inlineCommand('code') },
  { key: 'heading', label: 'H', handler: () => lineCommand('## ') },
  { key: 'list', label: '• List', handler: () => lineCommand('- ') },
  { key: 'quote', label: '> Quote', handler: () => lineCommand('> ') },
];
</script>

<template>
  <div class="yds-editor flex flex-col gap-2" data-component="YdEditor">
    <!-- ===== Markdown 工具栏 ===== -->
    <div v-if="mode === 'markdown'" class="flex items-center gap-1">
      <button
        v-for="cmd in toolbarCommands"
        :key="cmd.key"
        type="button"
        class="rounded px-2 py-1 text-xs font-medium hover:bg-muted disabled:opacity-50"
        :disabled="readonly"
        :aria-label="cmd.label"
        @click="cmd.handler"
      >
        {{ cmd.label }}
      </button>
    </div>

    <!-- ===== 编辑区 ===== -->
    <textarea
      v-show="!preview"
      ref="textareaRef"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="readonly"
      class="yds-editor-input min-h-40 w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary"
      data-role="editor-input"
      @input="onInput"
    />

    <!-- ===== 预览区 ===== -->
    <!-- eslint-disable-next-line vue/no-v-html -- 预览 HTML 已由 escapeHtml 整体转义 + 白名单渲染收敛，禁止原始注入 -->
    <div v-if="preview && mode === 'markdown'" class="yds-editor-preview min-h-40 w-full rounded-md border border-border px-3 py-2 text-sm" data-role="editor-preview" v-html="previewHtml" />
  </div>
</template>
