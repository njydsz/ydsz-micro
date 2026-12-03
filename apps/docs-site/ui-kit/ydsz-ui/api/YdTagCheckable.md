# YdTagCheckable

可选标签 —— 支持 v-model:checked 双向绑定。 用法：

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\tag\YdTagCheckable.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `checked` | `boolean \| undefined` | 否 | `false` | 是否选中 |
| `variant` | `"default" \| "info" \| "success" \| "warning" \| "primary" \| "destructive" \| undefined` | 否 | `"default"` | 标签变体样式 |
| `class` | `ClassValue` | 否 | - | 自定义 class |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `change` | `[value: boolean]` | - |
| `update:checked` | `[value: boolean]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly & { default?: ((props: {}) => any) \| undefined; }` | - |
| `variant` | `"default" \| "info" \| "success" \| "warning" \| "primary" \| "destructive"` | 标签变体样式 |
| `checked` | `boolean` | 是否选中 |
| `class` | `ClassValue` | 自定义 class |
| `onChange` | `((value: boolean) => any) \| undefined` | - |
| `onUpdate:checked` | `((value: boolean) => any) \| undefined` | - |
