/**
 * YDSZ-UI 可访问性（A11y）测试。
 *
 * <p>P0-3 强化：原用例全部是 `expect(Component).toBeDefined()`——只证明文件能
 * import，无法发现「契约写了但组件不存在」这类真实退化。现替换为两层校验：
 * <ul>
 *   <li>契约真实性：ARIA_ROLE_CONTRACTS 的每个 key 必须存在于 component-names
 *       名册（独立真源），防止幽灵契约；P0-3 已借此清理 5 条历史幽灵条目；</li>
 *   <li>行为实测抽样：对基础交互组件做真实 DOM 断言（disabled / role）。</li>
 * </ul>
 *
 * <p>冷启动 transform 较慢（ui-kit 全量并跑时单文件 import 可达数十秒），
 * 故放宽超时到 60s。
 *
 * <p>云顶编码规范关联：YDIZ-A11Y-001（预期）：组件应满足 WCAG 2.1 AA。
 *
 * @path comm\@core\ui-kit\ydsz-ui\src\components\a11y.test.ts
 * @author ydsz-team
 * @since 1.0.0
 */

import { describe, expect, it, vi } from 'vitest';

import { mount } from '@vue/test-utils';

import { ARIA_ROLE_CONTRACTS } from '../a11y/aria-role-map';
import { YDSZ_UI_COMPONENT_NAMES } from '../component-names';

vi.setConfig({ testTimeout: 60_000 });

describe('ARIA 契约', () => {
  it('每条契约必须指向名册中的真实组件（防幽灵契约）', () => {
    const names = new Set(YDSZ_UI_COMPONENT_NAMES);
    const ghosts = Object.keys(ARIA_ROLE_CONTRACTS).filter((key) => !names.has(key));
    expect(ghosts).toEqual([]);
  });

  it('三个 picker 已注册 ARIA 契约', () => {
    for (const name of ['YdDatePicker', 'YdRangePicker', 'YdTimePicker']) {
      expect(ARIA_ROLE_CONTRACTS[name], `${name} 未注册 ARIA 契约`).toBeDefined();
    }
  });
});

describe('A11y 行为实测（抽样）', () => {
  it('YdButton disabled 透传到原生 button', async () => {
    const { default: YdButton } = await import('./button/YdButton.vue');
    const wrapper = mount(YdButton, { props: { disabled: true } });
    expect((wrapper.element as HTMLButtonElement).disabled).toBe(true);
  });

  it('YdButton 默认渲染为原生 button', async () => {
    const { default: YdButton } = await import('./button/YdButton.vue');
    const wrapper = mount(YdButton);
    expect(wrapper.element.tagName).toBe('BUTTON');
  });
});
