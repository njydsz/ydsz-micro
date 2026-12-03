# image-editor

header

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\image-editor\image-editor.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `string \| undefined` | 否 | - | - |
| `src` | `string \| undefined` | 否 | - | 图片源 URL |
| `defaultCrop` | `ImageEditorRect \| undefined` | 否 | - | 裁剪区域默认值 |
| `aspectRatio` | `ImageEditorAspectRatio \| undefined` | 否 | `"free"` | 宽高比约束 |
| `showPreview` | `boolean \| undefined` | 否 | `true` | 是否显示预览 |
| `previewSize` | `number \| undefined` | 否 | `120` | 预览区尺寸 |
| `minCropSize` | `number \| undefined` | 否 | `20` | 最小裁剪尺寸 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| `cancel` | `[]` | - |
| `crop` | `[rect: ImageEditorRect]` | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `aspectRatio` | `ImageEditorAspectRatio` | 宽高比约束 |
| `showPreview` | `boolean` | 是否显示预览 |
| `previewSize` | `number` | 预览区尺寸 |
| `minCropSize` | `number` | 最小裁剪尺寸 |
| `class` | `string \| undefined` | - |
| `onCancel` | `(() => any) \| undefined` | - |
| `src` | `string \| undefined` | 图片源 URL |
| `defaultCrop` | `ImageEditorRect \| undefined` | 裁剪区域默认值 |
| `onCrop` | `((rect: ImageEditorRect) => any) \| undefined` | - |
| `getCropRect` | `() => ImageEditorRect \| null` | - |
| `applyCrop` | `() => Promise` | - |
| `reset` | `() => void` | - |
