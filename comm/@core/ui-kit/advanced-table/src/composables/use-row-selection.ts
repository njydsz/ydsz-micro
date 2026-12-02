/**
 * useRowSelection —— 表格行选择（单选/多选、全选当前页、跨页保持）。
 *
 * @path comm\@core\ui-kit\advanced-table\src\composables\use-row-selection.ts
 * @author ydsz-team
 * @since 0.1.0
 */

import type { AdvancedTableRow } from '../components/advanced-table/types';

import { computed, ref } from 'vue';

export interface UseRowSelectionOptions {
  /** 行唯一键字段名 */
  rowKey: () => string;
  /** 当前渲染的数据源 */
  rows: () => AdvancedTableRow[];
}

export function useRowSelection(options: UseRowSelectionOptions) {
  /** 已选行 key 集合（字符串化存储，兼容 number/string） */
  const selectedKeys = ref<Set<string>>(new Set());

  const selectedRows = computed<AdvancedTableRow[]>(() => {
    const keys = selectedKeys.value;
    return options.rows().filter((row) => keys.has(String(row[options.rowKey()] ?? '')));
  });

  /** 当前页是否全部选中（且非空） */
  const allSelected = computed(() => {
    const rows = options.rows();
    if (rows.length === 0) return false;
    return rows.every((row) => selectedKeys.value.has(String(row[options.rowKey()] ?? '')));
  });

  /** 半选：有选中但非全选 */
  const someSelected = computed(() => {
    return !allSelected.value && selectedKeys.value.size > 0;
  });

  function isSelected(row: AdvancedTableRow): boolean {
    return selectedKeys.value.has(String(row[options.rowKey()] ?? ''));
  }

  function toggle(row: AdvancedTableRow): void {
    const key = String(row[options.rowKey()] ?? '');
    const next = new Set(selectedKeys.value);
    if (next.has(key)) next.delete(key);
    else next.add(key);
    selectedKeys.value = next;
  }

  /** 全选/取消当前页（不影响已选的其他页数据） */
  function toggleAll(checked: boolean): void {
    const next = new Set(selectedKeys.value);
    for (const row of options.rows()) {
      const key = String(row[options.rowKey()] ?? '');
      if (checked) next.add(key);
      else next.delete(key);
    }
    selectedKeys.value = next;
  }

  function clear(): void {
    selectedKeys.value = new Set();
  }

  return {
    selectedKeys,
    selectedRows,
    allSelected,
    someSelected,
    isSelected,
    toggle,
    toggleAll,
    clear,
  };
}
