# YdSplitButton

主按钮区域

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\split-button\YdSplitButton.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `label` | `string \| undefined` | 否 | `""` | 主按钮文案 |
| `icon` | `string \| undefined` | 否 | `undefined` | 主按钮图标（iconify class 名） |
| `actions` | `SplitButtonAction[]` | 是 | - | 下拉动作列表 |
| `disabled` | `boolean \| undefined` | 否 | `false` | 整体禁用 |
| `size` | `"sm" \| "lg" \| "md" \| undefined` | 否 | `"md"` | 尺寸 |
| `variant` | `"primary" \| "secondary" \| "ghost" \| "danger" \| undefined` | 否 | `"primary"` | 视觉变体 |
| `dropdownIcon` | `string \| undefined` | 否 | `"mdi:chevron-down"` | 下拉箭头图标（iconify class 名） |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `action` | `[action: SplitButtonAction]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `disabled` | `boolean` | 整体禁用 |
| `label` | `string` | 主按钮文案 |
| `size` | `"sm" \| "lg" \| "md"` | 尺寸 |
| `variant` | `"primary" \| "secondary" \| "ghost" \| "danger"` | 视觉变体 |
| `icon` | `string` | 主按钮图标（iconify class 名） |
| `dropdownIcon` | `string` | 下拉箭头图标（iconify class 名） |
| `onAction` | `((action: SplitButtonAction) => any) \| undefined` | - |
| `actions` | `SplitButtonAction[]` | 下拉动作列表 |
