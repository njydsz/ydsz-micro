# YdTooltipContent

YdTooltipContent Vue 组件 - 现代化提示样式

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\tooltip\YdTooltipContent.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `forceMount` | `boolean | undefined` | 否 | - | Used to force mounting when more control is needed. Useful when controlling animation with Vue animation libraries. |
| `ariaLabel` | `string | undefined` | 否 | - | By default, screenreaders will announce the content inside the component. If this is not descriptive enough, or you have content that cannot be announced, use aria-label as a more descriptive label. |
| `asChild` | `boolean | undefined` | 否 | - | Change the default rendered element for the one passed as a child, merging their props and behavior.  Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag | Component | undefined` | 否 | - | The element or component this component should render as. Can be overwritten by `asChild`. |
| `side` | `Side | undefined` | 否 | `"top"` | The preferred side of the trigger to render against when open. Will be reversed when collisions occur and avoidCollisions is enabled. |
| `align` | `Align | undefined` | 否 | - | The preferred alignment against the trigger. May change when collisions occur. |
| `sideOffset` | `number | undefined` | 否 | `5` | The distance in pixels from the trigger. |
| `arrowPadding` | `number | undefined` | 否 | - | The padding between the arrow and the edges of the content. If your content has border-radius, this will prevent it from overflowing the corners. |
| `alignOffset` | `number | undefined` | 否 | - | An offset in pixels from the `start` or `end` alignment options. |
| `avoidCollisions` | `boolean | undefined` | 否 | - | When `true`, overrides the side andalign preferences to prevent collisions with boundary edges. |
| `collisionBoundary` | `Element | (Element | null)[] | null | undefined` | 否 | - | The element used as the collision boundary. By default this is the viewport, though you can provide additional element(s) to be included in this check. |
| `collisionPadding` | `number | Partial<Record<Side, number>> | undefined` | 否 | - | The distance in pixels from the boundary edges where collision detection should occur. Accepts a number (same for all sides), or a partial padding object, for example: { top: 20, left: 20 }. |
| `sticky` | `"always" | "partial" | undefined` | 否 | - | The sticky behavior on the align axis. `partial` will keep the content in the boundary as long as the trigger is at least partially in the boundary whilst "always" will keep the content in the boundary regardless. |
| `hideWhenDetached` | `boolean | undefined` | 否 | - | Whether to hide the content when the trigger becomes fully occluded. |
| `class` | `ClassValue | undefined` | 否 | `""` | - |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `escapeKeyDown` | `[event: KeyboardEvent]` | - |
| `pointerDownOutside` | `[event: Event]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { default?: ((props: {}) => any) | undefined; }` | - |
| `class` | `ClassValue` | - |
| `side` | `Side` | The preferred side of the trigger to render against when open. Will be reversed when collisions occur and avoidCollisions is enabled. |
| `sideOffset` | `number` | The distance in pixels from the trigger. |
| `asChild` | `boolean | undefined` | Change the default rendered element for the one passed as a child, merging their props and behavior.  Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag | Component | undefined` | The element or component this component should render as. Can be overwritten by `asChild`. |
| `forceMount` | `boolean | undefined` | Used to force mounting when more control is needed. Useful when controlling animation with Vue animation libraries. |
| `onEscapeKeyDown` | `((event: KeyboardEvent) => any) | undefined` | - |
| `onPointerDownOutside` | `((event: Event) => any) | undefined` | - |
| `align` | `Align | undefined` | The preferred alignment against the trigger. May change when collisions occur. |
| `arrowPadding` | `number | undefined` | The padding between the arrow and the edges of the content. If your content has border-radius, this will prevent it from overflowing the corners. |
| `alignOffset` | `number | undefined` | An offset in pixels from the `start` or `end` alignment options. |
| `avoidCollisions` | `boolean | undefined` | When `true`, overrides the side andalign preferences to prevent collisions with boundary edges. |
| `collisionBoundary` | `Element | (Element | null)[] | null | undefined` | The element used as the collision boundary. By default this is the viewport, though you can provide additional element(s) to be included in this check. |
| `collisionPadding` | `number | Partial<Record<Side, number>> | undefined` | The distance in pixels from the boundary edges where collision detection should occur. Accepts a number (same for all sides), or a partial padding object, for example: { top: 20, left: 20 }. |
| `sticky` | `"always" | "partial" | undefined` | The sticky behavior on the align axis. `partial` will keep the content in the boundary as long as the trigger is at least partially in the boundary whilst "always" will keep the content in the boundary regardless. |
| `hideWhenDetached` | `boolean | undefined` | Whether to hide the content when the trigger becomes fully occluded. |
| `ariaLabel` | `string | undefined` | By default, screenreaders will announce the content inside the component. If this is not descriptive enough, or you have content that cannot be announced, use aria-label as a more descriptive label. |
