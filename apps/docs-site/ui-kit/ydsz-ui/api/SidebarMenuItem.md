# SidebarMenuItem

Icon

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\sidebar\SidebarMenuItem.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `item` | `SidebarItem` | 是 | - | - |
| `level` | `number` | 是 | - | - |
| `collapsed` | `boolean` | 是 | - | - |
| `activeKey` | `string` | 是 | - | The globally active key |
| `expandedKeys` | `string[]` | 是 | - | Currently expanded keys (for non-accordion) |
| `accordion` | `boolean` | 是 | - | Whether accordion mode is on |
| `accordionExpandedKey` | `string \| undefined` | 否 | - | Currently expanded key in accordion mode |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `select` | `[item: SidebarItem]` | - |
| `expand` | `[item: SidebarItem]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `activeKey` | `string` | The globally active key |
| `item` | `SidebarItem` | - |
| `onSelect` | `((item: SidebarItem) => any) \| undefined` | - |
| `onExpand` | `((item: SidebarItem) => any) \| undefined` | - |
| `accordion` | `boolean` | Whether accordion mode is on |
| `collapsed` | `boolean` | - |
| `level` | `number` | - |
| `expandedKeys` | `string[]` | Currently expanded keys (for non-accordion) |
| `accordionExpandedKey` | `string \| undefined` | Currently expanded key in accordion mode |
