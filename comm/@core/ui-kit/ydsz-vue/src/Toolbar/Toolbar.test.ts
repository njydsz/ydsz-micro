/**
 * Toolbar 原语族测试（P1-6 平移自 radix-vue@1.9.17）。
 *
 * @path comm\@core\ui-kit\ydsz-vue\src\Toolbar\Toolbar.test.ts
 * @author ydsz-team
 * @license MIT (derived from radix-vue@1.9.17)
 * @since 1.0.0
 */
import { describe, expect, it } from 'vitest';

import { defineComponent, h } from 'vue';
import { mount } from '@vue/test-utils';

import { ToolbarRoot, ToolbarSeparator } from './index';

const WithSeparator = defineComponent({
  setup() {
    return () => h(ToolbarRoot, null, { default: () => [h(ToolbarSeparator)] });
  },
});

describe('Toolbar', () => {
  it('ToolbarRoot 暴露 toolbar 角色与水平方向', () => {
    const wrapper = mount(ToolbarRoot);
    expect(wrapper.attributes('role')).toBe('toolbar');
    expect(wrapper.attributes('aria-orientation')).toBe('horizontal');
  });

  it('orientation=vertical 生效', () => {
    const wrapper = mount(ToolbarRoot, { props: { orientation: 'vertical' } });
    expect(wrapper.attributes('aria-orientation')).toBe('vertical');
  });

  it('ToolbarSeparator 在 Root 内暴露 separator 角色', () => {
    const wrapper = mount(WithSeparator);
    expect(wrapper.get('[role="separator"]').exists()).toBe(true);
  });
});
