# YdScrollBar

滚动区域的滚动条：默认纵向，通过 orientation 切换横竖两套尺寸与内边距。 加 touch-none 是移动端的关键 —— 否则浏览器会把滚动条上的触摸判定为页面滚动手势，

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\scroll-area\YdScrollBar.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `orientation` | `"vertical" \| "horizontal" \| undefined` | 否 | `"vertical"` | The orientation of the scrollbar |
| `forceMount` | `boolean \| undefined` | 否 | - | Used to force mounting when more control is needed. Useful when controlling animation with Vue animation libraries. |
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
| `orientation` | `"vertical" \| "horizontal"` | The orientation of the scrollbar |
| `class` | `any` | - |
| `asChild` | `boolean \| undefined` | Change the default rendered element for the one passed as a child, merging their props and behavior. Read our [Composition](https://www.radix-vue.com/guides/composition.html) guide for more details. |
| `as` | `AsTag \| Component \| undefined` | The element or component this component should render as. Can be overwritten by `asChild`. |
| `forceMount` | `boolean \| undefined` | Used to force mounting when more control is needed. Useful when controlling animation with Vue animation libraries. |
