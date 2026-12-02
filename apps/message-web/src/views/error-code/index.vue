<!--
 * 错误码字典（只读）
 *
 * <p>数据来源：{@code GET /message/error-codes}（listAllErrorCodes），
 * 返回全局错误码注册表条目（code / messageKey / httpStatus / module）。
 * 后端已不再提供错误码的增删改查端点（错误码由 ExceptionCode 枚举定义，
 * 经 gen-error-codes 单向同步至前端），因此本页面为只读字典。
 *
 * @path apps/message-web/src/views/error-code/index.vue
 * @author ydsz-team
 * @since 1.0.0
-->
<script lang="ts" setup>
/**
 * 错误码字典（只读）
 * <p>按关键词 / 模块过滤，展示后端错误码注册表的当前快照。
 *
 * @author ydsz-team
 * @since 1.0.0
 */
import { computed, onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';

import { Page } from '@ydsz/common-ui';
import {
  YdBadge,
  YdCard,
  YdEmptyState,
  YdInput,
  YdSelect,
  YdSelectItem,
  YdTable,
  YdTableColumn,
} from '@ydsz-core/ydsz-ui';

import { listAllErrorCodes } from '#/api/messageErrorCodes';
import type { ErrorCodeVO } from '#/api/models';

const { t } = useI18n();

defineOptions({ name: 'ErrorCodeManagement' });

/** 全量错误码（一次性拉取，前端过滤） */
const allRows = ref<ErrorCodeVO[]>([]);

/** 加载状态 */
const loading = ref(false);

/** 加载失败标记 */
const loadFailed = ref(false);

/** 搜索关键词 */
const keyword = ref('');

/** 模块过滤 */
const moduleFilter = ref('all');

/** 模块选项（从数据中去重） */
const moduleOptions = computed(() => {
  const modules = new Set(allRows.value.map((row) => row.module).filter(Boolean));
  return [
    { label: t('errorCode.allModules'), value: 'all' },
    ...Array.from(modules)
      .sort()
      .map((m) => ({ label: m, value: m })),
  ];
});

/** 过滤后的行 */
const filteredRows = computed(() => {
  const kw = keyword.value.trim().toLowerCase();
  return allRows.value.filter((row) => {
    if (moduleFilter.value !== 'all' && row.module !== moduleFilter.value) return false;
    if (!kw) return true;
    return [row.code, row.messageKey, row.module, row.moduleDescription]
      .filter(Boolean)
      .some((field) => String(field).toLowerCase().includes(kw));
  });
});

/** 拉取错误码字典 */
async function load() {
  loading.value = true;
  loadFailed.value = false;
  try {
    allRows.value = (await listAllErrorCodes()) ?? [];
  } catch {
    loadFailed.value = true;
    allRows.value = [];
  } finally {
    loading.value = false;
  }
}

onMounted(load);
</script>

<template>
  <Page auto-content-height>
    <div class="space-y-4 p-5">
      <!-- 过滤区 -->
      <YdCard shadow="never">
        <div class="flex flex-wrap items-center gap-5">
          <YdInput
            v-model="keyword"
            :placeholder="t('errorCode.searchPlaceholder')"
            class="w-[260px]"
          />
          <YdSelect
            v-model="moduleFilter"
            :placeholder="t('errorCode.selectModule')"
            style="width: 180px"
          >
            <YdSelectItem
              v-for="opt in moduleOptions"
              :key="opt.value"
              :label="opt.label"
              :value="opt.value"
            />
          </YdSelect>
          <div class="ml-auto text-sm text-gray-400">
            {{ t('errorCode.countSummary', { filtered: filteredRows.length, total: allRows.length }) }}
          </div>
        </div>
      </YdCard>

      <!-- 字典表格 -->
      <YdCard shadow="never">
        <YdTable :data="filteredRows" stripe :loading="loading" style="width: 100%">
          <YdTableColumn prop="code" :label="t('errorCode.colCode')" width="120">
            <template #default="{ row }">
              <span class="font-mono text-sm">{{ row.code }}</span>
            </template>
          </YdTableColumn>
          <YdTableColumn prop="module" :label="t('errorCode.colModule')" width="140">
            <template #default="{ row }">
              <YdBadge variant="secondary">{{ row.module }}</YdBadge>
            </template>
          </YdTableColumn>
          <YdTableColumn
            prop="moduleDescription"
            :label="t('errorCode.colModuleDescription')"
            width="140"
          />
          <YdTableColumn prop="messageKey" :label="t('errorCode.colMessageKey')" min-width="260" />
          <YdTableColumn prop="httpStatus" :label="t('errorCode.colHttpStatus')" width="100" />
        </YdTable>
        <YdEmptyState
          v-if="!loading && filteredRows.length === 0"
          :description="loadFailed ? t('errorCode.loadFailed') : t('errorCode.noMatch')"
        />
      </YdCard>
    </div>
  </Page>
</template>
