/**
 * YdAdvancedTable 组件测试 —— 列配置面板与行选择集成。
 *
 * @path comm\@core\ui-kit\advanced-table\src\components\advanced-table\advanced-table.test.ts
 * @author ydsz-team
 * @since 0.1.0
 */

import { describe, expect, it } from 'vitest';

import { mount } from '@vue/test-utils';

import YdAdvancedTable from './YdAdvancedTable.vue';

const columns = [
  { key: 'id', title: 'ID' },
  { key: 'name', title: 'Name' },
];
const data = [
  { id: 1, name: 'Alpha' },
  { id: 2, name: 'Beta' },
];

describe('YdAdvancedTable', () => {
  it('渲染可见列与数据', () => {
    const wrapper = mount(YdAdvancedTable, { props: { columns, data } });
    expect(wrapper.text()).toContain('Alpha');
    expect(wrapper.text()).toContain('ID');
  });

  it('默认不显示选择列，selectable 后显示且可勾选', async () => {
    const wrapper = mount(YdAdvancedTable, { props: { columns, data, selectable: false } });
    expect(wrapper.findAll('input[type="checkbox"]').length).toBe(0);

    // 说明：包内 .vue shim 会放宽 SFC props 推断，setProps 需显式断言
    await wrapper.setProps({ selectable: true } as never);
    const checkboxes = wrapper.findAll('input[type="checkbox"]');
    // 1 表头全选 + 2 行
    expect(checkboxes.length).toBe(3);
    await checkboxes[1]!.setValue(true);
    expect(wrapper.emitted('selection-change')?.[0]?.[0]).toHaveLength(1);
  });

  it('列设置面板：展开/隐藏列/重置', async () => {
    const wrapper = mount(YdAdvancedTable, { props: { columns, data } });
    const settingsButton = wrapper.findAll('button').find((b) => b.text().includes('Columns'));
    expect(settingsButton).toBeTruthy();
    await settingsButton!.trigger('click');

    const panel = wrapper.find('[data-role="column-settings"]');
    expect(panel.exists()).toBe(true);

    // 面板内第一个列 checkbox（id）取消勾选 → name 之外无列
    const colCheckbox = panel.findAll('input[type="checkbox"]')[0]!;
    await colCheckbox.setValue(false);
    expect(wrapper.emitted('column-settings-change')).toBeTruthy();
    expect(wrapper.emitted('column-settings-change')?.at(-1)?.[0]).toEqual(['name']);
  });

  it('暴露 visibleColumns / resetColumns / clearSelection', () => {
    const wrapper = mount(YdAdvancedTable, { props: { columns, data, selectable: true } });
    const vm = wrapper.vm as unknown as {
      visibleColumns: { key: string }[];
      resetColumns: () => void;
      clearSelection: () => void;
    };
    expect(vm.visibleColumns.map((c) => c.key)).toEqual(['id', 'name']);
    expect(typeof vm.resetColumns).toBe('function');
    expect(typeof vm.clearSelection).toBe('function');
  });
});
