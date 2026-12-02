/**
 * Shadow DOM 容器（v4.5 P1-04 / ADR-010，实验性）
 *
 * <p>为「非本构建链 / 弱可信 / 样式高冲突」子应用提供介于 proxy 与 iframe
 * 之间的隔离档：子应用挂载到 Shadow Root，样式天然不外溢、DOM 不逃逸，
 * 同时保留单页体验与既有 globalState / messageBus 通信面。
 *
 * <p>职责：
 * - ensureShadowHost：在宿容器内创建带 `data-micro-shadow-host` 的宿主节点并挂载 ShadowRoot
 * - adoptSubAppStyles：把子应用样式表迁入 Shadow Root（否则 shadow 内无样式）
 * - removeShadowHost：卸载时移除宿主与迁入的样式，避免残留
 *
 * @path comm\effects\micro-kernel\src\shadow-container.ts
 * @author ydsz-team
 * @since 4.5.0
 */

/** 宿主节点属性（便于 DevTools 识别与测试断言） */
export const SHADOW_HOST_ATTR = 'data-micro-shadow-host';

/** 迁入样式的标记属性（用于卸载时精确移除） */
const ADOPTED_STYLE_ATTR = 'data-micro-adopted-style';

/** 每个宿容器的 shadow host 缓存（同一应用重复挂载复用） */
const hostCache = new WeakMap<HTMLElement, HTMLElement>();

/**
 * 在宿容器内确保存在 shadow 宿主节点。
 *
 * @param container - 内核解析出的宿容器（#subapp-container）
 * @param appName - 子应用名（作为 data 属性与 shadow 内作用域标识）
 * @returns shadow root 与宿主节点
 */
export function ensureShadowHost(
  container: HTMLElement,
  appName: string,
): { host: HTMLElement; target: ShadowRoot } {
  const cached = hostCache.get(container);
  if (cached && cached.isConnected && cached.dataset.microShadowHost === appName) {
    return { host: cached, target: cached.shadowRoot as ShadowRoot };
  }

  const host = document.createElement('div');
  host.setAttribute(SHADOW_HOST_ATTR, appName);
  // 撑满宿容器，保持既有布局期望
  host.style.display = 'contents';
  const shadow = host.attachShadow({ mode: 'open' });
  container.appendChild(host);
  hostCache.set(container, host);
  return { host, target: shadow };
}

/**
 * 将子应用样式迁入 Shadow Root。
 *
 * 背景：Vite 生产构建把子应用 CSS 以 `<link>` 注入 document.head，
 * 这类全局样式不会进入 shadow 树；dev 模式则以 `<style data-vite-dev-id>`
 * 注入。本函数按优先级匹配后复制进 shadow root，并打标记便于清理。
 *
 * @param shadowRoot - 目标 shadow root
 * @param cssUrls - 子应用 manifest 声明的 CSS URL（精确匹配优先）
 */
export function adoptSubAppStyles(shadowRoot: ShadowRoot, cssUrls: readonly string[] = []): void {
  const expected = new Set(cssUrls.map((url) => url.split('?')[0]));

  // 1. 精确匹配 manifest CSS
  if (expected.size > 0) {
    for (const link of Array.from(document.head.querySelectorAll<HTMLLinkElement>('link'))) {
      const href = (link.getAttribute('href') ?? '').split('?')[0];
      if (expected.has(href)) {
        const clone = link.cloneNode(true) as HTMLLinkElement;
        clone.setAttribute(ADOPTED_STYLE_ATTR, 'link');
        shadowRoot.appendChild(clone);
      }
    }
  }

  // 2. dev HMR 注入的内联样式（无法区分应用，统一迁入；仅 shadow 档承担该成本）
  for (const style of Array.from(document.head.querySelectorAll<HTMLStyleElement>('style'))) {
    if (!style.hasAttribute('data-vite-dev-id')) continue;
    const clone = style.cloneNode(true) as HTMLStyleElement;
    clone.setAttribute(ADOPTED_STYLE_ATTR, 'inline');
    shadowRoot.appendChild(clone);
  }
}

/**
 * 按沙箱类型解析子应用挂载目标（v4.5 P1-04）。
 *
 * - 非 shadow 档：原样返回宿容器
 * - shadow 档：创建/复用 Shadow Host，迁入样式后返回 ShadowRoot
 *
 * @param sandboxType - 沙箱类型
 * @param container - 内核解析出的宿容器
 * @param appName - 子应用名
 * @param cssUrls - manifest 声明的 CSS（精确迁入）
 * @returns 实际挂载目标（HTMLElement 或 ShadowRoot）
 */
export function mountSubAppToContainer(
  sandboxType: 'snapshot' | 'proxy' | 'shadow' | 'iframe',
  container: HTMLElement,
  appName: string,
  cssUrls: readonly string[] = [],
): HTMLElement | ShadowRoot {
  if (sandboxType !== 'shadow') return container;
  const { target } = ensureShadowHost(container, appName);
  adoptSubAppStyles(target, cssUrls);
  return target;
}

/**
 * 移除 shadow 宿主与其内部迁入的样式。
 *
 * @param container - 宿容器
 */
export function removeShadowHost(container: HTMLElement): void {
  const host = hostCache.get(container);
  if (!host) return;
  host.remove();
  hostCache.delete(container);
}
