/**
 * useTableColumns 测试 —— 列顺序/显隐/持久化。
 *
 * @path comm\@core\ui-kit\advanced-table\src\composables\use-table-columns.test.ts
 * @author ydsz-team
 * @since 0.1.0
 */
import { describe, expect, it } from 'vitest';

import { ref } from 'vue';

import { useTableColumns } from './use-table-columns';

const base = [
  { key: 'id', title: 'ID' },
  { key: 'name', title: 'Name' },
  { key: 'age', title: 'Age' },
];

describe('useTableColumns', () => {
  it('默认全部可见且保持定义顺序', () => {
    const { visibleColumns, isDirty } = useTableColumns(ref(base));
    expect(visibleColumns.value.map((c) => c.key)).toEqual(['id', 'name', 'age']);
    expect(isDirty.value).toBe(false);
  });

  it('隐藏/显示列', () => {
    const { visibleColumns, toggleColumn, isDirty } = useTableColumns(ref(base));
    toggleColumn('name');
    expect(visibleColumns.value.map((c) => c.key)).toEqual(['id', 'age']);
    expect(isDirty.value).toBe(true);
    toggleColumn('name');
    expect(visibleColumns.value.map((c) => c.key)).toEqual(['id', 'name', 'age']);
  });

  it('移动列改变展示顺序', () => {
    const { visibleColumns, moveColumn } = useTableColumns(ref(base));
    moveColumn('id', 1);
    expect(visibleColumns.value.map((c) => c.key)).toEqual(['name', 'id', 'age']);
    // 边界不越界
    moveColumn('age', 1);
    expect(visibleColumns.value.map((c) => c.key)).toEqual(['name', 'id', 'age']);
  });

  it('重置恢复初始列集', () => {
    const { toggleColumn, reset, visibleColumns, isDirty } = useTableColumns(ref(base));
    toggleColumn('id');
    reset();
    expect(visibleColumns.value.map((c) => c.key)).toEqual(['id', 'name', 'age']);
    expect(isDirty.value).toBe(false);
  });

  it('列定义变化时合并：新列追加、删除列剔除', () => {
    const columns = ref(base);
    const { visibleColumns } = useTableColumns(columns);
    columns.value = [
      { key: 'name', title: 'Name' },
      { key: 'email', title: 'Email' },
    ];
    expect(visibleColumns.value.map((c) => c.key)).toEqual(['name', 'email']);
  });
});
