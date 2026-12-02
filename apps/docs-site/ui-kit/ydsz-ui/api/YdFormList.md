# YdFormList

YdFormList —— 声明式动态字段列表容器（对标 AntD Form.List）。 <p>在 vee-validate Form 上下文中使用，通过 default 插槽暴露：

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\form\YdFormList.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `name` | `any` | 是 | - | vee-validate Path 路径，例如 'contacts' 或 'items'。 <p>路径对应的 T[] 会自动通过 Form 的 initialValues 初始化。 |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{ fields: FormListFieldEntry<unknown>[]; add: (value?: Partial<unknown> | undefined) => void; remove: (index: number) => void; move: (from: number, to: number) => void; insert: (index: number, value?: Partial<...> | undefined) => void; replace: (index: number, value: Partial<...>) => void; reset: (values: Partial<.....` | - |
