# YdIconButton

图标按钮：只放图标的方形按钮，可选附带 tooltip。 图标按钮没有可见文案，必须给出无障碍名称；因此提供了 tooltip 插槽，

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\button\YdIconButton.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `any` | 否 | - | - |
| `disabled` | `boolean \| undefined` | 否 | `false` | - |
| `tooltip` | `string \| undefined` | 否 | - | - |
| `tooltipDelayDuration` | `number \| undefined` | 否 | `200` | - |
| `tooltipSide` | `"top" \| "bottom" \| "right" \| "left" \| undefined` | 否 | `"bottom"` | - |
| `variant` | `ButtonVariants` | 否 | `"icon"` | - |
| `as` | `AsTag \| Component \| undefined` | 否 | - | The element or component this component should render as. Can be overwrite by `asChild` |
| `asChild` | `boolean \| undefined` | 否 | - | Change the default rendered element for the one passed as a child, merging their props and behavior. Read our [Composition](https://www.ydsz-vue.com/guides/composition.html) guide for more details. |
| `loading` | `boolean \| undefined` | 否 | - | - |
| `size` | `ButtonVariantSize` | 否 | - | - |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{}` | - |
| `tooltip` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly & { default?: ((props: {}) => any) \| undefined; } & { default?: ((props: {}) => any) \| undefined; } & { tooltip?: ((props: {}) => any) \| undefined; }` | - |
| `disabled` | `boolean` | - |
| `onClick` | `() => void` | - |
| `variant` | `"default" \| "destructive" \| "outline" \| "secondary" \| "ghost" \| "icon" \| "heavy" \| "link" \| null` | - |
| `tooltipDelayDuration` | `number` | - |
| `tooltipSide` | `"top" \| "bottom" \| "right" \| "left"` | - |
| `class` | `any` | - |
| `asChild` | `boolean \| undefined` | Change the default rendered element for the one passed as a child, merging their props and behavior. Read our [Composition](https://www.ydsz-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag \| Component \| undefined` | The element or component this component should render as. Can be overwrite by `asChild` |
| `size` | `ButtonVariantSize` | - |
| `loading` | `boolean \| undefined` | - |
| `tooltip` | `string \| undefined` | - |
