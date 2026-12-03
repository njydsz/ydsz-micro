<!--
 * AB 测试策略管理页面
 *
 * @path apps\literule-web\src\views\ab-policy\index.vue
 * @author ydsz-team
 * @since 1.0.0
-->
<script lang="ts" setup>
import { $t } from '@ydsz/locales';
/**
 * AB 测试策略管理（列表页 + 创建/编辑弹窗 + 评估报表 + 回滚历史）
 * <p>消费后端契约 RuleABPolicyController（apps/literule-web/src/api/abPolicyApi.ts）。
 * <p>支持新增/编辑/删除/评估/回滚历史查看。
 *
 * @author ydsz-team
 * @since 1.0.0
 */
import { showToast } from '@ydsz/notification';
import { YdConfirm } from '@ydsz-core/popup-ui';
import type { RuleABPolicyDTO, RuleABPolicyVO, RuleABRollbackVO } from '#/api/models';
import type { VxeTableGridOptions } from '@ydsz/plugins/vxe-table';
import { Page, useYdModal } from '@ydsz/common-ui';
import {
  YdButton,
  YdDialog,
  YdForm,
  YdFormItem,
  YdInput,
  YdNumberFieldInput,
  YdSelectItem,
  YdSelect,
  YdSwitch,
  YdTable,
  YdBadge,
  YdTableColumn,
} from '@ydsz-core/ydsz-ui';
import { computed, h, reactive, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useYDSZVxeGrid } from '#/adapter/vxe-table';
import { formatJsonResult } from '#/utils/format';
import { createLogger } from '@ydsz-core/shared/utils';
import {
  createABPolicy,
  deleteABPolicy,
  evaluateABPolicy,
  getABRollbackHistory,
  manualRollbackABPolicy,
  pageABPolicies,
  updateABPolicyById,
} from '#/api/abPolicyApi';

const logger = createLogger('literule-ab-policy');

defineOptions({ name: 'ABPolicyManagement' });

const { t } = useI18n();

/** ==================== 策略列表 ==================== */
const gridOptions: VxeTableGridOptions<RuleABPolicyVO> = {
  columns: [
    { type: 'seq', width: 50, title: t('common.seq') },
    { field: 'ruleCode', title: t('abPolicy.ruleCode'), width: 160 },
    { field: 'description', title: t('abPolicy.description'), minWidth: 180 },
    {
      field: 'isAutoRollbackEnabled',
      title: t('abPolicy.autoRollback'),
      width: 90,
      slots: {
        default: ({ row }) =>
          h(
            YdBadge,
            { variant: row.isAutoRollbackEnabled ? 'success' : 'info' },
            () => (row.isAutoRollbackEnabled ? t('common.enable') : t('abPolicy.off')),
          ),
      },
    },
    { field: 'errorRateThreshold', title: t('abPolicy.errorRateThreshold'), width: 110 },
    { field: 'minSampleSize', title: t('abPolicy.minSampleSize'), width: 100 },
    { field: 'checkWindowMinutes', title: t('abPolicy.windowMinutes'), width: 120 },
    { field: 'notifyChannels', title: t('abPolicy.notifyChannels'), width: 130 },
    { field: 'lastEvaluatedAt', title: t('abPolicy.lastEvaluatedAt'), width: 170 },
    {
      field: 'action',
      title: t('common.actions'),
      width: 260,
      fixed: 'right',
      slots: {
        default: ({ row }) =>
          h('div', { class: 'flex gap-1' }, [
            h(
              YdButton,
              { size: 'small', variant: 'link', onClick: () => handleEdit(row) },
              () => t('common.edit'),
            ),
            h(
              YdButton,
              { size: 'small', variant: 'link', onClick: () => handleEvaluate(row) },
              () => t('abPolicy.evaluate'),
            ),
            h(
              YdButton,
              { size: 'small', variant: 'link', onClick: () => handleRollbackHistory(row) },
              () => t('abPolicy.rollbackHistory'),
            ),
            h(
              YdButton,
              { size: 'small', variant: 'link', onClick: () => handleDelete(row) },
              () => t('common.delete'),
            ),
          ]),
      },
    },
  ],
  height: 'auto',
  pagerConfig: { pageSize: 20, pageSizes: [10, 20, 50, 100] },
  proxyConfig: {
    ajax: {
      query: async ({ page }: { page: { currentPage: number; pageSize: number } }) => {
        const result = await pageABPolicies({
          pageNum: page.currentPage,
          pageSize: page.pageSize,
        });
        return { items: result.items ?? [], total: result.total ?? 0 };
      },
    },
  },
  toolbarConfig: { custom: true, refresh: { code: 'query' }, zoom: true },
};

const [Grid, gridApi] = useYDSZVxeGrid({ gridOptions });

/** ==================== 创建/编辑弹窗表单数据 ==================== */
interface ABFormData {
  id: string;
  ruleCode: string;
  isAutoRollbackEnabled: boolean;
  rollbackAction: string;
  errorRateThreshold: number;
  minSampleSize: number;
  checkWindowMinutes: number;
  notifyChannels: string;
  description: string;
}

const defaultFormData = (): ABFormData => ({
  id: '',
  ruleCode: '',
  isAutoRollbackEnabled: false,
  rollbackAction: 'ROLLBACK',
  errorRateThreshold: 5,
  minSampleSize: 100,
  checkWindowMinutes: 30,
  notifyChannels: '',
  description: '',
});

const formData = reactive<ABFormData>(defaultFormData());
const formRef = ref();
const isEdit = ref(false);

const [Modal, modalApi] = useYdModal({
  onOpenChange: (open: boolean) => {
    if (!open) return;
    const data = modalApi.getData<{ record?: RuleABPolicyVO }>();
    if (data?.record) {
      isEdit.value = true;
      Object.assign(formData, defaultFormData(), {
        id: data.record.id ?? '',
        ruleCode: data.record.ruleCode ?? '',
        isAutoRollbackEnabled: data.record.isAutoRollbackEnabled ?? false,
        rollbackAction: data.record.rollbackAction ?? 'ROLLBACK',
        errorRateThreshold: data.record.errorRateThreshold ?? 5,
        minSampleSize: data.record.minSampleSize ?? 100,
        checkWindowMinutes: data.record.checkWindowMinutes ?? 30,
        notifyChannels: data.record.notifyChannels ?? '',
        description: data.record.description ?? '',
      });
    } else {
      isEdit.value = false;
      Object.assign(formData, defaultFormData());
    }
  },
  onConfirm: async () => {
    try {
      await formRef.value?.validate();
    } catch (error) {
      logger.debug('表单校验未通过: {}', error);
      return;
    }
    modalApi.lock();
    try {
      const dto: RuleABPolicyDTO = {
        ruleCode: formData.ruleCode || undefined,
        isAutoRollbackEnabled: formData.isAutoRollbackEnabled,
        rollbackAction: formData.rollbackAction || undefined,
        errorRateThreshold: formData.errorRateThreshold,
        minSampleSize: formData.minSampleSize,
        checkWindowMinutes: formData.checkWindowMinutes,
        notifyChannels: formData.notifyChannels || undefined,
        description: formData.description || undefined,
      };
      if (isEdit.value && formData.id) {
        dto.id = formData.id;
        await updateABPolicyById({ id: formData.id }, dto);
        showToast.success($t('operation.update.success'));
      } else {
        await createABPolicy(dto);
        showToast.success($t('operation.create.success'));
      }
      gridApi.query();
      modalApi.close();
    } finally {
      modalApi.unlock();
    }
  },
});

const modalTitle = computed(() =>
  isEdit.value ? t('abPolicy.editTitle') : t('abPolicy.createTitle'),
);

function handleEdit(row: RuleABPolicyVO) {
  modalApi.setData({ record: row });
  modalApi.open();
}

function handleCreate() {
  modalApi.setData({});
  modalApi.open();
}

async function handleDelete(row: RuleABPolicyVO) {
  if (!row.id) return;
  try {
    await YdConfirm(
      t('abPolicy.deleteConfirmText', { ruleCode: row.ruleCode }),
      t('abPolicy.deleteConfirmTitle'),
      { type: 'warning' },
    );
    await deleteABPolicy({ id: row.id });
    showToast.success($t('operation.delete.success'));
    gridApi.query();
  } catch {
    /* 错误提示由请求拦截器统一处理 */
  }
}

/** ==================== 评估报表 ==================== */
const evaluateVisible = ref(false);
const evaluateLoading = ref(false);
const evaluateResult = ref<Record<string, unknown> | null>(null);
const evaluateRuleCode = ref('');

async function handleEvaluate(row: RuleABPolicyVO) {
  if (!row.id) return;
  evaluateRuleCode.value = row.ruleCode ?? '';
  evaluateVisible.value = true;
  evaluateLoading.value = true;
  try {
    evaluateResult.value = await evaluateABPolicy({ id: row.id });
  } catch {
    evaluateResult.value = null;
  } finally {
    evaluateLoading.value = false;
  }
}

/** ==================== 回滚历史 ==================== */
const rollbackHistoryVisible = ref(false);
const rollbackHistoryLoading = ref(false);
const rollbackHistoryList = ref<RuleABRollbackVO[]>([]);
const currentABPolicyId = ref('');

async function handleRollbackHistory(row: RuleABPolicyVO) {
  if (!row.id) return;
  currentABPolicyId.value = row.id;
  rollbackHistoryVisible.value = true;
  rollbackHistoryLoading.value = true;
  try {
    rollbackHistoryList.value = (await getABRollbackHistory({ id: row.id })) ?? [];
  } catch {
    rollbackHistoryList.value = [];
  } finally {
    rollbackHistoryLoading.value = false;
  }
}

/** 手动回滚 */
async function handleManualRollback(): Promise<void> {
  if (!currentABPolicyId.value) return;
  try {
    await YdConfirm(t('abPolicy.manualRollbackConfirmText'), {
      title: t('abPolicy.manualRollbackTitle'),
      type: 'warning',
    });
    await manualRollbackABPolicy(
      { id: currentABPolicyId.value },
      { reason: t('abPolicy.manualRollbackReason') },
    );
    showToast.success($t('operation.rollback.success'));
    rollbackHistoryLoading.value = true;
    try {
      rollbackHistoryList.value =
        (await getABRollbackHistory({ id: currentABPolicyId.value })) ?? [];
    } catch {
      /* 错误提示由请求拦截器统一处理 */
    } finally {
      rollbackHistoryLoading.value = false;
    }
  } catch {
    logger.debug(t('abPolicy.log.cancelled'));
  }
}
</script>

<template>
  <Page auto-content-height>
    <div class="flex flex-col gap-3 p-5">
      <Grid :table-title="t('abPolicy.listTitle')">
        <template #toolbar-tools>
          <YdButton type="primary" @click="handleCreate">
            {{ t('abPolicy.createAction') }}
          </YdButton>
        </template>
      </Grid>
    </div>

    <!-- 创建/编辑弹窗 -->
    <Modal :title="modalTitle">
      <YdForm ref="formRef" :model="formData" label-width="110px" label-position="right">
        <YdFormItem :label="t('abPolicy.ruleCode')" required>
          <YdInput
            v-model="formData.ruleCode"
            :disabled="isEdit"
            :placeholder="t('abPolicy.ruleCodePlaceholder')"
          />
        </YdFormItem>
        <YdFormItem :label="t('abPolicy.autoRollbackLabel')">
          <YdSwitch v-model="formData.isAutoRollbackEnabled" />
        </YdFormItem>
        <YdFormItem :label="t('abPolicy.rollbackAction')">
          <YdSelect v-model="formData.rollbackAction">
            <YdSelectItem :label="t('abPolicy.autoRollback')" value="ROLLBACK" />
            <YdSelectItem :label="t('abPolicy.notifyOnly')" value="NOTIFY_ONLY" />
          </YdSelect>
        </YdFormItem>
        <YdFormItem :label="t('abPolicy.errorRateThresholdPercent')">
          <YdNumberFieldInput
            v-model="formData.errorRateThreshold"
            :min="0"
            :max="100"
            class="!w-full"
          />
        </YdFormItem>
        <YdFormItem :label="t('abPolicy.minSampleSize')">
          <YdNumberFieldInput v-model="formData.minSampleSize" :min="1" class="!w-full" />
        </YdFormItem>
        <YdFormItem :label="t('abPolicy.windowMinutes')">
          <YdNumberFieldInput v-model="formData.checkWindowMinutes" :min="1" class="!w-full" />
        </YdFormItem>
        <YdFormItem :label="t('abPolicy.notifyChannels')">
          <YdInput
            v-model="formData.notifyChannels"
            :placeholder="t('abPolicy.notifyChannelsPlaceholder')"
          />
        </YdFormItem>
        <YdFormItem :label="t('common.description')">
          <YdInput
            v-model="formData.description"
            type="textarea"
            :rows="2"
            :placeholder="t('abPolicy.descriptionPlaceholder')"
          />
        </YdFormItem>
      </YdForm>
    </Modal>

    <!-- 评估报表弹窗 -->
    <YdDialog
      v-model="evaluateVisible"
      :title="t('abPolicy.evaluateTitle', { ruleCode: evaluateRuleCode })"
      width="640px"
      top="8vh"
    >
      <div v-loading="evaluateLoading">
        <div v-if="evaluateResult">
          <div
            v-for="(value, key) in evaluateResult"
            :key="String(key)"
            class="mb-3 rounded border border-gray-200 bg-gray-50 p-3"
          >
            <div class="text-xs font-medium text-gray-500">{{ key }}</div>
            <div class="mt-1 whitespace-pre-wrap text-sm">{{ formatJsonResult(value) }}</div>
          </div>
        </div>
        <div v-else class="py-8 text-center text-sm text-gray-400">
          {{ t('abPolicy.noEvaluateData') }}
        </div>
      </div>
    </YdDialog>

    <!-- 回滚历史弹窗 -->
    <YdDialog
      v-model="rollbackHistoryVisible"
      :title="t('abPolicy.rollbackHistoryTitle')"
      width="720px"
      top="8vh"
    >
      <YdTable
        :data="rollbackHistoryList"
        border
        size="small"
        :loading="rollbackHistoryLoading"
        :empty-text="t('abPolicy.noRollbackRecords')"
      >
        <YdTableColumn type="seq" :label="t('common.seq')" width="60" />
        <YdTableColumn prop="triggerReason" :label="t('abPolicy.triggerReason')" width="140" />
        <YdTableColumn prop="errorRate" :label="t('abPolicy.rollbackErrorRate')" width="120" />
        <YdTableColumn prop="sampleSize" :label="t('abPolicy.sampleSize')" width="90" />
        <YdTableColumn prop="operator" :label="t('common.operator')" width="100" />
        <YdTableColumn prop="notifyStatus" :label="t('abPolicy.notifyStatus')" width="100">
          <template #default="{ row }">
            <YdBadge :variant="row.notifyStatus === 'SUCCESS' ? 'success' : 'info'">
              {{ row.notifyStatus ?? '-' }}
            </YdBadge>
          </template>
        </YdTableColumn>
        <YdTableColumn prop="createdAt" :label="t('abPolicy.operationTime')" width="170" />
      </YdTable>
      <template #footer>
        <YdButton @click="rollbackHistoryVisible = false">
          {{ t('common.cancel') }}
        </YdButton>
        <YdButton type="warning" @click="handleManualRollback">
          {{ t('abPolicy.manualRollbackAction') }}
        </YdButton>
      </template>
    </YdDialog>
  </Page>
</template>
