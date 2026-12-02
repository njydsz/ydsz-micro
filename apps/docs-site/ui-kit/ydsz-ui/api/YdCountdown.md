# YdCountdown

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\countdown\YdCountdown.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `any` | 否 | - | - |
| `format` | `string | undefined` | 否 | `"DD:HH:mm:ss"` | 格式字符串 DD:HH:mm:ss |
| `prefix` | `string | undefined` | 否 | - | 前缀 |
| `suffix` | `string | undefined` | 否 | - | 后缀 |
| `target` | `number` | 是 | - | 目标时间（ms 时间戳） |
| `autoStart` | `boolean | undefined` | 否 | `true` | 是否自动开始 |
| `valueStyle` | `Record<string, string> | undefined` | 否 | - | 数值是否高亮 |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `change` | `[timeLeft: number]` | - |
| `finish` | `[]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `format` | `string` | 格式字符串 DD:HH:mm:ss |
| `autoStart` | `boolean` | 是否自动开始 |
| `class` | `any` | - |
| `target` | `number` | 目标时间（ms 时间戳） |
| `onChange` | `((timeLeft: number) => any) | undefined` | - |
| `prefix` | `string | undefined` | 前缀 |
| `suffix` | `string | undefined` | 后缀 |
| `valueStyle` | `Record<string, string> | undefined` | 数值是否高亮 |
| `onFinish` | `(() => any) | undefined` | - |
