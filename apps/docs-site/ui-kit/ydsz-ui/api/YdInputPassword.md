# YdInputPassword

密码输入框：在普通输入框上补充明文切换与强度提示。 强度提示默认关闭，仅在 passwordStrength 为真时渲染 —— 校验规则本身由业务定义，

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\input-password\YdInputPassword.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `any` | 否 | - | - |
| `passwordStrength` | `boolean | undefined` | 否 | - | 是否显示密码强度 |
| `modelValue` | `string | undefined` | 否 | - | - |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:modelValue` | `[value: string | undefined]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `strengthText` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { strengthText?: ((props: {}) => any) | undefined; }` | - |
| `class` | `any` | - |
| `modelValue` | `string | undefined` | - |
| `onUpdate:modelValue` | `((value: string | undefined) => any) | undefined` | - |
| `passwordStrength` | `boolean | undefined` | 是否显示密码强度 |
