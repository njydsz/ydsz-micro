/**
 * 跨应用导航与嵌套边界测试（v4.5 P1-07 / P1-09）
 *
 * @path comm\effects\micro-kernel\src\kernel-navigation.test.ts
 * @author ydsz-team
 * @since 4.5.0
 */

import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import type { MicroAppConfig } from '@ydsz/micro-runtime';

import { createKernel } from './kernel';
import { KernelError } from './error-boundary';

function makeApp(name: string, activeRule: string, extra: Record<string, unknown> = {}) {
  return {
    name,
    entry: `http://localhost:5600/${name}/`,
    container: '#subapp-container',
    activeRule,
    ...extra,
  } as MicroAppConfig;
}

describe('navigateToApp', () => {
  let kernel: ReturnType<typeof createKernel>;

  beforeEach(() => {
    window.history.replaceState({}, '', '/');
    kernel = createKernel();
    kernel.registerApps([
      makeApp('userinfo-web', '/user'),
      makeApp('workflow-web', '/ydsz-proj'),
    ]);
  });

  afterEach(() => {
    window.history.replaceState({}, '', '/');
  });

  it('未知应用返回 unknown-app', () => {
    const result = kernel.navigateToApp('not-exist');
    expect(result).toEqual({ ok: false, reason: 'unknown-app' });
  });

  it('拼接 activeRule + subPath 并写入 history', () => {
    const result = kernel.navigateToApp('workflow-web', '/execution/list?id=1');
    expect(result.ok).toBe(true);
    expect(window.location.pathname + window.location.search).toBe(
      '/ydsz-proj/execution/list?id=1',
    );
  });

  it('subPath 为空时跳转应用根路径', () => {
    kernel.navigateToApp('userinfo-web');
    expect(window.location.pathname).toBe('/user');
  });

  it('replace 选项使用 replaceState（history 长度不变）', () => {
    const lengthBefore = window.history.length;
    kernel.navigateToApp('userinfo-web', '/profile', { replace: true });
    expect(window.history.length).toBe(lengthBefore);
    expect(window.location.pathname).toBe('/user/profile');
  });

  it('activeRule 带尾斜杠时正确归一化', () => {
    kernel.registerApps([makeApp('literule-web', '/rule/')]);
    kernel.navigateToApp('literule-web', 'engine');
    expect(window.location.pathname).toBe('/rule/engine');
  });
});

describe('嵌套微前端边界（ADR-011）', () => {
  beforeEach(() => {
    window.history.replaceState({}, '', '/');
  });

  it('注册声明 parentKernelName 的配置抛 NESTED_KERNEL_UNSUPPORTED', () => {
    const kernel = createKernel();
    expect(() =>
      kernel.registerApps([makeApp('agent-web', '/ai', { parentKernelName: 'main' })]),
    ).toThrowError(KernelError);
  });

  it('未声明 parentKernelName 不受影响', () => {
    const kernel = createKernel();
    expect(() => kernel.registerApps([makeApp('agent-web', '/ai')])).not.toThrow();
  });
});
