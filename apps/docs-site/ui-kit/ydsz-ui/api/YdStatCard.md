# YdStatCard

头部：标题 + 图标

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\dashboard\YdStatCard.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `value` | `string \| number` | 是 | - | 指标值（数字或格式化后的文本） |
| `title` | `string` | 是 | - | 指标名称/标题 |
| `delta` | `number \| undefined` | 否 | `undefined` | 变化率（百分比数值，如 +12.5 表示 +12.5%） |
| `deltaLabel` | `string \| undefined` | 否 | `""` | 变化率标签文案（如"vs 上周"） |
| `prefix` | `string \| undefined` | 否 | `""` | 指标值前缀（如 ¥ / $） |
| `suffix` | `string \| undefined` | 否 | `""` | 指标值后缀（如 "次" / "人"） |
| `variant` | `"info" \| "success" \| "warning" \| "primary" \| "danger" \| undefined` | 否 | `"primary"` | 卡片色调：primary / success / warning / danger / info |
| `className` | `string \| undefined` | 否 | - | 自定义类名 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `icon` | `{}` | - |
| `trend` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly & { icon?: ((props: {}) => any) \| undefined; } & { trend?: ((props: {}) => any) \| undefined; }` | - |
| `variant` | `"info" \| "success" \| "warning" \| "primary" \| "danger"` | 卡片色调：primary / success / warning / danger / info |
| `prefix` | `string` | 指标值前缀（如 ¥ / $） |
| `suffix` | `string` | 指标值后缀（如 "次" / "人"） |
| `delta` | `number` | 变化率（百分比数值，如 +12.5 表示 +12.5%） |
| `deltaLabel` | `string` | 变化率标签文案（如"vs 上周"） |
| `value` | `string \| number` | 指标值（数字或格式化后的文本） |
| `className` | `string \| undefined` | 自定义类名 |
| `title` | `string` | 指标名称/标题 |
