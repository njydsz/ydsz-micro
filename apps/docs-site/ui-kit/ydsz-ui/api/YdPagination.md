# YdPagination

总数

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\pagination\YdPagination.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `any` | 否 | - | 自定义类名 |
| `current` | `number \| undefined` | 否 | `1` | 当前页（受控） |
| `disabled` | `boolean \| undefined` | 否 | `false` | 禁用 |
| `pageSizeOptions` | `number[] \| undefined` | 否 | `[10, 20, 50, 100]` | 每页条数选项 |
| `pageSize` | `number \| undefined` | 否 | `10` | 每页条数 |
| `showSizeChanger` | `boolean \| undefined` | 否 | `true` | 是否显示每页条数选择 |
| `showQuickJumper` | `boolean \| undefined` | 否 | `false` | 是否显示快速跳转 |
| `showTotal` | `boolean \| undefined` | 否 | `true` | 是否显示总数 |
| `simple` | `boolean \| undefined` | 否 | `false` | 简化模式 |
| `total` | `number \| undefined` | 否 | `0` | 总数 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `change` | `[page: number, pageSize: number]` | - |
| `update:pageSize` | `[pageSize: number]` | - |
| `update:current` | `[page: number]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `disabled` | `boolean` | 禁用 |
| `current` | `number` | 当前页（受控） |
| `pageSize` | `number` | 每页条数 |
| `pageSizeOptions` | `number[]` | 每页条数选项 |
| `showSizeChanger` | `boolean` | 是否显示每页条数选择 |
| `showQuickJumper` | `boolean` | 是否显示快速跳转 |
| `showTotal` | `boolean` | 是否显示总数 |
| `simple` | `boolean` | 简化模式 |
| `total` | `number` | 总数 |
| `class` | `any` | 自定义类名 |
| `onChange` | `((page: number, pageSize: number) => any) \| undefined` | - |
| `onUpdate:pageSize` | `((pageSize: number) => any) \| undefined` | - |
| `onUpdate:current` | `((page: number) => any) \| undefined` | - |
