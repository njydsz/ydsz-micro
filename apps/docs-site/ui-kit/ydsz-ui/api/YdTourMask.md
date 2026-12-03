# YdTourMask

Spotlight cutout: 巨大的 box-shadow 覆盖遮罩层，仅在目标区域透出透明

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\tour\YdTourMask.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `rect` | `DOMRect \| null` | 是 | - | 目标元素边界矩形（null 时全屏遮罩无孔洞） |
| `show` | `boolean` | 是 | - | 是否显示遮罩 |
| `closable` | `boolean` | 否 | `false` | 是否响应点击关闭 |
| `zIndex` | `number \| undefined` | 否 | `1000` | 遮罩 z-index |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `clickMask` | `[]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `zIndex` | `number` | 遮罩 z-index |
| `closable` | `boolean` | 是否响应点击关闭 |
| `rect` | `DOMRect \| null` | 目标元素边界矩形（null 时全屏遮罩无孔洞） |
| `show` | `boolean` | 是否显示遮罩 |
| `onClickMask` | `(() => any) \| undefined` | - |
