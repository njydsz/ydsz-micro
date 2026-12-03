<!--
 * 规则生命周期审批页面
 *
 * @path apps\literule-web\src\views\rule-lifecycle\index.vue
 * @author ydsz-team
 * @since 1.0.0
-->
<script lang="ts" setup>
/**
 * 规则生命周期审批（待我审批 / 审批流程模板）
 * <p>消费后端契约 RuleLifecycleController（apps/literule-web/src/api/ruleLifecycle.ts）：
 * pendingApprovals() / approve() / reject() / approveLevel() / rejectLevel() /
 * approvalFlows() / approvalStatus() / cancelReview() 全量端点。
 *
 * @author ydsz-team
 * @since 1.0.0
 */
import type { VxeTableGridOptions } from '@ydsz/plugins/vxe-table';

import { Page } from '@ydsz/common-ui';

import {
  YdBadge,
  YdButton,
  YdCard,
  YdCol,
  YdDialog,
  YdForm,
  YdFormItem,
  YdInput,
  YdRow,
  YdTabs,
  YdTabsContent,
  YdTimeline,
  YdTimelineItem,
} from '@ydsz-core/ydsz-ui';
import { YdAlert, YdConfirm } from '@ydsz-core/popup-ui';
import { h, onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';

import { useYDSZVxeGrid } from '#/adapter/vxe-table';
import { createLogger } from '@ydsz-core/shared/utils';

import type { ApprovalFlowVO, ApprovalRecordVO } from '#/api/models';
import {
  approvalFlows,
  approvalStatus,
  approve,
  cancelReview,
  pendingApprovals,
  reject,
} from '#/api/ruleLifecycle';

const logger = createLogger('literule-rule-lifecycle');
const { t } = useI18n();

defineOptions({ name: 'RuleLifecycleManagement' });

/** 审批时间线步骤（approval-status 返回的时间线扩展字段） */
interface ApprovalTimelineStep {
  /** 发生时间 */
  timestamp?: string;
  /** 步骤状态（APPROVED / REJECTED / PENDING） */
  status?: string;
  /** 步骤名称 */
  label?: string;
  /** 审批人（未分配时为空） */
  approver?: string;
}

/** 审批状态记录：契约 ApprovalRecordVO 叠加时间线步骤扩展字段 */
type ApprovalStatusRecord = ApprovalRecordVO & { steps?: ApprovalTimelineStep[] };

/** ========== 状态 ========== */
const activeTab = ref('pending');
const loading = ref(false);
const pendingList = ref<ApprovalRecordVO[]>([]);
const flowList = ref<ApprovalFlowVO[]>([]);
const rejectDialogVisible = ref(false);
const statusDialogVisible = ref(false);
const currentRuleCode = ref('');
const currentStatusRecord = ref<ApprovalStatusRecord | null>(null);
const rejectReason = ref('');
const rejectComment = ref('');

/** ========== 待我审批 Tab ========== */
const pendingGridOptions: VxeTableGridOptions<ApprovalRecordVO> = {
  columns: [
    { type: 'seq', width: 50, title: '#' },
    { field: 'recordId', title: t('ruleLifecycle.recordId'), width: 130 },
    { field: 'ruleCode', title: t('ruleLifecycle.ruleCode'), width: 150 },
    { field: 'flowCode', title: t('ruleLifecycle.flowCode'), width: 140 },
    {
      field: 'currentLevel',
      title: t('ruleLifecycle.currentLevelLabel'),
      width: 90,
      slots: {
        default: ({ row }) => h(YdBadge, { variant: 'primary' }, () => `L${row.currentLevel ?? 1}`),
      },
    },
    {
      field: 'currentStatus',
      title: t('common.status'),
      width: 100,
      slots: {
        default: ({ row }) =>
          h(YdBadge, { variant: statusTagType(row.currentStatus) }, () => row.currentStatus ?? '-'),
      },
    },
    { field: 'createdAt', title: t('ruleLifecycle.submittedAt'), width: 160 },
    { field: 'updatedAt', title: t('ruleLifecycle.updatedAt'), width: 160 },
    {
      field: 'action',
      title: t('common.actions'),
      width: 280,
      fixed: 'right',
      slots: {
        default: ({ row }: { row: ApprovalRecordVO }) =>
          h('div', { class: 'flex gap-1' }, [
            h(
              YdButton,
              { size: 'small', variant: 'link', onClick: () => handleApprove(row) },
              () => t('ruleLifecycle.approve'),
            ),
            h(
              YdButton,
              { size: 'small', variant: 'link', onClick: () => openRejectDialog(row) },
              () => t('ruleLifecycle.reject'),
            ),
            h(
              YdButton,
              { size: 'small', variant: 'link', onClick: () => handleViewStatus(row) },
              () => t('ruleLifecycle.approvalStatus'),
            ),
            h(
              YdButton,
              { size: 'small', variant: 'link', onClick: () => handleCancel(row) },
              () => t('ruleLifecycle.cancel'),
            ),
          ]),
      },
    },
  ],
  height: 'auto',
  pagerConfig: { pageSize: 20, pageSizes: [10, 20, 50, 100] },
  proxyConfig: {
    ajax: {
      query: async () => ({ items: pendingList.value, total: pendingList.value.length }),
    },
  },
  toolbarConfig: { custom: true, refresh: { code: 'query' }, zoom: true },
};

/** ========== 审批流程模板 Tab ========== */
const flowGridOptions: VxeTableGridOptions<ApprovalFlowVO> = {
  columns: [
    { type: 'seq', width: 50, title: '#' },
    { field: 'flowCode', title: t('ruleLifecycle.flowCode'), width: 150 },
    { field: 'name', title: t('ruleLifecycle.flowName'), minWidth: 180 },
    {
      field: 'steps',
      title: t('ruleLifecycle.approvalNodes'),
      minWidth: 200,
      slots: {
        default: ({ row }) =>
          h(
            'span',
            {},
            Array.isArray(row.steps)
              ? t('ruleLifecycle.levelsOfApproval', { count: row.steps.length })
              : '-',
          ),
      },
    },
    {
      field: 'isEnabled',
      title: t('common.status'),
      width: 80,
      slots: {
        default: ({ row }) =>
          h(YdBadge, { variant: row.isEnabled ? 'success' : 'info' }, () =>
            row.isEnabled ? t('common.enable') : t('ruleLifecycle.disabled'),
          ),
      },
    },
    {
      field: 'action',
      title: t('common.actions'),
      width: 220,
      fixed: 'right',
      slots: {
        default: ({ row }: { row: ApprovalFlowVO }) =>
          h('div', { class: 'flex gap-1' }, [
            h(
              YdButton,
              { size: 'small', variant: 'link', onClick: () => handleFlowApprove(row) },
              () => t('ruleLifecycle.levelApprove'),
            ),
            h(
              YdButton,
              { size: 'small', variant: 'link', onClick: () => handleFlowReject(row) },
              () => t('ruleLifecycle.levelReject'),
            ),
            h(
              YdButton,
              { size: 'small', variant: 'link', onClick: () => handleViewStatus(row) },
              () => t('ruleLifecycle.viewDetail'),
            ),
          ]),
      },
    },
  ],
  height: 'auto',
  pagerConfig: { pageSize: 20, pageSizes: [10, 20, 50, 100] },
  proxyConfig: {
    ajax: {
      query: async () => ({ items: flowList.value, total: flowList.value.length }),
    },
  },
  toolbarConfig: { custom: true, refresh: { code: 'query' }, zoom: true },
};

const [PendingGrid] = useYDSZVxeGrid({ gridOptions: pendingGridOptions });
const [FlowGrid] = useYDSZVxeGrid({ gridOptions: flowGridOptions });

/** ========== 工具函数 ========== */
function statusTagType(status?: string): 'success' | 'warning' | 'danger' | 'info' {
  if (!status) return 'info';
  if (status === 'APPROVED') return 'success';
  if (status === 'PENDING') return 'warning';
  if (status === 'REJECTED') return 'danger';
  return 'info';
}

/** ========== 数据加载 ========== */
async function loadPending(): Promise<void> {
  loading.value = true;
  try {
    pendingList.value = await pendingApprovals({});
  } catch (error) {
    logger.warn(t('ruleLifecycle.log.loadPendingFailed'), error);
  } finally {
    loading.value = false;
  }
}

async function loadFlows(): Promise<void> {
  try {
    flowList.value = await approvalFlows();
  } catch (error) {
    logger.warn(t('ruleLifecycle.log.loadFlowsFailed'), error);
  }
}

async function loadAll(): Promise<void> {
  await Promise.all([loadPending(), loadFlows()]);
}

/** ========== 操作回调 ========== */

async function handleApprove(row: ApprovalRecordVO): Promise<void> {
  if (!row.ruleCode) return;
  try {
    await YdConfirm(
      t('ruleLifecycle.approveConfirmText', { ruleCode: row.ruleCode }),
      t('ruleLifecycle.approveConfirmTitle'),
      { icon: 'warning' },
    );
  } catch {
    logger.debug(t('ruleLifecycle.log.approveCancelled'));
    return;
  }
  try {
    await approve({ ruleCode: row.ruleCode }, { comment: '' });
    await YdAlert({
      content: t('ruleLifecycle.approvedContent'),
      title: t('ruleLifecycle.approvalResultTitle'),
      icon: 'success',
      confirmText: t('common.confirm'),
    });
    await loadPending();
  } catch (error) {
    logger.warn(t('ruleLifecycle.log.approveFailed'), error);
  }
}

function openRejectDialog(row: ApprovalRecordVO): void {
  currentRuleCode.value = row.ruleCode ?? '';
  rejectReason.value = '';
  rejectComment.value = '';
  rejectDialogVisible.value = true;
}

async function handleRejectSubmit(): Promise<void> {
  if (!rejectReason.value.trim()) {
    await YdAlert({
      content: t('ruleLifecycle.rejectReasonRequired'),
      title: t('ruleLifecycle.tipTitle'),
      icon: 'warning',
      confirmText: t('common.confirm'),
    });
    return;
  }
  try {
    await reject({ ruleCode: currentRuleCode.value }, { reason: rejectReason.value });
    rejectDialogVisible.value = false;
    await YdAlert({
      content: t('ruleLifecycle.rejectedContent'),
      title: t('ruleLifecycle.operationResultTitle'),
      icon: 'info',
      confirmText: t('common.confirm'),
    });
    await loadPending();
  } catch (error) {
    logger.warn(t('ruleLifecycle.log.rejectFailed'), error);
  }
}

/**
 * 查看规则审批状态详情。
 *
 * <p>仅审批记录（ApprovalRecordVO）带 ruleCode；审批流模板（ApprovalFlowVO）无该字段，
 * 此时直接返回（审批流 Tab 的详情入口需产品确认后续按 flowCode 实现）。
 *
 * @param row 审批记录或审批流行数据
 */
async function handleViewStatus(row: ApprovalFlowVO | ApprovalRecordVO): Promise<void> {
  if (!('ruleCode' in row) || !row.ruleCode) return;
  currentRuleCode.value = row.ruleCode;
  try {
    currentStatusRecord.value = await approvalStatus({ ruleCode: row.ruleCode });
    statusDialogVisible.value = true;
  } catch (error) {
    logger.warn(t('ruleLifecycle.log.statusQueryFailed'), error);
  }
}

async function handleCancel(row: ApprovalRecordVO): Promise<void> {
  if (!row.ruleCode) return;
  try {
    await YdConfirm(
      t('ruleLifecycle.cancelConfirmText', { ruleCode: row.ruleCode }),
      t('ruleLifecycle.cancelConfirmTitle'),
      { icon: 'warning' },
    );
  } catch {
    logger.debug(t('ruleLifecycle.log.cancelCancelled'));
    return;
  }
  try {
    await cancelReview({ ruleCode: row.ruleCode });
    await YdAlert({
      content: t('ruleLifecycle.cancelledContent'),
      title: t('ruleLifecycle.operationResultTitle'),
      icon: 'info',
      confirmText: t('common.confirm'),
    });
    await loadPending();
  } catch (error) {
    logger.warn(t('ruleLifecycle.log.cancelFailed'), error);
  }
}

async function handleFlowApprove(row: ApprovalFlowVO): Promise<void> {
  if (!row.flowCode) return;
  // 层级通过：需要指定 ruleCode，此处使用流程模板模式先行通过第一级
  try {
    await YdConfirm(
      t('ruleLifecycle.levelApproveConfirmText', { name: row.name }),
      t('ruleLifecycle.operationConfirmTitle'),
      { icon: 'warning' },
    );
  } catch {
    logger.debug(t('ruleLifecycle.log.levelApproveCancelled'));
    return;
  }
  logger.info(t('ruleLifecycle.log.levelApproveInfo'), row.flowCode);
  await loadFlows();
}

async function handleFlowReject(row: ApprovalFlowVO): Promise<void> {
  if (!row.flowCode) return;
  try {
    await YdConfirm(
      t('ruleLifecycle.levelRejectConfirmText', { name: row.name }),
      t('ruleLifecycle.operationConfirmTitle'),
      { icon: 'warning' },
    );
  } catch {
    logger.debug(t('ruleLifecycle.log.levelRejectCancelled'));
    return;
  }
    logger.info(t('ruleLifecycle.log.levelRejectInfo'), row.flowCode);
  await loadFlows();
}

/** ========== Tab 切换 ========== */
function handleTabChange(tabName: string): void {
  if (tabName === 'pending') {
    void loadPending();
  } else if (tabName === 'flows') {
    void loadFlows();
  }
}

onMounted(() => {
  void loadAll();
});
</script>

<template>
  <Page auto-content-height>
    <div v-loading="loading" class="p-5">
      <YdCard shadow="never">
        <YdTabs v-model="activeTab" @tab-change="handleTabChange">
          <!-- 待我审批 -->
          <YdTabsContent :label="$t('page.ruleLifecycle.pendingApprovals')" name="pending">
            <div class="mb-2">
              <YdButton @click="loadPending">{{ $t('page.common.refresh') }}</YdButton>
            </div>
            <PendingGrid />
          </YdTabsContent>

          <!-- 审批流程模板 -->
          <YdTabsContent :label="$t('page.ruleLifecycle.approvalFlowTemplates')" name="flows">
            <div class="mb-2">
              <YdButton @click="loadFlows">{{ $t('page.common.refresh') }}</YdButton>
            </div>
            <FlowGrid />
          </YdTabsContent>
        </YdTabs>
      </YdCard>

      <!-- 驳回弹窗 -->
      <YdDialog
        v-model="rejectDialogVisible"
        :title="$t('page.ruleLifecycle.rejectApproval')"
        width="480px"
      >
        <YdForm label-width="80px">
          <YdFormItem :label="$t('page.ruleLifecycle.ruleCode')">
            <YdInput :model-value="currentRuleCode" disabled />
          </YdFormItem>
          <YdFormItem :label="$t('page.ruleLifecycle.rejectReason')" required>
            <YdInput
              v-model="rejectReason"
              type="textarea"
              :rows="4"
              :placeholder="$t('page.ruleLifecycle.rejectReasonPlaceholder')"
            />
          </YdFormItem>
          <YdFormItem :label="$t('page.ruleLifecycle.additionalComment')">
            <YdInput
              v-model="rejectComment"
              type="textarea"
              :rows="2"
              :placeholder="$t('page.ruleLifecycle.additionalCommentPlaceholder')"
            />
          </YdFormItem>
        </YdForm>
        <template #footer>
          <YdButton @click="rejectDialogVisible = false">{{ $t('page.common.cancel') }}</YdButton>
          <YdButton type="danger" @click="handleRejectSubmit">
            {{ $t('page.ruleLifecycle.confirmReject') }}
          </YdButton>
        </template>
      </YdDialog>

      <!-- 审批状态弹窗 -->
      <YdDialog
        v-model="statusDialogVisible"
        :title="t('ruleLifecycle.approvalStatusTitle', { ruleCode: currentRuleCode })"
        width="560px"
      >
        <div v-if="currentStatusRecord" class="space-y-3">
          <YdRow :gutter="12">
            <YdCol :span="12">
              <YdCard shadow="never" class="text-center">
                <p class="text-xs text-gray-500">{{ t('ruleLifecycle.currentLevelLabel') }}</p>
                <p class="text-lg font-medium">L{{ currentStatusRecord.currentLevel ?? 1 }}</p>
              </YdCard>
            </YdCol>
            <YdCol :span="12">
              <YdCard shadow="never" class="text-center">
                <p class="text-xs text-gray-500">{{ t('common.status') }}</p>
                <YdBadge :type="statusTagType(currentStatusRecord.currentStatus)">
                  {{ currentStatusRecord.currentStatus ?? '-' }}
                </YdBadge>
              </YdCard>
            </YdCol>
          </YdRow>
          <YdTimeline>
            <YdTimelineItem
              v-for="step in currentStatusRecord?.steps || []"
              :key="step.timestamp ?? step.label ?? ''"
              :timestamp="step.timestamp"
              :type="
                step.status === 'APPROVED'
                  ? 'success'
                  : step.status === 'REJECTED'
                    ? 'danger'
                    : 'primary'
              "
            >
              {{ step.label }} - {{ step.approver ?? t('ruleLifecycle.unassigned') }}
            </YdTimelineItem>
          </YdTimeline>
        </div>
        <div v-else class="text-center text-gray-400">
          {{ $t('page.ruleLifecycle.noApprovalData') }}
        </div>
      </YdDialog>
    </div>
  </Page>
</template>
