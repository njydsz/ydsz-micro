# YdDropdownMenuSubContent

下拉菜单的子菜单面板：承载二级菜单的浮层容器与进出场动画。 动画类名按 data-side 分别定义四个方向的滑入偏移，

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\dropdown-menu\YdDropdownMenuSubContent.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `forceMount` | `boolean | undefined` | 否 | - | Used to force mounting when more control is needed. Useful when controlling animation with Vue animation libraries. |
| `asChild` | `boolean | undefined` | 否 | - | Change the default rendered element for the one passed as a child, merging their props and behavior.  Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag | Component | undefined` | 否 | - | The element or component this component should render as. Can be overwritten by `asChild`. |
| `loop` | `boolean | undefined` | 否 | - | When `true`, keyboard navigation will loop from last item to first, and vice versa. |
| `sideOffset` | `number | undefined` | 否 | - | The distance in pixels from the trigger. |
| `arrowPadding` | `number | undefined` | 否 | - | The padding between the arrow and the edges of the content. If your content has border-radius, this will prevent it from overflowing the corners. |
| `updatePositionStrategy` | `"always" | "optimized" | undefined` | 否 | - | Strategy to update the position of the floating element on every animation frame. |
| `alignOffset` | `number | undefined` | 否 | - | An offset in pixels from the `start` or `end` alignment options. |
| `avoidCollisions` | `boolean | undefined` | 否 | - | When `true`, overrides the side andalign preferences to prevent collisions with boundary edges. |
| `collisionBoundary` | `Element | (Element | null)[] | null | undefined` | 否 | - | The element used as the collision boundary. By default this is the viewport, though you can provide additional element(s) to be included in this check. |
| `collisionPadding` | `number | Partial<Record<Side, number>> | undefined` | 否 | - | The distance in pixels from the boundary edges where collision detection should occur. Accepts a number (same for all sides), or a partial padding object, for example: { top: 20, left: 20 }. |
| `sticky` | `"always" | "partial" | undefined` | 否 | - | The sticky behavior on the align axis. `partial` will keep the content in the boundary as long as the trigger is at least partially in the boundary whilst "always" will keep the content in the boundary regardless. |
| `hideWhenDetached` | `boolean | undefined` | 否 | - | Whether to hide the content when the trigger becomes fully occluded. |
| `prioritizePosition` | `boolean | undefined` | 否 | - | Force content to be position within the viewport.  Might overlap the reference element, which may not be desired. |
| `class` | `ClassValue | undefined` | 否 | - | - |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `escapeKeyDown` | `[event: KeyboardEvent]` | - |
| `pointerDownOutside` | `[event: PointerDownOutsideEvent]` | - |
| `focusOutside` | `[event: FocusOutsideEvent]` | - |
| `interactOutside` | `[event: PointerDownOutsideEvent | FocusOutsideEvent]` | - |
| `openAutoFocus` | `[event: Event]` | - |
| `closeAutoFocus` | `[event: Event]` | - |
| `entryFocus` | `[event: Event]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { default?: ((props: {}) => any) | undefined; }` | - |
| `class` | `ClassValue | undefined` | - |
| `asChild` | `boolean | undefined` | Change the default rendered element for the one passed as a child, merging their props and behavior.  Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag | Component | undefined` | The element or component this component should render as. Can be overwritten by `asChild`. |
| `forceMount` | `boolean | undefined` | Used to force mounting when more control is needed. Useful when controlling animation with Vue animation libraries. |
| `onEscapeKeyDown` | `((event: KeyboardEvent) => any) | undefined` | - |
| `onPointerDownOutside` | `((event: PointerDownOutsideEvent) => any) | undefined` | - |
| `onFocusOutside` | `((event: FocusOutsideEvent) => any) | undefined` | - |
| `onInteractOutside` | `((event: PointerDownOutsideEvent | FocusOutsideEvent) => any) | undefined` | - |
| `onOpenAutoFocus` | `((event: Event) => any) | undefined` | - |
| `onCloseAutoFocus` | `((event: Event) => any) | undefined` | - |
| `loop` | `boolean | undefined` | When `true`, keyboard navigation will loop from last item to first, and vice versa. |
| `sideOffset` | `number | undefined` | The distance in pixels from the trigger. |
| `arrowPadding` | `number | undefined` | The padding between the arrow and the edges of the content. If your content has border-radius, this will prevent it from overflowing the corners. |
| `updatePositionStrategy` | `"always" | "optimized" | undefined` | Strategy to update the position of the floating element on every animation frame. |
| `alignOffset` | `number | undefined` | An offset in pixels from the `start` or `end` alignment options. |
| `avoidCollisions` | `boolean | undefined` | When `true`, overrides the side andalign preferences to prevent collisions with boundary edges. |
| `collisionBoundary` | `Element | (Element | null)[] | null | undefined` | The element used as the collision boundary. By default this is the viewport, though you can provide additional element(s) to be included in this check. |
| `collisionPadding` | `number | Partial<Record<Side, number>> | undefined` | The distance in pixels from the boundary edges where collision detection should occur. Accepts a number (same for all sides), or a partial padding object, for example: { top: 20, left: 20 }. |
| `sticky` | `"always" | "partial" | undefined` | The sticky behavior on the align axis. `partial` will keep the content in the boundary as long as the trigger is at least partially in the boundary whilst "always" will keep the content in the boundary regardless. |
| `hideWhenDetached` | `boolean | undefined` | Whether to hide the content when the trigger becomes fully occluded. |
| `prioritizePosition` | `boolean | undefined` | Force content to be position within the viewport.  Might overlap the reference element, which may not be desired. |
| `onEntryFocus` | `((event: Event) => any) | undefined` | - |
