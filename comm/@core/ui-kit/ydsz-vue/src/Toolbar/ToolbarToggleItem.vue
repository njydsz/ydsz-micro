<script lang="ts">
// P1-6 平移自 radix-vue@1.9.17（tag v1.9.17）
// @ts-nocheck
import type { ToggleGroupItemProps } from '../ToggleGroup/index.ts'
import { useForwardExpose } from '../shared/index.ts'

export interface ToolbarToggleItemProps extends ToggleGroupItemProps {}
</script>

<script setup lang="ts">
import ToolbarButton from './ToolbarButton.vue'
import { ToggleGroupItem } from '../ToggleGroup/index.ts'

const props = defineProps<ToolbarToggleItemProps>()
const { forwardRef } = useForwardExpose()
</script>

<template>
  <ToolbarButton as-child>
    <ToggleGroupItem
      v-bind="props"
      :ref="forwardRef"
    >
      <slot />
    </ToggleGroupItem>
  </ToolbarButton>
</template>
