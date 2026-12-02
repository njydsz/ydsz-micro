<script lang="ts">
// P1-6 平移自 radix-vue@1.9.17（tag v1.9.17）
// @ts-nocheck
import type { MenuSubTriggerProps } from '../Menu/index.ts'
import { useForwardExpose } from '../shared/index.ts'

export interface MenubarSubTriggerProps extends MenuSubTriggerProps {}
</script>

<script setup lang="ts">
import { MenuSubTrigger } from '../Menu/index.ts'

const props = defineProps<MenubarSubTriggerProps>()
useForwardExpose()
</script>

<template>
  <MenuSubTrigger
    v-bind="props"
    data-radix-menubar-subtrigger=""
  >
    <slot />
  </MenuSubTrigger>
</template>
