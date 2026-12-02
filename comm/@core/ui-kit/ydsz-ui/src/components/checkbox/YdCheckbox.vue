<!--
 * 复选框：包装 radix CheckboxRoot，并补充 indeterminate 半选态与自定义指示器。
 *
 * 半选态用于「全选」这类表达「子项部分选中」的场景，原生 checkbox 只能通过脚本
 * 设置且各浏览器表现不一，这里统一为受控属性。
 * props 中的 class 会被剥离后再转发给 radix：若原样透传，radix 会再套一份原始
 * class，与经 cn 合并后的结果重复，tailwind-merge 也就失去了消解冲突的机会。
 *
 * @path comm\@core\ui-kit\ydsz-ui\src\ui\checkbox\YdCheckbox.vue
 * @author ydsz-team
 * @since 1.0.0
-->
<script setup lang="ts">
import type { CheckboxRootEmits, CheckboxRootProps } from '@ydsz-core/ydsz-vue';

import { computed } from 'vue';

import { cn } from '@ydsz-core/shared/utils';

import { Check, Minus } from 'lucide-vue-next';
import { CheckboxIndicator, CheckboxRoot, useForwardPropsEmits } from '@ydsz-core/ydsz-vue';

type ClassValue = string | Record<string, boolean> | (string | Record<string, boolean>)[];

const props = defineProps<
  CheckboxRootProps & {
    class?: ClassValue;
    /**
     * 半选态（全选场景：「子项部分选中」）。
     *
     * 实现约束：radix CheckboxRoot 仅在 checked 为真值时渲染指示器，因此
     * 未显式设置 checked/defaultChecked 时，本组件会把 indeterminate 映射为
     * `checked='indeterminate'` 以驱动 Minus 图标渲染；显式传入的 checked
     * 优先，不被覆盖。
     */
    indeterminate?: boolean;
  }
>();

const emits = defineEmits<CheckboxRootEmits>();

const delegatedProps = computed(() => {
  const { class: _, ...delegated } = props;

  return delegated;
});

/**
 * P1-10：indeterminate 单独设置也应显示半选图标（此前需与 checked 同传，属体验缺陷）。
 *
 * <p>不能走 delegatedProps 注入：`useForwardPropsEmits` 会按父组件 vnode.props 的
 * key 集合过滤转发字段，运行时新增的 `checked` 会被丢弃。因此在模板上显式绑定。
 * 优先级：显式 checked > defaultChecked > indeterminate → 'indeterminate'。
 */
const resolvedChecked = computed<boolean | 'indeterminate' | undefined>(() => {
  // 注意：Boolean 型 prop 未传时 Vue 运行时默认为 false 而非 undefined，
  // 因此这里按真值判定"是否显式设置"。
  if (props.checked === true || props.checked === 'indeterminate') return props.checked;
  if (props.defaultChecked) return props.defaultChecked;
  if (props.indeterminate) return 'indeterminate';
  return undefined;
});

const forwarded = useForwardPropsEmits(delegatedProps, emits);
</script>

<template>
  <CheckboxRoot
    :checked="resolvedChecked"
    v-bind="forwarded"
    :class="
      cn(
        'focus-visible:ring-ring data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground border-border peer h-4 w-4 shrink-0 rounded-sm border transition focus-visible:outline-none focus-visible:ring-1 disabled:cursor-not-allowed disabled:opacity-50',
        props.class,
      )
    "
  >
    <CheckboxIndicator class="flex h-full w-full items-center justify-center text-current">
      <slot>
        <component :is="indeterminate ? Minus : Check" class="h-4 w-4" />
      </slot>
    </CheckboxIndicator>
  </CheckboxRoot>
</template>
