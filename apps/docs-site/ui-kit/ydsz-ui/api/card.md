# card

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\card\card.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `string \| undefined` | 否 | - | 自定义 CSS class |
| `disabled` | `boolean \| undefined` | 否 | `false` | 是否禁用 |
| `open` | `boolean \| undefined` | 否 | `false` | 是否可见（受控模式） |
| `padding` | `CardPadding \| undefined` | 否 | `"md"` | 内边距级别 |
| `shadow` | `CardShadow \| undefined` | 否 | `"low"` | 阴影级别 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `confirm` | `[]` | - |
| `cancel` | `[]` | - |
| `update:open` | `[value: boolean]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `header` | `{}` | - |
| `default` | `{}` | - |
| `footer` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly & { header?: ((props: {}) => any) \| undefined; } & { default?: ((props: {}) => any) \| undefined; } & { footer?: ((props: {}) => any) \| undefined; }` | - |
| `disabled` | `boolean` | 是否禁用 |
| `open` | `boolean` | 是否可见（受控模式） |
| `padding` | `CardPadding` | 内边距级别 |
| `shadow` | `CardShadow` | 阴影级别 |
| `class` | `string \| undefined` | 自定义 CSS class |
| `onConfirm` | `(() => any) \| undefined` | - |
| `onCancel` | `(() => any) \| undefined` | - |
| `onUpdate:open` | `((value: boolean) => any) \| undefined` | - |
