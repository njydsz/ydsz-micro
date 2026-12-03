# YdColorPicker

触发器

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\color-picker\YdColorPicker.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `any` | 否 | - | 自定义类名 |
| `allowClear` | `boolean \| undefined` | 否 | `true` | 是否允许清除 |
| `disabled` | `boolean \| undefined` | 否 | `false` | 是否禁用 |
| `format` | `"hex" \| "hex8" \| "hsl" \| "rgb" \| undefined` | 否 | `"hex"` | 输出格式 |
| `presets` | `PresetColor[][] \| undefined` | 否 | `[]` | 预设色板 |
| `showAlpha` | `boolean \| undefined` | 否 | `true` | 是否显示透明度 |
| `showInput` | `boolean \| undefined` | 否 | `true` | 是否显示文本输入框 |
| `size` | `"default" \| "large" \| "small" \| undefined` | 否 | `"default"` | 尺寸 |
| `modelValue` | `string \| undefined` | 否 | `"#3b82f6"` | 选中值（受控） |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:modelValue` | `[color: string]` | - |
| `change` | `[color: string]` | - |
| `formatChange` | `[format: "hex" \| "hsl" \| "rgb"]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `disabled` | `boolean` | 是否禁用 |
| `modelValue` | `string` | 选中值（受控） |
| `size` | `"default" \| "large" \| "small"` | 尺寸 |
| `allowClear` | `boolean` | 是否允许清除 |
| `format` | `"hex" \| "hex8" \| "hsl" \| "rgb"` | 输出格式 |
| `presets` | `PresetColor[][]` | 预设色板 |
| `showAlpha` | `boolean` | 是否显示透明度 |
| `showInput` | `boolean` | 是否显示文本输入框 |
| `class` | `any` | 自定义类名 |
| `onUpdate:modelValue` | `((color: string) => any) \| undefined` | - |
| `onChange` | `((color: string) => any) \| undefined` | - |
| `onFormatChange` | `((format: "hex" \| "hsl" \| "rgb") => any) \| undefined` | - |
