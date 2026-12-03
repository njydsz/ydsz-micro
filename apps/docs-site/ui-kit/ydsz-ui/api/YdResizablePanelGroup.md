# YdResizablePanelGroup

可拖拽分栏的容器：转发 radix SplitterGroup 的 props 与 emits。 方向由 data-panel-group-direction 决定（横排 / 竖排），

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\resizable\YdResizablePanelGroup.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `id` | `string \| null \| undefined` | 否 | - | Group id; falls back to `useId` when not provided. |
| `autoSaveId` | `string \| null \| undefined` | 否 | - | Unique id used to auto-save group arrangement via `localStorage`. |
| `direction` | `Direction` | 是 | - | The group orientation of splitter. |
| `keyboardResizeBy` | `number \| null \| undefined` | 否 | - | Step size when arrow key was pressed. |
| `storage` | `PanelGroupStorage \| undefined` | 否 | - | Custom storage API; defaults to localStorage |
| `asChild` | `boolean \| undefined` | 否 | - | Change the default rendered element for the one passed as a child, merging their props and behavior. Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag \| Component \| undefined` | 否 | - | The element or component this component should render as. Can be overwritten by `asChild`. |
| `class` | `ClassValue` | 否 | - | - |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `layout` | `[val: number[]]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly & { default?: ((props: {}) => any) \| undefined; }` | - |
| `class` | `ClassValue` | - |
| `asChild` | `boolean \| undefined` | Change the default rendered element for the one passed as a child, merging their props and behavior. Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag \| Component \| undefined` | The element or component this component should render as. Can be overwritten by `asChild`. |
| `id` | `string \| null \| undefined` | Group id; falls back to `useId` when not provided. |
| `direction` | `Direction` | The group orientation of splitter. |
| `autoSaveId` | `string \| null \| undefined` | Unique id used to auto-save group arrangement via `localStorage`. |
| `keyboardResizeBy` | `number \| null \| undefined` | Step size when arrow key was pressed. |
| `storage` | `PanelGroupStorage \| undefined` | Custom storage API; defaults to localStorage |
| `onLayout` | `((val: number[]) => any) \| undefined` | - |
