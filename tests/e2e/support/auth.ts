/**
 * E2E 认证态注入（仅用于本地/CI 冒烟，不触真实后端）
 *
 * 主壳路由守卫要求 accessToken（localStorage 持久化的 `core-auth`），
 * 并在首次进入时拉取用户信息与菜单树。本模块用两件事绕过真实登录：
 * 1. addInitScript 预置 token（键名与 main/src/main.ts 的 namespace 推导一致：
 *    `${VITE_APP_NAMESPACE}-${VITE_APP_VERSION}-dev`；main 未配置 NAMESPACE，
 *    VITE_APP_VERSION 缺省为 1.0.0，故为 `undefined-1.0.0-dev-core-auth`）；
 * 2. page.route 拦截 `/api/auth/userinfo` 与 `/api/menu/routes`。
 *
 * @path tests/e2e/support/auth.ts
 * @author ydsz-team
 * @since 4.5.0
 */

import type { Page, Route } from '@playwright/test';

/** 持久化 token store 键（dev；main 命名空间推导结果） */
const AUTH_STORAGE_KEY = 'undefined-1.0.0-dev-core-auth';

/** 假用户信息（字段对齐 BasicUserInfo + UserInfo） */
const FAKE_USER_INFO = {
  avatar: '',
  userId: 'e2e-user-001',
  username: 'e2e-admin',
  realName: 'E2E Admin',
  desc: 'e2e mocked user',
  roles: ['admin'],
  tenantId: '1',
  homePath: '/',
  token: 'e2e-access-token',
};

/**
 * 为页面注入已登录态（token + userinfo + 空菜单）。
 *
 * @param page - Playwright 页面实例
 */
export async function mockAuthenticatedSession(page: Page): Promise<void> {
  await page.addInitScript((storageKey) => {
    const persisted = {
      accessToken: 'e2e-access-token',
      refreshToken: null,
      // 会话超时预警以绝对时间戳计算，给足 1 小时避免误报
      expiresAt: Date.now() + 60 * 60 * 1000,
      isLockScreen: false,
      lockScreenPassword: null,
    };
    window.localStorage.setItem(storageKey, JSON.stringify(persisted));
  }, AUTH_STORAGE_KEY);

  await page.route('**/api/auth/userinfo**', (route: Route) => {
    void route.fulfill({
      status: 200,
      contentType: 'application/json',
      json: { code: 'A00000', data: FAKE_USER_INFO, message: '' },
    });
  });

  await page.route('**/api/menu/routes**', (route: Route) => {
    void route.fulfill({
      status: 200,
      contentType: 'application/json',
      json: { code: 'A00000', data: [], message: '' },
    });
  });
}
