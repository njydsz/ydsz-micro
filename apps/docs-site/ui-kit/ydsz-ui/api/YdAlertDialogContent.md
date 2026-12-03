# YdAlertDialogContent

确认对话框的内容容器：负责 Portal 挂载、遮罩、进出场动画与 opened / closed / close 事件。 modal（默认 true）决定遮罩是否渲染，也决定是否锁滚动；

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\alert-dialog\YdAlertDialogContent.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `forceMount` | `boolean \| undefined` | 否 | - | Used to force mounting when more control is needed. Useful when controlling animation with Vue animation libraries. |
| `trapFocus` | `boolean \| undefined` | 否 | - | When `true`, focus cannot escape the `Content` via keyboard, pointer, or a programmatic focus. |
| `disableOutsidePointerEvents` | `boolean \| undefined` | 否 | - | When `true`, hover/focus/click interactions will be disabled on elements outside the `DismissableLayer`. Users will need to click twice on outside elements to interact with them: once to close the `DismissableLayer`, and again to trigger the element. |
| `asChild` | `boolean \| undefined` | 否 | - | Change the default rendered element for the one passed as a child, merging their props and behavior. Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag \| Component \| undefined` | 否 | - | The element or component this component should render as. Can be overwritten by `asChild`. |
| `centered` | `boolean \| undefined` | 否 | - | - |
| `class` | `ClassType \| undefined` | 否 | - | - |
| `modal` | `boolean \| undefined` | 否 | `true` | - |
| `open` | `boolean \| undefined` | 否 | - | - |
| `overlayBlur` | `number \| undefined` | 否 | - | - |
| `zIndex` | `number \| undefined` | 否 | - | - |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `close` | `[]` | - |
| `escapeKeyDown` | `[event: KeyboardEvent]` | - |
| `pointerDownOutside` | `[event: PointerDownOutsideEvent]` | - |
| `focusOutside` | `[event: FocusOutsideEvent]` | - |
| `interactOutside` | `[event: PointerDownOutsideEvent \| FocusOutsideEvent]` | - |
| `openAutoFocus` | `[event: Event]` | - |
| `closeAutoFocus` | `[event: Event]` | - |
| `closed` | `[]` | - |
| `opened` | `[]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly & { default?: ((props: {}) => any) \| undefined; }` | - |
| `modal` | `boolean` | - |
| `class` | `ClassType \| undefined` | - |
| `open` | `boolean \| undefined` | - |
| `asChild` | `boolean \| undefined` | Change the default rendered element for the one passed as a child, merging their props and behavior. Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag \| Component \| undefined` | The element or component this component should render as. Can be overwritten by `asChild`. |
| `forceMount` | `boolean \| undefined` | Used to force mounting when more control is needed. Useful when controlling animation with Vue animation libraries. |
| `zIndex` | `number \| undefined` | - |
| `onClose` | `(() => any) \| undefined` | - |
| `trapFocus` | `boolean \| undefined` | When `true`, focus cannot escape the `Content` via keyboard, pointer, or a programmatic focus. |
| `disableOutsidePointerEvents` | `boolean \| undefined` | When `true`, hover/focus/click interactions will be disabled on elements outside the `DismissableLayer`. Users will need to click twice on outside elements to interact with them: once to close the `DismissableLayer`, and again to trigger the element. |
| `centered` | `boolean \| undefined` | - |
| `overlayBlur` | `number \| undefined` | - |
| `onEscapeKeyDown` | `((event: KeyboardEvent) => any) \| undefined` | - |
| `onPointerDownOutside` | `((event: PointerDownOutsideEvent) => any) \| undefined` | - |
| `onFocusOutside` | `((event: FocusOutsideEvent) => any) \| undefined` | - |
| `onInteractOutside` | `((event: PointerDownOutsideEvent \| FocusOutsideEvent) => any) \| undefined` | - |
| `onOpenAutoFocus` | `((event: Event) => any) \| undefined` | - |
| `onCloseAutoFocus` | `((event: Event) => any) \| undefined` | - |
| `onClosed` | `(() => any) \| undefined` | - |
| `onOpened` | `(() => any) \| undefined` | - |
| `getContentRef` | `() => any` | - |
