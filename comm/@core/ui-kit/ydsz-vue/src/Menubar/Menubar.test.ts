/**
 * Menubar 原语族测试（P1-6 平移自 radix-vue@1.9.17）。
 *
 * @path comm\@core\ui-kit\ydsz-vue\src\Menubar\Menubar.test.ts
 * @author ydsz-team
 * @license MIT (derived from radix-vue@1.9.17)
 * @since 1.0.0
 */
import { describe, expect, it } from 'vitest';

import { mount } from '@vue/test-utils';

import { MenubarRoot } from './index';

describe('Menubar', () => {
  it('MenubarRoot 暴露 menubar 角色', () => {
    const wrapper = mount(MenubarRoot);
    expect(wrapper.attributes('role')).toBe('menubar');
    // 注：orientation 由无 DOM 的 RovingFocusGroup 行为层承载，单测不直接可见
  });

  it('dir 透传生效', () => {
    const wrapper = mount(MenubarRoot, { props: { dir: 'rtl' } });
    expect(wrapper.attributes('dir')).toBe('rtl');
  });
});
