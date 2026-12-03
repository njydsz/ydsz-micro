# YdCascader

触发器

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\cascader\YdCascader.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `allowClear` | `boolean \| undefined` | 否 | `true` | - |
| `class` | `any` | 否 | - | - |
| `disabled` | `boolean \| undefined` | 否 | `false` | - |
| `expandTrigger` | `"hover" \| "click" \| undefined` | 否 | `"click"` | - |
| `modelValue` | `(string \| number)[] \| undefined` | 否 | `[]` | - |
| `options` | `CascaderOption[]` | 否 | `[]` | - |
| `placeholder` | `string \| undefined` | 否 | `undefined` | - |
| `showSearch` | `CascaderShowSearch \| undefined` | 否 | `false` | - |
| `size` | `"default" \| "large" \| "small" \| undefined` | 否 | `"default"` | - |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:modelValue` | `[value: (string \| number)[]]` | - |
| `change` | `[value: (string \| number)[], selectedOptions: CascaderOption[]]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `disabled` | `boolean` | - |
| `modelValue` | `(string \| number)[]` | - |
| `size` | `"default" \| "large" \| "small"` | - |
| `showSearch` | `CascaderShowSearch` | - |
| `placeholder` | `string` | - |
| `options` | `CascaderOption[]` | - |
| `allowClear` | `boolean` | - |
| `expandTrigger` | `"hover" \| "click"` | - |
| `class` | `any` | - |
| `onUpdate:modelValue` | `((value: (string \| number)[]) => any) \| undefined` | - |
| `onChange` | `((value: (string \| number)[], selectedOptions: CascaderOption[]) => any) \| undefined` | - |
