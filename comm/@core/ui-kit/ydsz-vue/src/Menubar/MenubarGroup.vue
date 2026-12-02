<script lang="ts">
// P1-6 平移自 radix-vue@1.9.17（tag v1.9.17）
// @ts-nocheck
import type { MenuGroupProps } from '../Menu/index.ts'

export interface MenubarGroupProps extends MenuGroupProps {}
</script>

<script setup lang="ts">
import { useForwardExpose } from '../shared/index.ts'
import { MenuGroup } from '../Menu/index.ts'

const props = defineProps<MenubarGroupProps>()
useForwardExpose()
</script>

<template>
  <MenuGroup v-bind="props">
    <slot />
  </MenuGroup>
</template>
