# YdTextarea

字符计数

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\textarea\YdTextarea.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `ClassValue \| undefined` | 否 | - | - |
| `defaultValue` | `string \| number \| undefined` | 否 | - | - |
| `modelValue` | `string \| number \| undefined` | 否 | - | - |
| `autosize` | `boolean \| AutosizeConfig \| undefined` | 否 | - | 自动增高：true 开启默认配置，或传入 AutosizeConfig |
| `resize` | `TextareaResize \| undefined` | 否 | `"vertical"` | 拉伸控制 |
| `placeholder` | `string \| undefined` | 否 | - | 占位符 |
| `maxlength` | `number \| undefined` | 否 | - | 最大字符数 |
| `isShowCount` | `boolean \| undefined` | 否 | - | 是否显示字数统计 |
| `disabled` | `boolean \| undefined` | 否 | - | 禁用 |
| `readonly` | `boolean \| undefined` | 否 | - | 只读 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:modelValue` | `[payload: string \| number]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `resize` | `TextareaResize` | 拉伸控制 |
| `class` | `ClassValue \| undefined` | - |
| `disabled` | `boolean \| undefined` | 禁用 |
| `modelValue` | `string \| number \| undefined` | - |
| `defaultValue` | `string \| number \| undefined` | - |
| `onUpdate:modelValue` | `((payload: string \| number) => any) \| undefined` | - |
| `placeholder` | `string \| undefined` | 占位符 |
| `readonly` | `boolean \| undefined` | 只读 |
| `isShowCount` | `boolean \| undefined` | 是否显示字数统计 |
| `maxlength` | `number \| undefined` | 最大字符数 |
| `autosize` | `boolean \| AutosizeConfig \| undefined` | 自动增高：true 开启默认配置，或传入 AutosizeConfig |
