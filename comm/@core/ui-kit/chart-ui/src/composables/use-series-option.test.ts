/**
 * use-series-option 测试 —— 数据驱动 option 组装。
 *
 * @path comm\@core\ui-kit\chart-ui\src\composables\use-series-option.test.ts
 * @author ydsz-team
 * @since 0.1.0
 */
import { describe, expect, it } from 'vitest';

import { buildBarOption, buildLineOption, buildPieOption } from './use-series-option';

describe('use-series-option', () => {
  it('buildLineOption 生成平滑折线系列', () => {
    const option = buildLineOption({
      xAxis: ['Mon', 'Tue'],
      series: [{ name: 'A', data: [1, 2] }],
    });
    const series = option.series as Array<Record<string, unknown>>;
    expect(series[0]).toMatchObject({ type: 'line', smooth: true, data: [1, 2] });
    expect((option.xAxis as Record<string, unknown>).data).toEqual(['Mon', 'Tue']);
  });

  it('buildBarOption 生成柱状系列', () => {
    const option = buildBarOption({
      xAxis: ['Q1'],
      series: [
        { name: 'A', data: [3] },
        { name: 'B', data: [4] },
      ],
    });
    const series = option.series as Array<Record<string, unknown>>;
    expect(series.map((s) => s.type)).toEqual(['bar', 'bar']);
    // 多系列时展示图例
    expect((option.legend as Record<string, unknown>).show).toBe(true);
  });

  it('buildPieOption 生成环形扇区', () => {
    const option = buildPieOption({ data: [{ name: 'X', value: 7 }] });
    const series = option.series as Array<Record<string, unknown>>;
    expect(series[0]).toMatchObject({ type: 'pie', radius: ['38%', '62%'] });
  });

  it('空输入不产生系列', () => {
    expect((buildLineOption({}).series as unknown[]).length).toBe(0);
    expect((buildPieOption({}).series as Array<Record<string, unknown>>)[0]?.data).toEqual([]);
  });
});
