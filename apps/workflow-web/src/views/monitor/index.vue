<!--
 * 流程监控仪表盘（ECharts 可视化）
 *
 * <p>基于 ECharts 的流程监控仪表盘，提供流程实例趋势、审批效率、瓶颈分析等可视化图表。
 *
 * @path apps\workflow-web\src\views\monitor\index.vue
 * @author ydsz-team
 * @since 1.0.0
-->
<script lang="ts" setup>
/**
 * 流程监控仪表盘
 * <p>消费后端契约 FlowMonitorDashboardController（apps/workflow-web/src/api/flowMonitorDashboard.ts）。
 * <p>包含：概览卡片、实例趋势图、流程类型分布、审批人效率排行、瓶颈排行、健康评分。
 *
 * @author ydsz-team
 * @since 1.0.0
 */
import { Page } from '@ydsz/common-ui';
import {
  YdCountToAnimator,
  YdBadge,
  YdButton,
  YdCard,
  YdCardContent,
  YdSelectBase,
  YdSelectContentBase,
  YdSelectItemBase,
  YdSelectTriggerBase,
  YdSelectValueBase,
} from '@ydsz-core/ydsz-ui';
import { computed, onMounted, ref, watch } from 'vue';
import * as echarts from 'echarts';
import { showToast } from '@ydsz/notification';
import { bottleneckRanking, healthScore } from '#/api/flowEfficiency';
import {
  monitorApproverEfficiency,
  monitorFlowTypeDistribution,
  monitorInstanceTrend,
  monitorOverview,
} from '#/api/flowMonitorDashboard';
import { createLogger } from '@ydsz-core/shared/utils';
import { useI18n } from 'vue-i18n';

const logger = createLogger('workflow-monitor');
const { t } = useI18n();

defineOptions({ name: 'WorkflowMonitor' });

/**
 * 监控概览。
 *
 * @remarks
 * 后端 `GET /workflow/engine/monitor/overview` 在 OpenAPI 里只声明了未参数化的
 * `YdszResponse`，生成件因此退化成 `Record<string, Record<string, unknown>>`，
 * 这里按真实响应体（三个计数）声明本视图需要的形状；契约补齐 schema 后应改回生成类型。
 */
interface MonitorOverview {
  /** 待办任务数 */
  pendingTaskCount?: number;
  /** 运行中实例数 */
  runningInstanceCount?: number;
  /** 今日新增实例数 */
  todayInstanceCount?: number;
}

/** 概览数据 */
const overview = ref<MonitorOverview>({});
const loading = ref(false);

/** 时间范围 */
const timeRange = ref('30');

/** 趋势数据 */
const trendData = ref<Array<{ date: string; count: number }>>([]);

/** 流程类型分布 */
const flowTypeData = ref<Array<{ name: string; value: number }>>([]);

/** 审批人效率 */
const approverEfficiencyData = ref<Array<{ name: string; avgTime: number; count: number }>>([]);

/** 瓶颈排行 */
const bottleneckData = ref<Array<{ nodeName: string; avgDuration: number }>>([]);

/** 健康评分 */
const healthScoreData = ref<{ score: number; level: string }>({ score: 0, level: 'UNKNOWN' });

/** 时间范围选项 */
const timeRangeOptions = [
  { label: t('monitor.timeRange.7d'), value: '7' },
  { label: t('monitor.timeRange.30d'), value: '30' },
  { label: t('monitor.timeRange.90d'), value: '90' },
];

/** 加载概览数据 */
async function loadOverview(): Promise<void> {
  try {
    // 生成件把未参数化的 YdszResponse 推成了嵌套 Record，此处按上面的真实响应形状收口
    overview.value = (await monitorOverview()) as unknown as MonitorOverview;
  } catch (error) {
    logger.warn('加载监控概览数据失败', error);
    showToast.warning(t('monitor.loadOverviewFailed'));
  }
}

/** 加载趋势数据 */
async function loadTrend(): Promise<void> {
  try {
    const result = await monitorInstanceTrend({ days: Number(timeRange.value) });
    trendData.value = result.map((item) => ({
      date: (item.date as string) ?? '',
      count: (item.count as number) ?? 0,
    }));
    renderTrendChart();
  } catch (error) {
    logger.warn('加载流程实例趋势数据失败', error);
    // 用户提示由 errorMessageResponseInterceptor 统一处理
  }
}

/** 加载流程类型分布 */
async function loadFlowTypeDistribution(): Promise<void> {
  try {
    const result = await monitorFlowTypeDistribution({});
    if (result.distribution) {
      flowTypeData.value = Object.entries(result.distribution).map(([name, value]) => ({
        name,
        value: value as number,
      }));
    }
    renderFlowTypeChart();
  } catch (error) {
    logger.warn('加载流程类型分布数据失败', error);
    // 用户提示由 errorMessageResponseInterceptor 统一处理
  }
}

/** 加载审批人效率 */
async function loadApproverEfficiency(): Promise<void> {
  try {
    const result = await monitorApproverEfficiency({ topN: 10 });
    approverEfficiencyData.value = result.map((item) => ({
      name: (item.approverName as string) ?? '',
      avgTime: (item.avgHandleTime as number) ?? 0,
      count: (item.taskCount as number) ?? 0,
    }));
    renderApproverChart();
  } catch (error) {
    logger.warn('加载审批人效率数据失败', error);
    // 用户提示由 errorMessageResponseInterceptor 统一处理
  }
}

/** 加载瓶颈排行 */
async function loadBottleneck(): Promise<void> {
  try {
    const result = await bottleneckRanking({ limit: 10 });
    bottleneckData.value = result.map((item) => ({
      nodeName: (item.nodeName as string) ?? '',
      avgDuration: (item.avgDuration as number) ?? 0,
    }));
    renderBottleneckChart();
  } catch (error) {
    logger.warn('加载流程瓶颈排行数据失败', error);
    // 用户提示由 errorMessageResponseInterceptor 统一处理
  }
}

/** 加载健康评分 */
async function loadHealthScore(): Promise<void> {
  try {
    const result = await healthScore({});
    healthScoreData.value = {
      score: (result.score as number) ?? 0,
      level: (result.level as string) ?? 'UNKNOWN',
    };
  } catch (error) {
    logger.warn('加载健康评分数据失败', error);
    // 用户提示由 errorMessageResponseInterceptor 统一处理
  }
}

/** 加载所有数据 */
async function loadAllData(): Promise<void> {
  loading.value = true;
  try {
    await Promise.all([
      loadOverview(),
      loadTrend(),
      loadFlowTypeDistribution(),
      loadApproverEfficiency(),
      loadBottleneck(),
      loadHealthScore(),
    ]);
  } finally {
    loading.value = false;
  }
}

// ========== ECharts 渲染 ==========

/** 渲染趋势图 */
function renderTrendChart(): void {
  const chartDom = document.getElementById('trendChart');
  if (!chartDom) return;
  const chart = echarts.init(chartDom);
  chart.setOption({
    title: { text: t('monitor.trendChart.title'), left: 'center' },
    tooltip: { trigger: 'axis' },
    xAxis: {
      type: 'category',
      data: trendData.value.map((d) => d.date),
    },
    yAxis: { type: 'value' },
    series: [
      {
        name: t('monitor.trendChart.seriesName'),
        type: 'line',
        smooth: true,
        data: trendData.value.map((d) => d.count),
        areaStyle: { opacity: 0.3 },
        itemStyle: { color: '#409eff' },
      },
    ],
  });
}

/** 渲染流程类型分布图 */
function renderFlowTypeChart(): void {
  const chartDom = document.getElementById('flowTypeChart');
  if (!chartDom) return;
  const chart = echarts.init(chartDom);
  chart.setOption({
    title: { text: t('monitor.flowTypeChart.title'), left: 'center' },
    tooltip: { trigger: 'item' },
    legend: { bottom: '0%' },
    series: [
      {
        name: t('monitor.flowTypeChart.seriesName'),
        type: 'pie',
        radius: ['40%', '70%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: '#fff',
          borderWidth: 2,
        },
        label: { show: false, position: 'center' },
        emphasis: {
          label: {
            show: true,
            fontSize: 14,
            fontWeight: 'bold',
          },
        },
        data: flowTypeData.value,
      },
    ],
  });
}

/** 渲染审批人效率图 */
function renderApproverChart(): void {
  const chartDom = document.getElementById('approverChart');
  if (!chartDom) return;
  const chart = echarts.init(chartDom);
  chart.setOption({
    title: { text: t('monitor.approverChart.title'), left: 'center' },
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
    xAxis: { type: 'value' },
    yAxis: {
      type: 'category',
      data: approverEfficiencyData.value.map((d) => d.name).reverse(),
    },
    series: [
      {
        name: t('monitor.approverChart.seriesName'),
        type: 'bar',
        data: approverEfficiencyData.value.map((d) => d.avgTime).reverse(),
        itemStyle: { color: '#67c23a' },
      },
    ],
  });
}

/** 渲染瓶颈排行图 */
function renderBottleneckChart(): void {
  const chartDom = document.getElementById('bottleneckChart');
  if (!chartDom) return;
  const chart = echarts.init(chartDom);
  chart.setOption({
    title: { text: t('monitor.bottleneckChart.title'), left: 'center' },
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
    xAxis: { type: 'value' },
    yAxis: {
      type: 'category',
      data: bottleneckData.value.map((d) => d.nodeName).reverse(),
    },
    series: [
      {
        name: t('monitor.bottleneckChart.seriesName'),
        type: 'bar',
        data: bottleneckData.value.map((d) => d.avgDuration).reverse(),
        itemStyle: { color: '#e6a23c' },
      },
    ],
  });
}

/** 健康评分颜色 */
const healthScoreColor = computed(() => {
  const score = healthScoreData.value.score;
  if (score >= 80) return '#67c23a';
  if (score >= 60) return '#e6a23c';
  return '#f56c6c';
});

watch(timeRange, () => {
  loadTrend();
});

onMounted(() => {
  loadAllData();
});
</script>

<template>
  <Page auto-content-height>
    <!-- 顶部控制栏 -->
    <div class="mb-4 flex items-center justify-between px-4 pt-3">
      <h1 class="text-xl font-bold text-gray-800">{{ t('monitor.title') }}</h1>
      <div class="flex items-center gap-3">
        <YdSelectBase v-model="timeRange">
          <YdSelectTriggerBase class="w-32">
            <YdSelectValueBase :placeholder="t('monitor.timeRangePlaceholder')" />
          </YdSelectTriggerBase>
          <YdSelectContentBase>
            <YdSelectItemBase v-for="opt in timeRangeOptions" :key="opt.value" :value="opt.value">
              {{ opt.label }}
            </YdSelectItemBase>
          </YdSelectContentBase>
        </YdSelectBase>
        <YdButton :loading="loading" @click="loadAllData">{{ t('common.refresh') }}</YdButton>
      </div>
    </div>

    <!-- 概览卡片 -->
    <div class="mb-4 grid grid-cols-4 gap-5 px-4">
      <YdCard>
        <YdCardContent class="pt-6">
          <YdCountToAnimator
            :title="t('monitor.runningInstanceCount')"
            :value="overview.runningInstanceCount ?? 0"
          />
        </YdCardContent>
      </YdCard>
      <YdCard>
        <YdCardContent class="pt-6">
          <YdCountToAnimator
            :title="t('monitor.todayInstanceCount')"
            :value="overview.todayInstanceCount ?? 0"
          />
        </YdCardContent>
      </YdCard>
      <YdCard>
        <YdCardContent class="pt-6">
          <YdCountToAnimator
            :title="t('monitor.pendingTaskCount')"
            :value="overview.pendingTaskCount ?? 0"
          />
        </YdCardContent>
      </YdCard>
      <YdCard>
        <YdCardContent class="pt-6">
          <div class="flex items-center justify-between">
            <div>
              <div class="text-sm text-gray-500">{{ t('monitor.healthScore') }}</div>
              <div class="text-2xl font-bold" :style="{ color: healthScoreColor }">
                {{ healthScoreData.score }}
              </div>
            </div>
            <YdBadge
              :variant="
                healthScoreData.score >= 80
                  ? 'default'
                  : healthScoreData.score >= 60
                    ? 'destructive'
                    : 'destructive'
              "
            >
              {{ healthScoreData.level }}
            </YdBadge>
          </div>
        </YdCardContent>
      </YdCard>
    </div>

    <!-- 图表区域 -->
    <div class="grid grid-cols-2 gap-5 px-4 pb-4">
      <!-- 实例趋势 -->
      <YdCard>
        <YdCardContent class="pt-6"><div id="trendChart" class="h-80" /></YdCardContent>
      </YdCard>

      <!-- 流程类型分布 -->
      <YdCard>
        <YdCardContent class="pt-6"><div id="flowTypeChart" class="h-80" /></YdCardContent>
      </YdCard>

      <!-- 审批人效率 -->
      <YdCard>
        <YdCardContent class="pt-6"><div id="approverChart" class="h-80" /></YdCardContent>
      </YdCard>

      <!-- 瓶颈排行 -->
      <YdCard>
        <YdCardContent class="pt-6"><div id="bottleneckChart" class="h-80" /></YdCardContent>
      </YdCard>
    </div>
  </Page>
</template>
