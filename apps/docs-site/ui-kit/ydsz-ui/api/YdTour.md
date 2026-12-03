# YdTour

YdTour —— 漫游引导主控制器。 对标 EP Tour / ANT Tour 的完整引导能力：

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\tour\YdTour.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `steps` | `TourStep[]` | 是 | - | 引导步骤数据。 变更数组长度时若 currentStep 将越界，自动归位到最后一步。 |
| `modelValue` | `number \| undefined` | 否 | `0` | 当前步骤索引（v-model） |
| `visible` | `boolean \| undefined` | 否 | `false` | 是否可见（v-model:visible） |
| `mask` | `boolean \| undefined` | 否 | `true` | 全局遮罩开关，默认 true |
| `closeOnClickMask` | `boolean \| undefined` | 否 | `false` | 全局点击遮罩关闭，默认 false |
| `prevText` | `string \| undefined` | 否 | `"\u4E0A\u4E00\u6B65"` | 全局上一步按钮文字，默认 '上一步' |
| `nextText` | `string \| undefined` | 否 | `"\u4E0B\u4E00\u6B65"` | 全局下一步按钮文字，默认 '下一步' |
| `skipText` | `string \| undefined` | 否 | `"\u8DF3\u8FC7"` | 全局跳过按钮文字，默认 '跳过' |
| `finishText` | `string \| undefined` | 否 | `"\u5B8C\u6210"` | 全局完成按钮文字，默认 '完成' |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:modelValue` | `[index: number]` | - |
| `change` | `[index: number, step: TourStep]` | - |
| `close` | `[]` | - |
| `finish` | `[]` | - |
| `update:visible` | `[visible: boolean]` | - |

## Slots

| 名称 | Props | 说明 |
|------|-------|------|
| `default` | `{ current: number; step: TourStep \| undefined; }` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `$slots` | `Readonly & { default?: ((props: { current: number; step: TourStep \| undefined; }) => any) \| undefined; }` | - |
| `modelValue` | `number` | 当前步骤索引（v-model） |
| `mask` | `boolean` | 全局遮罩开关，默认 true |
| `visible` | `boolean` | 是否可见（v-model:visible） |
| `closeOnClickMask` | `boolean` | 全局点击遮罩关闭，默认 false |
| `prevText` | `string` | 全局上一步按钮文字，默认 '上一步' |
| `nextText` | `string` | 全局下一步按钮文字，默认 '下一步' |
| `skipText` | `string` | 全局跳过按钮文字，默认 '跳过' |
| `finishText` | `string` | 全局完成按钮文字，默认 '完成' |
| `onUpdate:modelValue` | `((index: number) => any) \| undefined` | - |
| `onChange` | `((index: number, step: TourStep) => any) \| undefined` | - |
| `onClose` | `(() => any) \| undefined` | - |
| `onFinish` | `(() => any) \| undefined` | - |
| `steps` | `TourStep[]` | 引导步骤数据。 变更数组长度时若 currentStep 将越界，自动归位到最后一步。 |
| `onUpdate:visible` | `((visible: boolean) => any) \| undefined` | - |
