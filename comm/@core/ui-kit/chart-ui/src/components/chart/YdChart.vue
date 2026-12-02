<script lang="ts" setup>
/**
 * YdChart —— ECharts 图表容器（P1-8b 落地）。
 *
 * <p>职责：init / setOption / resize / dispose / loading；主题经
 * `withChartTheme(useChartTheme())` 自动注入，暗色与 density 切换会跟随
 * CSS 变量（宿主切换后重新渲染即可，或在 option 变化时自动重算）。
 *
 * @path comm\@core\ui-kit\chart-ui\src\components\chart\YdChart.vue
 * @author ydsz-team
 * @since 0.1.0
 */
import type { ChartProps } from './types';

import { onBeforeUnmount, onMounted, ref, watch } from 'vue';

import { useChartTheme, withChartTheme } from '../../composables/use-chart-theme';
import echarts from '../../echarts/echarts-core';

defineOptions({ name: 'YdChart' });

const props = withDefaults(defineProps<ChartProps>(), {
  option: () => ({}),
  height: '320px',
  loading: false,
});

const emit = defineEmits<{
  /** 图表初始化/更新完成，回传 ECharts 实例 */
  (e: 'ready', chart: ReturnType<typeof echarts.init>): void;
}>();

const containerRef = ref<HTMLDivElement | null>(null);
let chart: ReturnType<typeof echarts.init> | null = null;
let observer: ResizeObserver | null = null;

function applyOption(): void {
  if (!chart) return;
  const themed = withChartTheme(props.option ?? {}, useChartTheme());
  // ECOption 为组合类型，透传给 setOption 时收窄为运行时对象
  chart.setOption(themed as never);
  emit('ready', chart);
}

onMounted(() => {
  const el = containerRef.value;
  if (!el) return;

  chart = echarts.init(el);
  applyOption();

  if (props.loading) {
    chart.showLoading();
  }

  // happy-dom / 旧环境可能没有 ResizeObserver，做存在性保护
  if (typeof ResizeObserver !== 'undefined') {
    observer = new ResizeObserver(() => chart?.resize());
    observer.observe(el);
  }
});

watch(
  () => props.option,
  () => applyOption(),
  { deep: true },
);

watch(
  () => props.loading,
  (loading) => {
    if (!chart) return;
    if (loading) chart.showLoading();
    else chart.hideLoading();
  },
);

onBeforeUnmount(() => {
  observer?.disconnect();
  observer = null;
  chart?.dispose();
  chart = null;
});
</script>

<template>
  <div
    ref="containerRef"
    class="relative w-full"
    :style="{ height }"
    data-component="YdChart"
    role="img"
    aria-label="chart"
  >
    <slot />
  </div>
</template>
