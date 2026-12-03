# table

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\table\table.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `string \| undefined` | 否 | - | 自定义 CSS class |
| `disabled` | `boolean \| undefined` | 否 | `false` | 是否禁用 |
| `open` | `boolean \| undefined` | 否 | `false` | 是否可见（受控模式） |
| `striped` | `boolean \| undefined` | 否 | `false` | 是否显示斑马纹 |
| `bordered` | `boolean \| undefined` | 否 | `true` | 是否显示全边框 |
| `size` | `TableSize \| undefined` | 否 | `"md"` | 尺寸 |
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
| `size` | `TableSize` | 尺寸 |
| `bordered` | `boolean` | 是否显示全边框 |
| `striped` | `boolean` | 是否显示斑马纹 |
| `class` | `string \| undefined` | 自定义 CSS class |
| `onConfirm` | `(() => any) \| undefined` | - |
| `onCancel` | `(() => any) \| undefined` | - |
| `onUpdate:open` | `((value: boolean) => any) \| undefined` | - |
