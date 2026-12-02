# YdSidebar

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\sidebar\YdSidebar.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `items` | `SidebarItem[]` | 否 | `[]` | 菜单项列表 |
| `activeKey` | `string | undefined` | 否 | `""` | 当前激活项的 key（受控） |
| `collapsed` | `boolean | undefined` | 否 | `false` | 是否收起为 icon-only 模式 |
| `width` | `string | number | undefined` | 否 | `240` | 展开时宽度，默认 240px |
| `collapsedWidth` | `string | number | undefined` | 否 | `64` | 收起时宽度，默认 64px |
| `accordion` | `boolean | undefined` | 否 | `false` | 手风琴模式（同时只展开一个子菜单） |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:activeKey` | `[key: string]` | - |
| `select` | `[item: SidebarItem]` | - |
| `expand-change` | `[expandedKeys: string[]]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `items` | `SidebarItem[]` | 菜单项列表 |
| `activeKey` | `string` | 当前激活项的 key（受控） |
| `accordion` | `boolean` | 手风琴模式（同时只展开一个子菜单） |
| `width` | `string | number` | 展开时宽度，默认 240px |
| `collapsed` | `boolean` | 是否收起为 icon-only 模式 |
| `collapsedWidth` | `string | number` | 收起时宽度，默认 64px |
| `onUpdate:activeKey` | `((key: string) => any) | undefined` | - |
| `onSelect` | `((item: SidebarItem) => any) | undefined` | - |
| `onExpand-change` | `((expandedKeys: string[]) => any) | undefined` | - |
| `expandedKeys` | `Set<string> & Omit<Set<string>, keyof Set<any>>` | - |
| `select` | `(key: string) => void` | - |
