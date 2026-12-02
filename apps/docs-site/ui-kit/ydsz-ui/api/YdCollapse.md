# YdCollapse

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\collapse\YdCollapse.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `any` | 否 | - | 自定义类名 |
| `accordion` | `boolean | undefined` | 否 | `false` | 手风琴模式 |
| `defaultActiveKeys` | `string[] | undefined` | 否 | `[]` | 默认展开的 key |
| `activeKeys` | `string[] | undefined` | 否 | - | 受控展开 key |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `change` | `[keys: string[]]` | - |
| `update:activeKeys` | `[keys: string[]]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { default?: ((props: {}) => any) | undefined; }` | - |
| `accordion` | `boolean` | 手风琴模式 |
| `defaultActiveKeys` | `string[]` | 默认展开的 key |
| `class` | `any` | 自定义类名 |
| `onChange` | `((keys: string[]) => any) | undefined` | - |
| `activeKeys` | `string[] | undefined` | 受控展开 key |
| `onUpdate:activeKeys` | `((keys: string[]) => any) | undefined` | - |
