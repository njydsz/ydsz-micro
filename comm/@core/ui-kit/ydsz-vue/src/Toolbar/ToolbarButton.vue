<script lang="ts">
// P1-6 平移自 radix-vue@1.9.17（tag v1.9.17）
// @ts-nocheck
import type { PrimitiveProps } from '../Primitive/index.ts'
import { useForwardExpose } from '../shared/index.ts'

export interface ToolbarButtonProps extends PrimitiveProps {
  disabled?: boolean
}
</script>

<script setup lang="ts">
import { Primitive } from '../Primitive/index.ts'
import { RovingFocusItem } from '../RovingFocus/index.ts'

const props = withDefaults(defineProps<ToolbarButtonProps>(), { as: 'button' })
const { forwardRef } = useForwardExpose()
</script>

<template>
  <RovingFocusItem
    as-child
    :focusable="!disabled"
  >
    <Primitive
      :ref="forwardRef"
      :type="as === 'button' ? 'button' : undefined"
      v-bind="props"
    >
      <slot />
    </Primitive>
  </RovingFocusItem>
</template>
