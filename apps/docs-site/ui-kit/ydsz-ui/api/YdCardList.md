# YdCardList

加载态骨架屏

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\card-list\YdCardList.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `any` | 否 | - | 自定义类名 |
| `loading` | `boolean | undefined` | 否 | `false` | 是否正在加载 |
| `loadingCount` | `number | undefined` | 否 | `6` | 加载数量 |
| `cols` | `number | undefined` | 否 | `3` | 列数 |
| `finished` | `boolean | undefined` | 否 | `false` | 是否无更多数据 |
| `gap` | `number | undefined` | 否 | `16` | 间距（px） |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `loadMore` | `[]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{}` | - |
| `loader` | `{ finished: boolean; }` | - |
| `empty` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { default?: ((props: {}) => any) | undefined; } & { loader?: ((props: { finished: boolean; }) => any) | undefined; } & { empty?: ((props: {}) => any) | undefined; }` | - |
| `loading` | `boolean` | 是否正在加载 |
| `gap` | `number` | 间距（px） |
| `loadingCount` | `number` | 加载数量 |
| `cols` | `number` | 列数 |
| `finished` | `boolean` | 是否无更多数据 |
| `class` | `any` | 自定义类名 |
| `onLoadMore` | `(() => any) | undefined` | - |
