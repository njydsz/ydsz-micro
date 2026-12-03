/**
 * NavigationMenu 原语族测试（P1-6 平移自 radix-vue@1.9.17）。
 *
 * @path comm\@core\ui-kit\ydsz-vue\src\NavigationMenu\NavigationMenu.test.ts
 * @author ydsz-team
 * @license MIT (derived from radix-vue@1.9.17)
 * @since 1.0.0
 */
import { describe, expect, it } from 'vitest';

import { mount } from '@vue/test-utils';

import { NavigationMenuRoot } from './index';

describe('NavigationMenu', () => {
  it('Root 暴露上游标识并渲染容器', () => {
    const wrapper = mount(NavigationMenuRoot);
    expect(wrapper.attributes('data-radix-navigation-menu')).toBeDefined();
  });

  it('dir 透传生效', () => {
    const wrapper = mount(NavigationMenuRoot, { props: { dir: 'rtl' } });
    expect(wrapper.attributes('dir')).toBe('rtl');
  });
});
