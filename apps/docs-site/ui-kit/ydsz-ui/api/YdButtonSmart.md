# YdButtonSmart

通用按钮：在基础 YdButtonSmart 之上补充 loading、图标与自定义渲染能力。 内容由默认插槽承载，因此图标与文案的排布交给调用方，组件只保证内边距、

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\button\YdButtonSmart.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `as` | `AsTag \| Component \| undefined` | 否 | `"button"` | The element or component this component should render as. Can be overwrite by `asChild` |
| `asChild` | `boolean \| undefined` | 否 | - | Change the default rendered element for the one passed as a child, merging their props and behavior. Read our [Composition](https://www.ydsz-vue.com/guides/composition.html) guide for more details. |
| `class` | `any` | 否 | `""` | - |
| `disabled` | `boolean \| undefined` | 否 | `false` | - |
| `loading` | `boolean \| undefined` | 否 | `false` | - |
| `size` | `ButtonVariantSize` | 否 | `"default"` | - |
| `variant` | `ButtonVariants` | 否 | `"default"` | - |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly & { default?: ((props: {}) => any) \| undefined; }` | - |
| `class` | `any` | - |
| `disabled` | `boolean` | - |
| `as` | `AsTag \| Component` | The element or component this component should render as. Can be overwrite by `asChild` |
| `size` | `"default" \| "sm" \| "xs" \| "lg" \| "icon" \| null` | - |
| `variant` | `"default" \| "destructive" \| "outline" \| "secondary" \| "ghost" \| "icon" \| "heavy" \| "link" \| null` | - |
| `loading` | `boolean` | - |
| `asChild` | `boolean \| undefined` | Change the default rendered element for the one passed as a child, merging their props and behavior. Read our [Composition](https://www.ydsz-vue.com/guides/composition.html) guide for more details. |
