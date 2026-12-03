# YdCalendarPanel

星期标题行

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\date-picker\YdCalendarPanel.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `displayMonth` | `Date` | 是 | - | 当前显示的月份（以该月 1 号为锚点） |
| `selected` | `string \| undefined` | 否 | - | 单日期模式的选中值 (YYYY-MM-DD) |
| `rangeStart` | `string \| undefined` | 否 | - | 范围模式的起始日期 (YYYY-MM-DD) |
| `rangeEnd` | `string \| undefined` | 否 | - | 范围模式的结束日期 (YYYY-MM-DD) |
| `rangeHover` | `string \| undefined` | 否 | - | 范围模式中、结束点未确定时的悬停预览日期 (YYYY-MM-DD) |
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
| `displayMonth` | `Date` | 当前显示的月份（以该月 1 号为锚点） |
| `selected` | `string \| undefined` | 单日期模式的选中值 (YYYY-MM-DD) |
| `rangeStart` | `string \| undefined` | 范围模式的起始日期 (YYYY-MM-DD) |
| `rangeEnd` | `string \| undefined` | 范围模式的结束日期 (YYYY-MM-DD) |
| `rangeHover` | `string \| undefined` | 范围模式中、结束点未确定时的悬停预览日期 (YYYY-MM-DD) |
| `onHover` | `((date: Date) => any) \| undefined` | - |
| `onClearHover` | `(() => any) \| undefined` | - |
