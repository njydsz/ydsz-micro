# progress

线性

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\progress\progress.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `type` | `ProgressType \| undefined` | 否 | `"linear"` | 进度类型（默认 linear） |
| `value` | `number \| undefined` | 否 | `0` | 当前进度值（0-100） |
| `class` | `any` | 否 | `undefined` | 自定义类名。 在当前组件上合并，最终会注入到对应 primitives 组件。 |
| `barClass` | `string \| undefined` | 否 | `undefined` | 线性：进度条高度覆盖 |
| `indeterminate` | `boolean \| undefined` | 否 | `false` | 线性：是否显示不确定进度（循环动画） |
| `size` | `number \| undefined` | 否 | `undefined` | circle/dashboard：画布尺寸（px；linear 下为条高度） |
| `strokeWidth` | `number \| undefined` | 否 | `undefined` | circle/dashboard：线条宽度（px） |
| `color` | `string \| undefined` | 否 | `undefined` | circle/dashboard：指示器颜色 |
| `trackColor` | `string \| undefined` | 否 | `undefined` | circle/dashboard：轨道颜色 |
| `showInfo` | `boolean \| undefined` | 否 | `true` | circle/dashboard：是否显示百分比文本 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `done` | `[]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `class` | `any` | 自定义类名。 在当前组件上合并，最终会注入到对应 primitives 组件。 |
| `type` | `ProgressType` | 进度类型（默认 linear） |
| `size` | `number` | circle/dashboard：画布尺寸（px；linear 下为条高度） |
| `value` | `number` | 当前进度值（0-100） |
| `indeterminate` | `boolean` | 线性：是否显示不确定进度（循环动画） |
| `color` | `string` | circle/dashboard：指示器颜色 |
| `strokeWidth` | `number` | circle/dashboard：线条宽度（px） |
| `barClass` | `string` | 线性：进度条高度覆盖 |
| `trackColor` | `string` | circle/dashboard：轨道颜色 |
| `showInfo` | `boolean` | circle/dashboard：是否显示百分比文本 |
| `onDone` | `(() => any) \| undefined` | - |
