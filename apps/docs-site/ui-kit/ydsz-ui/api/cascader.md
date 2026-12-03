# cascader

触发器

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\cascader\cascader.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `string \| undefined` | 否 | - | 自定义 CSS class |
| `options` | `CascaderOption[]` | 是 | - | 级联数据 |
| `multiple` | `boolean \| undefined` | 否 | `false` | 是否多选 |
| `searchable` | `boolean \| undefined` | 否 | `false` | 是否可搜索 |
| `placeholder` | `string \| undefined` | 否 | - | 占位文案 |
| `isDisabled` | `boolean \| undefined` | 否 | - | 是否禁用 |
| `allowClear` | `boolean \| undefined` | 否 | `true` | 是否支持清除 |
| `strategy` | `"any" \| "leaf" \| undefined` | 否 | `"any"` | 选择策略：any-任意节点 \| leaf-仅叶子节点 |
| `separator` | `string \| undefined` | 否 | `" / "` | 分隔符 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:value` | `[value: (string \| number)[] \| (string \| number)[][]]` | - |
| `expand` | `[path: CascaderOption[]]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `multiple` | `boolean` | 是否多选 |
| `separator` | `string` | 分隔符 |
| `allowClear` | `boolean` | 是否支持清除 |
| `searchable` | `boolean` | 是否可搜索 |
| `strategy` | `"any" \| "leaf"` | 选择策略：any-任意节点 \| leaf-仅叶子节点 |
| `class` | `string \| undefined` | 自定义 CSS class |
| `isDisabled` | `boolean \| undefined` | 是否禁用 |
| `placeholder` | `string \| undefined` | 占位文案 |
| `options` | `CascaderOption[]` | 级联数据 |
| `onUpdate:value` | `((value: (string \| number)[] \| (string \| number)[][]) => any) \| undefined` | - |
| `onExpand` | `((path: CascaderOption[]) => any) \| undefined` | - |
