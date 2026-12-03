# YdPinInputInput

验证码输入的单个格子：只接受一位字符，宽度固定、文本居中。 相邻格子共享边框（border-y + border-r + first:border-l）而不是各自画一圈，

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\pin-input\YdPinInputInput.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `index` | `number` | 是 | - | Position of the value this input binds to. |
| `disabled` | `boolean \| undefined` | 否 | - | When `true`, prevents the user from interacting with the pin input |
| `asChild` | `boolean \| undefined` | 否 | - | Change the default rendered element for the one passed as a child, merging their props and behavior. Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag \| Component \| undefined` | 否 | - | The element or component this component should render as. Can be overwritten by `asChild`. |
| `class` | `any` | 否 | - | - |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `class` | `any` | - |
| `disabled` | `boolean \| undefined` | When `true`, prevents the user from interacting with the pin input |
| `asChild` | `boolean \| undefined` | Change the default rendered element for the one passed as a child, merging their props and behavior. Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag \| Component \| undefined` | The element or component this component should render as. Can be overwritten by `asChild`. |
| `index` | `number` | Position of the value this input binds to. |
