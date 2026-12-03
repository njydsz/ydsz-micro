<script lang="ts" setup>
/**
 * ComponentPlayground —— ydsz-ui 通用组件游乐场（DX 工具页）。
 *
 * <p>能力：从包入口动态枚举全部 `Yd*` 组件 → 选择组件 → JSON 编辑 props →
 * 实时预览（含默认插槽文本注入与 props 解析错误提示）。动态 import 避免拖慢
 * 文档站首屏构建。
 *
 * @path apps\docs-site\.vitepress\theme\components\ComponentPlayground.vue
 * @author ydsz-team
 * @since 1.0.0
 */
import { computed, onMounted, ref } from 'vue';

defineOptions({ name: 'ComponentPlayground' });

interface ModuleState {
  names: string[];
  module: Record<string, unknown>;
}

const state = ref<ModuleState>({ names: [], module: {} });
const loading = ref(true);
const loadError = ref('');

const selected = ref('');
const propsText = ref('{ "variant": "primary", "size": "default" }');
const slotText = ref('');
const propsError = ref('');

onMounted(async () => {
  try {
    // 走 @ydsz-core/ydsz-ui/components 聚合子入口：仅 SFC 组件，
    // 避开主入口中 unplugin resolver（Node 专用）进入浏览器构建。
    const mod = (await import('@ydsz-core/ydsz-ui/components')) as Record<string, unknown>;
    state.value = {
      names: Object.keys(mod).filter((key) => key.startsWith('Yd')),
      module: mod,
    };
    selected.value = 'YdButton';
  } catch (error) {
    loadError.value = (error as Error).message;
  } finally {
    loading.value = false;
  }
});

const parsedProps = computed<Record<string, unknown>>(() => {
  try {
    propsError.value = '';
    return JSON.parse(propsText.value) as Record<string, unknown>;
  } catch (error) {
    propsError.value = `props JSON 解析失败：${(error as Error).message}`;
    return {};
  }
});

const activeComponent = computed(() => state.value.module[selected.value] ?? null);
</script>

<template>
  <div class="yds-playground">
    <p v-if="loading" class="yds-playground-hint">正在加载 @ydsz-core/ydsz-ui…</p>
    <p v-else-if="loadError" class="yds-playground-error">组件包加载失败：{{ loadError }}</p>

    <template v-else>
      <div class="yds-playground-controls">
        <label class="yds-playground-field">
          <span>组件</span>
          <select v-model="selected">
            <option v-for="name in state.names" :key="name" :value="name">{{ name }}</option>
          </select>
        </label>

        <label class="yds-playground-field">
          <span>默认插槽文本（可空）</span>
          <input v-model="slotText" type="text" placeholder="传入 default slot 的内容" />
        </label>
      </div>

      <label class="yds-playground-field">
        <span>Props（JSON）</span>
        <textarea v-model="propsText" rows="5" spellcheck="false" />
      </label>

      <p v-if="propsError" class="yds-playground-error">{{ propsError }}</p>

      <div class="yds-playground-preview">
        <component :is="activeComponent" v-bind="parsedProps">
          <template v-if="slotText">{{ slotText }}</template>
        </component>
      </div>
    </template>
  </div>
</template>

<style scoped>
.yds-playground {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 16px;
}

.yds-playground-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.yds-playground-field {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 13px;
  font-weight: 600;
}

.yds-playground-field select,
.yds-playground-field input,
.yds-playground-field textarea {
  font-weight: 400;
  font-family: var(--vp-font-family-mono);
  padding: 6px 8px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  background: var(--vp-c-bg-soft);
}

.yds-playground-preview {
  padding: 20px;
  border: 1px dashed var(--vp-c-divider);
  border-radius: 8px;
}

.yds-playground-hint {
  color: var(--vp-c-text-2);
}

.yds-playground-error {
  color: var(--vp-c-danger-1);
  font-size: 13px;
}
</style>
