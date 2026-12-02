# YdTabPane

便利性 wrapper：渲染为 YdTabsTrigger，label 和 name 只声明一次。推荐与 YdTabsContent 配对使用。

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\tabs\YdTabPane.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `label` | `string` | 是 | - | 标签页显示文本 |
| `name` | `string` | 是 | - | 标签页唯一标识（与 YdTabsContent 的 value 配对） |
| `disabled` | `boolean | undefined` | 否 | `false` | 是否禁用 |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `label` | `{}` | - |
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { label?: ((props: {}) => any) | undefined; } & { default?: ((props: {}) => any) | undefined; }` | - |
| `disabled` | `boolean` | 是否禁用 |
| `label` | `string` | 标签页显示文本 |
| `name` | `string` | 标签页唯一标识（与 YdTabsContent 的 value 配对） |
