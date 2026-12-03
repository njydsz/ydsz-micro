# YdText

编辑中：contenteditable div

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\typography\YdText.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `any` | 否 | - | 自定义类名 |
| `bold` | `boolean \| undefined` | 否 | `false` | 是否加粗 |
| `code` | `boolean \| undefined` | 否 | `false` | 代码高亮 |
| `copyable` | `boolean \| undefined` | 否 | `false` | 文本可复制 |
| `delete` | `boolean \| undefined` | 否 | `false` | 删除线 |
| `ellipsis` | `boolean \| undefined` | 否 | `false` | 文字省略 |
| `editable` | `boolean \| EditableConfig \| undefined` | 否 | `false` | 是否可编辑（boolean 或详细配置对象） |
| `italic` | `boolean \| undefined` | 否 | `false` | 斜体 |
| `mark` | `boolean \| undefined` | 否 | `false` | 标记高亮 |
| `underline` | `boolean \| undefined` | 否 | `false` | 下划线 |
| `type` | `"success" \| "warning" \| "secondary" \| "danger" \| undefined` | 否 | `undefined` | 语义类型 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `change` | `[value: string]` | - |
| `copy` | `[text: string]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly & { default?: ((props: {}) => any) \| undefined; }` | - |
| `type` | `"success" \| "warning" \| "secondary" \| "danger"` | 语义类型 |
| `delete` | `boolean` | 删除线 |
| `bold` | `boolean` | 是否加粗 |
| `code` | `boolean` | 代码高亮 |
| `editable` | `boolean \| EditableConfig` | 是否可编辑（boolean 或详细配置对象） |
| `underline` | `boolean` | 下划线 |
| `mark` | `boolean` | 标记高亮 |
| `copyable` | `boolean` | 文本可复制 |
| `ellipsis` | `boolean` | 文字省略 |
| `italic` | `boolean` | 斜体 |
| `class` | `any` | 自定义类名 |
| `onChange` | `((value: string) => any) \| undefined` | - |
| `onCopy` | `((text: string) => any) \| undefined` | - |
