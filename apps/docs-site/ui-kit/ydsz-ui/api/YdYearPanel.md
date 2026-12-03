# YdYearPanel

十年导航

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\date-picker\YdYearPanel.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `decadeStart` | `number` | 是 | - | 当前十年的锚定起点（即 decadeStart 为整十年份） |
| `selected` | `string \| undefined` | 否 | - | 单模式选中 YYYY |
| `rangeStart` | `string \| undefined` | 否 | - | 起始 YYYY |
| `rangeEnd` | `string \| undefined` | 否 | - | 结束 YYYY |
| `rangeHover` | `string \| undefined` | 否 | - | 范围预览 |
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
| `prev-decade` | `[]` | - |
| `next-decade` | `[]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `onSelect` | `((date: Date) => any) \| undefined` | - |
| `selected` | `string \| undefined` | 单模式选中 YYYY |
| `rangeStart` | `string \| undefined` | 起始 YYYY |
| `rangeEnd` | `string \| undefined` | 结束 YYYY |
| `rangeHover` | `string \| undefined` | 范围预览 |
| `onHover` | `((date: Date) => any) \| undefined` | - |
| `onClearHover` | `(() => any) \| undefined` | - |
| `decadeStart` | `number` | 当前十年的锚定起点（即 decadeStart 为整十年份） |
| `onPrev-decade` | `(() => any) \| undefined` | - |
| `onNext-decade` | `(() => any) \| undefined` | - |
