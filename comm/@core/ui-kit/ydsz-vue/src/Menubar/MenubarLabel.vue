<script lang="ts">
// P1-6 平移自 radix-vue@1.9.17（tag v1.9.17）
// @ts-nocheck
import type { MenuLabelProps } from '../Menu/index.ts'
import { useForwardExpose } from '../shared/index.ts'

export interface MenubarLabelProps extends MenuLabelProps {}
</script>

<script setup lang="ts">
import { MenuLabel } from '../Menu/index.ts'

const props = defineProps<MenubarLabelProps>()
useForwardExpose()
</script>

<template>
  <MenuLabel v-bind="props">
    <slot />
  </MenuLabel>
</template>
