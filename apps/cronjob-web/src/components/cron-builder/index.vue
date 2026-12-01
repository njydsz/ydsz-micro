<!--
 * 可视化 Cron 表达式构建器组件
 *
 * <p>v-model 双向绑定 cron 字符串（6 位标准表达式，格式：秒 分 时 日 月 周）。
 * 提供预设队列 + 5 个维度 Tab 可视化编辑 + 预览区（含中文解释与接下来 5 次触发时间），
 * 并可在可视化与纯文本模式间切换。
 *
 * @path apps\cronjob-web\src\components\cron-builder\index.vue
 * @author ydsz-team
 * @since 1.0.0
-->
<script lang="ts" setup name="CronBuilder">
import {
  YdButton,
  YdInput,
  YdInputNumber,
  YdLabel,
  YdRadioGroup,
  YdRadioGroupItem,
  YdSelect,
  YdSelectContent,
  YdSelectItem,
  YdSelectTrigger,
  YdTabs,
  YdTabsContent,
  YdTabsList,
  YdTabsTrigger,
} from '@ydsz-core/ydsz-ui';
import { computed, reactive, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';

import { createLogger } from '@ydsz-core/shared/utils';
import cronstrue from 'cronstrue/i18n';
import dayjs from 'dayjs';

import {
  PRESETS,
  buildCron,
  defaultCronState,
  parseCronToState,
  parseHours,
  parseMinutes,
  type CronState,
  type RadioOption,
} from './cron-expression';
import CronMultiSelect from './CronMultiSelect.vue';
import CronPreview from './CronPreview.vue';

const logger = createLogger('cron-builder');

/* ------------------------------------------------------------------ */
/* Props / Emit                                                         */
/* ------------------------------------------------------------------ */

const props = withDefaults(
  defineProps<{
    /** v-model:cron 字符串 */
    modelValue?: string;
    /** 是否禁用整个构建器 */
    disabled?: boolean;
    /** 是否展示预设按钮区 */
    showPresets?: boolean;
    /** 展示模式：'visual' | 'text' | undefined（可切换） */
    mode?: 'visual' | 'text';
  }>(),
  {
    modelValue: '* * * * *',
    disabled: false,
    showPresets: true,
    mode: undefined,
  },
);

const emit = defineEmits<{
  'update:modelValue': [value: string];
}>();

const { t, locale } = useI18n();

/* ------------------------------------------------------------------ */
/* 内部状态                                                              */
/* ------------------------------------------------------------------ */

/** 当前使用的模式 */
const currentMode = ref<'visual' | 'text'>(props.mode ?? 'visual');

const state = reactive<CronState>(defaultCronState());

/* ------------------------------------------------------------------ */
/* Tab 选项                                                             */
/* ------------------------------------------------------------------ */

type TabKey = 'minute' | 'hour' | 'day' | 'month' | 'week';
const activeTab = ref<TabKey>('minute');

/* ------------------------------------------------------------------ */
/* 预设                                                                 */
/* ------------------------------------------------------------------ */

function applyPreset(cron: string): void {
  emit('update:modelValue', cron);
  parseCronToState(cron, state);
}

/* ------------------------------------------------------------------ */
/* Preview                                                              */
/* ------------------------------------------------------------------ */

const cronExpression = computed({
  get: () => props.modelValue ?? '',
  set: (val: string) => emit('update:modelValue', val),
});

/** 中文/国际化解释 */
const cronDescription = computed(() => {
  try {
    // 项目仅支持中文 / 英文双语，其余语种统一回退英文
    const loc = locale.value === 'zh-CN' ? ('zh_CN' as const) : 'en';
    return cronstrue.toString(cronExpression.value, {
      locale: loc,
      use24HourTimeFormat: true,
    });
  } catch {
    return t('cronBuilder.invalidCron');
  }
});

/** 接下来 N 次触发时间 */
const nextRunTimes = computed<string[]>(() => {
  const expr = cronExpression.value;
  if (!expr) return [];
  try {
    const parts = expr.trim().split(/\s+/);
    if (parts.length < 5) return [];
    const offset = parts.length === 6 ? 1 : 0;
    const mField = parts[offset] ?? '*';
    const hField = parts[offset + 1] ?? '0';

    const hours = parseHours(hField);
    const minutes = parseMinutes(mField);

    if (hours.length === 0 || minutes.length === 0) return [];

    const runs: string[] = [];
    const start = dayjs().add(1, 'minute').startOf('minute').toDate();

    let cursor = new Date(start.getTime());
    let safetyLimit = 0;

    while (runs.length < 5 && safetyLimit < 366 * 24 * 60) {
      if (hours.includes(cursor.getHours()) && minutes.includes(cursor.getMinutes())) {
        runs.push(dayjs(cursor).format('YYYY-MM-DD HH:mm'));
      }
      cursor = new Date(cursor.getTime() + 60_000);
      safetyLimit++;
    }

    return runs;
  } catch {
    return [];
  }
});

/* ------------------------------------------------------------------ */
/* 双向同步                                                             */
/* ------------------------------------------------------------------ */

watch(
  () => props.modelValue,
  (val) => {
    if (val) {
      try {
        parseCronToState(val, state);
      } catch (e) {
        logger.warn('解析 cron 表达式失败', val, e);
      }
    }
  },
  { immediate: true },
);

watch(
  () => ({ ...state }),
  () => {
    if (currentMode.value === 'visual') {
      const newCron = buildCron(state);
      if (newCron !== props.modelValue) {
        emit('update:modelValue', newCron);
      }
    }
  },
  { deep: true },
);

/* ------------------------------------------------------------------ */
/* 切换模式                                                             */
/* ------------------------------------------------------------------ */

function switchMode(mode: 'visual' | 'text'): void {
  if (props.mode) return;
  currentMode.value = mode;
}

/* ------------------------------------------------------------------ */
/* 多选选项                                                             */
/* ------------------------------------------------------------------ */

const MINUTE_OPTIONS: RadioOption[] = Array.from({ length: 60 }, (_, i) => ({
  label: String(i).padStart(2, '0'),
  value: i,
}));

const HOUR_OPTIONS: RadioOption[] = Array.from({ length: 24 }, (_, i) => ({
  label: String(i).padStart(2, '0'),
  value: i,
}));

const MONTH_OPTIONS: RadioOption[] = Array.from({ length: 12 }, (_, i) => ({
  label: String(i + 1),
  value: i + 1,
}));

/** 周几选项（字符串值供 YdSelect 使用） */
const WEEKDAY_OPTIONS_STR: Array<{ label: string; value: string }> = [
  { label: '1 (一)', value: '1' },
  { label: '2 (二)', value: '2' },
  { label: '3 (三)', value: '3' },
  { label: '4 (四)', value: '4' },
  { label: '5 (五)', value: '5' },
  { label: '6 (六)', value: '6' },
  { label: '0 (日)', value: '0' },
];

const WEEKDAY_OPTIONS: RadioOption[] = [
  { label: '1 (一)', value: 1 },
  { label: '2 (二)', value: 2 },
  { label: '3 (三)', value: 3 },
  { label: '4 (四)', value: 4 },
  { label: '5 (五)', value: 5 },
  { label: '6 (六)', value: 6 },
  { label: '0 (日)', value: 0 },
];

const ORDINAL_OPTIONS: Array<{ label: string; value: string }> = [
  { label: '1st', value: '1' },
  { label: '2nd', value: '2' },
  { label: '3rd', value: '3' },
  { label: '4th', value: '4' },
];

defineOptions({ name: 'CronBuilder' });
</script>

<template>
  <div class="w-full rounded-md border p-5">
    <!-- ====== 头部模式切换 ====== -->
    <div class="mb-3 flex items-center justify-between">
      <span class="text-sm font-medium">{{ t('cronBuilder.title') }}</span>
      <div class="flex gap-1">
        <YdButton
          :variant="currentMode === 'visual' ? 'default' : 'outline'"
          size="sm"
          :disabled="!!props.mode && props.mode !== 'visual'"
          @click="switchMode('visual')"
        >
          {{ t('cronBuilder.switchToVisual') }}
        </YdButton>
        <YdButton
          :variant="currentMode === 'text' ? 'default' : 'outline'"
          size="sm"
          :disabled="!!props.mode && props.mode !== 'text'"
          @click="switchMode('text')"
        >
          {{ t('cronBuilder.switchToText') }}
        </YdButton>
      </div>
    </div>

    <!-- ====== 模式 A：纯文本 ====== -->
    <div v-if="currentMode === 'text'" class="space-y-2">
      <YdInput
        v-model="cronExpression"
        :placeholder="t('cronBuilder.textInputPlaceholder')"
        :disabled="props.disabled"
        class="font-mono"
      />
      <div v-if="cronDescription" class="text-muted-foreground text-xs">
        {{ cronDescription }}
      </div>
    </div>

    <!-- ====== 模式 B：可视化 ====== -->
    <div v-else class="space-y-3">
      <!-- 预设按钮 -->
      <div v-if="props.showPresets" class="space-y-1">
        <div class="text-muted-foreground text-xs font-medium">{{ t('cronBuilder.preset') }}</div>
        <div class="flex flex-wrap gap-1">
          <YdButton
            v-for="preset in PRESETS"
            :key="preset.cron"
            variant="outline"
            size="sm"
            :disabled="props.disabled"
            @click="applyPreset(preset.cron)"
          >
            {{ t(preset.labelKey) }}
          </YdButton>
        </div>
      </div>

      <!-- Tab 可视化编辑 -->
      <YdTabs v-model="activeTab" class="w-full">
        <YdTabsList class="grid w-full grid-cols-5">
          <YdTabsTrigger value="minute">{{ t('cronBuilder.tabMinute') }}</YdTabsTrigger>
          <YdTabsTrigger value="hour">{{ t('cronBuilder.tabHour') }}</YdTabsTrigger>
          <YdTabsTrigger value="day">{{ t('cronBuilder.tabDay') }}</YdTabsTrigger>
          <YdTabsTrigger value="month">{{ t('cronBuilder.tabMonth') }}</YdTabsTrigger>
          <YdTabsTrigger value="week">{{ t('cronBuilder.tabWeek') }}</YdTabsTrigger>
        </YdTabsList>

        <!-- ===== 分钟 Tab ===== -->
        <YdTabsContent value="minute" class="space-y-2">
          <YdRadioGroup v-model="state.minute.mode" :disabled="props.disabled" class="space-y-2">
            <div class="flex items-center gap-2">
              <YdRadioGroupItem value="every" id="min-every" />
              <YdLabel for="min-every">{{ t('cronBuilder.minuteEvery') }}</YdLabel>
            </div>
            <div class="flex items-center gap-2">
              <YdRadioGroupItem value="everyN" id="min-everyN" />
              <YdLabel for="min-everyN">{{ t('cronBuilder.every') }}</YdLabel>
              <YdInputNumber
                v-model="state.minute.everyN"
                :min="1"
                :max="59"
                :disabled="props.disabled || state.minute.mode !== 'everyN'"
                class="w-20"
              />
              <span class="text-xs">{{ t('cronBuilder.minuteUnit') }}</span>
            </div>
            <div class="flex items-center gap-2">
              <YdRadioGroupItem value="range" id="min-range" />
              <YdLabel for="min-range">{{ t('cronBuilder.minuteRange') }}</YdLabel>
              <YdInputNumber
                v-model="state.minute.rangeFrom"
                :min="0"
                :max="59"
                :disabled="props.disabled || state.minute.mode !== 'range'"
                class="w-16"
              />
              <YdLabel class="text-xs">{{ t('cronBuilder.to') }}</YdLabel>
              <YdInputNumber
                v-model="state.minute.rangeTo"
                :min="0"
                :max="59"
                :disabled="props.disabled || state.minute.mode !== 'range'"
                class="w-16"
              />
            </div>
            <div class="flex items-center gap-2">
              <YdRadioGroupItem value="interval" id="min-interval" />
              <YdLabel for="min-interval" class="text-xs">{{
                t('cronBuilder.minuteInterval')
              }}</YdLabel>
              <YdLabel class="text-xs">{{ t('cronBuilder.every') }}</YdLabel>
              <YdInputNumber
                v-model="state.minute.intervalStep"
                :min="1"
                :max="59"
                :disabled="props.disabled || state.minute.mode !== 'interval'"
                class="w-16"
              />
              <YdLabel class="text-xs">{{ t('cronBuilder.minuteUnit') }}</YdLabel>
              <YdLabel class="text-xs">{{ t('cronBuilder.from') }}</YdLabel>
              <YdInputNumber
                v-model="state.minute.intervalFrom"
                :min="0"
                :max="59"
                :disabled="props.disabled || state.minute.mode !== 'interval'"
                class="w-16"
              />
              {{ t('cronBuilder.minuteUnit') }}
            </div>
            <div class="space-y-1">
              <div class="flex items-center gap-2">
                <YdRadioGroupItem value="specific" id="min-specific" />
                <YdLabel for="min-specific">{{ t('cronBuilder.minuteSpecific') }}</YdLabel>
              </div>
              <CronMultiSelect
                v-if="state.minute.mode === 'specific'"
                v-model="state.minute.specific"
                :options="MINUTE_OPTIONS"
                :disabled="props.disabled"
                class="ml-6"
              />
            </div>
          </YdRadioGroup>
        </YdTabsContent>

        <!-- ===== 小时 Tab ===== -->
        <YdTabsContent value="hour" class="space-y-2">
          <YdRadioGroup v-model="state.hour.mode" :disabled="props.disabled" class="space-y-2">
            <div class="flex items-center gap-2">
              <YdRadioGroupItem value="every" id="hour-every" />
              <YdLabel for="hour-every">{{ t('cronBuilder.hourEvery') }}</YdLabel>
            </div>
            <div class="flex items-center gap-2">
              <YdRadioGroupItem value="interval" id="hour-interval" />
              <YdLabel for="hour-interval" class="text-xs">{{
                t('cronBuilder.hourInterval')
              }}</YdLabel>
              <YdLabel class="text-xs">{{ t('cronBuilder.every') }}</YdLabel>
              <YdInputNumber
                v-model="state.hour.intervalStep"
                :min="1"
                :max="23"
                :disabled="props.disabled || state.hour.mode !== 'interval'"
                class="w-16"
              />
              <YdLabel class="text-xs">{{ t('cronBuilder.hourUnit') }}</YdLabel>
            </div>
            <div class="space-y-1">
              <div class="flex items-center gap-2">
                <YdRadioGroupItem value="specific" id="hour-specific" />
                <YdLabel for="hour-specific">{{ t('cronBuilder.hourSpecific') }}</YdLabel>
              </div>
              <CronMultiSelect
                v-if="state.hour.mode === 'specific'"
                v-model="state.hour.specific"
                :options="HOUR_OPTIONS"
                :disabled="props.disabled"
                class="ml-6"
              />
            </div>
            <div class="flex items-center gap-2">
              <YdRadioGroupItem value="range" id="hour-range" />
              <YdLabel for="hour-range">{{ t('cronBuilder.hourRange') }}</YdLabel>
              <YdInputNumber
                v-model="state.hour.rangeFrom"
                :min="0"
                :max="23"
                :disabled="props.disabled || state.hour.mode !== 'range'"
                class="w-16"
              />
              <YdLabel class="text-xs">{{ t('cronBuilder.to') }}</YdLabel>
              <YdInputNumber
                v-model="state.hour.rangeTo"
                :min="0"
                :max="23"
                :disabled="props.disabled || state.hour.mode !== 'range'"
                class="w-16"
              />
              {{ t('cronBuilder.hourUnit') }}
            </div>
          </YdRadioGroup>
        </YdTabsContent>

        <!-- ===== 日 Tab ===== -->
        <YdTabsContent value="day" class="space-y-2">
          <YdRadioGroup v-model="state.day.dayMode" :disabled="props.disabled" class="space-y-2">
            <div class="flex items-center gap-2">
              <YdRadioGroupItem value="every" id="day-every" />
              <YdLabel for="day-every">{{ t('cronBuilder.dayEvery') }}</YdLabel>
            </div>
            <div class="flex items-center gap-2">
              <YdRadioGroupItem value="everyN" id="day-everyN" />
              <YdLabel for="day-everyN">{{ t('cronBuilder.every') }}</YdLabel>
              <YdInputNumber
                v-model="state.day.everyN"
                :min="1"
                :max="31"
                :disabled="props.disabled || state.day.dayMode !== 'everyN'"
                class="w-16"
              />
              <YdLabel class="text-xs">{{ t('cronBuilder.dayUnit') }}</YdLabel>
            </div>
            <div class="flex items-center gap-2">
              <YdRadioGroupItem value="lastDay" id="day-last" />
              <YdLabel for="day-last">{{ t('cronBuilder.dayLastDay') }}</YdLabel>
            </div>
            <div class="flex items-center gap-2">
              <YdRadioGroupItem value="nearestWorkday" id="day-nearwork" />
              <YdLabel for="day-nearwork">{{ t('cronBuilder.dayNearestWorkday') }}</YdLabel>
              {{ t('cronBuilder.before') }}
              <YdInputNumber
                v-model="state.day.nearestWorkdayDay"
                :min="1"
                :max="31"
                :disabled="props.disabled || state.day.dayMode !== 'nearestWorkday'"
                class="w-16"
              />
              {{ t('cronBuilder.dayUnit') }}
            </div>
            <div class="flex items-center gap-2">
              <YdRadioGroupItem value="workday" id="day-work" />
              <YdLabel for="day-work">{{ t('cronBuilder.dayWorkday') }}</YdLabel>
              <YdInputNumber
                v-model="state.day.workdayDay"
                :min="1"
                :max="31"
                :disabled="props.disabled || state.day.dayMode !== 'workday'"
                class="w-16"
              />
              {{ t('cronBuilder.dayUnit') }}
            </div>
            <div class="space-y-1">
              <div class="flex items-center gap-2">
                <YdRadioGroupItem value="byWeekday" id="day-weekday" />
                <YdLabel for="day-weekday">{{ t('cronBuilder.dayByWeekday') }}</YdLabel>
              </div>
              <CronMultiSelect
                v-if="state.day.dayMode === 'byWeekday'"
                v-model="state.day.specific"
                :options="WEEKDAY_OPTIONS"
                :disabled="props.disabled"
                class="ml-6"
              />
            </div>
          </YdRadioGroup>
        </YdTabsContent>

        <!-- ===== 月 Tab ===== -->
        <YdTabsContent value="month" class="space-y-2">
          <YdRadioGroup v-model="state.month.mode" :disabled="props.disabled" class="space-y-2">
            <div class="flex items-center gap-2">
              <YdRadioGroupItem value="every" id="month-every" />
              <YdLabel for="month-every">{{ t('cronBuilder.monthEvery') }}</YdLabel>
            </div>
            <div class="flex items-center gap-2">
              <YdRadioGroupItem value="interval" id="month-interval" />
              <YdLabel for="month-interval" class="text-xs">{{
                t('cronBuilder.monthInterval')
              }}</YdLabel>
              <YdLabel class="text-xs">{{ t('cronBuilder.every') }}</YdLabel>
              <YdInputNumber
                v-model="state.month.intervalStep"
                :min="1"
                :max="12"
                :disabled="props.disabled || state.month.mode !== 'interval'"
                class="w-16"
              />
              <YdLabel class="text-xs">{{ t('cronBuilder.monthUnit') }}</YdLabel>
            </div>
            <div class="space-y-1">
              <div class="flex items-center gap-2">
                <YdRadioGroupItem value="specific" id="month-specific" />
                <YdLabel for="month-specific">{{ t('cronBuilder.monthSpecific') }}</YdLabel>
              </div>
              <CronMultiSelect
                v-if="state.month.mode === 'specific'"
                v-model="state.month.specific"
                :options="MONTH_OPTIONS"
                :disabled="props.disabled"
                class="ml-6"
              />
            </div>
            <div class="flex items-center gap-2">
              <YdRadioGroupItem value="range" id="month-range" />
              <YdLabel for="month-range">{{ t('cronBuilder.weekRange') }}</YdLabel>
              <YdInputNumber
                v-model="state.month.rangeFrom"
                :min="1"
                :max="12"
                :disabled="props.disabled || state.month.mode !== 'range'"
                class="w-16"
              />
              <YdLabel class="text-xs">{{ t('cronBuilder.to') }}</YdLabel>
              <YdInputNumber
                v-model="state.month.rangeTo"
                :min="1"
                :max="12"
                :disabled="props.disabled || state.month.mode !== 'range'"
                class="w-16"
              />
            </div>
          </YdRadioGroup>
        </YdTabsContent>

        <!-- ===== 周 Tab ===== -->
        <YdTabsContent value="week" class="space-y-2">
          <YdRadioGroup v-model="state.week.mode" :disabled="props.disabled" class="space-y-2">
            <div class="flex items-center gap-2">
              <YdRadioGroupItem value="every" id="week-every" />
              <YdLabel for="week-every">{{ t('cronBuilder.weekEvery') }}</YdLabel>
            </div>
            <div class="space-y-1">
              <div class="flex items-center gap-2">
                <YdRadioGroupItem value="specific" id="week-specific" />
                <YdLabel for="week-specific">{{ t('cronBuilder.weekSpecific') }}</YdLabel>
              </div>
              <CronMultiSelect
                v-if="state.week.mode === 'specific'"
                v-model="state.week.specific"
                :options="WEEKDAY_OPTIONS"
                :disabled="props.disabled"
                class="ml-6"
              />
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <YdRadioGroupItem value="ordinal" id="week-ordinal" />
              <YdLabel for="week-ordinal" class="text-xs">
                {{ t('cronBuilder.weekOrdinal') }}
              </YdLabel>
              <YdSelect
                v-model="state.week.ordinalWeek"
                :disabled="props.disabled || state.week.mode !== 'ordinal'"
              >
                <YdSelectTrigger class="w-16" />
                <YdSelectContent>
                  <YdSelectItem v-for="opt in ORDINAL_OPTIONS" :key="opt.value" :value="opt.value">
                    {{ opt.label }}
                  </YdSelectItem>
                </YdSelectContent>
              </YdSelect>
              <YdSelect
                v-model="state.week.ordinalDay"
                :disabled="props.disabled || state.week.mode !== 'ordinal'"
              >
                <YdSelectTrigger class="w-20" />
                <YdSelectContent>
                  <YdSelectItem
                    v-for="opt in WEEKDAY_OPTIONS_STR"
                    :key="opt.value"
                    :value="opt.value"
                  >
                    {{ opt.label }}
                  </YdSelectItem>
                </YdSelectContent>
              </YdSelect>
            </div>
            <div class="flex items-center gap-2">
              <YdRadioGroupItem value="last" id="week-last" />
              <YdLabel for="week-last">{{ t('cronBuilder.weekLast') }}</YdLabel>
              <YdSelect
                v-model="state.week.lastDay"
                :disabled="props.disabled || state.week.mode !== 'last'"
              >
                <YdSelectTrigger class="w-20" />
                <YdSelectContent>
                  <YdSelectItem
                    v-for="opt in WEEKDAY_OPTIONS_STR"
                    :key="opt.value"
                    :value="opt.value"
                  >
                    {{ opt.label }}
                  </YdSelectItem>
                </YdSelectContent>
              </YdSelect>
            </div>
            <div class="flex items-center gap-2">
              <YdRadioGroupItem value="range" id="week-range" />
              <YdLabel for="week-range">{{ t('cronBuilder.weekRange') }}</YdLabel>
              <YdInputNumber
                v-model="state.week.rangeFrom"
                :min="0"
                :max="6"
                :disabled="props.disabled || state.week.mode !== 'range'"
                class="w-16"
              />
              <YdLabel class="text-xs">{{ t('cronBuilder.to') }}</YdLabel>
              <YdInputNumber
                v-model="state.week.rangeTo"
                :min="0"
                :max="6"
                :disabled="props.disabled || state.week.mode !== 'range'"
                class="w-16"
              />
            </div>
          </YdRadioGroup>
        </YdTabsContent>
      </YdTabs>

      <!-- ====== 预览区 ====== -->
      <CronPreview
        :cron-expression="cronExpression"
        :cron-description="cronDescription"
        :next-run-times="nextRunTimes"
      />
    </div>
  </div>
</template>
