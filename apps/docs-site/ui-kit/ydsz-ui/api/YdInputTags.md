# YdInputTags

Tag 列表

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\input-tags\YdInputTags.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `modelValue` | `string[] \| undefined` | 否 | `[]` | 受控标签列表（v-model） |
| `placeholder` | `string \| undefined` | 否 | `""` | 输入框占位文本 |
| `maxTags` | `number \| undefined` | 否 | `undefined` | 最大标签数量，超出后输入框禁用 |
| `allowDuplicates` | `boolean \| undefined` | 否 | `false` | 是否允许重复标签，默认 false |
| `disabled` | `boolean \| undefined` | 否 | `false` | 是否禁用 |
| `readonly` | `boolean \| undefined` | 否 | `false` | 是否只读 |
| `separator` | `string \| undefined` | 否 | `","` | 分隔符，默认 ',' |
| `pattern` | `RegExp \| undefined` | 否 | `undefined` | 自定义校验正则，未通过时显示 invalidMessage |
| `invalidMessage` | `string \| undefined` | 否 | - | 校验失败时的提示文案 |
| `size` | `InputTagsSize \| undefined` | 否 | `"md"` | 尺寸档位 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:modelValue` | `[value: string[]]` | - |
| `keydown` | `[event: KeyboardEvent]` | - |
| `tag-add` | `[tag: string, tags: string[]]` | - |
| `tag-remove` | `[tag: string, tags: string[]]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `disabled` | `boolean` | 是否禁用 |
| `modelValue` | `string[]` | 受控标签列表（v-model） |
| `size` | `InputTagsSize` | 尺寸档位 |
| `placeholder` | `string` | 输入框占位文本 |
| `separator` | `string` | 分隔符，默认 ',' |
| `readonly` | `boolean` | 是否只读 |
| `maxTags` | `number` | 最大标签数量，超出后输入框禁用 |
| `allowDuplicates` | `boolean` | 是否允许重复标签，默认 false |
| `pattern` | `RegExp` | 自定义校验正则，未通过时显示 invalidMessage |
| `onUpdate:modelValue` | `((value: string[]) => any) \| undefined` | - |
| `onKeydown` | `((event: KeyboardEvent) => any) \| undefined` | - |
| `invalidMessage` | `string \| undefined` | 校验失败时的提示文案 |
| `onTag-add` | `((tag: string, tags: string[]) => any) \| undefined` | - |
| `onTag-remove` | `((tag: string, tags: string[]) => any) \| undefined` | - |
| `addTag` | `(tag: string) => void` | - |
| `clear` | `() => void` | - |
| `focus` | `() => void` | - |
