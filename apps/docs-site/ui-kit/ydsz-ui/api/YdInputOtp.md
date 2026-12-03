# YdInputOtp

分隔符 slot

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\input-otp\YdInputOtp.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `modelValue` | `string \| undefined` | 否 | `""` | 组件值（v-model） |
| `length` | `number \| undefined` | 否 | `6` | 验证码位数（默认 6） |
| `type` | `"number" \| "text" \| "password" \| undefined` | 否 | `"number"` | 输入类型 |
| `disabled` | `boolean \| undefined` | 否 | `false` | 是否禁用 |
| `autoFocus` | `boolean \| undefined` | 否 | `false` | 是否自动聚焦第一个框 |
| `mask` | `boolean \| undefined` | 否 | `false` | 是否以密码模式显示（● 遮罩，仅 type='password' 或 mask=true 时生效） |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:modelValue` | `[value: string]` | - |
| `complete` | `[value: string]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `separator` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly & { separator?: ((props: {}) => any) \| undefined; }` | - |
| `disabled` | `boolean` | 是否禁用 |
| `type` | `"number" \| "text" \| "password"` | 输入类型 |
| `length` | `number` | 验证码位数（默认 6） |
| `modelValue` | `string` | 组件值（v-model） |
| `mask` | `boolean` | 是否以密码模式显示（● 遮罩，仅 type='password' 或 mask=true 时生效） |
| `autoFocus` | `boolean` | 是否自动聚焦第一个框 |
| `onUpdate:modelValue` | `((value: string) => any) \| undefined` | - |
| `onComplete` | `((value: string) => any) \| undefined` | - |
| `reset` | `() => void` | - |
