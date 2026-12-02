/**
 * useRowSelection 测试 —— 单选/多选/全选/半选。
 *
 * @path comm\@core\ui-kit\advanced-table\src\composables\use-row-selection.test.ts
 * @author ydsz-team
 * @since 0.1.0
 */
import { describe, expect, it } from 'vitest';

import { ref } from 'vue';

import { useRowSelection } from './use-row-selection';

const rows = [
  { id: 1, name: 'A' },
  { id: 2, name: 'B' },
  { id: 3, name: 'C' },
];

function makeSelection() {
  const source = ref(rows);
  return {
    source,
    ...useRowSelection({ rowKey: () => 'id', rows: () => source.value }),
  };
}

describe('useRowSelection', () => {
  it('单选/取消', () => {
    const s = makeSelection();
    s.toggle(rows[0]!);
    expect(s.selectedRows.value).toHaveLength(1);
    expect(s.isSelected(rows[0]!)).toBe(true);
    s.toggle(rows[0]!);
    expect(s.selectedRows.value).toHaveLength(0);
  });

  it('toggleAll 选中当前页并可半选表达', () => {
    const s = makeSelection();
    s.toggle(rows[0]!);
    expect(s.someSelected.value).toBe(true);
    expect(s.allSelected.value).toBe(false);

    s.toggleAll(true);
    expect(s.allSelected.value).toBe(true);
    expect(s.selectedRows.value).toHaveLength(3);

    s.toggleAll(false);
    expect(s.allSelected.value).toBe(false);
    expect(s.selectedKeys.value.size).toBe(0);
  });

  it('跨页保持：数据源变化时已选其他行不丢', () => {
    const s = makeSelection();
    s.toggle(rows[0]!);
    s.source.value = [{ id: 2, name: 'B' }];
    expect(s.isSelected(rows[0]!)).toBe(true);
    expect(s.selectedRows.value).toHaveLength(0); // 已不在当前页
  });

  it('clear 清空', () => {
    const s = makeSelection();
    s.toggleAll(true);
    s.clear();
    expect(s.selectedKeys.value.size).toBe(0);
  });
});
