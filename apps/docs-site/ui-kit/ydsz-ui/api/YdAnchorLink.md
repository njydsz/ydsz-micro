# YdAnchorLink

激活指示器

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\anchor\YdAnchorLink.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `item` | `AnchorLinkItem` | 是 | - | - |
| `activeKey` | `string | undefined` | 否 | - | - |
| `offset` | `number | undefined` | 否 | - | - |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `link` | `{ item: AnchorLinkItem; }` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { link?: ((props: { item: AnchorLinkItem; }) => any) | undefined; }` | - |
| `offset` | `number | undefined` | - |
| `activeKey` | `string | undefined` | - |
| `item` | `AnchorLinkItem` | - |
| `onSelect` | `((key: string) => void) | undefined` | - |
