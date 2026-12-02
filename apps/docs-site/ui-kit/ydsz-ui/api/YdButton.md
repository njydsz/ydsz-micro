# YdButton

按钮：由 cva 变体产出 variant / size 两组类名，默认渲染为原生 button。 基于 radix Primitive 而非硬编码 button，是为了支持 as / asChild ——

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\button\YdButton.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `ClassValue | undefined` | 否 | `""` | - |
| `loading` | `boolean | undefined` | 否 | `false` | 加载中：禁用按钮并在左侧显示旋转动效 |
| `size` | `ButtonVariantSize` | 否 | - | 尺寸（显式指定时优先于全局密度） |
| `variant` | `ButtonVariants` | 否 | - | - |
| `asChild` | `boolean | undefined` | 否 | - | Change the default rendered element for the one passed as a child, merging their props and behavior.  Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag | Component | undefined` | 否 | `"button"` | The element or component this component should render as. Can be overwritten by `asChild`. |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { default?: ((props: {}) => any) | undefined; }` | - |
| `class` | `ClassValue` | - |
| `as` | `AsTag | Component` | The element or component this component should render as. Can be overwritten by `asChild`. |
| `loading` | `boolean` | 加载中：禁用按钮并在左侧显示旋转动效 |
| `asChild` | `boolean | undefined` | Change the default rendered element for the one passed as a child, merging their props and behavior.  Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `size` | `ButtonVariantSize` | 尺寸（显式指定时优先于全局密度） |
| `variant` | `ButtonVariants` | - |
