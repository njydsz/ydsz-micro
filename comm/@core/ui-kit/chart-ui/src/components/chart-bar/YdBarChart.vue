<script lang="ts" setup>
/**
 * YdBarChart —— 数据驱动柱状图（P1-8b）。
 *
 * @path comm\@core\ui-kit\chart-ui\src\components\chart-bar\YdBarChart.vue
 * @author ydsz-team
 * @since 0.1.0
 */
import type { CartesianSeriesInput } from '../../composables/use-series-option';

import YdChart from '../chart/YdChart.vue';
import { buildBarOption } from '../../composables/use-series-option';

defineOptions({ name: 'YdBarChart' });

interface Props extends CartesianSeriesInput {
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
  <YdChart :option="buildBarOption({ xAxis, series })" :height="height" :loading="loading" />
</template>
