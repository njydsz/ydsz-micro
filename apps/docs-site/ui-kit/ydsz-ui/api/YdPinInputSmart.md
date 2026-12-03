# YdPinInputSmart

定长验证码输入：分格输入并在填满后一次性抛出完整值。 用于短信 / 邮箱验证码这类定长码场景；分格呈现比单个长输入框更易核对，

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\pin-input\YdPinInputSmart.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `any` | 否 | - | - |
| `codeLength` | `number \| undefined` | 否 | `6` | 验证码长度 |
| `createText` | `((countdown: number) => string) \| undefined` | 否 | `async () => { }` | 发送验证码按钮文本 |
| `disabled` | `boolean \| undefined` | 否 | `false` | 是否禁用 |
| `handleSendCode` | `(() => Promise) \| undefined` | 否 | `async () => { }` | 自定义验证码发送逻辑 |
| `loading` | `boolean \| undefined` | 否 | `false` | 发送验证码按钮loading |
| `maxTime` | `number \| undefined` | 否 | `60` | 最大重试时间 |
| `modelValue` | `string \| undefined` | 否 | - | - |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:modelValue` | `[value: string \| undefined]` | - |
| `complete` | `[]` | - |
| `sendError` | `[error: any]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `class` | `any` | - |
| `disabled` | `boolean \| undefined` | 是否禁用 |
| `modelValue` | `string \| undefined` | - |
| `onUpdate:modelValue` | `((value: string \| undefined) => any) \| undefined` | - |
| `loading` | `boolean \| undefined` | 发送验证码按钮loading |
| `onComplete` | `(() => any) \| undefined` | - |
| `codeLength` | `number \| undefined` | 验证码长度 |
| `createText` | `((countdown: number) => string) \| undefined` | 发送验证码按钮文本 |
| `handleSendCode` | `(() => Promise) \| undefined` | 自定义验证码发送逻辑 |
| `maxTime` | `number \| undefined` | 最大重试时间 |
| `onSendError` | `((error: any) => any) \| undefined` | - |
