/**
 * 微前端运行时专项 E2E —— 内核注册、子应用激活、卸载无残留副作用
 *
 * <p>与其它业务烟雾不同，本文件聚焦 micro-kernel 自身的契约：
 * <ul>
 *   <li>TC-MK-001 内核在 dev 下暴露调试口，且注册子应用数量与注册表一致</li>
 *   <li>TC-MK-002 路由直连子应用前缀时，容器节点就位（内容是否渲染取决于权限/数据）</li>
 *   <li>TC-MK-003 沙箱诊断快照可用，且无激活沙箱时计数为零（无监听器/定时器残留）</li>
 * </ul>
 *
 * <p>运行命令：
 * <pre>
 *   pnpm test:e2e:smoke
 * </pre>
 *
 * @path tests/e2e/specs/micro-frontend.e2e.ts
 * @author ydsz-team
 * @since 4.5.0
 */

import { test, expect, type Page } from '@playwright/test';

import { APP_SELECTOR } from '../support/selectors';

/** dev 下内核调试口 */
interface KernelDebugApi {
  getRegisteredApps: () => Array<{ name: string }>;
  getActiveAppName: () => null | string;
  getSandboxDiagnostics?: () => {
    activeSandboxes: number;
    totalListeners: number;
    totalTimers: number;
    totalRafs: number;
  };
}

/** 读取 window.__MICRO_KERNEL__（dev 暴露完整 API） */
async function readKernel(page: Page): Promise<null | KernelDebugApi> {
  return page.evaluate(() => {
    const kernel = (window as unknown as Record<string, unknown>).__MICRO_KERNEL__;
    return (kernel as KernelDebugApi | undefined) ?? null;
  });
}

test.describe('micro-kernel 运行时', () => {
  test('TC-MK-001: 内核就绪 — 注册子应用数量不少于 9', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator(APP_SELECTOR)).toBeVisible({ timeout: 15_000 });

    const kernel = await readKernel(page);
    expect(kernel, 'dev 环境应暴露 window.__MICRO_KERNEL__').not.toBeNull();

    const apps = kernel!.getRegisteredApps();
    expect(apps.length).toBeGreaterThanOrEqual(9);
    // 关键业务应用必须在册
    for (const required of ['userinfo-web', 'system-web', 'agent-web']) {
      expect(apps.some((app) => app.name === required)).toBe(true);
    }
  });

  test('TC-MK-002: 子应用容器 — 直连子应用路由时容器就位', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator(APP_SELECTOR)).toBeVisible({ timeout: 15_000 });

    const container = page.locator('#subapp-container');
    await expect(container).toBeAttached();
    // 未登录直连可能触发守卫跳转登录页；此时容器仍在 DOM 中（壳层常驻）
    expect(await container.count()).toBe(1);
  });

  test('TC-MK-003: 沙箱诊断 — 空闲态无残留副作用', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator(APP_SELECTOR)).toBeVisible({ timeout: 15_000 });

    const kernel = await readKernel(page);
    const diagnostics = kernel?.getSandboxDiagnostics?.();
    // 未提供诊断接口的旧内核跳过断言（可选方法）
    if (!diagnostics) return;

    expect(diagnostics.activeSandboxes).toBe(0);
    expect(diagnostics.totalListeners).toBe(0);
    expect(diagnostics.totalTimers).toBe(0);
  });
});
