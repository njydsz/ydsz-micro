# YdVTreeSearch

搜索框

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\tree\YdVTreeSearch.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `treeData` | `Record<string, unknown>[]` | 是 | - | 树数据源（必填） |
| `labelField` | `string | undefined` | 否 | `"label"` | 节点 label 字段名，默认 'label' |
| `valueField` | `string | undefined` | 否 | `"value"` | 节点 value 字段名，默认 'value' |
| `childrenField` | `string | undefined` | 否 | `"children"` | 节点 children 字段名，默认 'children' |
| `disabledField` | `string | undefined` | 否 | `"disabled"` | 节点 disabled 字段名，默认 'disabled' |
| `searchPlaceholder` | `string | undefined` | 否 | `undefined` | 搜索框占位符，默认取内置词典 `tree.search`（随语种切换） |
| `debounceMs` | `number | undefined` | 否 | `200` | 搜索防抖毫秒数，默认 200 |
| `highlightMatch` | `boolean | undefined` | 否 | `true` | 是否高亮匹配文本，默认 true |
| `caseSensitive` | `boolean | undefined` | 否 | `false` | 大小写敏感，默认 false |
| `class` | `string | undefined` | 否 | - | 自定义类名 |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `search` | `[keyword: string]` | - |
| `select` | `[value: string | number, node: Record<string, unknown>]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { default?: ((props: {}) => any) | undefined; }` | - |
| `searchPlaceholder` | `string` | 搜索框占位符，默认取内置词典 `tree.search`（随语种切换） |
| `debounceMs` | `number` | 搜索防抖毫秒数，默认 200 |
| `childrenField` | `string` | 节点 children 字段名，默认 'children' |
| `disabledField` | `string` | 节点 disabled 字段名，默认 'disabled' |
| `labelField` | `string` | 节点 label 字段名，默认 'label' |
| `valueField` | `string` | 节点 value 字段名，默认 'value' |
| `highlightMatch` | `boolean` | 是否高亮匹配文本，默认 true |
| `caseSensitive` | `boolean` | 大小写敏感，默认 false |
| `class` | `string | undefined` | 自定义类名 |
| `onSelect` | `((value: string | number, node: Record<string, unknown>) => any) | undefined` | - |
| `onSearch` | `((keyword: string) => any) | undefined` | - |
| `treeData` | `Record<string, unknown>[]` | 树数据源（必填） |
| `clearSearch` | `() => void` | - |
| `search` | `(keyword: string) => void` | - |
| `expandKeys` | `Set<string | number>` | - |
