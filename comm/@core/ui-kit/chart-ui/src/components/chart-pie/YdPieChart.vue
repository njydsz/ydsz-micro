<script lang="ts" setup>
/**
 * YdPieChart —— 数据驱动环形饼图（P1-8b）。
 *
 * @path comm\@core\ui-kit\chart-ui\src\components\chart-pie\YdPieChart.vue
 * @author ydsz-team
 * @since 0.1.0
 */
import type { PieSeriesInput } from '../../composables/use-series-option';

import YdChart from '../chart/YdChart.vue';
import { buildPieOption } from '../../composables/use-series-option';

defineOptions({ name: 'YdPieChart' });

interface Props extends PieSeriesInput {
  /** 图表高度 */
  height?: string;
  /** 是否显示加载态 */
  loading?: boolean;
}

withDefaults(defineProps<Props>(), {
  height: '320px',
  loading: false,
});
</script>

<template>
  <YdChart :option="buildPieOption({ data })" :height="height" :loading="loading" />
</template>
