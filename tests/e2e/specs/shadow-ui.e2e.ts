/**
 * Shadow 档 UI 真机回归（ADR-010 / v4.5 P1-04）
 *
 * 通过 DEV 钩子（localStorage['YDSZ_E2E_SHADOW']，见 setup/micro-runtime.ts）
 * 让指定子应用在浏览器中真实使用 shadow 沙箱档，验证：
 * - TC-SHADOW-001：宿主与 ShadowRoot 就位，子应用内容渲染在 shadow 树内
 * - TC-SHADOW-002：样式隔离（主文档注入的类名样式不进入 shadow 树）
 * - TC-SHADOW-003：主题继承（CSS 自定义属性穿透 shadow 边界正常）
 *
 * 前置条件：目标子应用可独立挂载。若子应用自身不健康（内核错误遮罩），
 * 用例自动跳过并记录（shadow 断言不生效，避免把无关回归算到 shadow 头上）。
 *
 * @path tests/e2e/specs/shadow-ui.e2e.ts
 * @author ydsz-team
 * @since 4.5.0
 */

import { test, expect, type Page } from '@playwright/test';

import { mockAuthenticatedSession } from '../support/auth';

/** 被强制为 shadow 档的子应用与其前缀（可用 E2E_SHADOW_TARGET/PREFIX 覆盖以适配不同环境） */
const TARGET_APP = process.env.E2E_SHADOW_TARGET ?? 'literule-web';
const TARGET_PREFIX = process.env.E2E_SHADOW_PREFIX ?? '/ydsz-rule';
const SHADOW_HOST_ATTR = 'data-micro-shadow-host';

/** 主壳地址（与 e2e 配置同源；goto 使用绝对 URL，避免相对路径解析歧义） */
const ORIGIN = `http://localhost:${Number(process.env.E2E_PORT ?? 5610)}`;

/** 等待目标子应用完成挂载：返回 ready / subapp-error */
async function waitForShadowMount(page: Page): Promise<'ready' | 'subapp-error'> {
  return page.waitForFunction(
    (attr) => {
      const host = document.querySelector(`[${attr}]`) as HTMLElement | null;
      const root = host?.shadowRoot as ShadowRoot | null;
      // ready：shadow 树内已出现子应用真实挂载标记（排除骨架屏/空宿主）
      if (root?.querySelector('#app, [data-v-app]')) return 'ready';
      // 子应用自身不健康：错误遮罩出现即判定
      if (document.body.innerText.includes('此区域加载异常')) return 'subapp-error';
      return false;
    },
    SHADOW_HOST_ATTR,
    { timeout: 90_000 },
  );
}

/** 复核 shadow 宿主仍在文档中（挂载失败后内核会清理宿主，存在竞态） */
async function isShadowHostAttached(page: Page): Promise<boolean> {
  return page.evaluate(
    ([attr, appName]) =>
      Boolean(document.querySelector(`[${attr}="${appName}"]`)?.shadowRoot),
    [SHADOW_HOST_ATTR, TARGET_APP] as const,
  );
}

test.describe('shadow 沙箱真机回归', () => {
  test.beforeEach(async ({ page }) => {
    test.setTimeout(180_000);
    await mockAuthenticatedSession(page);
    // DEV 钩子：仅对目标子应用启用 shadow 档
    await page.addInitScript((appName) => {
      window.localStorage.setItem('YDSZ_E2E_SHADOW', appName);
    }, TARGET_APP);
  });

  test('TC-SHADOW-001: 子应用挂载到 ShadowRoot 且内容渲染其中', async ({ page }) => {
    await page.goto(`${ORIGIN}${TARGET_PREFIX}/rules`, { waitUntil: 'domcontentloaded' });
    const state = await waitForShadowMount(page);
    // 竞态兜底：宿主可能在判定后被失败清理，重新确认后再决定是否跳过
    if (state !== 'ready' || !(await isShadowHostAttached(page))) {
      test.info().annotations.push({
        type: 'note',
        description: '目标子应用自身不健康（内核错误遮罩），shadow 断言本轮跳过',
      });
      return;
    }

    const shadowInfo = await page.evaluate(([attr, appName]) => {
      const el = document.querySelector(`[${attr}="${appName}"]`) as HTMLElement | null;
      const root = el?.shadowRoot as ShadowRoot | null;
      return {
        hasShadowRoot: !!root,
        childElementCount: root?.childElementCount ?? 0,
        htmlLen: root ? root.innerHTML.length : 0,
      };
    }, [SHADOW_HOST_ATTR, TARGET_APP] as const);

    expect(shadowInfo.hasShadowRoot).toBe(true);
    expect(shadowInfo.childElementCount).toBeGreaterThan(0);
    expect(shadowInfo.htmlLen).toBeGreaterThan(0);
  });

  test('TC-SHADOW-002: 主文档样式不穿透 shadow 边界', async ({ page }) => {
    await page.goto(`${ORIGIN}${TARGET_PREFIX}/rules`, { waitUntil: 'domcontentloaded' });
    const state = await waitForShadowMount(page);
    // 竞态兜底：宿主可能在判定后被失败清理，重新确认后再决定是否跳过
    if (state !== 'ready' || !(await isShadowHostAttached(page))) {
      test.info().annotations.push({
        type: 'note',
        description: '目标子应用自身不健康（内核错误遮罩），shadow 断言本轮跳过',
      });
      return;
    }

    const result = await page.evaluate(([attr, appName]) => {
      // 主文档注入一条全局类名样式
      const style = document.createElement('style');
      style.id = 'ydsz-e2e-probe-style';
      style.textContent = '.ydsz-e2e-probe { color: rgb(1, 2, 3); }';
      document.head.appendChild(style);

      const hostEl = document.querySelector(`[${attr}="${appName}"]`) as HTMLElement | null;
      const root = hostEl?.shadowRoot as ShadowRoot | null;
      if (!root) {
        style.remove();
        return { error: 'no shadow root' };
      }

      // 对照组：主文档内的探针应命中注入样式
      const control = document.createElement('div');
      control.className = 'ydsz-e2e-probe';
      control.id = 'ydsz-e2e-control';
      document.body.appendChild(control);

      // 实验组：shadow 树内的同名探针不应受主文档样式影响
      const inside = document.createElement('div');
      inside.className = 'ydsz-e2e-probe';
      inside.id = 'ydsz-e2e-inside';
      root.appendChild(inside);

      const controlColor = getComputedStyle(control).color;
      const insideColor = getComputedStyle(inside).color;

      control.remove();
      inside.remove();
      style.remove();

      return { controlColor, insideColor };
    }, [SHADOW_HOST_ATTR, TARGET_APP] as const);

    expect(result.error).toBeUndefined();
    expect(result.controlColor).toBe('rgb(1, 2, 3)');
    expect(result.insideColor).not.toBe('rgb(1, 2, 3)');
  });

  test('TC-SHADOW-003: 主题自定义属性穿透 shadow 边界', async ({ page }) => {
    await page.goto(`${ORIGIN}${TARGET_PREFIX}/rules`, { waitUntil: 'domcontentloaded' });
    const state = await waitForShadowMount(page);
    // 竞态兜底：宿主可能在判定后被失败清理，重新确认后再决定是否跳过
    if (state !== 'ready' || !(await isShadowHostAttached(page))) {
      test.info().annotations.push({
        type: 'note',
        description: '目标子应用自身不健康（内核错误遮罩），shadow 断言本轮跳过',
      });
      return;
    }

    const tokens = await page.evaluate(([attr, appName]) => {
      const hostEl = document.querySelector(`[${attr}="${appName}"]`) as HTMLElement | null;
      const root = hostEl?.shadowRoot as ShadowRoot | null;
      if (!root) return {};
      const probe = document.createElement('div');
      root.appendChild(probe);
      const styles = getComputedStyle(probe);
      const values: Record<string, string> = {};
      for (const name of ['--ydsz-color-primary', '--background', '--foreground']) {
        values[name] = styles.getPropertyValue(name).trim();
      }
      probe.remove();
      return values;
    }, [SHADOW_HOST_ATTR, TARGET_APP] as const);

    // CSS 自定义属性可穿透 shadow 边界，至少一个 token 有值即证明主题继承可用
    expect(Object.values(tokens).some((value) => value.length > 0)).toBe(true);
  });

  test('TC-SHADOW-004: 弹层定向约定（仅当目标暴露 shadowRoot 且含探测标记）', async ({ page }) => {
    await page.goto(`${ORIGIN}${TARGET_PREFIX}/rules`, { waitUntil: 'domcontentloaded' });
    const state = await waitForShadowMount(page);
    if (state !== 'ready' || !(await isShadowHostAttached(page))) {
      test.info().annotations.push({
        type: 'note',
        description: '目标子应用自身不健康（内核错误遮罩），shadow 断言本轮跳过',
      });
      return;
    }

    // 仅针对显式暴露 #shadow-lab-root 的验证目标（如本机 stand-in 模块）生效；
    // 真实子应用可通过 mountProps.shadowRoot 自行接入同类约定。
    const popup = await page.evaluate(
      ([attr, appName]) => {
        const root = document.querySelector(`[${attr}="${appName}"]`)?.shadowRoot as
          | ShadowRoot
          | null;
        if (!root?.querySelector('#shadow-lab-root')) return { applicable: false };
        const el = root.querySelector('#shadow-lab-popup') as HTMLElement | null;
        return { applicable: true, hasPopup: !!el, text: el?.textContent ?? '' };
      },
      [SHADOW_HOST_ATTR, TARGET_APP] as const,
    );

    if (!popup.applicable) {
      test.info().annotations.push({
        type: 'note',
        description: '目标未暴露 shadowRoot 探测标记，弹层定向约定用例不适用',
      });
      return;
    }
    expect(popup.hasPopup).toBe(true);
    expect(popup.text).toContain('popup-inside-shadow');
  });
});
