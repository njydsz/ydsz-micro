# YdSpinner

全屏级加载指示器：铺满父容器并加背景模糊，用于页面或大区块的整体加载态。 与 loading 共用同一套延迟策略：spinning 变为 true 后先等 minLoadingTime（默认 50ms），

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\spinner\YdSpinner.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `class` | `string \| undefined` | 否 | - | - |
| `minLoadingTime` | `number \| undefined` | 否 | `50` | - |
| `spinning` | `boolean \| undefined` | 否 | - | - |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `minLoadingTime` | `number` | - |
| `class` | `string \| undefined` | - |
| `spinning` | `boolean \| undefined` | - |
