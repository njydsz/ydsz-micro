/**
 * chart-ui 自包含的 ECharts 按需注册入口（L0 合规：不引用 L2 effects）。
 *
 * <p>与 comm/effects/plugins/src/echarts 的注册清单保持一致（bar/line/pie/radar
 * + 常用组件 + CanvasRenderer），新增图表类型须同步 `echarts.use` 与下方
 * `ECOption` 联合类型。
 *
 * @path comm\@core\ui-kit\chart-ui\src\echarts\echarts-core.ts
 * @author ydsz-team
 * @since 0.1.0
 */
import type {
  BarSeriesOption,
  LineSeriesOption,
  PieSeriesOption,
  RadarSeriesOption,
} from 'echarts/charts';
import type {
  DatasetComponentOption,
  GridComponentOption,
  LegendComponentOption,
  TitleComponentOption,
  ToolboxComponentOption,
  TooltipComponentOption,
} from 'echarts/components';
import type { ComposeOption } from 'echarts/core';

import { BarChart, LineChart, PieChart, RadarChart } from 'echarts/charts';
import {
  DatasetComponent,
  GridComponent,
  LegendComponent,
  TitleComponent,
  ToolboxComponent,
  TooltipComponent,
  TransformComponent,
} from 'echarts/components';
import * as echarts from 'echarts/core';
import { LabelLayout, UniversalTransition } from 'echarts/features';
import { CanvasRenderer } from 'echarts/renderers';

/** 项目内 ECharts 配置项收窄类型（仅含已注册系列与组件） */
export type ECOption = ComposeOption<
  | BarSeriesOption
  | DatasetComponentOption
  | GridComponentOption
  | LegendComponentOption
  | LineSeriesOption
  | PieSeriesOption
  | RadarSeriesOption
  | TitleComponentOption
  | ToolboxComponentOption
  | TooltipComponentOption
>;

echarts.use([
  TitleComponent,
  PieChart,
  RadarChart,
  TooltipComponent,
  GridComponent,
  DatasetComponent,
  TransformComponent,
  BarChart,
  LineChart,
  LabelLayout,
  UniversalTransition,
  CanvasRenderer,
  LegendComponent,
  ToolboxComponent,
]);

/** 已完成注册的 echarts 命名空间（可直接 init，无需再 use） */
export default echarts;
