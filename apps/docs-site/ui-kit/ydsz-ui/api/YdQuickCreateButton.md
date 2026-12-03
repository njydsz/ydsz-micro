# YdQuickCreateButton

菜单项（从下往上展开）

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\quick-create\YdQuickCreateButton.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `items` | `QuickCreateItem[]` | 否 | `[]` | 创建菜单项（通常来自各子应用注册） |
| `variant` | `"primary" \| "orange" \| "neutral" \| undefined` | 否 | `"orange"` | 按钮变体：primary（蓝） \| orange（暖） \| neutral（灰） |
| `bottom` | `number \| undefined` | 否 | `96` | 距底部距离（px） |
| `right` | `number \| undefined` | 否 | `24` | 距右侧距离（px） |
| `className` | `string \| undefined` | 否 | - | 自定义类名 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `select` | `[item: QuickCreateItem]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly & { [x: string]: ((props: {}) => any) \| undefined; }` | - |
| `bottom` | `number` | 距底部距离（px） |
| `items` | `QuickCreateItem[]` | 创建菜单项（通常来自各子应用注册） |
| `right` | `number` | 距右侧距离（px） |
| `variant` | `"primary" \| "orange" \| "neutral"` | 按钮变体：primary（蓝） \| orange（暖） \| neutral（灰） |
| `className` | `string \| undefined` | 自定义类名 |
| `onSelect` | `((item: QuickCreateItem) => any) \| undefined` | - |
