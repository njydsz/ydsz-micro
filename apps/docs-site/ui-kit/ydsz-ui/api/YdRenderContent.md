# YdRenderContent

把「内容」这一概念收敛成统一入口：content 同时接受组件、渲染函数与普通字符串， 让上层（表格列、菜单项、提示文案）不必各自判断类型再分支渲染。

> 源文件：`comm\@core\ui-kit\ydsz-ui\src\components\render-content\YdRenderContent.vue`

## Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| `content` | `string \| Component \| (() => unknown) \| undefined` | 否 | `undefined` | 渲染内容：组件、函数或字符串 |
| `renderBr` | `boolean \| undefined` | 否 | `false` | 是否将字符串换行符渲染为段落 |
| `key` | `PropertyKey \| undefined` | 否 | - | - |
| `ref` | `VNodeRef \| undefined` | 否 | - | - |
| `ref_for` | `boolean \| undefined` | 否 | - | - |
| `ref_key` | `string \| undefined` | 否 | - | - |
| `class` | `unknown` | 否 | - | - |
| `style` | `unknown` | 否 | - | - |

## Expose

| 方法/属性 | 类型 | 说明 |
|-----------|------|------|
| `content` | `string \| Component \| (() => unknown)` | 渲染内容：组件、函数或字符串 |
| `renderBr` | `boolean` | 是否将字符串换行符渲染为段落 |
