# YdDomainFilterPanel

头部：标题 + 计数

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\domain-filter\YdDomainFilterPanel.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `bottomHint` | `string \| undefined` | 否 | `""` | 底部提示文字 |
| `class` | `string \| undefined` | 否 | - | 自定义类名 |
| `items` | `DomainItem[]` | 否 | `[]` | 数据列表 |
| `showAdd` | `boolean \| undefined` | 否 | `false` | 是否显示新建按钮 |
| `showSearch` | `boolean \| undefined` | 否 | `true` | 是否显示搜索框 |
| `addText` | `string \| undefined` | 否 | `undefined` | 新建按钮文案 |
| `title` | `string \| undefined` | 否 | `undefined` | 面板标题 |
| `modelValue` | `string \| undefined` | 否 | `"all"` | - |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:modelValue` | `[value: string]` | - |
| `add` | `[]` | - |
| `select` | `[code: string]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `showSearch` | `boolean` | 是否显示搜索框 |
| `title` | `string` | 面板标题 |
| `items` | `DomainItem[]` | 数据列表 |
| `bottomHint` | `string` | 底部提示文字 |
| `showAdd` | `boolean` | 是否显示新建按钮 |
| `addText` | `string` | 新建按钮文案 |
| `class` | `string \| undefined` | 自定义类名 |
| `modelValue` | `string \| undefined` | - |
| `onUpdate:modelValue` | `((value: string) => any) \| undefined` | - |
| `onSelect` | `((code: string) => any) \| undefined` | - |
| `onAdd` | `(() => any) \| undefined` | - |
