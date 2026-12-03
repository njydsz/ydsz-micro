# YdSteps

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\steps\YdSteps.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `any` | 否 | - | 自定义类名 |
| `current` | `number \| undefined` | 否 | `0` | 当前激活步骤索引 |
| `labelPlacement` | `"vertical" \| "horizontal" \| undefined` | 否 | `"horizontal"` | 标签位置：vertical 垂直显示在右侧 / horizontal 显示在下方 |
| `steps` | `StepItem[]` | 是 | - | 步骤定义列表 |
| `dot` | `boolean \| undefined` | 否 | `false` | 点状步骤样式 |
| `finishIcon` | `string \| undefined` | 否 | - | 完成步骤的自定义图标 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `change` | `[index: number]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `dot` | `boolean` | 点状步骤样式 |
| `current` | `number` | 当前激活步骤索引 |
| `labelPlacement` | `"vertical" \| "horizontal"` | 标签位置：vertical 垂直显示在右侧 / horizontal 显示在下方 |
| `class` | `any` | 自定义类名 |
| `onChange` | `((index: number) => any) \| undefined` | - |
| `steps` | `StepItem[]` | 步骤定义列表 |
| `finishIcon` | `string \| undefined` | 完成步骤的自定义图标 |
