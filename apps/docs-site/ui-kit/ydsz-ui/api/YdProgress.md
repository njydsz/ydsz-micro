# YdProgress

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\progress\YdProgress.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `any` | 否 | - | 自定义类名 |
| `indeterminate` | `boolean \| undefined` | 否 | `false` | 是否显示为不确定进度（循环动画） |
| `barClass` | `string \| undefined` | 否 | - | 进度条高度覆盖 |
| `percentage` | `number \| undefined` | 否 | `0` | 当前进度值（0-100），indeterminate 模式下忽略 |
| `asChild` | `boolean \| undefined` | 否 | - | Change the default rendered element for the one passed as a child, merging their props and behavior. Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag \| Component \| undefined` | 否 | - | The element or component this component should render as. Can be overwritten by `asChild`. |
| `max` | `number \| undefined` | 否 | - | The maximum progress value. |
| `getValueLabel` | `((value: number, max: number) => string) \| undefined` | 否 | - | A function to get the accessible label text representing the current value in a human-readable format. If not provided, the value label will be read as the numeric value as a percentage of the max value. |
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
| `indeterminate` | `boolean` | 是否显示为不确定进度（循环动画） |
| `percentage` | `number` | 当前进度值（0-100），indeterminate 模式下忽略 |
| `class` | `any` | 自定义类名 |
| `asChild` | `boolean \| undefined` | Change the default rendered element for the one passed as a child, merging their props and behavior. Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag \| Component \| undefined` | The element or component this component should render as. Can be overwritten by `asChild`. |
| `max` | `number \| undefined` | The maximum progress value. |
| `barClass` | `string \| undefined` | 进度条高度覆盖 |
| `onDone` | `(() => any) \| undefined` | - |
| `getValueLabel` | `((value: number, max: number) => string) \| undefined` | A function to get the accessible label text representing the current value in a human-readable format. If not provided, the value label will be read as the numeric value as a percentage of the max value. |
