# YdInputMask

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\input-mask\YdInputMask.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `mask` | `string` | 是 | - | 格式化模板 9 = 数字, a = 字母, * = 字母数字 例: "9999-9999-9999" (银行卡), "(999) 999-9999" (电话), "999.999.999.999" (IP) |
| `unmask` | `boolean \| undefined` | 否 | `false` | 是否输出未掩码的纯值（去除字面量占位符），默认 false |
| `placeholderChar` | `string \| undefined` | 否 | `"_"` | 占位符字符，默认 "_" |
| `autoClear` | `boolean \| undefined` | 否 | `true` | 是否清除不符合格式的尾部，默认 true |
| `required` | `boolean \| undefined` | 否 | `false` | 是否必填 |
| `disabled` | `boolean \| undefined` | 否 | `false` | 是否禁用 |
| `size` | `"sm" \| "lg" \| "md" \| undefined` | 否 | `"md"` | 尺寸 |
| `variant` | `"default" \| "filled" \| "underlined" \| undefined` | 否 | `"default"` | 变体 |
| `class` | `any` | 否 | - | 自定义类名 |
| `type` | `string \| undefined` | 否 | `"text"` | input 类型 |
| `readonly` | `boolean \| undefined` | 否 | `false` | 是否只读 |
| `autofocus` | `boolean \| undefined` | 否 | `false` | 自动聚焦 |
| `placeholder` | `string \| undefined` | 否 | `""` | 占位符文本 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:modelValue` | `[payload: string]` | - |
| `focus` | `[event: FocusEvent]` | - |
| `complete` | `[payload: string]` | - |
| `blur` | `[event: FocusEvent]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `disabled` | `boolean` | 是否禁用 |
| `type` | `string` | input 类型 |
| `size` | `"sm" \| "lg" \| "md"` | 尺寸 |
| `required` | `boolean` | 是否必填 |
| `placeholder` | `string` | 占位符文本 |
| `variant` | `"default" \| "filled" \| "underlined"` | 变体 |
| `readonly` | `boolean` | 是否只读 |
| `unmask` | `boolean` | 是否输出未掩码的纯值（去除字面量占位符），默认 false |
| `placeholderChar` | `string` | 占位符字符，默认 "_" |
| `autoClear` | `boolean` | 是否清除不符合格式的尾部，默认 true |
| `autofocus` | `boolean` | 自动聚焦 |
| `class` | `any` | 自定义类名 |
| `onUpdate:modelValue` | `((payload: string) => any) \| undefined` | - |
| `onFocus` | `((event: FocusEvent) => any) \| undefined` | - |
| `onBlur` | `((event: FocusEvent) => any) \| undefined` | - |
| `mask` | `string` | 格式化模板 9 = 数字, a = 字母, * = 字母数字 例: "9999-9999-9999" (银行卡), "(999) 999-9999" (电话), "999.999.999.999" (IP) |
| `onComplete` | `((payload: string) => any) \| undefined` | - |
