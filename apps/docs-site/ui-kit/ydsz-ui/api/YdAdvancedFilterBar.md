# YdAdvancedFilterBar

搜索框

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\advanced-filter\YdAdvancedFilterBar.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `filters` | `FilterChip[]` | 否 | `[]` | 当前筛选 Chip 列表 |
| `searchPlaceholder` | `string \| undefined` | 否 | `undefined` | 搜索占位符文本 |
| `showSearch` | `boolean \| undefined` | 否 | `true` | 是否显示搜索框 |
| `className` | `string \| undefined` | 否 | `""` | 自定义类名 |
| `searchQuery` | `string \| undefined` | 否 | `""` | 搜索词 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `clearAll` | `[]` | - |
| `update:searchQuery` | `[value: string]` | - |
| `removeFilter` | `[field: string, rawValue: string \| number \| boolean]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `actions` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly & { actions?: ((props: {}) => any) \| undefined; }` | - |
| `filters` | `FilterChip[]` | 当前筛选 Chip 列表 |
| `searchPlaceholder` | `string` | 搜索占位符文本 |
| `showSearch` | `boolean` | 是否显示搜索框 |
| `className` | `string` | 自定义类名 |
| `searchQuery` | `string` | 搜索词 |
| `onClearAll` | `(() => any) \| undefined` | - |
| `onUpdate:searchQuery` | `((value: string) => any) \| undefined` | - |
| `onRemoveFilter` | `((field: string, rawValue: string \| number \| boolean) => any) \| undefined` | - |
