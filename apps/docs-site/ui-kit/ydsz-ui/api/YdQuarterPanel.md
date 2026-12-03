# YdQuarterPanel

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\date-picker\YdQuarterPanel.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `displayYear` | `Date` | 是 | - | 当前年份 |
| `selected` | `string \| undefined` | 否 | - | 'YYYY-QN' |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `select` | `[date: Date]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `onSelect` | `((date: Date) => any) \| undefined` | - |
| `selected` | `string \| undefined` | 'YYYY-QN' |
| `displayYear` | `Date` | 当前年份 |
