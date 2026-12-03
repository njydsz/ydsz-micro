# YdMenubar

分组标题

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\menu\YdMenubar.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `items` | `MenuItemOption[]` | 是 | - | 菜单项列表 |
| `modelValue` | `string \| undefined` | 否 | - | 当前选中项 |
| `class` | `string \| undefined` | 否 | `""` | 自定义类名 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:modelValue` | `[value: string]` | - |
| `select` | `[key: string]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `class` | `string` | 自定义类名 |
| `modelValue` | `string \| undefined` | 当前选中项 |
| `onUpdate:modelValue` | `((value: string) => any) \| undefined` | - |
| `items` | `MenuItemOption[]` | 菜单项列表 |
| `onSelect` | `((key: string) => any) \| undefined` | - |
