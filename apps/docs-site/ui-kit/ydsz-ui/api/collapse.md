# collapse

头部

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\collapse\collapse.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `string \| undefined` | 否 | - | 自定义 CSS class |
| `items` | `CollapseItem[]` | 是 | - | 面板数据 |
| `accordion` | `boolean \| undefined` | 否 | `false` | 是否手风琴模式（同时只展开一个） |
| `collapsible` | `boolean \| undefined` | 否 | `true` | 是否可折叠 |
| `isDisabled` | `boolean \| undefined` | 否 | - | 是否禁用 |
| `expandIconPosition` | `"start" \| "end" \| undefined` | 否 | `"start"` | 展开图标位置 |
| `bordered` | `boolean \| undefined` | 否 | `true` | 是否显示边框 |
| `activeKeys` | `string[] \| undefined` | 否 | - | 展开的面板 keys |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `change` | `[keys: string[]]` | - |
| `update:activeKeys` | `[keys: string[]]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly & { [x: string]: ((props: {}) => any) \| undefined; }` | - |
| `collapsible` | `boolean` | 是否可折叠 |
| `accordion` | `boolean` | 是否手风琴模式（同时只展开一个） |
| `expandIconPosition` | `"start" \| "end"` | 展开图标位置 |
| `bordered` | `boolean` | 是否显示边框 |
| `class` | `string \| undefined` | 自定义 CSS class |
| `onChange` | `((keys: string[]) => any) \| undefined` | - |
| `items` | `CollapseItem[]` | 面板数据 |
| `isDisabled` | `boolean \| undefined` | 是否禁用 |
| `activeKeys` | `string[] \| undefined` | 展开的面板 keys |
| `onUpdate:activeKeys` | `((keys: string[]) => any) \| undefined` | - |
