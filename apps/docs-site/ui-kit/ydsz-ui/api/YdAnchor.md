# YdAnchor

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\anchor\YdAnchor.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `items` | `AnchorLinkItem[]` | 是 | - | 锚点配置 |
| `class` | `any` | 否 | - | 自定义类名 |
| `container` | `string | undefined` | 否 | `undefined` | 滚动容器 CSS 选择器（默认 window） |
| `offset` | `number | undefined` | 否 | `80` | 距离顶部的偏移量 |
| `activeKey` | `string | undefined` | 否 | `""` | 当前激活的锚点 key（受控） |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:activeKey` | `[key: string]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `link` | `{ item: AnchorLinkItem; }` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { link?: ((props: { item: AnchorLinkItem; }) => any) | undefined; }` | - |
| `offset` | `number` | 距离顶部的偏移量 |
| `container` | `string` | 滚动容器 CSS 选择器（默认 window） |
| `activeKey` | `string` | 当前激活的锚点 key（受控） |
| `class` | `any` | 自定义类名 |
| `items` | `AnchorLinkItem[]` | 锚点配置 |
| `onUpdate:activeKey` | `((key: string) => any) | undefined` | - |
