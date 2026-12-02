/**
 * useTableColumns —— 表格列显隐 / 排序状态管理 + localStorage 持久化。
 *
 * <p>P1-8a：advanced-table 的核心能力之一。列定义变更（异步加载、权限过滤）时
 * 以 key 为准合并用户偏好；storageKey 缺省不持久化。
 *
 * @path comm\@core\ui-kit\advanced-table\src\composables\use-table-columns.ts
 * @author ydsz-team
 * @since 0.1.0
 */

import type { AdvancedTableColumn } from '../components/advanced-table/types';

import { computed, ref, type Ref } from 'vue';

import { useLocalStorage } from '@vueuse/core';

/** 用户列偏好（持久化结构） */
export interface ColumnPreference {
  /** 可见列 key（按展示顺序） */
  order: string[];
}

function readStoredPreference(storageKey?: string): ColumnPreference | null {
  if (!storageKey || typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(storageKey);
    return raw ? (JSON.parse(raw) as ColumnPreference) : null;
  } catch {
    return null;
  }
}

export interface UseTableColumnsOptions {
  /** localStorage 持久化键；缺省不持久化 */
  storageKey?: string;
}

export function useTableColumns(
  columns: Ref<AdvancedTableColumn[]> | AdvancedTableColumn[],
  options: UseTableColumnsOptions = {},
) {
  const source = computed(() => (Array.isArray(columns) ? columns : columns.value));

  const initial: ColumnPreference = { order: source.value.map((c) => c.key) };
  const stored = readStoredPreference(options.storageKey);

  // useLocalStorage 需要响应式初始值；SSR 下安全（客户端注水后读取）
  const preference = useLocalStorage<ColumnPreference>(
    options.storageKey ?? '__yds_advanced_table_columns_anonymous__',
    stored ?? initial,
    { listenToStorageChanges: false },
  );

  // 列定义变化时合并：新列追加到末尾，已删除列剔除
  const mergedOrder = computed(() => {
    const currentKeys = source.value.map((c) => c.key);
    const pref = preference.value?.order ?? [];
    const kept = pref.filter((key) => currentKeys.includes(key));
    const added = currentKeys.filter((key) => !kept.includes(key));
    return [...kept, ...added];
  });

  const orderedColumns = computed(() =>
    mergedOrder.value
      .map((key) => source.value.find((c) => c.key === key))
      .filter((c): c is AdvancedTableColumn => Boolean(c)),
  );

  const hiddenKeys = ref<Set<string>>(new Set());

  /** 当前实际展示的列（按偏好顺序，且未隐藏） */
  const visibleColumns = computed(() =>
    orderedColumns.value.filter((c) => !hiddenKeys.value.has(c.key)),
  );

  /** 是否与初始列集一致（用于"重置"按钮禁用态） */
  const isDirty = computed(() => {
    const initialKeys = source.value.map((c) => c.key).join('|');
    const nowKeys = visibleColumns.value.map((c) => c.key).join('|');
    return initialKeys !== nowKeys || mergedOrder.value.join('|') !== initialKeys;
  });

  function toggleColumn(key: string): void {
    const next = new Set(hiddenKeys.value);
    if (next.has(key)) next.delete(key);
    else next.add(key);
    hiddenKeys.value = next;
    persist();
  }

  function moveColumn(key: string, direction: -1 | 1): void {
    const order = [...mergedOrder.value];
    const index = order.indexOf(key);
    const target = index + direction;
    if (index < 0 || target < 0 || target >= order.length) return;
    [order[index], order[target]] = [order[target]!, order[index]!];
    preference.value = { ...preference.value, order };
  }

  function reset(): void {
    preference.value = { order: source.value.map((c) => c.key) };
    hiddenKeys.value = new Set();
  }

  function persist(): void {
    // 隐藏状态并入偏好（存的是"显示顺序"，隐藏列暂存于内存，重置即恢复）
    if (options.storageKey && typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(options.storageKey, JSON.stringify(preference.value));
      } catch {
        // 存储不可用（隐私模式等）静默降级为会话内有效
      }
    }
  }

  return {
    orderedColumns,
    visibleColumns,
    hiddenKeys,
    isDirty,
    toggleColumn,
    moveColumn,
    reset,
  };
}
