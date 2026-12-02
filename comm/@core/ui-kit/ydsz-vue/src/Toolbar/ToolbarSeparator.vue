<script lang="ts">
// P1-6 平移自 radix-vue@1.9.17（tag v1.9.17）
// @ts-nocheck
import type { PrimitiveProps } from '../Primitive/index.ts'

export interface ToolbarSeparatorProps extends PrimitiveProps {}
</script>

<script setup lang="ts">
import { useForwardExpose } from '../shared/index.ts'
import BaseSeparator from '../shared/component/BaseSeparator.vue'
import { injectToolbarRootContext } from './ToolbarRoot.vue'

const props = defineProps<ToolbarSeparatorProps>()

const rootContext = injectToolbarRootContext()
useForwardExpose()
</script>

<template>
  <BaseSeparator
    :orientation="rootContext.orientation.value"
    :as-child="props.asChild"
    :as="as"
  >
    <slot />
  </BaseSeparator>
</template>
