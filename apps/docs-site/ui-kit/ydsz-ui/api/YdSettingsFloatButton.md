# YdSettingsFloatButton

操作菜单（从下往上展开）

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\settings-float\YdSettingsFloatButton.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `actions` | `MenuAction[] \| undefined` | 否 | `[]` | 操作菜单项列表 |
| `variant` | `"primary" \| "purple" \| "neutral" \| undefined` | 否 | `"primary"` | 按钮变体：primary（蓝） \| secondary（紫） \| neutral（灰） |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `action` | `[key: string]` | - |
| `toggle-theme` | `[]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `variant` | `"primary" \| "purple" \| "neutral"` | 按钮变体：primary（蓝） \| secondary（紫） \| neutral（灰） |
| `actions` | `MenuAction[]` | 操作菜单项列表 |
| `onAction` | `((key: string) => any) \| undefined` | - |
| `onToggle-theme` | `(() => any) \| undefined` | - |
