/**
 * useChartTheme / withChartTheme 测试 —— SSR 兜底与主题注入。
 *
 * @path comm\@core\ui-kit\chart-ui\src\composables\use-chart-theme.test.ts
 * @author ydsz-team
 * @since 0.1.0
 */
import { describe, expect, it } from 'vitest';

import { readTokenVar, useChartTheme, withChartTheme } from './use-chart-theme';

describe('useChartTheme', () => {
  it('返回完整令牌结构', () => {
    const tokens = useChartTheme();
    expect(tokens.colorPalette.length).toBe(5);
    expect(tokens.textColor).toBeTruthy();
    expect(tokens.splitLineColor).toBeTruthy();
    expect(tokens.backgroundColor).toBe('transparent');
  });

  it('CSS 变量可用时优先读取（happy-dom 未设置则回退）', () => {
    const value = readTokenVar('--ydsz-color-primary', '#fallback');
    expect(value === '#fallback' || value.startsWith('#') || value.startsWith('hsl')).toBe(true);
  });
});

describe('withChartTheme', () => {
  it('注入色板与轴/文本主题', () => {
    const tokens = useChartTheme();
    const option = withChartTheme(
      { xAxis: { type: 'category' }, title: { text: 'T' } },
      tokens,
    );

    expect((option as Record<string, unknown>).color).toEqual(tokens.colorPalette);
    const xAxis = option.xAxis as Record<string, unknown>;
    expect((xAxis.axisLine as Record<string, unknown>).lineStyle).toMatchObject({
      color: tokens.axisLineColor,
    });
    const title = option.title as Record<string, unknown>;
    expect((title.textStyle as Record<string, unknown>).color).toBe(tokens.textColor);
  });

  it('不修改原始 option（纯函数）', () => {
    const tokens = useChartTheme();
    const source = { series: [] };
    withChartTheme(source, tokens);
    expect(source.series).toEqual([]);
    expect('color' in source).toBe(false);
  });
});
