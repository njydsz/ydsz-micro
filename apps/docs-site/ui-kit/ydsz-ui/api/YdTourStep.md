# YdTourStep

右上角关闭按钮

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\tour\YdTourStep.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `step` | `TourStep` | 是 | - | 当前步骤数据 |
| `currentIndex` | `number` | 是 | - | 当前步骤索引（0-based） |
| `totalSteps` | `number` | 是 | - | 总步骤数 |
| `style` | `{ left: string; top: string; }` | 是 | - | 面板定位样式 |
| `globalPrevText` | `string` | 是 | - | 全局按钮文字覆盖 |
| `globalNextText` | `string` | 是 | - | - |
| `globalSkipText` | `string` | 是 | - | - |
| `globalFinishText` | `string` | 是 | - | - |
| `zIndex` | `number \| undefined` | 否 | `1010` | 面板 z-index |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `close` | `[]` | - |
| `next` | `[]` | - |
| `prev` | `[]` | - |
| `finish` | `[]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `zIndex` | `number` | 面板 z-index |
| `style` | `{ left: string; top: string; }` | 面板定位样式 |
| `onClose` | `(() => any) \| undefined` | - |
| `onFinish` | `(() => any) \| undefined` | - |
| `step` | `TourStep` | 当前步骤数据 |
| `onNext` | `(() => any) \| undefined` | - |
| `onPrev` | `(() => any) \| undefined` | - |
| `currentIndex` | `number` | 当前步骤索引（0-based） |
| `totalSteps` | `number` | 总步骤数 |
| `globalPrevText` | `string` | 全局按钮文字覆盖 |
| `globalNextText` | `string` | - |
| `globalSkipText` | `string` | - |
| `globalFinishText` | `string` | - |
