# YdPopoverContent

浮层内容：经 Portal 挂到 body，默认居中对齐、与触发器保持 4px 间距。 关闭 inheritAttrs 并手动把 $attrs 展开到 YdPopoverContent 上，

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\popover\YdPopoverContent.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `forceMount` | `boolean | undefined` | 否 | - | Used to force mounting when more control is needed. Useful when controlling animation with Vue animation libraries. |
| `trapFocus` | `boolean | undefined` | 否 | - | Whether focus should be trapped within the `MenuContent` |
| `side` | `Side | undefined` | 否 | - | The preferred side of the trigger to render against when open. Will be reversed when collisions occur and avoidCollisions is enabled. |
| `sideOffset` | `number | undefined` | 否 | `4` | The distance in pixels from the trigger. |
| `align` | `Align | undefined` | 否 | `"center"` | The preferred alignment against the trigger. May change when collisions occur. |
| `alignOffset` | `number | undefined` | 否 | - | An offset in pixels from the `start` or `end` alignment options. |
| `avoidCollisions` | `boolean | undefined` | 否 | - | When `true`, overrides the side andalign preferences to prevent collisions with boundary edges. |
| `collisionBoundary` | `Element | (Element | null)[] | null | undefined` | 否 | - | The element used as the collision boundary. By default this is the viewport, though you can provide additional element(s) to be included in this check. |
| `collisionPadding` | `number | Partial<Record<Side, number>> | undefined` | 否 | - | The distance in pixels from the boundary edges where collision detection should occur. Accepts a number (same for all sides), or a partial padding object, for example: { top: 20, left: 20 }. |
| `arrowPadding` | `number | undefined` | 否 | - | The padding between the arrow and the edges of the content. If your content has border-radius, this will prevent it from overflowing the corners. |
| `sticky` | `"always" | "partial" | undefined` | 否 | - | The sticky behavior on the align axis. `partial` will keep the content in the boundary as long as the trigger is at least partially in the boundary whilst "always" will keep the content in the boundary regardless. |
| `hideWhenDetached` | `boolean | undefined` | 否 | - | Whether to hide the content when the trigger becomes fully occluded. |
| `updatePositionStrategy` | `"always" | "optimized" | undefined` | 否 | - | Strategy to update the position of the floating element on every animation frame. |
| `prioritizePosition` | `boolean | undefined` | 否 | - | Force content to be position within the viewport.  Might overlap the reference element, which may not be desired. |
| `asChild` | `boolean | undefined` | 否 | - | Change the default rendered element for the one passed as a child, merging their props and behavior.  Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag | Component | undefined` | 否 | - | The element or component this component should render as. Can be overwritten by `asChild`. |
| `disableOutsidePointerEvents` | `boolean | undefined` | 否 | - | When `true`, hover/focus/click interactions will be disabled on elements outside the `DismissableLayer`. Users will need to click twice on outside elements to interact with them: once to close the `DismissableLayer`, and again to trigger the element. |
| `class` | `any` | 否 | - | - |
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

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { default?: ((props: {}) => any) | undefined; }` | - |
| `align` | `Align` | The preferred alignment against the trigger. May change when collisions occur. |
| `sideOffset` | `number` | The distance in pixels from the trigger. |
| `class` | `any` | - |
| `asChild` | `boolean | undefined` | Change the default rendered element for the one passed as a child, merging their props and behavior.  Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag | Component | undefined` | The element or component this component should render as. Can be overwritten by `asChild`. |
| `forceMount` | `boolean | undefined` | Used to force mounting when more control is needed. Useful when controlling animation with Vue animation libraries. |
| `trapFocus` | `boolean | undefined` | Whether focus should be trapped within the `MenuContent` |
| `disableOutsidePointerEvents` | `boolean | undefined` | When `true`, hover/focus/click interactions will be disabled on elements outside the `DismissableLayer`. Users will need to click twice on outside elements to interact with them: once to close the `DismissableLayer`, and again to trigger the element. |
| `onEscapeKeyDown` | `((event: KeyboardEvent) => any) | undefined` | - |
| `onPointerDownOutside` | `((event: PointerDownOutsideEvent) => any) | undefined` | - |
| `onFocusOutside` | `((event: FocusOutsideEvent) => any) | undefined` | - |
| `onInteractOutside` | `((event: PointerDownOutsideEvent | FocusOutsideEvent) => any) | undefined` | - |
| `onOpenAutoFocus` | `((event: Event) => any) | undefined` | - |
| `onCloseAutoFocus` | `((event: Event) => any) | undefined` | - |
| `side` | `Side | undefined` | The preferred side of the trigger to render against when open. Will be reversed when collisions occur and avoidCollisions is enabled. |
| `arrowPadding` | `number | undefined` | The padding between the arrow and the edges of the content. If your content has border-radius, this will prevent it from overflowing the corners. |
| `updatePositionStrategy` | `"always" | "optimized" | undefined` | Strategy to update the position of the floating element on every animation frame. |
| `alignOffset` | `number | undefined` | An offset in pixels from the `start` or `end` alignment options. |
| `avoidCollisions` | `boolean | undefined` | When `true`, overrides the side andalign preferences to prevent collisions with boundary edges. |
| `collisionBoundary` | `Element | (Element | null)[] | null | undefined` | The element used as the collision boundary. By default this is the viewport, though you can provide additional element(s) to be included in this check. |
| `collisionPadding` | `number | Partial<Record<Side, number>> | undefined` | The distance in pixels from the boundary edges where collision detection should occur. Accepts a number (same for all sides), or a partial padding object, for example: { top: 20, left: 20 }. |
| `sticky` | `"always" | "partial" | undefined` | The sticky behavior on the align axis. `partial` will keep the content in the boundary as long as the trigger is at least partially in the boundary whilst "always" will keep the content in the boundary regardless. |
| `hideWhenDetached` | `boolean | undefined` | Whether to hide the content when the trigger becomes fully occluded. |
| `prioritizePosition` | `boolean | undefined` | Force content to be position within the viewport.  Might overlap the reference element, which may not be desired. |
