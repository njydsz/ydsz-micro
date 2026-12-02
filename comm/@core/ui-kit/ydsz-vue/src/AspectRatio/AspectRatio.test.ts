/**
 * AspectRatio 原语族测试（P1-6 平移自 radix-vue@1.9.17）。
 *
 * @path comm\@core\ui-kit\ydsz-vue\src\AspectRatio\AspectRatio.test.ts
 * @author ydsz-team
 * @license MIT (derived from radix-vue@1.9.17)
 * @since 1.0.0
 */
import { describe, expect, it } from 'vitest';

import { mount } from '@vue/test-utils';

import { AspectRatio } from './index';

describe('AspectRatio', () => {
  it('默认 ratio=1 时容器内边距为 100%', () => {
    const wrapper = mount(AspectRatio);
    const box = wrapper.get('[data-radix-aspect-ratio-wrapper]');
    expect(box.attributes('style')).toContain('padding-bottom: 100%');
  });

  it('ratio=16/9 时内边距约 56.25%', () => {
    const wrapper = mount(AspectRatio, { props: { ratio: 16 / 9 } });
    expect(wrapper.get('[data-radix-aspect-ratio-wrapper]').attributes('style')).toContain(
      'padding-bottom: 56.25',
    );
  });
});
