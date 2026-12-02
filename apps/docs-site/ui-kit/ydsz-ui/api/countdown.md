# countdown

标题插槽

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\countdown\countdown.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `string | undefined` | 否 | - | 自定义 CSS class |
| `value` | `number | Date | undefined` | 否 | - | 目标结束时间戳（毫秒）或 Date 对象 |
| `format` | `string | undefined` | 否 | `"HH:mm:ss"` | 格式化模板，默认 'HH:mm:ss'，支持 DD / HH / mm / ss / SSS |
| `prefix` | `string | undefined` | 否 | - | 前缀文字 |
| `suffix` | `string | undefined` | 否 | - | 后缀文字 |
| `title` | `string | undefined` | 否 | - | 标题 |
| `valueStyle` | `Record<string, string> | undefined` | 否 | - | 数值自定义样式 |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `change` | `[time: CountdownTime]` | - |
| `finish` | `[]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `title` | `{}` | - |
| `prefix` | `{}` | - |
| `default` | `{ time: CountdownTime; display: string; }` | - |
| `suffix` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { title?: ((props: {}) => any) | undefined; } & { prefix?: ((props: {}) => any) | undefined; } & { default?: ((props: { time: CountdownTime; display: string; }) => any) | undefined; } & { ...; }` | - |
| `format` | `string` | 格式化模板，默认 'HH:mm:ss'，支持 DD / HH / mm / ss / SSS |
| `class` | `string | undefined` | 自定义 CSS class |
| `value` | `number | Date | undefined` | 目标结束时间戳（毫秒）或 Date 对象 |
| `onChange` | `((time: CountdownTime) => any) | undefined` | - |
| `title` | `string | undefined` | 标题 |
| `prefix` | `string | undefined` | 前缀文字 |
| `suffix` | `string | undefined` | 后缀文字 |
| `valueStyle` | `Record<string, string> | undefined` | 数值自定义样式 |
| `onFinish` | `(() => any) | undefined` | - |
