# YdStepper

========== 步骤条头部 ==========

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\stepper\YdStepper.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `size` | `StepperSize \| undefined` | 否 | `"md"` | 尺寸 |
| `steps` | `StepItem[]` | 是 | - | 步骤定义列表 |
| `defaultStep` | `number \| undefined` | 否 | `0` | 初始激活步骤索引 |
| `variant` | `StepperVariant \| undefined` | 否 | `"default"` | 外观样式：'default'（标准）\| 'dot' 点状 |
| `orientation` | `StepperOrientation \| undefined` | 否 | `"horizontal"` | 方向 |
| `finishIcon` | `string \| Component \| undefined` | 否 | - | 完成图标 |
| `activeStep` | `number \| undefined` | 否 | `0` | - |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `change` | `[payload: { index: number; step: StepItem; }]` | - |
| `next` | `[payload: { from: number; to: number; }]` | - |
| `prev` | `[payload: { from: number; to: number; }]` | - |
| `finish` | `[]` | - |
| `update:activeStep` | `unknown[]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{}` | - |
| `footer-left` | `{}` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly & { default?: ((props: {}) => any) \| undefined; } & { 'footer-left'?: ((props: {}) => any) \| undefined; }` | - |
| `orientation` | `StepperOrientation` | 方向 |
| `size` | `StepperSize` | 尺寸 |
| `variant` | `StepperVariant` | 外观样式：'default'（标准）\| 'dot' 点状 |
| `defaultStep` | `number` | 初始激活步骤索引 |
| `onChange` | `((payload: { index: number; step: StepItem; }) => any) \| undefined` | - |
| `onFinish` | `(() => any) \| undefined` | - |
| `steps` | `StepItem[]` | 步骤定义列表 |
| `finishIcon` | `string \| Component \| undefined` | 完成图标 |
| `activeStep` | `number \| undefined` | - |
| `onNext` | `((payload: { from: number; to: number; }) => any) \| undefined` | - |
| `onPrev` | `((payload: { from: number; to: number; }) => any) \| undefined` | - |
| `onUpdate:activeStep` | `((...args: unknown[]) => any) \| undefined` | - |
