<!--
 * WebHook 订阅配置面板
 *
 * <p>嵌入任务配置，提供 WebHook 事件订阅的增删改查与测试能力。
 *
 * @path apps\cronjob-web\src\views\job\components\webhook-config-panel.vue
 * @author ydsz-team
 * @since 1.0.0
-->
<script lang="ts" setup>
defineOptions({
  name: 'WebhookConfigPanel',
});
/**
 * WebHook 配置面板
 * <p>消费后端契约 JobWebhookController（apps/cronjob-web/src/api/jobWebhook.ts）：
 * page()/create()/update()/deleteApi()/getById()/testWebhook()。
 *
 * @author ydsz-team
 * @since 1.0.0
 */
import {
  YdBadge,
  YdButton,
  YdDialog,
  YdDialogContent,
  YdDialogFooter,
  YdDialogHeader,
  YdDialogTitle,
  YdInput,
  YdRadioGroup,
  YdRadioGroupItem,
  YdSelectBase,
  YdSelectContentBase,
  YdSelectItemBase,
  YdSelectTriggerBase,
  YdSwitch,
  YdTextarea,
  YdTable,
  YdTableColumn,
  YdForm,
  YdFormItem,
} from '@ydsz-core/ydsz-ui';
import { computed, nextTick, onMounted, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';

import { showToast } from '@ydsz/notification';

import {
  create as createWebhook,
  deleteApi as deleteWebhook,
  getById as getWebhookById,
  page as listWebhooks,
  testWebhook,
  update as updateWebhook,
} from '#/api/jobWebhook';
import type { JobWebhookPostDTO, JobWebhookPutDTO, JobWebhookVO } from '#/api/models';

import { createLogger } from '@ydsz-core/shared/utils';

const logger = createLogger('cronjob-webhook-panel');

const { t } = useI18n();

/** 关联任务 ID */
const props = defineProps<{
  /** 关联的任务 ID（空=全局订阅） */
  jobId?: string;
}>();

/** 订阅列表 */
const webhookList = ref<JobWebhookVO[]>([]);
const loading = ref(false);

/** 弹窗可见性 */
const dialogVisible = ref(false);
const editingId = ref<string | undefined>(undefined);
const formRef = ref<InstanceType<typeof YdForm> | null>(null);

/** 表单数据 */
const formData = ref<JobWebhookPostDTO & { id?: string }>({
  name: '',
  eventType: 'TASK_FAILED',
  jobKey: '',
  jobGroup: '',
  callbackUrl: '',
  httpMethod: 'POST',
  headers: '',
  secret: '',
  webhookStatus: 'ACTIVE',
});

/** 事件类型选项（文案走 i18n） */
const eventTypeOptions = computed(() => [
  { label: t('webhook.eventType.TASK_STARTED'), value: 'TASK_STARTED' },
  { label: t('webhook.eventType.TASK_SUCCESS'), value: 'TASK_SUCCESS' },
  { label: t('webhook.eventType.TASK_FAILED'), value: 'TASK_FAILED' },
  { label: t('webhook.eventType.TASK_TIMEOUT'), value: 'TASK_TIMEOUT' },
  { label: t('webhook.eventType.DAG_COMPLETED'), value: 'DAG_COMPLETED' },
]);

/** 表单校验规则 */
const formRules = computed(() => ({
  name: [{ required: true, message: t('webhook.rule.nameRequired'), trigger: 'blur' }],
  eventType: [{ required: true, message: t('webhook.rule.eventTypeRequired'), trigger: 'change' }],
  callbackUrl: [
    { required: true, message: t('webhook.rule.urlRequired'), trigger: 'blur' },
    { type: 'url' as const, message: t('webhook.rule.urlInvalid'), trigger: 'blur' },
  ],
  httpMethod: [{ required: true, message: t('webhook.rule.methodRequired'), trigger: 'change' }],
}));

/** 加载订阅列表 */
async function loadList(): Promise<void> {
  loading.value = true;
  try {
    const res = await listWebhooks({});
    webhookList.value = res.data ?? [];
  } catch (e) {
    logger.warn(t('webhook.log.loadFailed'), e);
  } finally {
    loading.value = false;
  }
}

/** 新增订阅 */
function handleCreate(): void {
  editingId.value = undefined;
  formData.value = {
    name: '',
    eventType: 'TASK_FAILED',
    jobKey: '',
    jobGroup: '',
    callbackUrl: '',
    httpMethod: 'POST',
    headers: '',
    secret: '',
    webhookStatus: 'ACTIVE',
  };
  dialogVisible.value = true;
  nextTick(() => formRef.value?.clearValidate());
}

/** 编辑订阅 */
async function handleEdit(row: JobWebhookVO): Promise<void> {
  if (!row.id) {
    return;
  }
  const detail = await getWebhookById(row.id);
  const data = detail.data ?? detail;
  formData.value = {
    id: data.id,
    name: data.name ?? '',
    eventType: data.eventType ?? 'TASK_FAILED',
    jobKey: data.jobKey ?? '',
    jobGroup: data.jobGroup ?? '',
    callbackUrl: data.callbackUrl ?? '',
    httpMethod: data.httpMethod ?? 'POST',
    headers: data.headers ?? '',
    secret: data.secret ?? '',
    webhookStatus: data.webhookStatus ?? 'ACTIVE',
  };
  editingId.value = data.id;
  dialogVisible.value = true;
}

/** 提交表单 */
async function handleSubmit(): Promise<void> {
  const valid = await formRef.value?.validate().catch(() => false);
  if (!valid) {
    return;
  }
  const payload = { ...formData.value };
  if (editingId.value) {
    const putData: JobWebhookPutDTO = { ...payload, id: editingId.value };
    await updateWebhook(putData);
    showToast.success(t('webhook.updateSuccess'));
  } else {
    const postData: JobWebhookPostDTO = { ...payload };
    await createWebhook(postData);
    showToast.success(t('webhook.createSuccess'));
  }
  dialogVisible.value = false;
  loadList();
}

/** 删除订阅 */
async function handleDelete(row: JobWebhookVO): Promise<void> {
  if (!row.id) {
    return;
  }
  await deleteWebhook(row.id);
  showToast.success(t('webhook.deleteSuccess'));
  loadList();
}

/** 测试 Webhook */
async function handleTest(row: JobWebhookVO): Promise<void> {
  if (!row.id) {
    return;
  }
  await testWebhook(row.id);
  showToast.success(t('webhook.testSent'));
}

/** 状态变更 */
function formatStatus(status?: string): { type: 'success' | 'info'; label: string } {
  if (status === 'ACTIVE') {
    return { type: 'success', label: t('common.enable') };
  }
  return { type: 'info', label: t('common.disable') };
}

watch(() => props.jobId, loadList, { immediate: false });
onMounted(loadList);
</script>

<template>
  <div class="webhook-config-panel">
    <!-- 操作栏 -->
    <div class="mb-3 flex items-center justify-between">
      <span class="text-sm font-medium">{{ t('webhook.title') }}</span>
      <YdButton size="sm" @click="handleCreate">
        {{ t('webhook.add') }}
      </YdButton>
    </div>

    <!-- 订阅列表 -->
    <YdTable :data="webhookList" :loading="loading" border stripe size="small">
      <YdTableColumn prop="name" :label="t('webhook.name')" min-width="140" />
      <YdTableColumn prop="eventType" :label="t('webhook.eventTypeLabel')" width="120">
        <template #default="{ row }">
          <YdBadge variant="outline">{{ row.eventType }}</YdBadge>
        </template>
      </YdTableColumn>
      <YdTableColumn
        prop="callbackUrl"
        :label="t('webhook.callbackUrl')"
        min-width="200"
        show-overflow-tooltip
      />
      <YdTableColumn prop="httpMethod" :label="t('webhook.method')" width="80" />
      <YdTableColumn prop="webhookStatus" :label="t('common.status')" width="90">
        <template #default="{ row }">
          <YdBadge
            :variant="formatStatus(row.webhookStatus).type === 'success' ? 'default' : 'secondary'"
            size="sm"
          >
            {{ formatStatus(row.webhookStatus).label }}
          </YdBadge>
        </template>
      </YdTableColumn>
      <YdTableColumn :label="t('common.actions')" width="160" fixed="right">
        <template #default="{ row }">
          <YdButton size="sm" variant="link" @click="handleTest(row)">
            {{ t('webhook.test') }}
          </YdButton>
          <YdButton size="sm" variant="link" @click="handleEdit(row)">
            {{ t('common.edit') }}
          </YdButton>
          <YdButton size="sm" variant="link" @click="handleDelete(row)">
            {{ t('common.delete') }}
          </YdButton>
        </template>
      </YdTableColumn>
    </YdTable>

    <!-- 编辑弹窗 -->
    <YdDialog v-model:open="dialogVisible">
      <YdDialogContent class="sm:max-w-[560px]">
        <YdDialogHeader>
          <YdDialogTitle>
            {{ editingId ? t('webhook.edit') : t('webhook.add') }}
          </YdDialogTitle>
        </YdDialogHeader>
        <YdForm ref="formRef" :model="formData" :rules="formRules" label-width="100px">
          <YdFormItem :label="t('webhook.name')" prop="name">
            <YdInput
              v-model="formData.name"
              :placeholder="t('webhook.namePlaceholder')"
            />
          </YdFormItem>
          <YdFormItem :label="t('webhook.eventTypeLabel')" prop="eventType">
            <YdSelectBase v-model="formData.eventType">
              <YdSelectTriggerBase :placeholder="t('webhook.eventTypePlaceholder')" />
              <YdSelectContentBase>
                <YdSelectItemBase
                  v-for="item in eventTypeOptions"
                  :key="item.value"
                  :value="item.value"
                >
                  {{ item.label }}
                </YdSelectItemBase>
              </YdSelectContentBase>
            </YdSelectBase>
          </YdFormItem>
          <YdFormItem :label="t('webhook.callbackUrl')" prop="callbackUrl">
            <YdInput v-model="formData.callbackUrl" placeholder="https://example.com/webhook" />
          </YdFormItem>
          <YdFormItem :label="t('webhook.httpMethod')" prop="httpMethod">
            <YdRadioGroup v-model="formData.httpMethod">
              <div class="flex items-center gap-5">
                <div class="flex items-center gap-2">
                  <YdRadioGroupItem id="method-post" value="POST" />
                  <label for="method-post" class="cursor-pointer text-sm">POST</label>
                </div>
                <div class="flex items-center gap-2">
                  <YdRadioGroupItem id="method-put" value="PUT" />
                  <label for="method-put" class="cursor-pointer text-sm">PUT</label>
                </div>
              </div>
            </YdRadioGroup>
          </YdFormItem>
          <YdFormItem :label="t('webhook.headers')">
            <YdTextarea
              v-model="formData.headers"
              :placeholder="t('webhook.headersPlaceholder')"
              :rows="2"
            />
          </YdFormItem>
          <YdFormItem :label="t('webhook.secret')">
            <YdInput
              v-model="formData.secret"
              :placeholder="t('webhook.secretPlaceholder')"
              type="password"
            />
          </YdFormItem>
          <YdFormItem :label="t('common.status')" prop="webhookStatus">
            <YdSwitch
              :checked="formData.webhookStatus === 'ACTIVE'"
              @update:checked="formData.webhookStatus = $event ? 'ACTIVE' : 'INACTIVE'"
            />
          </YdFormItem>
        </YdForm>
        <YdDialogFooter>
          <YdButton variant="outline" @click="dialogVisible = false">
            {{ t('common.cancel') }}
          </YdButton>
          <YdButton @click="handleSubmit">{{ t('common.confirm') }}</YdButton>
        </YdDialogFooter>
      </YdDialogContent>
    </YdDialog>
  </div>
</template>
