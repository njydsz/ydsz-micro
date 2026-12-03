# YdParagraph

编辑模式

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\typography\YdParagraph.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `string \| undefined` | 否 | - | 自定义类名 |
| `ellipsis` | `boolean \| EllipsisConfig \| undefined` | 否 | `false` | 文字省略（多行）配置 |
| `editable` | `boolean \| EditableConfig \| undefined` | 否 | `false` | 是否可编辑 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `change` | `[value: string]` | - |
| `expandChange` | `[expanded: boolean]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly & { default?: ((props: {}) => any) \| undefined; }` | - |
| `editable` | `boolean \| EditableConfig` | 是否可编辑 |
| `ellipsis` | `boolean \| EllipsisConfig` | 文字省略（多行）配置 |
| `class` | `string \| undefined` | 自定义类名 |
| `onChange` | `((value: string) => any) \| undefined` | - |
| `onExpandChange` | `((expanded: boolean) => any) \| undefined` | - |
