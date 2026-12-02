# YdDrawer

YdDrawer —— 侧滑式抽屉面板。 <p>从屏幕边缘（上下左右）滑入的浮层面板，用于详情展示、表单编辑等「当前任务的中断 / 延续」场景。

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\drawer\YdDrawer.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `appendTo` | `string | false | undefined` | 否 | `"body"` | 挂载目标（Teleport to）。 <p>默认挂到 body 以免被祖先 transform / overflow 裁切；传 false 原地渲染。 |
| `open` | `boolean | undefined` | 否 | `false` | 受控开关状态（v-model:open） |
| `position` | `DrawerPosition | undefined` | 否 | `"right"` | 抽屉滑入方向 |
| `width` | `string | number | undefined` | 否 | `undefined` | 抽屉尺寸：left/right 方向为宽度，top/bottom 方向为高度。 <p>支持数字（自动加 px）或 CSS 字符串。 |
| `height` | `string | number | undefined` | 否 | `undefined` | 抽屉尺寸：top/bottom 方向为高度，left/right 方向无效。 <p>支持数字（自动加 px）或 CSS 字符串。 |
| `header` | `string | undefined` | 否 | `undefined` | 标题文本（优先于 #header 插槽） |
| `maskClosable` | `boolean | undefined` | 否 | `true` | 点击遮罩是否关闭 |
| `closeOnEsc` | `boolean | undefined` | 否 | `true` | ESC 键是否关闭 |
| `showClose` | `boolean | undefined` | 否 | `true` | 是否显示右上角关闭按钮 |
| `mask` | `boolean | undefined` | 否 | `true` | 是否显示遮罩层 |
| `destroyOnClose` | `boolean | undefined` | 否 | `false` | 是否在关闭时销毁子内容 |
| `class` | `any` | 否 | - | className —— 透传至抽屉内容区 |
| `pt` | `DrawerPt | undefined` | 否 | `undefined` | pt 透传：class/style 覆盖各个子节点 |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:open` | `[value: boolean]` | - |
| `close` | `[reason: DrawerCloseReason]` | - |
| `closed` | `[]` | - |
| `opened` | `[]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `header` | `{}` | - |
| `default` | `{}` | - |
| `footer` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { header?: ((props: {}) => any) | undefined; } & { default?: ((props: {}) => any) | undefined; } & { footer?: ((props: {}) => any) | undefined; }` | - |
| `open` | `boolean` | 受控开关状态（v-model:open） |
| `position` | `DrawerPosition` | 抽屉滑入方向 |
| `header` | `string` | 标题文本（优先于 #header 插槽） |
| `closeOnEsc` | `boolean` | ESC 键是否关闭 |
| `height` | `string | number` | 抽屉尺寸：top/bottom 方向为高度，left/right 方向无效。 <p>支持数字（自动加 px）或 CSS 字符串。 |
| `width` | `string | number` | 抽屉尺寸：left/right 方向为宽度，top/bottom 方向为高度。 <p>支持数字（自动加 px）或 CSS 字符串。 |
| `appendTo` | `string | false` | 挂载目标（Teleport to）。 <p>默认挂到 body 以免被祖先 transform / overflow 裁切；传 false 原地渲染。 |
| `showClose` | `boolean` | 是否显示右上角关闭按钮 |
| `maskClosable` | `boolean` | 点击遮罩是否关闭 |
| `mask` | `boolean` | 是否显示遮罩层 |
| `destroyOnClose` | `boolean` | 是否在关闭时销毁子内容 |
| `pt` | `DrawerPt` | pt 透传：class/style 覆盖各个子节点 |
| `class` | `any` | className —— 透传至抽屉内容区 |
| `onUpdate:open` | `((value: boolean) => any) | undefined` | - |
| `onClose` | `((reason: DrawerCloseReason) => any) | undefined` | - |
| `onClosed` | `(() => any) | undefined` | - |
| `onOpened` | `(() => any) | undefined` | - |
