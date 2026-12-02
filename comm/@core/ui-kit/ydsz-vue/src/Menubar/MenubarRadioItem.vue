<script lang="ts">
// P1-6 平移自 radix-vue@1.9.17（tag v1.9.17）
// @ts-nocheck
import type {
  MenuRadioItemEmits,
  MenuRadioItemProps,
} from '../Menu/index.ts'

export type MenubarRadioItemEmits = MenuRadioItemEmits

export interface MenubarRadioItemProps extends MenuRadioItemProps {}
</script>

<script setup lang="ts">
import { MenuRadioItem } from '../Menu/index.ts'
import { useForwardExpose, useForwardPropsEmits } from '../shared/index.ts'

const props = defineProps<MenuRadioItemProps>()
const emits = defineEmits<MenuRadioItemEmits>()

const forwarded = useForwardPropsEmits(props, emits)
useForwardExpose()
</script>

<template>
  <MenuRadioItem v-bind="forwarded">
    <slot />
  </MenuRadioItem>
</template>
