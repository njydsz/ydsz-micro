<script lang="ts">
// P1-6 平移自 radix-vue@1.9.17（tag v1.9.17）
// @ts-nocheck
import type {
  MenuSubContentEmits,
  MenuSubContentProps,
} from '../Menu/index.ts'

export type MenubarSubContentEmits = MenuSubContentEmits

export interface MenubarSubContentProps extends MenuSubContentProps {}
</script>

<script setup lang="ts">
import { injectMenubarRootContext } from './MenubarRoot.vue'
import { injectMenubarMenuContext } from './MenubarMenu.vue'
import { MenuSubContent } from '../Menu/index.ts'
import { useCollection, useForwardExpose, useForwardPropsEmits } from '../shared/index.ts'
import { wrapArray } from '../shared/useTypeahead.ts'

const props = defineProps<MenubarSubContentProps>()
const emits = defineEmits<MenubarSubContentEmits>()
const forwarded = useForwardPropsEmits(props, emits)
useForwardExpose()

const { injectCollection } = useCollection('menubar')

const rootContext = injectMenubarRootContext()
const menuContext = injectMenubarMenuContext()
const collections = injectCollection()

function handleArrowNavigation(event: KeyboardEvent) {
  const target = event.target as HTMLElement
  const targetIsSubTrigger = target.hasAttribute(
    'data-radix-menubar-subtrigger',
  )

  // Prevent navigation when we're opening a submenu
  if (targetIsSubTrigger)
    return

  let candidateValues = collections.value.map(i => i.dataset.value)

  const currentIndex = candidateValues.indexOf(menuContext.value)

  candidateValues = rootContext.loop.value
    ? wrapArray(candidateValues, currentIndex + 1)
    : candidateValues.slice(currentIndex + 1)

  const [nextValue] = candidateValues
  if (nextValue)
    rootContext.onMenuOpen(nextValue)
}
</script>

<template>
  <MenuSubContent
    v-bind="forwarded"
    data-radix-menubar-content=""
    :style="{
      '--radix-menubar-content-transform-origin':
        'var(--radix-popper-transform-origin)',
      '--radix-menubar-content-available-width':
        'var(--radix-popper-available-width)',
      '--radix-menubar-content-available-height':
        'var(--radix-popper-available-height)',
      '--radix-menubar-trigger-width': 'var(--radix-popper-anchor-width)',
      '--radix-menubar-trigger-height': 'var(--radix-popper-anchor-height)',
    }"
    @keydown.arrow-right="handleArrowNavigation"
  >
    <slot />
  </MenuSubContent>
</template>
