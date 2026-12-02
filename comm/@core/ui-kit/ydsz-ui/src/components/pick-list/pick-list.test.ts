/**
 * YdPickList 组件测试 —— 双栏渲染、搜索过滤与 ARIA 契约。
 *
 * @path comm\@core\ui-kit\ydsz-ui\src\components\pick-list\pick-list.test.ts
 * @author ydsz-team
 * @since 1.0.0
 */

import { describe, expect, it } from 'vitest';

import { mount } from '@vue/test-utils';

import YdPickList from './YdPickList.vue';

const source = [
  { id: 1, name: 'Alpha' },
  { id: 2, name: 'Beta' },
];
const target = [{ id: 3, name: 'Gamma' }];

describe('YdPickList', () => {
  it('渲染左右两栏数据与表头', () => {
    const wrapper = mount(YdPickList, {
      props: {
        source,
        target,
        itemLabel: 'name',
        sourceLabel: 'Available',
        targetLabel: 'Selected',
      },
    });
    const text = wrapper.text();
    expect(text).toContain('Available');
    expect(text).toContain('Selected');
    expect(text).toContain('Alpha');
    expect(text).toContain('Beta');
    expect(text).toContain('Gamma');
  });

  it('两个列表区暴露 listbox + aria-multiselectable', () => {
    const wrapper = mount(YdPickList, { props: { source, target } });
    const listboxes = wrapper.findAll('[role="listbox"]');
    expect(listboxes.length).toBe(2);
    for (const box of listboxes) {
      expect(box.attributes('aria-multiselectable')).toBe('true');
    }
  });

  it('filter 模式下搜索可过滤左栏', async () => {
    const wrapper = mount(YdPickList, {
      props: { source, target, filter: true, itemLabel: 'name' },
    });
    const input = wrapper.find('input');
    expect(input.exists()).toBe(true);
    await input.setValue('alp');
    expect(wrapper.text()).toContain('Alpha');
    expect(wrapper.text()).not.toContain('Beta');
  });
});
