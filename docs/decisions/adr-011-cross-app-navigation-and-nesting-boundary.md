# ADR-011: 跨应用导航 API 与嵌套微前端边界

- **状态**: 提议（Proposed，待评）
- **决策人**: ydsz-team
- **关联**: [设计文档](../designs/micro-kernel-optimization-design-2026-12-01.md)
- **关联代码**: `comm/effects/micro-kernel/src/kernel-router.ts`、`kernel.ts`、`comm/constants/src/micro-apps.ts`、`main/src/hooks/use-tabbar-micro-sync.ts`

## 背景

当前路由/导航链路存在三处断点：

1. `MicroRuntime.navigateTo(path)` 仅执行 `history.pushState`，由 history 补丁间接派发 `route-change`。业务侧要做"跳到某子应用的某页面"必须自行拼接 basename、自行处理 tab 复用与权限拦截，菜单与标签栏各写一套。
2. `MicroAppConfig.parentKernelName` 被声明为"嵌套微前端方向性预留"，但内核**完全忽略**该字段：既不检测也不告警。若未来有人真的配置嵌套，会静默出错。
3. 子应用内部 404 / 无权限不会通知宿主，宿主也无法在统一位置兜底；排障只能靠子应用各自实现。

## 决策

### 1. 新增跨应用导航 API（内核 + 主壳两层）

```ts
// micro-runtime 接口层
navigateToApp(appName: string, subPath?: string, options?: {
  newTab?: boolean;      // 是否强制新开 tab（默认复用已打开的同应用 tab）
  replace?: boolean;     // replaceState vs pushState
  state?: Record<string, unknown>; // 透传给 onRouteActivate 守卫
}): Promise<{ ok: boolean; reason?: 'permission' | 'unknown-app' | 'blocked' }>
```

实现约束：

- 内核只负责"解析目标 app + basename 拼接 + 触发 `onRouteActivate` 守卫 + 调用 `switchToApp`/仅改路由"；**tab 的打开/复用交给主壳钩子**（`use-tabbar-micro-sync` 已有 per-app 会话状态），通过回调注入避免内核依赖 Vue。
- 返回结构化结果，禁止"静默失败"；权限拒绝走既有 `onRouteActivate` 语义。
- 保留 `navigateTo(path)` 作为底层原语（兼容与测试用），文档标注为新代码勿用。

### 2. 嵌套微前端：明确不支持并启动即检测

- 内核 `registerApps` / `addApp` 时若发现 `parentKernelName` 被设置，抛 `KernelErrorCode` 明确错误并提示"当前版本不支持嵌套微前端"，避免静默忽略。
- README / ADR-001 演进约束中写明该边界与重新评估条件（出现真实嵌套业务诉求时另立 ADR）。

### 3. 子应用异常路由上联宿主

- 子应用通过 `microBridge.send('router-error', { path, type: 'not-found' | 'forbidden' })` 上联；主壳在全局位置渲染统一兜底或记录监控（ADR-006）。
- action 契约纳入 P1-1 的 typed bridge 一并定义。

## 后果

- 正面：菜单/tabbar/命令面板/子应用内跳转收敛到同一 API，权限与离开确认只写一处；嵌套误配从静默变显性。
- 负面：内核需要新增回调注入点（约一个接口字段 + 一个 HOC），主壳装配代码微调；旧调用方需迁移（可提供一次性 codemod）。
- 回滚：新 API 为增量；`parentKernelName` 报错可用 env 开关降级为 warn。

## 验收标准

1. `navigateToApp` 单测覆盖：正常跳转、basename 拼接、权限拒绝、未知应用、newTab/replace 分支。
2. 主壳菜单与标签栏改为调用该 API，删除手工拼 prefix 的重复代码。
3. 构造带 `parentKernelName` 的注册配置，启动日志出现明确报错信息。
4. 子应用发送 `router-error` 后宿主可观测（事件或监控各选其一，验收时以监控为准）。
