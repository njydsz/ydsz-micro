<!--
 * 登录日志（只读列表）
 *
 * <p>展示用户登录历史：登录时间、IP 地址、设备/浏览器、登录状态（成功/失败）。
 * <p>数据来源：后端登录日志接口（/api/userinfo/login-log/page）。
 * <p>与"在线用户"互补：在线用户看当前会话，登录日志看历史记录。
 *
 * @path apps/userinfo-web/src/views/system/logindex.vue
 * @author ydsz-team
 * @since 26.09.13
-->
<script lang="ts" setup>
/**
 * 登录日志（只读列表）
 * <p>展示历史登录记录，支持按用户名、IP、状态、时间范围筛选和分页。
 *
 * @author ydsz-team
 * @since 26.09.13
 */
import type { VxeGridProps } from '@ydsz/plugins/vxe-table';
import { Page } from '@ydsz/common-ui';
import {
  YdBadge,
  YdButton,
  YdDatePicker,
  YdInput,
  YdSelectBase,
  YdSelectContentBase,
  YdSelectItemBase,
  YdSelectTriggerBase,
  YdSelectValueBase,
} from '@ydsz-core/ydsz-ui';
import { h, onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';

import { createLogger } from '@ydsz-core/shared/utils';
import { showToast } from '@ydsz/notification';
import { page } from '#/api/loginLog';
import type { UserLoginHistoryVO } from '#/api/models';

import { useYDSZVxeGrid } from '#/adapter/vxe-table';

defineOptions({ name: 'LoginLogManagement' });

/**
 * 登录日志分页过滤参数。
 *
 * <p>后端契约未单独导出该查询 DTO，这里按契约字段本地声明，与生成件解耦。
 */
type LoginLogPageQuery = {
  serialVersionUID?: number;
  username?: string;
  loginIp?: string;
  status?: string;
  startTime?: string;
  endTime?: string;
};

/** 模块级日志器 */
const logger = createLogger('userinfo-login-log');

const { t } = useI18n();

const searchKeyword = ref('');
const statusFilter = ref<string>('all');
const startTime = ref<string>('');
const endTime = ref<string>('');
const totalCount = ref<number>(0);
const pageNum = ref<number>(1);
const pageSize = ref<number>(20);
const isLoading = ref<boolean>(false);

/** 登录记录列表 */
const logList = ref<UserLoginHistoryVO[]>([]);

/** 状态标签类型映射 */
function statusTagType(status: string): 'success' | 'danger' {
  return status === 'SUCCESS' ? 'success' : 'danger';
}

/**
 * 创建 YdBadge VNode（用于列插槽）
 *
 * @param text - 标签文本
 * @param type - 标签类型
 * @returns VNode
 */
function hYdBadge(text: string, type: 'success' | 'danger' | 'warning' | 'info') {
  return h(
    YdBadge,
    {
      variant:
        type === 'success'
          ? 'default'
          : type === 'danger'
            ? 'destructive'
            : type === 'warning'
              ? 'outline'
              : 'secondary',
      class:
        type === 'success'
          ? 'bg-green-500 text-white hover:bg-green-600'
          : type === 'warning'
            ? 'border-yellow-500 text-yellow-600 dark:text-yellow-400'
            : 'text-xs',
    },
    () => text,
  );
}

/**
 * 加载登录日志数据。
 */
async function loadLogList(): Promise<void> {
  isLoading.value = true;
  try {
    // 本地 LoginLogPageQuery 不含分页字段（后端 DTO 继承 PageBase，未导出进 OpenAPI），
    // 按接口实际入参补上 pageNum/pageSize，否则永远只拿到第一页。
    const query: LoginLogPageQuery & { pageNum: number; pageSize: number } = {
      pageNum: pageNum.value,
      pageSize: pageSize.value,
      username: searchKeyword.value || undefined,
      status: statusFilter.value !== 'all' ? statusFilter.value : undefined,
      startTime: startTime.value || undefined,
      endTime: endTime.value || undefined,
    };
    const response = await page(query);
    logList.value = response.data ?? [];
    totalCount.value = response.total ?? 0;
    logger.debug('加载登录日志: total={}', totalCount.value);
  } catch (error) {
    logger.error('加载登录日志失败: {}', error);
    showToast.error(t('loginLog.loadFailed'));
  } finally {
    isLoading.value = false;
  }
}

/**
 * 应用筛选条件并重新查询。
 */
function applyFilter(): void {
  pageNum.value = 1;
  void loadLogList();
}

/**
 * 重置筛选条件。
 */
function resetFilter(): void {
  searchKeyword.value = '';
  statusFilter.value = 'all';
  startTime.value = '';
  endTime.value = '';
  pageNum.value = 1;
  void loadLogList();
}

/**
 * 分页变更处理。
 *
 * @param newPageNum 新页码
 */
function handlePageChange(newPageNum: number): void {
  pageNum.value = newPageNum;
  void loadLogList();
}

const gridOptions: VxeGridProps<UserLoginHistoryVO> = {
  columns: [
    { type: 'seq', width: 50, title: t('page.rowIndex') },
    { field: 'username', title: t('page.username'), width: 120 },
    {
      field: 'loginResult',
      title: t('page.status'),
      width: 100,
      slots: {
        default: ({ row }: { row: UserLoginHistoryVO }) =>
          hYdBadge(
            row.loginResult === 'SUCCESS' ? t('security.success') : t('security.fail'),
            statusTagType(row.loginResult),
          ),
      },
    },
    { field: 'loginIp', title: t('session.loginIp'), width: 140 },
    { field: 'location', title: t('device.location'), width: 100 },
    { field: 'browser', title: t('loginLog.browser'), width: 140 },
    { field: 'os', title: t('loginLog.os'), width: 120 },
    { field: 'userAgent', title: t('session.userAgent'), minWidth: 200 },
    {
      field: 'failReason',
      title: t('loginLog.failReason'),
      width: 160,
      formatter: ({ cellValue }: { cellValue?: string }) => cellValue || '-',
    },
    { field: 'createdAt', title: t('session.loginTime'), width: 170 },
  ],
  height: 'auto',
  toolbarConfig: {
    custom: true,
    refresh: { code: 'reload' },
    zoom: true,
  },
  pagerConfig: {
    total: totalCount.value,
    currentPage: pageNum.value,
    pageSize: pageSize.value,
    pageSizes: [10, 20, 50, 100],
  },
  proxyConfig: {
    ajax: {
      query: () => Promise.resolve({ total: totalCount.value, data: logList.value }),
    },
  },
};

const [Grid] = useYDSZVxeGrid({ gridOptions });

/** 初始化加载数据 */
onMounted(() => {
  void loadLogList();
});
</script>

<template>
  <Page auto-content-height>
    <!-- 筛选区 -->
    <div class="mb-3 flex flex-wrap items-center gap-3 px-4 pt-3">
      <YdInput
        v-model="searchKeyword"
        :placeholder="t('loginLog.searchPlaceholder')"
        :aria-label="t('loginLog.searchPlaceholder')"
        class="w-[200px]"
        @change="applyFilter"
      />
      <YdSelectBase v-model="statusFilter" @update:model-value="applyFilter">
        <YdSelectTriggerBase class="w-[120px]">
          <YdSelectValueBase :placeholder="t('page.status')" />
        </YdSelectTriggerBase>
        <YdSelectContentBase>
          <YdSelectItemBase value="all">{{ t('loginLog.allStatus') }}</YdSelectItemBase>
          <YdSelectItemBase value="SUCCESS">{{ t('security.success') }}</YdSelectItemBase>
          <YdSelectItemBase value="FAILED">{{ t('security.fail') }}</YdSelectItemBase>
        </YdSelectContentBase>
      </YdSelectBase>
      <YdDatePicker
        v-model="startTime"
        :placeholder="t('loginLog.startTime')"
        class="w-[180px]"
        @update:model-value="applyFilter"
      />
      <YdDatePicker
        v-model="endTime"
        :placeholder="t('loginLog.endTime')"
        class="w-[180px]"
        @update:model-value="applyFilter"
      />
      <YdButton variant="ghost" @click="resetFilter">{{ t('page.reset') }}</YdButton>
      <div class="ml-auto text-sm text-gray-400">
        {{ t('loginLog.totalRecords', { total: totalCount }) }}
        <span v-if="isLoading" class="ml-2 text-blue-500">{{ t('loginLog.loading') }}</span>
      </div>
    </div>

    <!-- 数据表格 -->
    <div class="px-4">
      <Grid />
    </div>
  </Page>
</template>
