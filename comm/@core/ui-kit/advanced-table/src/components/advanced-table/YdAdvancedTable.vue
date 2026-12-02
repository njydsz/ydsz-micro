<script lang="ts" setup>
/**
 * YdAdvancedTable —— 高级表格（P1-8a：列配置 + 持久化 + 行选择）。
 *
 * <p>能力分层：
 * - `useTableColumns`：列顺序/显隐偏好，storageKey 存在时落 localStorage；
 * - `useRowSelection`：单选/多选/当前页全选，跨页保持；
 * - 组件负责把两者装配成最小可用的列设置面板与选择列。
 *
 * @path comm\@core\ui-kit\advanced-table\src\components\advanced-table\YdAdvancedTable.vue
 * @author ydsz-team
 * @since 0.1.0
 */
import type { AdvancedTableColumn, AdvancedTableProps } from './types';

import { computed, ref, watch } from 'vue';

import { useTableColumns } from '../../composables/use-table-columns';
import { useRowSelection } from '../../composables/use-row-selection';

defineOptions({ name: 'YdAdvancedTable' });

const props = withDefaults(defineProps<AdvancedTableProps & {
  /** 是否显示选择列 */
  selectable?: boolean;
  /** 列偏好持久化键（localStorage）；缺省仅会话内有效 */
  storageKey?: string;
  /** 列设置按钮文案（i18n 责任在使用方） */
  settingsLabel?: string;
  /** 重置按钮文案（i18n 责任在使用方） */
  resetLabel?: string;
  /** 上移 aria 文案（i18n 责任在使用方） */
  moveUpLabel?: string;
  /** 下移 aria 文案（i18n 责任在使用方） */
  moveDownLabel?: string;
}>(), {
  selectable: false,
  storageKey: undefined,
  settingsLabel: 'Columns',
  resetLabel: 'Reset',
  moveUpLabel: 'Move up',
  moveDownLabel: 'Move down',
});

const emit = defineEmits<{
  /** 行选中集合变化 */
  (e: 'selection-change', rows: AdvancedTableProps['data']): void;
  /** 列显隐/顺序变化（visibleKeys 按展示顺序） */
  (e: 'column-settings-change', visibleKeys: string[]): void;
}>();

const columnsRef = computed(() => props.columns ?? []);

const {
  orderedColumns,
  visibleColumns,
  hiddenKeys,
  isDirty,
  toggleColumn,
  moveColumn,
  reset,
} = useTableColumns(columnsRef, { storageKey: props.storageKey });

const selection = useRowSelection({
  rowKey: () => props.rowKey ?? 'id',
  rows: () => props.data ?? [],
});

watch(
  () => selection.selectedRows.value,
  (rows) => {
    emit('selection-change', rows);
  },
);

watch(visibleColumns, (cols) => {
  emit('column-settings-change', cols.map((c) => c.key));
}, { immediate: true, deep: true });

/** 列设置面板开关 */
const showSettings = ref(false);

function onToggleColumn(key: string): void {
  toggleColumn(key);
}

function onReset(): void {
  reset();
}

/** 表头全选框状态（aria 半选表达） */
const headerCheckState = computed<'all' | 'some' | 'none'>(() => {
  if (selection.allSelected.value) return 'all';
  if (selection.someSelected.value) return 'some';
  return 'none';
});

// 暴露给使用方命令式操作
defineExpose({
  visibleColumns,
  resetColumns: reset,
  clearSelection: selection.clear,
});
</script>

<template>
  <div
    class="yds-advanced-table overflow-hidden rounded-md border border-border"
    data-component="YdAdvancedTable"
  >
    <!-- ===== 工具栏：列设置 ===== -->
    <div
      v-if="orderedColumns.length > 0"
      class="flex items-center justify-end border-b px-2 py-1.5"
    >
      <button
        type="button"
        class="rounded p-1.5 text-sm hover:bg-muted"
        :aria-expanded="showSettings"
        :title="settingsLabel"
        @click="showSettings = !showSettings"
      >
        ⚙ {{ settingsLabel }}
      </button>
    </div>

    <!-- ===== 列设置面板 ===== -->
    <div
      v-if="showSettings"
      class="border-b px-3 py-2"
      data-role="column-settings"
    >
      <ul class="grid max-h-48 grid-cols-2 gap-1 overflow-y-auto sm:grid-cols-3">
        <li
          v-for="(col, index) in orderedColumns"
          :key="col.key"
          class="flex items-center gap-1.5 rounded px-1 py-0.5 text-xs hover:bg-muted"
        >
          <input
            :id="`col-${col.key}`"
            type="checkbox"
            :checked="!hiddenKeys.has(col.key)"
            @change="onToggleColumn(col.key)"
          />
          <label :for="`col-${col.key}`" class="min-w-0 flex-1 truncate">{{ col.title }}</label>
          <button
            type="button"
            class="opacity-60 hover:opacity-100"
            :disabled="index === 0"
            :aria-label="moveUpLabel"
            @click="moveColumn(col.key, -1)"
          >
            ↑
          </button>
          <button
            type="button"
            class="opacity-60 hover:opacity-100"
            :disabled="index === orderedColumns.length - 1"
            :aria-label="moveDownLabel"
            @click="moveColumn(col.key, 1)"
          >
            ↓
          </button>
        </li>
      </ul>
      <button
        type="button"
        class="mt-2 rounded bg-muted px-2 py-1 text-xs disabled:opacity-50"
        :disabled="!isDirty"
        @click="onReset"
      >
        {{ resetLabel }}
      </button>
    </div>

    <!-- ===== 表格主体 ===== -->
    <table class="w-full text-sm">
      <thead>
        <tr>
          <th v-if="selectable" class="w-10 px-3 py-2">
            <input
              type="checkbox"
              :checked="headerCheckState === 'all'"
              :aria-checked="headerCheckState === 'some' ? 'mixed' : String(headerCheckState === 'all')"
              aria-label="toggle all"
              @change="selection.toggleAll(($event.target as HTMLInputElement).checked)"
            />
          </th>
          <th
            v-for="col in visibleColumns"
            :key="col.key"
            class="px-3 py-2 text-left font-medium"
          >
            {{ col.title }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="(row, index) in data"
          :key="String(row[rowKey] ?? index)"
          class="border-t"
          :class="selection.isSelected(row) ? 'bg-primary/5' : ''"
        >
          <td v-if="selectable" class="px-3 py-2">
            <input
              type="checkbox"
              :checked="selection.isSelected(row)"
              :aria-label="`select row ${String(row[rowKey] ?? index)}`"
              @change="selection.toggle(row)"
            />
          </td>
          <td v-for="col in visibleColumns" :key="col.key" class="px-3 py-2">
            {{ row[col.key] }}
          </td>
        </tr>
      </tbody>
    </table>
    <slot />
  </div>
</template>