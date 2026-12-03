# YdCalendar

快捷选项

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\calendar\YdCalendar.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `string \| undefined` | 否 | `undefined` | 自定义类名 |
| `disabledDate` | `((date: Date) => boolean) \| undefined` | 否 | `undefined` | 禁用日期函数 |
| `defaultValue` | `Date \| undefined` | 否 | `undefined` | 默认展示的月份（受控） |
| `fullCellRender` | `((date: Date) => unknown) \| undefined` | 否 | `undefined` | 自定义单元格完整渲染 |
| `headerRender` | `(() => unknown) \| undefined` | 否 | `undefined` | 头部额外渲染 |
| `showWeekend` | `boolean \| undefined` | 否 | `true` | 是否显示周末（默认显示） |
| `value` | `Date \| undefined` | 否 | `undefined` | 选中日期（受控，单选模式） |
| `range` | `boolean \| undefined` | 否 | `false` | 是否为范围模式 |
| `startDate` | `Date \| undefined` | 否 | `undefined` | 范围选择起始值 |
| `endDate` | `Date \| undefined` | 否 | `undefined` | 范围选择结束值 |
| `shortcuts` | `readonly CalendarShortcut[] \| undefined` | 否 | `[]` | 快捷选项列表 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:value` | `[date: Date \| undefined]` | - |
| `select` | `[date: Date]` | - |
| `update:startDate` | `[date: Date \| undefined]` | - |
| `update:endDate` | `[date: Date \| undefined]` | - |
| `panelChange` | `[date: Date]` | - |
| `shortcut-select` | `[shortcut: CalendarShortcut]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `class` | `string` | 自定义类名 |
| `defaultValue` | `Date` | 默认展示的月份（受控） |
| `value` | `Date` | 选中日期（受控，单选模式） |
| `disabledDate` | `(date: Date) => boolean` | 禁用日期函数 |
| `fullCellRender` | `(date: Date) => unknown` | 自定义单元格完整渲染 |
| `headerRender` | `() => unknown` | 头部额外渲染 |
| `showWeekend` | `boolean` | 是否显示周末（默认显示） |
| `range` | `boolean` | 是否为范围模式 |
| `startDate` | `Date` | 范围选择起始值 |
| `endDate` | `Date` | 范围选择结束值 |
| `shortcuts` | `readonly CalendarShortcut[]` | 快捷选项列表 |
| `onSelect` | `((date: Date) => any) \| undefined` | - |
| `onUpdate:value` | `((date: Date \| undefined) => any) \| undefined` | - |
| `onUpdate:startDate` | `((date: Date \| undefined) => any) \| undefined` | - |
| `onUpdate:endDate` | `((date: Date \| undefined) => any) \| undefined` | - |
| `onPanelChange` | `((date: Date) => any) \| undefined` | - |
| `onShortcut-select` | `((shortcut: CalendarShortcut) => any) \| undefined` | - |
