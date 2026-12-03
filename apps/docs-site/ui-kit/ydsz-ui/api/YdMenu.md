# YdMenu

导航菜单便利性封装 —— 配置式 options 用法。 用法：

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\menu\YdMenu.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `items` | `MenuItemOption[]` | 是 | - | 菜单项列表 |
| `modelValue` | `string \| undefined` | 否 | - | 当前选中项 |
| `mode` | `"vertical" \| "horizontal" \| undefined` | 否 | `"vertical"` | 展开模式：horizontal / vertical |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:modelValue` | `[value: string]` | - |
| `select` | `[key: string]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `mode` | `"vertical" \| "horizontal"` | 展开模式：horizontal / vertical |
| `modelValue` | `string \| undefined` | 当前选中项 |
| `onUpdate:modelValue` | `((value: string) => any) \| undefined` | - |
| `items` | `MenuItemOption[]` | 菜单项列表 |
| `onSelect` | `((key: string) => any) \| undefined` | - |
