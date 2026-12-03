<!--
 * 消息轨迹查询
 *
 * <p>查询消息的完整生命周期轨迹，展示消息从创建到送达的每个环节。
 *
 * @path apps\message-web\src\views\trace\index.vue
 * @author ydsz-team
 * @since 1.0.0
-->
<script lang="ts" setup>
/**
 * 消息轨迹查询
 * <p>消费后端契约 MessageTraceController（apps/message-web/src/api/trace/messageTrace.ts）。
 * <p>支持：按消息ID查询、按链路追踪ID查询、按业务ID查询。
 *
 * @author ydsz-team
 * @since 1.0.0
 */
import { Page } from '@ydsz/common-ui';
import {
  YdButton,
  YdInput,
  YdSelectBase,
  YdSelectContentBase,
  YdSelectItemBase,
  YdSelectTriggerBase,
  YdSelectValueBase,
  YdSteps,
} from '@ydsz-core/ydsz-ui';
import { createLogger } from '@ydsz-core/shared/utils';
import { computed, ref } from 'vue';

const logger = createLogger('message-trace');
import { useI18n } from 'vue-i18n';
import { getByBiz, getByMsgId, getByTraceId } from '#/api/messageTrace';

defineOptions({ name: 'MessageTrace' });

const { t } = useI18n();

/** 查询类型 */
const queryType = ref<'msgId' | 'traceId' | 'biz'>('msgId');

/** 查询关键字 */
const queryKey = ref('');

/** 业务类型 */
const bizType = ref('');

/** 业务ID */
const bizId = ref('');

/** 轨迹数据 */
const traceSteps = ref<string[]>([]);

/** 加载状态 */
const loading = ref(false);

/** 查询类型选项 */
const queryTypeOptions = [
  { label: t('trace.type.msgId'), value: 'msgId' },
  { label: t('trace.type.traceId'), value: 'traceId' },
  { label: t('trace.type.biz'), value: 'biz' },
];

/**
 * 轨迹节点状态 -> 步骤条配色；文案统一走 `trace.step.<状态>.{label,description}` 词条
 * （词条源：locales/langs/{locale}/business.json）。
 */
const STEP_STATUS_TYPE: Record<string, string> = {
  RECEIVED: 'primary',
  CHANNEL_CHECK: 'primary',
  ROUTE_MATCHED: 'primary',
  CANARY_HIT: 'warning',
  SUBSCRIPTION_CHECK: 'primary',
  PREFERENCE_CHECK: 'primary',
  DEDUP_CHECK: 'primary',
  RATE_LIMIT_CHECK: 'primary',
  TEMPLATE_LOADED: 'primary',
  TEMPLATE_RENDERED: 'primary',
  SENSITIVE_FILTERED: 'warning',
  PERSISTED: 'success',
  SCHEDULED: 'primary',
  AGGREGATED: 'primary',
  DISPATCH_START: 'primary',
  DISPATCH_SUCCESS: 'success',
  FALLBACK: 'warning',
  RETRY: 'warning',
  SEND_FAILED: 'danger',
  RECEIPT_RECEIVED: 'success',
  RECALLED: 'warning',
  CASCADE_SENT: 'primary',
};

/** 当前步骤索引 */
const currentStepIndex = computed(() => {
  if (traceSteps.value.length === 0) return 0;
  // 找到最后一个成功/失败的步骤
  for (let i = traceSteps.value.length - 1; i >= 0; i--) {
    const step = traceSteps.value[i];
    if (step === 'DISPATCH_SUCCESS' || step === 'SEND_FAILED' || step === 'RECEIPT_RECEIVED') {
      return i;
    }
  }
  return traceSteps.value.length - 1;
});

/** 执行查询 */
async function handleQuery(): Promise<void> {
  if (queryType.value !== 'biz' && !queryKey.value.trim()) {
    return;
  }
  if (queryType.value === 'biz' && !bizId.value.trim()) {
    return;
  }
  loading.value = true;
  try {
    let result: string[] = [];
    if (queryType.value === 'msgId') {
      result = await getByMsgId({ msgId: queryKey.value.trim() });
    } else if (queryType.value === 'traceId') {
      result = await getByTraceId({ traceId: queryKey.value.trim() });
    } else {
      result = await getByBiz({ bizType: bizType.value, bizId: bizId.value.trim() });
    }
    traceSteps.value = result;
  } catch (error) {
    logger.warn('查询消息轨迹失败: {}', error);
    traceSteps.value = [];
  } finally {
    loading.value = false;
  }
}

/** 获取步骤配置 */
function getStepConfig(step: string): { label: string; type: string; description: string } {
  const type = STEP_STATUS_TYPE[step] ?? 'info';
  const known = step in STEP_STATUS_TYPE;
  return {
    description: known ? t(`trace.step.${step}.description`) : t('trace.unknownStatus'),
    label: known ? t(`trace.step.${step}.label`) : step,
    type,
  };
}

/** 步骤条数据（YdSteps 以数组驱动，不接受子节点） */
const stepItems = computed(() =>
  traceSteps.value.map((step, index) => ({
    description: getStepConfig(step).description,
    status:
      index === currentStepIndex.value
        ? ('process' as const)
        : index < currentStepIndex.value
          ? ('finish' as const)
          : ('wait' as const),
    title: getStepConfig(step).label,
  })),
);
</script>

<template>
  <Page auto-content-height>
    <div class="trace-container mx-auto max-w-5xl p-6">
      <!-- 查询头部 -->
      <div class="mb-6">
        <h1 class="mb-4 text-2xl font-bold text-gray-800">{{ t('trace.title') }}</h1>
        <div class="flex items-center gap-3">
          <YdSelectBase v-model="queryType">
            <YdSelectTriggerBase class="w-32">
              <YdSelectValueBase :placeholder="t('trace.queryType')" />
            </YdSelectTriggerBase>
            <YdSelectContentBase>
              <YdSelectItemBase v-for="opt in queryTypeOptions" :key="opt.value" :value="opt.value">
                {{ opt.label }}
              </YdSelectItemBase>
            </YdSelectContentBase>
          </YdSelectBase>
          <template v-if="queryType === 'biz'">
            <YdInput v-model="bizType" :placeholder="t('trace.bizType')" class="w-40" />
            <YdInput v-model="bizId" :placeholder="t('trace.bizId')" class="w-64" />
          </template>
          <YdInput
            v-else
            v-model="queryKey"
            :placeholder="queryType === 'msgId' ? t('trace.keyword.msgId') : t('trace.keyword.traceId')"
            class="w-80"
            @keyup.enter="handleQuery"
          />
          <YdButton :loading="loading" @click="handleQuery">{{ t('common.search') }}</YdButton>
        </div>
      </div>

      <!-- 轨迹展示 -->
      <div v-if="traceSteps.length > 0" class="rounded border bg-white p-6">
        <h3 class="mb-4 text-base font-medium">
          {{ t('trace.stepCount', { count: traceSteps.length }) }}
        </h3>
        <YdSteps :current="currentStepIndex" :steps="stepItems" label-placement="vertical" />
      </div>

      <!-- 空状态 -->
      <div
        v-else-if="!loading"
        class="flex h-64 items-center justify-center rounded border bg-white text-gray-400"
      >
        <p>{{ t('trace.emptyHint') }}</p>
      </div>

      <!-- 加载中 -->
      <div
        v-else
        class="flex h-64 items-center justify-center rounded border bg-white text-gray-400"
      >
        <p>{{ t('trace.loading') }}</p>
      </div>
    </div>
  </Page>
</template>

<style scoped>
.trace-container {
  min-height: calc(100vh - 120px);
}
</style>
