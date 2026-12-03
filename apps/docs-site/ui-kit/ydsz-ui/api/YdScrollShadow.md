# YdScrollShadow

带滚动边界阴影的滚动容器：在 YdScrollArea 之上叠加四边渐变阴影， 用视觉暗示「还有内容可滚」，避免用户误以为列表已经到底。

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\scrollbar\YdScrollShadow.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `ClassType \| undefined` | 否 | `""` | - |
| `horizontal` | `boolean \| undefined` | 否 | `false` | - |
| `scrollBarClass` | `ClassType \| undefined` | 否 | - | - |
| `shadow` | `boolean \| undefined` | 否 | `false` | - |
| `shadowBorder` | `boolean \| undefined` | 否 | `false` | - |
| `shadowBottom` | `boolean \| undefined` | 否 | `true` | - |
| `shadowLeft` | `boolean \| undefined` | 否 | `false` | - |
| `shadowRight` | `boolean \| undefined` | 否 | `false` | - |
| `shadowTop` | `boolean \| undefined` | 否 | `true` | - |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `scrollAt` | `[{ bottom: boolean; left: boolean; right: boolean; top: boolean; }]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly & { default?: ((props: {}) => any) \| undefined; }` | - |
| `class` | `ClassType` | - |
| `horizontal` | `boolean` | - |
| `shadow` | `boolean` | - |
| `shadowBorder` | `boolean` | - |
| `shadowBottom` | `boolean` | - |
| `shadowLeft` | `boolean` | - |
| `shadowRight` | `boolean` | - |
| `shadowTop` | `boolean` | - |
| `scrollBarClass` | `ClassType \| undefined` | - |
| `onScrollAt` | `((args_0: { bottom: boolean; left: boolean; right: boolean; top: boolean; }) => any) \| undefined` | - |
