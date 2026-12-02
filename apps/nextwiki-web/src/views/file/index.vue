<!--
 * 文件节点（列表页）
 *
 * @path apps\nextwiki-web\src\views\file\index.vue
 * @author ydsz-team
 * @since 1.0.0
-->
<script lang="ts" setup>
/**
 * 文件节点（列表页）
 * <p>文件节点的浏览页，支持目录/文件两种类型，数据来自后端契约 API（apps/nextwiki-web/src/api/file.ts）。
 * <p>支持上传、下载、预览、重命名、移动、复制、删除，新建文件夹使用 file-form.vue 提交 createFolder。
 *
 * @author ydsz-team
 * @since 1.0.0
 */
import type { VxeGridProps } from '@ydsz/plugins/vxe-table';
import { Page, useYdModal } from '@ydsz/common-ui';
import {
  YdButton,
  YdInput,
  YdBadge,
  YdDialog,
  YdDialogContent,
  YdDialogFooter,
  YdDialogHeader,
  YdDialogTitle,
  YdSheet,
  YdSheetContent,
} from '@ydsz-core/ydsz-ui';
import { h, reactive, ref } from 'vue';
import { createLogger } from '@ydsz-core/shared/utils';
import { useI18n } from 'vue-i18n';
import { showToast } from '@ydsz/notification';
import { YdConfirm } from '@ydsz-core/popup-ui';
import { useYDSZVxeGrid } from '#/adapter/vxe-table';
const logger = createLogger('nextwiki-file');
const { t } = useI18n();
import { copy, deleteApi, listFiles, move, rename } from '#/api/file';
import { download } from '#/api/download';
import type { FileNodeVO } from '#/api/models';
import FileForm from './file-form.vue';
import FileUpload from './file-upload.vue';
import FilePreview from './file-preview.vue';
import FileVersionHistory from './components/file-version-history.vue';
import WopiEditor from './components/wopi-editor.vue';
import BatchImportDialog from './components/batch-import-dialog.vue';

defineOptions({ name: 'FileManagement' });

/** 文件大小格式化（字节 → 可读单位） */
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

const gridOptions: VxeGridProps<FileNodeVO> = {
  columns: [
    { type: 'seq', width: 50, title: t('seq') },
    { field: 'name', title: t('name'), minWidth: 240 },
    {
      field: 'nodeType',
      title: t('type'),
      width: 90,
      slots: {
        default: ({ row }) =>
          h(YdBadge, { variant: row.nodeType === 'FOLDER' ? 'warning' : 'default' }, () =>
            row.nodeType === 'FOLDER' ? t('nodeTypeDirectory') : t('nodeTypeFile'),
          ),
      },
    },
    {
      field: 'size',
      title: t('fileSizeColumn'),
      width: 110,
      slots: { default: ({ row }) => h('span', {}, formatSize(row.size)) },
    },
    { field: 'path', title: t('path'), minWidth: 200 },
    { field: 'createdBy', title: t('createdBy'), width: 110 },
    { field: 'createdAt', title: t('createdAt'), width: 170 },
    {
      field: 'action',
      title: t('operation'),
      width: 320,
      fixed: 'right',
      slots: {
        default: ({ row }) =>
          h('div', { class: 'flex gap-1' }, [
            h(
              YdButton,
              {
                size: 'sm',
                variant: 'link',
                onClick: () => handlePreview(row),
                disabled: row.nodeType === 'FOLDER',
              },
              () => t('preview'),
            ),
            h(
              YdButton,
              {
                size: 'sm',
                variant: 'link',
                onClick: () => handleDownload(row),
                disabled: row.nodeType === 'FOLDER',
              },
              () => t('download'),
            ),
            h(
              YdButton,
              {
                size: 'sm',
                variant: 'link',
                onClick: () => handleOnlineEdit(row),
                disabled: row.nodeType === 'FOLDER',
              },
              () => t('edit'),
            ),
            h(
              YdButton,
              {
                size: 'sm',
                variant: 'link',
                onClick: () => handleVersionHistory(row),
                disabled: row.nodeType === 'FOLDER',
              },
              () => t('version'),
            ),
            h(
              YdButton,
              { size: 'sm', variant: 'link', onClick: () => handleRename(row) },
              () => t('rename'),
            ),
            h(
              YdButton,
              { size: 'sm', variant: 'link', onClick: () => handleMove(row) },
              () => t('move'),
            ),
            h(
              YdButton,
              { size: 'sm', variant: 'link', onClick: () => handleCopy(row) },
              () => t('copy'),
            ),
            h(
              YdButton,
              { size: 'sm', variant: 'link', onClick: () => handleDelete(row) },
              () => t('delete'),
            ),
          ]),
      },
    },
  ],
  height: 'auto',
  pagerConfig: { pageSize: 20, pageSizes: [10, 20, 50, 100] },
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        const res = await listFiles({
          page: page.currentPage,
          pageSize: page.pageSize,
          ...formValues,
        });
        return { items: res.data ?? [], total: res.total ?? 0 };
      },
    },
  },
  toolbarConfig: { custom: true, refresh: { code: 'query' }, zoom: true },
  formConfig: {
    enabled: true,
    items: [
      {
        field: 'name',
        title: t('name'),
        itemRender: { name: 'YdInput', props: { placeholder: t('searchNamePlaceholder') } },
      },
    ],
  },
};
const [Grid, gridApi] = useYDSZVxeGrid({ gridOptions });
const [FileFormModal, fileFormApi] = useYdModal({ connectedComponent: FileForm });
const [FileUploadModal, fileUploadApi] = useYdModal({ connectedComponent: FileUpload });

/** 版本历史弹窗引用 */
const fileVersionHistoryRef = ref<InstanceType<typeof FileVersionHistory> | null>(null);
const wopiEditorRef = ref<InstanceType<typeof WopiEditor> | null>(null);

/** 当前操作的文件节点 */
const currentNode = ref<FileNodeVO | null>(null);

/** 打开版本历史 */
function handleVersionHistory(row: FileNodeVO): void {
  currentNode.value = row;
  fileVersionHistoryRef.value?.open();
}

/** 打开在线编辑器 */
function handleOnlineEdit(row: FileNodeVO): void {
  currentNode.value = row;
  wopiEditorRef.value?.open();
}

/** 预览抽屉状态 */
const previewVisible = ref(false);
const previewFileNode = ref<FileNodeVO | null>(null);

function handleAdd() {
  fileFormApi.open();
}

function handleUpload() {
  fileUploadApi.open();
}

/** 预览文件 */
function handlePreview(row: FileNodeVO) {
  if (row.nodeType === 'FOLDER') return;
  previewFileNode.value = row;
  previewVisible.value = true;
}

/** 下载文件 */
async function handleDownload(row: FileNodeVO) {
  if (row.nodeType === 'FOLDER' || !row.id) return;
  try {
    await download({ nodeId: row.id }, {});
    showToast.success(t('downloadStarted'));
  } catch (error) {
    logger.warn('下载文件失败: {}', error); /* 用户提示由请求拦截器统一处理 */
  }
}

/** 重命名弹窗状态 */
const renameVisible = ref(false);
const renameForm = reactive({ nodeId: '', name: '' });
function handleRename(row: FileNodeVO) {
  renameForm.nodeId = row.id ?? '';
  renameForm.name = row.name ?? '';
  renameVisible.value = true;
}
async function confirmRename() {
  if (!renameForm.name) {
    showToast.warning(t('renameNameRequired'));
    return;
  }
  try {
    await rename({ nodeId: renameForm.nodeId }, { name: renameForm.name });
    showToast.success(t('renameSuccess'));
    renameVisible.value = false;
    gridApi.query();
  } catch (error) {
    logger.warn('重命名文件失败: {}', error); /* 用户提示由请求拦截器统一处理 */
  }
}

/** 移动弹窗状态（简化：输入目标父目录 ID） */
const moveVisible = ref(false);
const moveForm = reactive({ nodeId: '', parentId: '' });
function handleMove(row: FileNodeVO) {
  moveForm.nodeId = row.id ?? '';
  moveForm.parentId = row.parentId ?? '';
  moveVisible.value = true;
}
async function confirmMove() {
  try {
    await move({ nodeId: moveForm.nodeId }, { parentId: moveForm.parentId });
    showToast.success(t('moveSuccess'));
    moveVisible.value = false;
    gridApi.query();
  } catch (error) {
    logger.warn('移动文件失败: {}', error); /* 用户提示由请求拦截器统一处理 */
  }
}

async function handleCopy(row: FileNodeVO) {
  if (!row.id) return;
  try {
    await YdConfirm(t('confirmCopy', [row.name]), t('copy'), { type: 'warning' });
    await copy({ nodeId: row.id }, {});
    showToast.success(t('copySuccess'));
    gridApi.query();
  } catch (error) {
    logger.warn('复制文件失败: {}', error); /* 用户提示由请求拦截器统一处理 */
  }
}

async function handleDelete(row: FileNodeVO) {
  if (!row.id) return;
  try {
    await YdConfirm(t('confirmDeleteFile', [row.name]), t('deleteConf'), { type: 'warning' });
    await deleteApi({ nodeId: row.id });
    showToast.success(t('deleteSuccess'));
    gridApi.query();
  } catch (error) {
    logger.warn('删除文件失败: {}', error); /* 用户提示由请求拦截器统一处理 */
  }
}

/** 批量导入弹窗可见性 */
const batchImportVisible = ref(false);
const batchImportRef = ref<InstanceType<typeof BatchImportDialog> | null>(null);

/** 打开批量导入弹窗 */
function handleBatchImport(): void {
  batchImportVisible.value = true;
}

/** 批量导入成功回调 */
function handleBatchImportSuccess(): void {
  gridApi.query();
}
</script>
<template>
  <Page auto-content-height>
    <Grid :table-title="t('fileManagement')">
      <template #toolbar-tools>
        <YdButton @click="handleUpload">{{ t('uploadFile') }}</YdButton>
        <YdButton variant="secondary" @click="handleBatchImport">
          {{ t('batchImport.title') }}
        </YdButton>
        <YdButton @click="handleAdd">{{ t('newFolder') }}</YdButton>
      </template>
    </Grid>
    <FileFormModal @success="gridApi.query()" />
    <FileUploadModal @success="gridApi.query()" />
    <YdDialog v-model:open="renameVisible">
      <YdDialogContent class="sm:max-w-[420px]">
        <YdDialogHeader>
          <YdDialogTitle>{{ t('renameTitle') }}</YdDialogTitle>
        </YdDialogHeader>
        <div class="py-4">
          <YdInput v-model="renameForm.name" :placeholder="t('renamePlaceholder')" />
        </div>
        <YdDialogFooter>
          <YdButton variant="outline" @click="renameVisible = false">
            {{ t('cancel') }}
          </YdButton>
          <YdButton @click="confirmRename">{{ t('confirm') }}</YdButton>
        </YdDialogFooter>
      </YdDialogContent>
    </YdDialog>
    <YdDialog v-model:open="moveVisible">
      <YdDialogContent class="sm:max-w-[420px]">
        <YdDialogHeader>
          <YdDialogTitle>{{ t('moveTitle') }}</YdDialogTitle>
        </YdDialogHeader>
        <div class="py-4">
          <YdInput v-model="moveForm.parentId" :placeholder="t('movePlaceholder')" />
        </div>
        <YdDialogFooter>
          <YdButton variant="outline" @click="moveVisible = false">
            {{ t('cancel') }}
          </YdButton>
          <YdButton @click="confirmMove">{{ t('confirm') }}</YdButton>
        </YdDialogFooter>
      </YdDialogContent>
    </YdDialog>
    <YdSheet v-model:open="previewVisible">
      <YdSheetContent side="right" class="w-[800px]">
        <FilePreview :file-node="previewFileNode" @close="previewVisible = false" />
      </YdSheetContent>
    </YdSheet>
    <FileVersionHistory ref="fileVersionHistoryRef" :file-node="currentNode" />
    <WopiEditor ref="wopiEditorRef" :file-node="currentNode" />
    <BatchImportDialog
      ref="batchImportRef"
      v-model="batchImportVisible"
      @success="handleBatchImportSuccess"
    />
  </Page>
</template>
