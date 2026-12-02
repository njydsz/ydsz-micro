/**
 * YdChart Props 与主题类型。
 *
 * @path comm\@core\ui-kit\chart-ui\src\components\chart\types.ts
 * @author ydsz-team
 * @since 0.1.0
 */

/** YdChart Props */
export interface ChartProps {
  /** ECharts 选项（主题由 withChartTheme 自动注入） */
  option?: Record<string, unknown>;
  /** 图表高度（CSS 长度值） */
  height?: string;
  /** 是否显示加载态 */
  loading?: boolean;
}

// ChartThemeTokens 见 composables/use-chart-theme.ts（避免双处定义导致桶出口冲突）
