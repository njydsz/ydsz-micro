# YdMention

下拉候选

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\mention\YdMention.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `any` | 否 | - | - |
| `disabled` | `boolean \| undefined` | 否 | `false` | - |
| `prefix` | `string \| string[] \| undefined` | 否 | `"@"` | 触发字符（默认 |
| `search` | `((term: string) => void) \| undefined` | 否 | `undefined` | 搜索回调 |
| `options` | `{ label: string; value: string; }[]` | 否 | `[]` | 选项列表 |
| `modelValue` | `string \| undefined` | 否 | `""` | 选中值 |
| `placeholder` | `string \| undefined` | 否 | `undefined` | - |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:modelValue` | `[val: string]` | - |
| `select` | `[option: { label: string; value: string; }]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `disabled` | `boolean` | - |
| `modelValue` | `string` | 选中值 |
| `placeholder` | `string` | - |
| `options` | `{ label: string; value: string; }[]` | 选项列表 |
| `search` | `(term: string) => void` | 搜索回调 |
| `prefix` | `string \| string[]` | 触发字符（默认 |
| `class` | `any` | - |
| `onUpdate:modelValue` | `((val: string) => any) \| undefined` | - |
| `onSelect` | `((option: { label: string; value: string; }) => any) \| undefined` | - |
