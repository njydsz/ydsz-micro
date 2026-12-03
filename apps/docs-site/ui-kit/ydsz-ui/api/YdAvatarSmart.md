# YdAvatarSmart

头像容器：融合 radix 的 AvatarRoot / YdAvatarImage / YdAvatarFallback 三态。 合在一个组件里是为了让调用方只传 src 与 alt：加载成功显示图片、失败或加载中

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\avatar\YdAvatarSmart.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `alt` | `string \| undefined` | 否 | `"avatar"` | - |
| `class` | `ClassType \| undefined` | 否 | - | - |
| `dot` | `boolean \| undefined` | 否 | `false` | - |
| `dotClass` | `ClassType \| undefined` | 否 | `"bg-green-500"` | - |
| `fit` | `"fill" \| "cover" \| "contain" \| "none" \| "scale-down" \| undefined` | 否 | `"cover"` | - |
| `size` | `number \| undefined` | 否 | - | - |
| `delayMs` | `number \| undefined` | 否 | - | Useful for delaying rendering so it only appears for those with slower connections. |
| `asChild` | `boolean \| undefined` | 否 | - | Change the default rendered element for the one passed as a child, merging their props and behavior. Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag \| Component \| undefined` | 否 | `"button"` | The element or component this component should render as. Can be overwritten by `asChild`. |
| `src` | `string` | 是 | - | - |
| `referrerPolicy` | `HTMLAttributeReferrerPolicy \| undefined` | 否 | - | - |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `as` | `AsTag \| Component` | The element or component this component should render as. Can be overwritten by `asChild`. |
| `alt` | `string` | - |
| `dot` | `boolean` | - |
| `dotClass` | `ClassType` | - |
| `fit` | `"fill" \| "cover" \| "contain" \| "none" \| "scale-down"` | - |
| `class` | `ClassType \| undefined` | - |
| `asChild` | `boolean \| undefined` | Change the default rendered element for the one passed as a child, merging their props and behavior. Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `size` | `number \| undefined` | - |
| `delayMs` | `number \| undefined` | Useful for delaying rendering so it only appears for those with slower connections. |
| `src` | `string` | - |
| `referrerPolicy` | `HTMLAttributeReferrerPolicy \| undefined` | - |
