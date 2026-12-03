# YdBackTop

回到顶部悬浮按钮：滚动超过阈值后出现，点击平滑滚回顶部。 显隐与滚动行为全部委托给 useBackTop，本组件只负责定位与呈现，

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\back-top\YdBackTop.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `bottom` | `number \| undefined` | 否 | `20` | 距视口底部的距离（px），默认 40 |
| `isGroup` | `boolean \| undefined` | 否 | `false` | 是否处于悬浮按钮组中；为真时由外层容器统一定位，自身的 bottom/right 不再单独生效 |
| `right` | `number \| undefined` | 否 | `24` | 距视口右侧的距离（px），默认 40 |
| `target` | `string \| undefined` | 否 | `""` | 滚动容器的 CSS 选择器；省略时监听整个文档。 |
| `visibilityHeight` | `number \| undefined` | 否 | `200` | 滚动距离超过该值（px）后按钮才显示，默认 200，避免短页面出现无意义的按钮 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `target` | `string` | 滚动容器的 CSS 选择器；省略时监听整个文档。 |
| `bottom` | `number` | 距视口底部的距离（px），默认 40 |
| `isGroup` | `boolean` | 是否处于悬浮按钮组中；为真时由外层容器统一定位，自身的 bottom/right 不再单独生效 |
| `right` | `number` | 距视口右侧的距离（px），默认 40 |
| `visibilityHeight` | `number` | 滚动距离超过该值（px）后按钮才显示，默认 200，避免短页面出现无意义的按钮 |
