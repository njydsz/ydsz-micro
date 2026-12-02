/**
 * YdChart 组件测试 —— 挂载/loading/卸载契约（mock echarts）。
 *
 * @path comm\@core\ui-kit\chart-ui\src\components\chart\chart.test.ts
 * @author ydsz-team
 * @since 0.1.0
 */
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { mount } from '@vue/test-utils';

const setOptionMock = vi.fn();
const showLoadingMock = vi.fn();
const hideLoadingMock = vi.fn();
const resizeMock = vi.fn();
const disposeMock = vi.fn();
const initMock = vi.fn();

vi.mock('../../echarts/echarts-core', () => ({
  default: {
    use: vi.fn(),
    init: (...args: unknown[]) => initMock(...args),
  },
}));

import YdChart from './YdChart.vue';

describe('YdChart', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    initMock.mockReturnValue({
      setOption: setOptionMock,
      showLoading: showLoadingMock,
      hideLoading: hideLoadingMock,
      resize: resizeMock,
      dispose: disposeMock,
    });
  });

  it('默认高度 320px 且暴露 img 角色', () => {
    const wrapper = mount(YdChart);
    expect(wrapper.attributes('style')).toContain('height: 320px');
    expect(wrapper.attributes('role')).toBe('img');
  });

  it('挂载时 init 并 setOption（主题色板已注入）', () => {
    mount(YdChart, { props: { option: { series: [] } } });
    expect(initMock).toHaveBeenCalledTimes(1);
    expect(setOptionMock).toHaveBeenCalledTimes(1);
    const passed = setOptionMock.mock.calls[0]?.[0] as { color?: unknown[] };
    expect(passed.color?.length).toBe(5);
  });

  it('loading=true 时显示加载态', async () => {
    // 说明：包内 vite-env.d.ts 的通用 .vue shim 会放宽 SFC props 推断，
    // setProps 需要显式断言（与挂载传参路径不同）。
    const wrapper = mount(YdChart, { props: { loading: false } });
    await wrapper.setProps({ loading: true } as never);
    expect(showLoadingMock).toHaveBeenCalled();
    await wrapper.setProps({ loading: false } as never);
    expect(hideLoadingMock).toHaveBeenCalled();
  });

  it('卸载时 dispose', () => {
    const wrapper = mount(YdChart);
    wrapper.unmount();
    expect(disposeMock).toHaveBeenCalledTimes(1);
  });
});
