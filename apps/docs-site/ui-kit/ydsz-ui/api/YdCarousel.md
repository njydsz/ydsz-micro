# YdCarousel

内容区

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\carousel\YdCarousel.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `autoplay` | `boolean | undefined` | 否 | `false` | 自动播放 |
| `autoplaySpeed` | `number | undefined` | 否 | `3000` | 自动播放间隔（ms） |
| `class` | `any` | 否 | - | - |
| `dots` | `boolean | undefined` | 否 | `true` | 是否显示指示 dots |
| `effect` | `Effect | undefined` | 否 | `"slide"` | 切换效果 |
| `loop` | `boolean | undefined` | 否 | `true` | 是否循环 |
| `arrows` | `boolean | undefined` | 否 | `true` | 是否显示切换箭头 |
| `current` | `number | undefined` | 否 | `0` | 当前索引（受控） |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `change` | `[index: number]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{ activeIndex: number; }` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { default?: ((props: { activeIndex: number; }) => any) | undefined; }` | - |
| `autoplay` | `boolean` | 自动播放 |
| `autoplaySpeed` | `number` | 自动播放间隔（ms） |
| `dots` | `boolean` | 是否显示指示 dots |
| `effect` | `Effect` | 切换效果 |
| `loop` | `boolean` | 是否循环 |
| `arrows` | `boolean` | 是否显示切换箭头 |
| `current` | `number` | 当前索引（受控） |
| `class` | `any` | - |
| `onChange` | `((index: number) => any) | undefined` | - |
| `next` | `() => void` | - |
| `prev` | `() => void` | - |
| `switchTo` | `(index: number) => void` | - |
