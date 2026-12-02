# YdSelectContent

选择器的下拉面板：经 Portal 挂到 body，默认 position=popper。 用 popper 而非 item-aligned，是因为面板需要相对触发器定位并可翻转避让；

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\select\YdSelectContent.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `forceMount` | `boolean | undefined` | 否 | - | Used to force mounting when more control is needed. Useful when controlling animation with Vue animation libraries. |
| `position` | `"popper" | "item-aligned" | undefined` | 否 | `"popper"` | The positioning mode to use  `item-aligned (default)` - behaves similarly to a native MacOS menu by positioning content relative to the active item. <br> `popper` - positions content in the same way as our other primitives, for example `Popover` or `DropdownMenu`. |
| `bodyLock` | `boolean | undefined` | 否 | - | The document.body will be lock, and scrolling will be disabled. |
| `side` | `Side | undefined` | 否 | - | The preferred side of the trigger to render against when open. Will be reversed when collisions occur and avoidCollisions is enabled. |
| `sideOffset` | `number | undefined` | 否 | - | The distance in pixels from the trigger. |
| `align` | `Align | undefined` | 否 | - | The preferred alignment against the trigger. May change when collisions occur. |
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
| `closeAutoFocus` | `[event: Event]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { default?: ((props: {}) => any) | undefined; }` | - |
| `position` | `"popper" | "item-aligned"` | The positioning mode to use  `item-aligned (default)` - behaves similarly to a native MacOS menu by positioning content relative to the active item. <br> `popper` - positions content in the same way as our other primitives, for example `Popover` or `DropdownMenu`. |
| `class` | `any` | - |
| `asChild` | `boolean | undefined` | Change the default rendered element for the one passed as a child, merging their props and behavior.  Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag | Component | undefined` | The element or component this component should render as. Can be overwritten by `asChild`. |
| `forceMount` | `boolean | undefined` | Used to force mounting when more control is needed. Useful when controlling animation with Vue animation libraries. |
| `onEscapeKeyDown` | `((event: KeyboardEvent) => any) | undefined` | - |
| `onPointerDownOutside` | `((event: PointerDownOutsideEvent) => any) | undefined` | - |
| `onCloseAutoFocus` | `((event: Event) => any) | undefined` | - |
| `side` | `Side | undefined` | The preferred side of the trigger to render against when open. Will be reversed when collisions occur and avoidCollisions is enabled. |
| `align` | `Align | undefined` | The preferred alignment against the trigger. May change when collisions occur. |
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
| `bodyLock` | `boolean | undefined` | The document.body will be lock, and scrolling will be disabled. |
