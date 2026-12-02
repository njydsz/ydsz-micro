/**
 * YdRangePicker 组件测试 —— 展开/收起、范围显示与取消事件契约。
 *
 * @path comm\@core\ui-kit\ydsz-ui\src\components\range-picker\range-picker.test.ts
 * @author ydsz-team
 * @since 1.0.0
 */

import { describe, expect, it } from 'vitest';

import { mount } from '@vue/test-utils';

import YdRangePicker from './YdRangePicker.vue';

describe('YdRangePicker', () => {
  it('初始收起且触发器 aria-expanded=false', () => {
    const wrapper = mount(YdRangePicker);
    expect(wrapper.find('button').attributes('aria-expanded')).toBe('false');
  });

  it('点击触发器展开面板', async () => {
    const wrapper = mount(YdRangePicker);
    await wrapper.find('button').trigger('click');
    expect(wrapper.find('button').attributes('aria-expanded')).toBe('true');
    expect(wrapper.find('.bg-popover').exists()).toBe(true);
  });

  it('modelValue 按 format 显示范围值', () => {
    const wrapper = mount(YdRangePicker, {
      props: {
        modelValue: [new Date(2026, 0, 5), new Date(2026, 0, 10)] as [Date, Date],
      },
    });
    expect(wrapper.text()).toContain('2026-01-05');
    expect(wrapper.text()).toContain('2026-01-10');
  });

  it('面板取消按钮触发 cancel 事件并收起', async () => {
    const wrapper = mount(YdRangePicker);
    await wrapper.find('button').trigger('click');
    const footer = wrapper.findAll('.border-t');
    const cancelButton = footer[footer.length - 1]!.findAll('button')[0]!;
    await cancelButton.trigger('click');
    expect(wrapper.emitted('cancel')).toHaveLength(1);
    expect(wrapper.find('button').attributes('aria-expanded')).toBe('false');
  });
});
