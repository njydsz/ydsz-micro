# YdFloatButtonGroup

按钮组内容

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\float-button-group\YdFloatButtonGroup.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `string | undefined` | 否 | - | 自定义 CSS class |
| `direction` | `FloatButtonGroupDirection | undefined` | 否 | `"up"` | 展开方向，默认 'up' |
| `icon` | `Component | undefined` | 否 | `undefined` | 触发器图标（传入时作为默认触发器的图标） |
| `open` | `boolean | undefined` | 否 | `false` | 是否展开（支持 v-model:open） |
| `key` | `PropertyKey | undefined` | 否 | - | - |
| `ref` | `VNodeRef | undefined` | 否 | - | - |
| `ref_for` | `boolean | undefined` | 否 | - | - |
| `ref_key` | `string | undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:open` | `[value: boolean]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{}` | - |
| `trigger` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly<InternalSlots> & { default?: ((props: {}) => any) | undefined; } & { trigger?: ((props: {}) => any) | undefined; }` | - |
| `open` | `boolean` | 是否展开（支持 v-model:open） |
| `icon` | `Component` | 触发器图标（传入时作为默认触发器的图标） |
| `direction` | `FloatButtonGroupDirection` | 展开方向，默认 'up' |
| `class` | `string | undefined` | 自定义 CSS class |
| `onUpdate:open` | `((value: boolean) => any) | undefined` | - |
