# YdDropdown

下拉菜单便利性封装 —— 配置式 options 用法。 用法一（配置式，快速声明）：

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\dropdown\YdDropdown.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `label` | `string \| undefined` | 否 | - | 触发按钮文本 |
| `options` | `DropdownMenuItemOption[] \| undefined` | 否 | - | 配置式菜单项 |
| `trigger` | `"hover" \| "click" \| "focus" \| undefined` | 否 | `"click"` | 触发方式 |
| `disabled` | `boolean \| undefined` | 否 | `false` | 是否禁用 |
| `class` | `ClassValue` | 否 | - | 自定义 class |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `trigger` | `{}` | - |
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly & { trigger?: ((props: {}) => any) \| undefined; } & { default?: ((props: {}) => any) \| undefined; }` | - |
| `disabled` | `boolean` | 是否禁用 |
| `trigger` | `"hover" \| "click" \| "focus"` | 触发方式 |
| `class` | `ClassValue` | 自定义 class |
| `label` | `string \| undefined` | 触发按钮文本 |
| `options` | `DropdownMenuItemOption[] \| undefined` | 配置式菜单项 |
