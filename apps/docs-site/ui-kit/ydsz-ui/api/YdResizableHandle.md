# YdResizableHandle

可拖拽的分栏手柄：转发 radix SplitterResizeHandle 的 props 与 emits。 命中区域比可见线条宽得多（after 伪元素左右各扩 1px 之外的宽度），

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\resizable\YdResizableHandle.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `id` | `string \| undefined` | 否 | - | Resize handle id (unique within group); falls back to `useId` when not provided |
| `hitAreaMargins` | `PointerHitAreaMargins \| undefined` | 否 | - | Allow this much margin when determining resizable handle hit detection |
| `tabindex` | `number \| undefined` | 否 | - | Tabindex for the handle |
| `disabled` | `boolean \| undefined` | 否 | - | Disable drag handle |
| `asChild` | `boolean \| undefined` | 否 | - | Change the default rendered element for the one passed as a child, merging their props and behavior. Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag \| Component \| undefined` | 否 | - | The element or component this component should render as. Can be overwritten by `asChild`. |
| `class` | `ClassValue` | 否 | - | - |
| `withHandle` | `boolean \| undefined` | 否 | - | - |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `dragging` | `[isDragging: boolean]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `class` | `ClassValue` | - |
| `disabled` | `boolean \| undefined` | Disable drag handle |
| `asChild` | `boolean \| undefined` | Change the default rendered element for the one passed as a child, merging their props and behavior. Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag \| Component \| undefined` | The element or component this component should render as. Can be overwritten by `asChild`. |
| `id` | `string \| undefined` | Resize handle id (unique within group); falls back to `useId` when not provided |
| `tabindex` | `number \| undefined` | Tabindex for the handle |
| `hitAreaMargins` | `PointerHitAreaMargins \| undefined` | Allow this much margin when determining resizable handle hit detection |
| `withHandle` | `boolean \| undefined` | - |
| `onDragging` | `((isDragging: boolean) => any) \| undefined` | - |
