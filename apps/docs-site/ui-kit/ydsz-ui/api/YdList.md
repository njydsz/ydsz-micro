# YdList

主体

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\list\YdList.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `any` | 否 | - | 自定义类名 |
| `dataSource` | `unknown[] \| undefined` | 否 | `[]` | 数据源 |
| `bordered` | `boolean \| undefined` | 否 | `true` | 是否显示边框 |
| `split` | `boolean \| undefined` | 否 | `true` | 是否显示分割线 |
| `size` | `"default" \| "large" \| "small" \| undefined` | 否 | `"default"` | 尺寸 |
| `loading` | `boolean \| undefined` | 否 | `false` | 是否加载中 |
| `pagination` | `false \| { current: number; pageSize: number; total: number; onChange: (page: number, pageSize: number) => void; } \| undefined` | 否 | `false` | 分页配置 |
| `grid` | `{ column: number; gutter?: number \| undefined; } \| undefined` | 否 | `undefined` | 网格布局 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{ dataSource: unknown[]; }` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly & { default?: ((props: { dataSource: unknown[]; }) => any) \| undefined; }` | - |
| `size` | `"default" \| "large" \| "small"` | 尺寸 |
| `loading` | `boolean` | 是否加载中 |
| `split` | `boolean` | 是否显示分割线 |
| `bordered` | `boolean` | 是否显示边框 |
| `dataSource` | `unknown[]` | 数据源 |
| `grid` | `{ column: number; gutter?: number \| undefined; }` | 网格布局 |
| `pagination` | `false \| { current: number; pageSize: number; total: number; onChange: (page: number, pageSize: number) => void; }` | 分页配置 |
| `class` | `any` | 自定义类名 |
