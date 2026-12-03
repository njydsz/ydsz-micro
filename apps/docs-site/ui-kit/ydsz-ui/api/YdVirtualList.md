# YdVirtualList

spacer 撑出总高度，生成符合内容比例的滚动条

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\virtual-table\YdVirtualList.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `items` | `unknown[]` | 是 | - | 数据源 |
| `itemHeight` | `number \| undefined` | 否 | `32` | 每项的预估高度（像素），默认 32 |
| `scrollHeight` | `number \| undefined` | 否 | `256` | 视口高度（像素），默认 256 |
| `overscan` | `number \| undefined` | 否 | `5` | 上下两侧额外渲染的缓冲项数，默认 5 |
| `getKey` | `((item: unknown, index: number) => string \| number) \| undefined` | 否 | - | 从数据项提取唯一 key 的函数 |
| `class` | `string \| undefined` | 否 | - | 自定义类名 |
| `tabindex` | `number \| undefined` | 否 | - | 容器 tabindex |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{ items: VisibleItem[]; totalHeight: number; offsetY: number; }` | - |
