# YdMonthPanel

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\date-picker\YdMonthPanel.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `displayYear` | `Date` | 是 | - | 当前显示的年份 |
| `selected` | `string \| undefined` | 否 | - | 单模式选中的月份 (YYYY-MM) |
| `rangeStart` | `string \| undefined` | 否 | - | 范围起始 (YYYY-MM) |
| `rangeEnd` | `string \| undefined` | 否 | - | 范围结束 (YYYY-MM) |
| `rangeHover` | `string \| undefined` | 否 | - | 范围预览（结束点未定时） |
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
| `hover` | `[date: Date]` | - |
| `clearHover` | `[]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `onSelect` | `((date: Date) => any) \| undefined` | - |
| `selected` | `string \| undefined` | 单模式选中的月份 (YYYY-MM) |
| `rangeStart` | `string \| undefined` | 范围起始 (YYYY-MM) |
| `rangeEnd` | `string \| undefined` | 范围结束 (YYYY-MM) |
| `rangeHover` | `string \| undefined` | 范围预览（结束点未定时） |
| `onHover` | `((date: Date) => any) \| undefined` | - |
| `onClearHover` | `(() => any) \| undefined` | - |
| `displayYear` | `Date` | 当前显示的年份 |
