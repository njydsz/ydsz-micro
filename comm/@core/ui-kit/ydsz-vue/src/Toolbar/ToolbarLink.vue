<script lang="ts">
// P1-6 平移自 radix-vue@1.9.17（tag v1.9.17）
// @ts-nocheck
import type { PrimitiveProps } from '../Primitive/index.ts'
import { useForwardExpose } from '../shared/index.ts'

export interface ToolbarLinkProps extends PrimitiveProps {}
</script>

<script setup lang="ts">
import { Primitive } from '../Primitive/index.ts'
import { RovingFocusItem } from '../RovingFocus/index.ts'

const props = withDefaults(defineProps<ToolbarLinkProps>(), { as: 'a' })
const { forwardRef } = useForwardExpose()
</script>

<template>
  <RovingFocusItem as-child focusable>
    <Primitive
      v-bind="props"
      :ref="forwardRef"
      @keydown="(event: KeyboardEvent) => { if (event.key === ' ') (event.currentTarget as HTMLElement)?.click() }"
    >
      <slot />
    </Primitive>
  </RovingFocusItem>
</template>
