# YdStatusBadge

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\status-badge\YdStatusBadge.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `string \| undefined` | 否 | - | 自定义类名 |
| `dot` | `boolean \| undefined` | 否 | `true` | 是否显示圆点指示器 |
| `label` | `string \| undefined` | 否 | - | 标签文字，未传入时使用语义默认值 |
| `status` | `StatusVariant` | 是 | - | 语义状态，决定配色 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `dot` | `boolean` | 是否显示圆点指示器 |
| `class` | `string \| undefined` | 自定义类名 |
| `label` | `string \| undefined` | 标签文字，未传入时使用语义默认值 |
| `status` | `StatusVariant` | 语义状态，决定配色 |
