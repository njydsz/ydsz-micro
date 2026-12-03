# YdSeparator

分隔线：按 orientation 切换横竖两种尺寸，可选在中间带一段文字。 带文字时以相对定位叠加一个居中块并留出左右内边距，

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\separator\YdSeparator.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `orientation` | `DataOrientation \| undefined` | 否 | - | Orientation of the component. Either `vertical` or `horizontal`. Defaults to `horizontal`. |
| `decorative` | `boolean \| undefined` | 否 | - | Whether or not the component is purely decorative. When `true`, accessibility-related attributes are updated so that that the rendered element is removed from the accessibility tree. |
| `asChild` | `boolean \| undefined` | 否 | - | Change the default rendered element for the one passed as a child, merging their props and behavior. Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag \| Component \| undefined` | 否 | - | The element or component this component should render as. Can be overwritten by `asChild`. |
| `class` | `any` | 否 | - | - |
| `label` | `string \| undefined` | 否 | - | - |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `class` | `any` | - |
| `orientation` | `DataOrientation \| undefined` | Orientation of the component. Either `vertical` or `horizontal`. Defaults to `horizontal`. |
| `asChild` | `boolean \| undefined` | Change the default rendered element for the one passed as a child, merging their props and behavior. Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag \| Component \| undefined` | The element or component this component should render as. Can be overwritten by `asChild`. |
| `label` | `string \| undefined` | - |
| `decorative` | `boolean \| undefined` | Whether or not the component is purely decorative. When `true`, accessibility-related attributes are updated so that that the rendered element is removed from the accessibility tree. |
