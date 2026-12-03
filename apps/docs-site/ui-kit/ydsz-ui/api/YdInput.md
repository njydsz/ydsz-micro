# YdInput

有 prefix/suffix 时使用包裹容器

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\input\YdInput.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `any` | 否 | - | 自定义类名 |
| `defaultValue` | `string \| number \| undefined` | 否 | - | 默认值 |
| `size` | `InputSize \| undefined` | 否 | `"default"` | 输入框尺寸（显式指定时优先于全局密度） |
| `modelValue` | `string \| number \| undefined` | 否 | - | 受控值 |
| `disabled` | `boolean \| undefined` | 否 | - | 是否禁用 |
| `readonly` | `boolean \| undefined` | 否 | - | 是否只读 |
| `isClearable` | `boolean \| undefined` | 否 | `false` | 是否显示清空按钮（输入框有内容时显示） |
| `isShowCount` | `boolean \| undefined` | 否 | `false` | 是否显示字符计数（需配合 maxlength） |
| `maxlength` | `number \| undefined` | 否 | - | 最大输入长度 |
| `prefix` | `string \| undefined` | 否 | - | 前置内容（prop 形式，slot 优先） |
| `suffix` | `string \| undefined` | 否 | - | 后置内容（prop 形式，slot 优先） |
| `placeholder` | `string \| undefined` | 否 | - | 占位符文本 |
| `type` | `string \| undefined` | 否 | `"text"` | 输入框类型，默认 'text' |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:modelValue` | `[payload: string \| number]` | - |
| `clear` | `[]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `prefix` | `{}` | - |
| `suffix` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly & { prefix?: ((props: {}) => any) \| undefined; } & { suffix?: ((props: {}) => any) \| undefined; }` | - |
| `type` | `string` | 输入框类型，默认 'text' |
| `size` | `InputSize` | 输入框尺寸（显式指定时优先于全局密度） |
| `isClearable` | `boolean` | 是否显示清空按钮（输入框有内容时显示） |
| `isShowCount` | `boolean` | 是否显示字符计数（需配合 maxlength） |
| `class` | `any` | 自定义类名 |
| `disabled` | `boolean \| undefined` | 是否禁用 |
| `modelValue` | `string \| number \| undefined` | 受控值 |
| `defaultValue` | `string \| number \| undefined` | 默认值 |
| `onUpdate:modelValue` | `((payload: string \| number) => any) \| undefined` | - |
| `placeholder` | `string \| undefined` | 占位符文本 |
| `prefix` | `string \| undefined` | 前置内容（prop 形式，slot 优先） |
| `suffix` | `string \| undefined` | 后置内容（prop 形式，slot 优先） |
| `readonly` | `boolean \| undefined` | 是否只读 |
| `maxlength` | `number \| undefined` | 最大输入长度 |
| `onClear` | `(() => any) \| undefined` | - |
