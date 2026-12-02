/**
 * YdCheckbox 组件测试 —— 角色、禁用态与半选态渲染。
 *
 * <p>YdCheckbox 包装 radix CheckboxRoot（来自 @ydsz-core/ydsz-vue），
 * indicator（Check/Minus 图标）仅在选中/半选状态下渲染，本测试据此验证
 * 透传链路与自定义 indeterminate 能力。
 *
 * @path comm\@core\ui-kit\ydsz-ui\src\components\checkbox\checkbox.test.ts
 * @author ydsz-team
 * @since 1.0.0
 */

import { describe, expect, it } from 'vitest';

import { mount } from '@vue/test-utils';

import YdCheckbox from './YdCheckbox.vue';

describe('YdCheckbox', () => {
  it('渲染为带 checkbox 角色的原生 button', () => {
    const wrapper = mount(YdCheckbox);
    const button = wrapper.find('button');
    expect(button.exists()).toBe(true);
    expect(button.attributes('role')).toBe('checkbox');
  });

  it('disabled 透传到原生 button', () => {
    const wrapper = mount(YdCheckbox, { props: { disabled: true } });
    expect(wrapper.find('button').attributes('disabled')).toBeDefined();
  });

  it('选中时渲染 Check 图标', () => {
    // radix-vue 1.9 CheckboxRoot 的受控属性是 checked/defaultChecked（modelValue 在 2.x 才引入）
    const wrapper = mount(YdCheckbox, { props: { defaultChecked: true } });
    expect(wrapper.html()).toContain('lucide-check');
  });

  it('indeterminate 单独设置即渲染 Minus 图标', () => {
    const wrapper = mount(YdCheckbox, { props: { indeterminate: true } });
    expect(wrapper.html()).toContain('lucide-minus');
  });
});
