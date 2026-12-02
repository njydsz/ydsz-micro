/**
 * YdStepper 组件测试 —— 渲染、激活态与导航契约。
 *
 * @path comm\@core\ui-kit\ydsz-ui\src\components\stepper\stepper.test.ts
 * @author ydsz-team
 * @since 1.0.0
 */

import { describe, expect, it } from 'vitest';

import { mount } from '@vue/test-utils';

import YdStepper from './YdStepper.vue';

const steps = [
  { key: 'account', title: 'Account' },
  { key: 'profile', title: 'Profile' },
  { key: 'done', title: 'Done' },
];

describe('YdStepper', () => {
  it('渲染全部步骤标题', () => {
    const wrapper = mount(YdStepper, { props: { steps } });
    const text = wrapper.text();
    expect(text).toContain('Account');
    expect(text).toContain('Profile');
    expect(text).toContain('Done');
  });

  it('根节点暴露 navigation 角色与 aria-label', () => {
    const wrapper = mount(YdStepper, { props: { steps } });
    expect(wrapper.attributes('role')).toBe('navigation');
    expect(wrapper.attributes('aria-label')).toBeTruthy();
  });

  it('defaultStep 激活对应步骤（process 态样式落在该步序号上）', () => {
    const wrapper = mount(YdStepper, { props: { steps, defaultStep: 1 } });
    const circles = wrapper.findAll('.stepper-header .rounded-full');
    expect(circles.length).toBe(3);
    expect(circles[1]?.classes()).toContain('bg-primary');
    expect(circles[0]?.classes()).toContain('bg-green-500');
  });

  it('variant="dot" 时间点尺寸类生效', () => {
    const wrapper = mount(YdStepper, { props: { steps, variant: 'dot' } });
    const dot = wrapper.find('.stepper-header .rounded-full');
    expect(dot.classes()).toContain('size-2.5');
  });
});
