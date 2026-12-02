# YdSpin

全屏模式

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\spin\YdSpin.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `any` | 否 | - | 自定义类名 |
| `fullscreen` | `boolean | undefined` | 否 | `false` | 是否全屏 |
| `delay` | `number | undefined` | 否 | `0` | 延迟显示（ms） |
| `size` | `"default" | "large" | "small" | undefined` | 否 | `"default"` | 尺寸 |
| `spinning` | `boolean | undefined` | 否 | `true` | 是否激活 |
| `tip` | `string | undefined` | 否 | `""` | 描述文案 |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { default?: ((props: {}) => any) | undefined; }` | - |
| `size` | `"default" | "large" | "small"` | 尺寸 |
| `fullscreen` | `boolean` | 是否全屏 |
| `delay` | `number` | 延迟显示（ms） |
| `spinning` | `boolean` | 是否激活 |
| `tip` | `string` | 描述文案 |
| `class` | `any` | 自定义类名 |
