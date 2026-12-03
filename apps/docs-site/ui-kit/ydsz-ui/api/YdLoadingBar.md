# YdLoadingBar

确定性进度

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\loading-bar\YdLoadingBar.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `string \| undefined` | 否 | - | 自定义 CSS class |
| `color` | `string \| undefined` | 否 | `"hsl(var(--primary))"` | 进度条颜色（CSS 值），默认 'hsl(var(--primary))' |
| `height` | `number \| undefined` | 否 | `3` | 进度条高度（px），默认 3 |
| `loading` | `boolean \| undefined` | 否 | `undefined` | 是否显示加载动画（受控）；不传则跟随全局 useLoadingBar 状态 |
| `progress` | `number \| undefined` | 否 | `undefined` | 真实进度（0-100）；传入后显示确定性进度条而非滑动动画 |
| `showProgress` | `boolean \| undefined` | 否 | `false` | 是否显示进度百分比文案 |
| `zIndex` | `string \| number \| undefined` | 否 | `undefined` | z-index，默认 var(--z-loading-bar) |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `click` | `[event: MouseEvent]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `zIndex` | `string \| number` | z-index，默认 var(--z-loading-bar) |
| `loading` | `boolean` | 是否显示加载动画（受控）；不传则跟随全局 useLoadingBar 状态 |
| `color` | `string` | 进度条颜色（CSS 值），默认 'hsl(var(--primary))' |
| `height` | `number` | 进度条高度（px），默认 3 |
| `progress` | `number` | 真实进度（0-100）；传入后显示确定性进度条而非滑动动画 |
| `showProgress` | `boolean` | 是否显示进度百分比文案 |
| `class` | `string \| undefined` | 自定义 CSS class |
| `onClick` | `((event: MouseEvent) => any) \| undefined` | - |
