<script lang="ts">
// P1-6 平移自 radix-vue@1.9.17（tag v1.9.17）
// @ts-nocheck
import type {
  ToggleGroupRootEmits,
  ToggleGroupRootProps,
} from '../ToggleGroup/index.ts'

export type ToolbarToggleGroupEmits = ToggleGroupRootEmits

export interface ToolbarToggleGroupProps extends ToggleGroupRootProps {}
</script>

<script setup lang="ts">
import { injectToolbarRootContext } from './ToolbarRoot.vue'
import { ToggleGroupRoot } from '../ToggleGroup/index.ts'
import { useEmitAsProps, useForwardExpose } from '../shared/index.ts'

const props = defineProps<ToolbarToggleGroupProps>()
const emits = defineEmits<ToolbarToggleGroupEmits>()

const rootContext = injectToolbarRootContext()

const emitsAsProps = useEmitAsProps(emits)
useForwardExpose()
</script>

<template>
  <ToggleGroupRoot
    v-bind="{ ...props, ...emitsAsProps }"
    :data-orientation="rootContext.orientation.value"
    :dir="rootContext.dir.value"
    :roving-focus="false"
  >
    <slot />
  </ToggleGroupRoot>
</template>
