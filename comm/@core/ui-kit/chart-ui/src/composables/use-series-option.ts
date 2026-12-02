/**
 * 数据驱动系列封装的 option 组装纯函数（便于单测）。
 *
 * @path comm\@core\ui-kit\chart-ui\src\composables\use-series-option.ts
 * @author ydsz-team
 * @since 0.1.0
 */

/** 笛卡尔系列输入（折线/柱状通用） */
export interface CartesianSeriesInput {
  /** X 轴类目 */
  xAxis?: string[];
  /** 系列数据 */
  series?: Array<{ name: string; data: Array<number | string> }>;
}

/** 饼图输入 */
export interface PieSeriesInput {
  /** 扇区数据 */
  data?: Array<{ name: string; value: number | string }>;
}

/** 构建折线 option（平滑曲线 + 面积渐变由调用方按需覆盖） */
export function buildLineOption(input: CartesianSeriesInput): Record<string, unknown> {
  return {
    tooltip: { trigger: 'axis' },
    legend: { show: (input.series?.length ?? 0) > 1 },
    grid: { left: 12, right: 16, top: 24, bottom: 8, containLabel: true },
    xAxis: { type: 'category', data: input.xAxis ?? [], boundaryGap: false },
    yAxis: { type: 'value' },
    series: (input.series ?? []).map((s) => ({
      name: s.name,
      type: 'line',
      smooth: true,
      data: s.data,
    })),
  };
}

/** 构建柱状 option */
export function buildBarOption(input: CartesianSeriesInput): Record<string, unknown> {
  return {
    tooltip: { trigger: 'axis' },
    legend: { show: (input.series?.length ?? 0) > 1 },
    grid: { left: 12, right: 16, top: 24, bottom: 8, containLabel: true },
    xAxis: { type: 'category', data: input.xAxis ?? [] },
    yAxis: { type: 'value' },
    series: (input.series ?? []).map((s) => ({
      name: s.name,
      type: 'bar',
      data: s.data,
    })),
  };
}

/** 构建饼图 option */
export function buildPieOption(input: PieSeriesInput): Record<string, unknown> {
  return {
    tooltip: { trigger: 'item' },
    legend: { show: (input.data?.length ?? 0) > 0 },
    series: [
      {
        type: 'pie',
        radius: ['38%', '62%'],
        data: input.data ?? [],
      },
    ],
  };
}
