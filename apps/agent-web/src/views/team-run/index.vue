<!--
 * TeamRun 多Agent协作页面
 *
 * <p>管理多Agent协作运行任务,支持创建 TeamRun、添加成员、启动和取消。
 *
 * @path apps/agent-web/src/views/team-run/index.vue
 * @author ydsz-team
 * @since 1.0.0
-->
<script lang="ts" setup>
/**
 * TeamRun 多Agent协作页面
 * <p>消费后端 TeamRunController（apps/agent-web/src/api/teamRun.ts）：
 * listActiveTeamRuns() 获取活跃列表,getTeamRun() 查看详情,
 * createTeamRun() / addMember() / startTeamRun() / cancelTeamRun() 管理操作。
 *
 * @author ydsz-team
 * @since 1.0.0
 */
import type { VxeTableGridOptions } from '@ydsz/plugins/vxe-table';
import { Page } from '@ydsz/common-ui';
import {
  YdEmptyState,
  YdForm,
  YdFormItem,
  YdInput,
  YdSelectItem,
  YdSelect,
  YdBadge,
  YdButton,
  YdCard,
  YdCardContent,
  YdCardHeader,
  YdCardTitle,
  YdDialog,
  YdDialogContent,
  YdDialogFooter,
  YdDialogHeader,
  YdDialogTitle,
} from '@ydsz-core/ydsz-ui';
import { YdConfirm } from '@ydsz-core/popup-ui';
import { h, ref } from 'vue';
import { useI18n } from 'vue-i18n';

import { createLogger } from '@ydsz/utils';
import { useYDSZVxeGrid } from '#/adapter/vxe-table';
import {
  addMember,
  cancelTeamRun,
  createTeamRun,
  getTeamRun,
  listActiveTeamRuns,
  startTeamRun,
} from '#/api/teamRun';
import type { TeamRun } from '#/api/models';

const logger = createLogger('agent-teamrun');

const { t } = useI18n();

defineOptions({ name: 'TeamRunManagement' });

/** TeamRun 列表数据 */
const teamRuns = ref<TeamRun[]>([]);

/** TeamRun 详情弹窗可见性 */
const teamRunDetailVisible = ref(false);

/** 创建 TeamRun 弹窗可见性 */
const createModalVisible = ref(false);

/** 添加成员弹窗可见性 */
const addMemberModalVisible = ref(false);

/** 当前选中的 TeamRun */
const selectedTeamRun = ref<TeamRun | null>(null);

/** 当前要添加成员的 TeamRun ID */
const currentTeamRunId = ref('');

/** 创建 TeamRun 表单 */
const createForm = ref({
  title: '',
  description: '',
  pattern: 'SEQUENTIAL',
});

/** 添加成员表单 */
const memberForm = ref({
  agentCode: '',
  role: '',
  inputContext: '',
  executionOrder: 0,
});

/** 状态标签类型 */
function getStatusTagType(status: string): 'success' | 'danger' | 'warning' | 'info' {
  switch ((status ?? '').toUpperCase()) {
    case 'COMPLETED':
    case 'FINISHED':
    case 'SUCCESS':
      return 'success';
    case 'FAILED':
    case 'ERROR':
    case 'CANCELLED':
      return 'danger';
    case 'RUNNING':
    case 'IN_PROGRESS':
    case 'ACTIVE':
      return 'warning';
    case 'PENDING':
    case 'WAITING':
    case 'CREATED':
      return 'info';
    default:
      return 'info';
  }
}

/** TeamRun 列表列定义 */
const gridColumns: VxeTableGridOptions<TeamRun>['columns'] = [
  { type: 'seq', width: 50, title: t('common.seq') },
  { field: 'teamRunId', title: 'TeamRun ID', width: 200, showOverflow: true },
  { field: 'title', title: t('teamRun.title'), width: 180, showOverflow: true },
  { field: 'pattern', title: t('teamRun.pattern'), width: 120 },
  {
    field: 'status',
    title: t('common.status'),
    width: 100,
    slots: {
      default: ({ row }) =>
        h(
          YdBadge,
          {
            variant: getStatusTagType(row.status ?? '') as
              'default' | 'destructive' | 'outline' | 'secondary',
          },
          () => row.status ?? '-',
        ),
    },
  },
  {
    field: 'members',
    title: t('teamRun.memberCount'),
    width: 80,
    formatter: ({ row }) => (row.members ? String(row.members.length) : '0'),
  },
  { field: 'createdAt', title: t('common.createTime'), width: 170 },
  { field: 'startedAt', title: t('teamRun.startedAt'), width: 170 },
  { field: 'completedAt', title: t('teamRun.completedAt'), width: 170 },
  {
    field: 'action',
    title: t('common.actions'),
    width: 320,
    fixed: 'right',
    slots: {
      default: ({ row }) =>
        h('div', { class: 'flex gap-1' }, [
          h(
            YdButton,
            { size: 'sm', variant: 'link', onClick: () => handleViewDetail(row) },
            () => t('common.detail'),
          ),
          h(
            YdButton,
            {
              size: 'sm',
              variant: 'link',
              className: 'text-green-600',
              onClick: () => handleAddMember(row),
            },
            () => t('teamRun.addMember'),
          ),
          h(
            YdButton,
            {
              size: 'sm',
              variant: 'link',
              className: 'text-yellow-600',
              onClick: () => handleStart(row),
            },
            () => t('teamRun.start'),
          ),
          h(
            YdButton,
            {
              size: 'sm',
              variant: 'link',
              className: 'text-destructive',
              onClick: () => handleCancel(row),
            },
            () => t('common.cancel'),
          ),
        ]),
    },
  },
];

const gridOptions: VxeTableGridOptions<TeamRun> = {
  columns: gridColumns,
  height: 'auto',
  proxyConfig: {
    ajax: {
      query: async () => {
        const items = await listActiveTeamRuns();
        teamRuns.value = items ?? [];
        return { items: items ?? [], total: items?.length ?? 0 };
      },
    },
  },
  toolbarConfig: { custom: true, refresh: { code: 'query' }, search: true, zoom: true },
  formConfig: {
    enabled: true,
    items: [
      {
        field: 'title',
        title: t('teamRun.title'),
        itemRender: {
          name: 'YdInput',
          props: { placeholder: t('teamRun.titlePlaceholder') },
        },
      },
      {
        field: 'teamRunId',
        title: 'TeamRun ID',
        itemRender: { name: 'YdInput', props: { placeholder: 'TeamRun ID' } },
      },
    ],
  },
};

const [Grid, gridApi] = useYDSZVxeGrid({ gridOptions });

/** 刷新列表 */
function refreshList(): void {
  gridApi.query();
}

/** 打开创建弹窗 */
function handleCreate(): void {
  createForm.value = { title: '', description: '', pattern: 'SEQUENTIAL' };
  createModalVisible.value = true;
}

/** 提交创建 TeamRun */
async function submitCreate(): Promise<void> {
  try {
    await createTeamRun({
      title: createForm.value.title,
      description: createForm.value.description,
      pattern: createForm.value.pattern,
    });
    createModalVisible.value = false;
    refreshList();
  } catch (error) {
    logger.warn(t('teamRun.log.createFailed'), error);
  }
}

/** 查看 TeamRun 详情 */
async function handleViewDetail(row: TeamRun): Promise<void> {
  try {
    selectedTeamRun.value = await getTeamRun({ teamRunId: row.teamRunId ?? '' });
    teamRunDetailVisible.value = true;
  } catch (error) {
    logger.warn(t('teamRun.log.fetchDetailFailed'), error);
  }
}

/** 打开添加成员弹窗 */
function handleAddMember(row: TeamRun): void {
  currentTeamRunId.value = row.teamRunId ?? '';
  memberForm.value = {
    agentCode: '',
    role: '',
    inputContext: '',
    executionOrder: (row.members?.length ?? 0) + 1,
  };
  addMemberModalVisible.value = true;
}

/** 提交添加成员 */
async function submitAddMember(): Promise<void> {
  try {
    await addMember(
      { teamRunId: currentTeamRunId.value },
      {
        agentCode: memberForm.value.agentCode,
        role: memberForm.value.role,
        inputContext: memberForm.value.inputContext,
        executionOrder: memberForm.value.executionOrder,
      },
    );
    addMemberModalVisible.value = false;
    refreshList();
  } catch (error) {
    logger.warn(t('teamRun.log.addMemberFailed'), error);
  }
}

/** 启动 TeamRun */
async function handleStart(row: TeamRun): Promise<void> {
  try {
    await YdConfirm(
      t('teamRun.startConfirmText', { name: row.title ?? row.teamRunId ?? '' }),
      t('teamRun.startConfirmTitle'),
      {
        type: 'warning',
      },
    );
  } catch {
    return;
  }
  try {
    await startTeamRun({ teamRunId: row.teamRunId ?? '' });
    refreshList();
  } catch (error) {
    logger.warn(t('teamRun.log.startFailed'), error);
  }
}

/** 取消 TeamRun */
async function handleCancel(row: TeamRun): Promise<void> {
  try {
    await YdConfirm(
      t('teamRun.cancelConfirmText', { name: row.title ?? row.teamRunId ?? '' }),
      t('teamRun.cancelConfirmTitle'),
      {
        type: 'warning',
      },
    );
  } catch {
    return;
  }
  try {
    await cancelTeamRun({ teamRunId: row.teamRunId ?? '' });
    refreshList();
  } catch (error) {
    logger.warn(t('teamRun.log.cancelFailed'), error);
  }
}
</script>

<template>
  <Page auto-content-height>
    <div class="space-y-4 p-5">
      <!-- 列表 -->
      <YdCard>
        <YdCardContent class="pt-6">
          <Grid :table-title="t('teamRun.listTitle')">
            <template #toolbar-tools>
              <YdButton @click="handleCreate">{{ t('teamRun.create') }}</YdButton>
            </template>
          </Grid>
          <YdEmptyState
            v-if="teamRuns.length === 0"
            :description="t('teamRun.emptyHint')"
          />
        </YdCardContent>
      </YdCard>
    </div>

    <!-- 创建 TeamRun 弹窗 -->
    <YdDialog v-model:open="createModalVisible">
      <YdDialogContent class="sm:max-w-[500px]">
        <YdDialogHeader>
          <YdDialogTitle>{{ t('teamRun.create') }}</YdDialogTitle>
        </YdDialogHeader>
        <YdForm :model="createForm" label-width="100px">
          <YdFormItem :label="t('teamRun.title')" required>
            <YdInput
              v-model="createForm.title"
              :placeholder="t('teamRun.titlePlaceholder')"
            />
          </YdFormItem>
          <YdFormItem :label="t('common.description')">
            <YdInput
              v-model="createForm.description"
              type="textarea"
              :rows="3"
              :placeholder="t('teamRun.descriptionPlaceholder')"
            />
          </YdFormItem>
          <YdFormItem :label="t('teamRun.pattern')">
            <YdSelect v-model="createForm.pattern" class="w-full">
              <YdSelectItem :label="t('teamRun.pattern.SEQUENTIAL')" value="SEQUENTIAL" />
              <YdSelectItem :label="t('teamRun.pattern.PARALLEL')" value="PARALLEL" />
              <YdSelectItem :label="t('teamRun.pattern.HIERARCHICAL')" value="HIERARCHICAL" />
              <YdSelectItem :label="t('teamRun.pattern.NEGOTIATION')" value="NEGOTIATION" />
            </YdSelect>
          </YdFormItem>
        </YdForm>
        <YdDialogFooter>
          <YdButton variant="outline" @click="createModalVisible = false">
            {{ t('common.cancel') }}
          </YdButton>
          <YdButton @click="submitCreate">{{ t('teamRun.confirmCreate') }}</YdButton>
        </YdDialogFooter>
      </YdDialogContent>
    </YdDialog>

    <!-- 添加成员弹窗 -->
    <YdDialog v-model:open="addMemberModalVisible">
      <YdDialogContent class="sm:max-w-[500px]">
        <YdDialogHeader>
          <YdDialogTitle>{{ t('teamRun.addMember') }}</YdDialogTitle>
        </YdDialogHeader>
        <YdForm :model="memberForm" label-width="100px">
          <YdFormItem :label="t('teamRun.agentCode')" required>
            <YdInput
              v-model="memberForm.agentCode"
              :placeholder="t('teamRun.agentCodePlaceholder')"
            />
          </YdFormItem>
          <YdFormItem :label="t('teamRun.role')">
            <YdInput
              v-model="memberForm.role"
              :placeholder="t('teamRun.rolePlaceholder')"
            />
          </YdFormItem>
          <YdFormItem :label="t('teamRun.executionOrder')">
            <YdInput
              v-model.number="memberForm.executionOrder"
              type="number"
              :placeholder="t('teamRun.executionOrder')"
            />
          </YdFormItem>
          <YdFormItem :label="t('teamRun.inputContext')">
            <YdInput
              v-model="memberForm.inputContext"
              type="textarea"
              :rows="3"
              :placeholder="t('teamRun.inputContextPlaceholder')"
            />
          </YdFormItem>
        </YdForm>
        <YdDialogFooter>
          <YdButton variant="outline" @click="addMemberModalVisible = false">
            {{ t('common.cancel') }}
          </YdButton>
          <YdButton @click="submitAddMember">{{ t('teamRun.confirmAdd') }}</YdButton>
        </YdDialogFooter>
      </YdDialogContent>
    </YdDialog>

    <!-- TeamRun 详情弹窗 -->
    <YdDialog
      v-model:open="teamRunDetailVisible"
      @update:open="!$event && (selectedTeamRun = null)"
    >
      <YdDialogContent class="sm:max-w-[800px]">
        <YdDialogHeader>
          <YdDialogTitle>{{ t('teamRun.detailTitle') }}</YdDialogTitle>
        </YdDialogHeader>
        <div v-if="selectedTeamRun">
          <!-- 基本信息 -->
          <YdCard class="mb-4">
            <YdCardHeader>
              <YdCardTitle class="text-base font-medium">
                {{ t('teamRun.sectionBasicInfo') }}
              </YdCardTitle>
            </YdCardHeader>
            <YdCardContent>
              <div class="grid grid-cols-2 gap-5">
                <div>
                  <span class="text-muted-foreground text-sm">TeamRun ID:</span>
                  <span class="text-sm font-medium">{{ selectedTeamRun.teamRunId }}</span>
                </div>
                <div>
                  <span class="text-muted-foreground text-sm">{{ t('teamRun.title') }}:</span>
                  <span class="text-sm font-medium">{{ selectedTeamRun.title }}</span>
                </div>
                <div>
                  <span class="text-muted-foreground text-sm">{{ t('common.description') }}:</span>
                  <span class="text-sm font-medium">{{ selectedTeamRun.description ?? '-' }}</span>
                </div>
                <div>
                  <span class="text-muted-foreground text-sm">{{ t('teamRun.pattern') }}:</span>
                  <span class="text-sm font-medium">{{ selectedTeamRun.pattern ?? '-' }}</span>
                </div>
                <div>
                  <span class="text-muted-foreground text-sm">{{ t('common.status') }}:</span>
                  <YdBadge
                    :variant="
                      getStatusTagType(selectedTeamRun.status ?? '') as
                        'default' | 'destructive' | 'outline' | 'secondary'
                    "
                  >
                    {{ selectedTeamRun.status }}
                  </YdBadge>
                </div>
                <div>
                  <span class="text-muted-foreground text-sm">{{ t('teamRun.initiatedBy') }}:</span>
                  <span class="text-sm font-medium">{{ selectedTeamRun.initiatedBy ?? '-' }}</span>
                </div>
                <div>
                  <span class="text-muted-foreground text-sm">{{ t('common.createTime') }}:</span>
                  <span class="text-sm font-medium">{{ selectedTeamRun.createdAt }}</span>
                </div>
                <div>
                  <span class="text-muted-foreground text-sm">{{ t('teamRun.startedAt') }}:</span>
                  <span class="text-sm font-medium">{{ selectedTeamRun.startedAt ?? '-' }}</span>
                </div>
                <div>
                  <span class="text-muted-foreground text-sm">{{ t('teamRun.completedAt') }}:</span>
                  <span class="text-sm font-medium">{{ selectedTeamRun.completedAt ?? '-' }}</span>
                </div>
                <div>
                  <span class="text-muted-foreground text-sm">{{ t('teamRun.finalResult') }}:</span>
                  <span class="text-sm font-medium">{{ selectedTeamRun.finalResult ?? '-' }}</span>
                </div>
              </div>
            </YdCardContent>
          </YdCard>

          <!-- 成员列表 -->
          <YdCard>
            <YdCardHeader>
              <YdCardTitle class="text-base font-medium">
                {{ t('teamRun.sectionMembers', { count: selectedTeamRun.members?.length ?? 0 }) }}
              </YdCardTitle>
            </YdCardHeader>
            <YdCardContent>
              <div v-if="selectedTeamRun.members && selectedTeamRun.members.length > 0">
                <div
                  v-for="member in selectedTeamRun.members"
                  :key="member.memberId"
                  class="border-border mb-2 rounded border p-3"
                >
                  <div class="grid grid-cols-3 gap-2">
                    <div>
                      <span class="text-muted-foreground text-sm">Agent:</span>
                      <span class="text-sm font-medium"
                        >{{ member.agentCode }} ({{ member.agentName }})</span
                      >
                    </div>
                    <div>
                      <span class="text-muted-foreground text-sm">{{ t('teamRun.role') }}:</span>
                      <span class="text-sm font-medium">{{ member.role ?? '-' }}</span>
                    </div>
                    <div>
                      <span class="text-muted-foreground text-sm">{{ t('teamRun.order') }}:</span>
                      <span class="text-sm font-medium">{{ member.executionOrder }}</span>
                    </div>
                    <div>
                      <span class="text-muted-foreground text-sm">{{ t('common.status') }}:</span>
                      <YdBadge
                        :variant="
                          getStatusTagType(member.status ?? '') as
                            'default' | 'destructive' | 'outline' | 'secondary'
                        "
                        class="text-xs"
                      >
                        {{ member.status }}
                      </YdBadge>
                    </div>
                    <div>
                      <span class="text-muted-foreground text-sm">{{ t('teamRun.startedAt') }}:</span>
                      <span class="text-sm font-medium">{{ member.startedAt ?? '-' }}</span>
                    </div>
                    <div>
                      <span class="text-muted-foreground text-sm">{{ t('teamRun.completedAt') }}:</span>
                      <span class="text-sm font-medium">{{ member.completedAt ?? '-' }}</span>
                    </div>
                    <div v-if="member.errorMessage" class="col-span-3">
                      <span class="text-destructive text-sm">
                        {{ t('teamRun.errorLabel') }}: {{ member.errorMessage }}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <YdEmptyState v-else :description="t('teamRun.noMembers')" />
            </YdCardContent>
          </YdCard>
        </div>
        <YdDialogFooter>
          <YdButton variant="outline" @click="teamRunDetailVisible = false">
            {{ t('common.cancel') }}
          </YdButton>
        </YdDialogFooter>
      </YdDialogContent>
    </YdDialog>
  </Page>
</template>
