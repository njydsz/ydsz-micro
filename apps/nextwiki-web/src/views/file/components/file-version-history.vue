<!--
 * 文件版本历史组件
 *
 * <p>展示文件的历史版本列表，支持版本对比、回滚、下载历史版本。
 *
 * @path apps/nextwiki-web/src/views/file/components/file-version-history.vue
 * @author ydsz-team
 * @since 1.0.0
-->
<script lang="ts" setup>
defineOptions({
  name: 'FileVersionHistory',
});
/**
 * 文件版本历史
 * <p>展示文件的历史版本列表，支持预览、下载、回滚到指定版本。
 *
 * @author ydsz-team
 * @since 1.0.0
 */
import { useYdModal } from '@ydsz/common-ui';
import { YdDialog, YdTable, YdTableColumn, YdButton, YdBadge } from '@ydsz-core/ydsz-ui';
import { onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { showToast } from '@ydsz/notification';
import { YdConfirm } from '@ydsz-core/popup-ui';
import { download } from '#/api/download';
import type { FileNodeVO } from '#/api/models';

interface Props {
  fileNode?: FileNodeVO | null;
}

const props = withDefaults(defineProps<Props>(), {
  fileNode: null,
});

const { t } = useI18n();

const emit = defineEmits<{
  success: [];
  close: [];
}>();

const [Modal, modalApi] = useYdModal({
  onOpenChange: (isOpen: boolean) => {
    if (isOpen) {
      loadVersions();
    }
  },
});

/** 版本列表 */
interface FileVersionVO {
  id: string;
  version: number;
  size: number;
  createdBy: string;
  createdAt: string;
  remark: string;
  isCurrent: boolean;
}

const versions = ref<FileVersionVO[]>([]);
const loading = ref(false);
const comparing = ref(false);
const diffContent = ref('');

/** 模拟版本数据 */
function getMockVersions(): FileVersionVO[] {
  return [
    {
      id: 'v3',
      version: 3,
      size: props.fileNode?.size ?? 0,
      createdBy: 'admin',
      createdAt: '2024-01-15 14:30:00',
      remark: '最终版本',
      isCurrent: true,
    },
    {
      id: 'v2',
      version: 2,
      size: (props.fileNode?.size ?? 0) - 1024,
      createdBy: 'admin',
      createdAt: '2024-01-14 10:00:00',
      remark: '修改部分内容',
      isCurrent: false,
    },
    {
      id: 'v1',
      version: 1,
      size: (props.fileNode?.size ?? 0) - 2048,
      createdBy: 'admin',
      createdAt: '2024-01-13 09:00:00',
      remark: '初始版本',
      isCurrent: false,
    },
  ];
}

/** 加载版本列表 */
async function loadVersions(): Promise<void> {
  loading.value = true;
  try {
    // TODO: 调用后端 API 获取版本列表
    versions.value = getMockVersions();
  } catch {
    versions.value = [];
  } finally {
    loading.value = false;
  }
}

/** 格式化文件大小 */
function formatSize(size?: number): string {
  if (size === undefined || size < 0) return '-';
  if (size < 1024) return `${size} B`;
  const units = ['KB', 'MB', 'GB', 'TB'];
  let value = size;
  let unit = 'KB';
  for (const u of units) {
    value /= 1024;
    unit = u;
    if (value < 1024) break;
  }
  return `${value.toFixed(1)} ${unit}`;
}

/** 预览历史版本 */
function handlePreview(version: FileVersionVO): void {
  showToast.info(t('fileVersion.previewToast', { version: version.version }));
}

/** 下载历史版本 */
async function handleDownloadVersion(version: FileVersionVO): Promise<void> {
  if (!props.fileNode?.id) return;
  try {
    await download({ nodeId: props.fileNode.id }, { version: version.version });
    showToast.success(t('fileVersion.downloadStarted'));
  } catch {
    // 错误提示由请求拦截器统一处理
  }
}

/** 回滚到指定版本 */
async function handleRollback(version: FileVersionVO): Promise<void> {
  // 步骤1：确认弹窗（用户取消直接返回）
  try {
    await YdConfirm(
      t('fileVersion.rollbackConfirm', { version: version.version }),
      t('fileVersion.rollbackTitle'),
      { type: 'warning' },
    );
  } catch {
    return; // 用户主动取消回滚操作
  }
  // 步骤2：执行回滚操作
  try {
    // TODO: 调用后端 API 回滚版本
    showToast.success(t('fileVersion.rollbackSuccess', { version: version.version }));
    emit('success');
    modalApi.close();
  } catch {
    // 错误已由请求拦截器展示，无需重复处理
  }
}

/** 对比版本差异 */
function handleCompare(): void {
  comparing.value = true;
  diffContent.value = `版本对比功能开发中...\n\n当前版本：v3\n对比版本：v2\n\n变更内容：\n- 新增：第 10-20 行内容\n- 修改：第 35 行文字\n- 删除：第 50-55 行内容`;
}

onMounted(() => {
  loadVersions();
});
</script>

<template>
  <Modal :title="t('fileVersion.title', { name: props.fileNode?.name ?? '' })" width="900px">
    <div v-loading="loading">
      <div class="mb-3 flex justify-between">
        <span class="text-sm text-gray-500">
          {{ t('fileVersion.totalCount', { count: versions.length }) }}
        </span>
        <div class="flex gap-2">
          <YdButton size="small" @click="handleCompare">{{ t('fileVersion.compare') }}</YdButton>
          <YdButton size="small" @click="loadVersions">{{ t('fileVersion.refresh') }}</YdButton>
        </div>
      </div>

      <YdTable :data="versions" border>
        <YdTableColumn type="index" :label="t('fileVersion.seq')" width="60" />
        <YdTableColumn :label="t('fileVersion.version')" width="80">
          <template #default="{ row }">
            <span class="font-medium">v{{ row.version }}</span>
            <YdBadge v-if="row.isCurrent" variant="default" class="ml-1">
              {{ t('fileVersion.current') }}
            </YdBadge>
          </template>
        </YdTableColumn>
        <YdTableColumn prop="size" :label="t('fileVersion.size')" width="100">
          <template #default="{ row }">{{ formatSize(row.size) }}</template>
        </YdTableColumn>
        <YdTableColumn prop="createdBy" :label="t('fileVersion.operator')" width="100" />
        <YdTableColumn prop="createdAt" :label="t('fileVersion.time')" width="170" />
        <YdTableColumn prop="remark" :label="t('fileVersion.remark')" min-width="120" />
        <YdTableColumn :label="t('fileVersion.operation')" width="200" fixed="right">
          <template #default="{ row }">
            <YdButton size="sm" variant="link" @click="handlePreview(row)">
              {{ t('fileVersion.preview') }}
            </YdButton>
            <YdButton size="sm" variant="link" @click="handleDownloadVersion(row)">
              {{ t('fileVersion.download') }}
            </YdButton>
            <YdButton v-if="!row.isCurrent" size="sm" variant="link" @click="handleRollback(row)">
              {{ t('fileVersion.rollback') }}
            </YdButton>
          </template>
        </YdTableColumn>
      </YdTable>

      <!-- 版本对比结果 -->
      <YdDialog v-model="comparing" :title="t('fileVersion.compare')" width="700px">
        <pre
          class="max-h-96 overflow-auto whitespace-pre-wrap rounded border bg-gray-50 p-3 text-xs"
          >{{ diffContent }}</pre>
        <template #footer>
          <YdButton variant="outline" @click="comparing = false">
            {{ t('fileVersion.close') }}
          </YdButton>
        </template>
      </YdDialog>
    </div>
  </Modal>
</template>
