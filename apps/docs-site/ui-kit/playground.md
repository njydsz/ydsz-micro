# 组件游乐场

在线挑选 `@ydsz-core/ydsz-ui` 任意组件、实时编辑 Props（JSON）与默认插槽内容并即时预览——用于新组件冒烟、视觉走查与 API 试验。

::: tip 说明
- 组件列表在页面加载后从包入口动态枚举（`Yd*` 前缀），无需手动维护清单；
- Props 必须是合法 JSON；解析失败时会在预览区上方提示且按空对象渲染；
- 部分依赖 Provider / 主题上下文的组件（消息类、浮层类）在独立预览中可能表现受限，完整行为请以 Storybook 与真实页面为准；
- 详细 API 见 [Primitives 原子组件 API](./ydsz-ui/primitives)。
:::

<ComponentPlayground />
