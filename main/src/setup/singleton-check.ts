/**
 * 共享依赖单例自检（v4.5 P0-07）
 *
 * <p>微前端运行时要求 Vue / Vue Router / Pinia 在主壳与子应用间为单一实例，
 * 否则 provide/inject、全局状态、路由注入都会割裂。单例由 importmap +
 * self-hosted vendor 保证（见 conf/vite-config/src/plugins/importmap.ts），
 * 本模块在 bootstrap 阶段对运行态做一次显式校验：
 * <ul>
 *   <li>读取 importmap 插件注入的指纹 `window.__YDSZ_SHARED_DEPS__`</li>
 *   <li>确认框架核心三项均已解析到同源 URL</li>
 *   <li>缺失 / 异常时给出可操作的修复指引（不静默失败）</li>
 * </ul>
 *
 * @path main\src\setup\singleton-check.ts
 * @author ydsz-team
 * @since 4.5.0
 */

import { createLogger } from '@ydsz-core/shared/utils';

/** 模块级日志器 */
const logger = createLogger('SingletonCheck');

/** 必须由 importmap 提供单例的核心依赖 */
export const REQUIRED_SINGLETON_DEPS = ['vue', 'pinia', 'vue-router'] as const;

/** 指纹挂载点（由 vite importmap 插件注入） */
const FINGERPRINT_KEY = '__YDSZ_SHARED_DEPS__';

/** 带扩展字段的 window（避免 any，云顶规范 §3.1） */
type SharedDepsWindow = Window & { [FINGERPRINT_KEY]?: Record<string, string> };

/** 自检结果 */
export interface SingletonCheckResult {
  /** 是否通过（存在全部核心依赖且均解析到 URL） */
  ok: boolean;
  /** 已解析的核心依赖指纹 */
  fingerprint: Record<string, string>;
  /** 问题列表（含修复指引，可直接展示/上报） */
  issues: string[];
}

/**
 * 读取 importmap 插件注入的共享依赖指纹。
 *
 * @returns appName → 解析 URL；未注入时返回空对象
 */
export function getSharedDependencyFingerprint(): Record<string, string> {
  if (typeof window === 'undefined') return {};
  const value = (window as SharedDepsWindow)[FINGERPRINT_KEY];
  return value && typeof value === 'object' ? { ...value } : {};
}

/**
 * 执行共享依赖单例自检。
 *
 * @returns 自检结果（ok / fingerprint / issues）
 */
export function checkSharedDependencySingletons(): SingletonCheckResult {
  const fingerprint = getSharedDependencyFingerprint();
  const issues: string[] = [];

  if (Object.keys(fingerprint).length === 0) {
    issues.push(
      '未检测到共享依赖指纹（window.__YDSZ_SHARED_DEPS__）：' +
        '请确认主壳以 self-hosted importmap 模式启动（VITE_IMPORTMAP_SELF_HOST=/vendor），' +
        '并执行 pnpm sync:shared-deps 生成 public/vendor/importmap.json。',
    );
    return { ok: false, fingerprint, issues };
  }

  for (const dep of REQUIRED_SINGLETON_DEPS) {
    const resolved = fingerprint[dep];
    if (!resolved) {
      issues.push(`核心依赖 ${dep} 未在 importmap 中解析，主/子应用将各自打包该依赖（双实例风险）。`);
    } else if (/^https?:\/\//.test(resolved)) {
      issues.push(
        `核心依赖 ${dep} 仍指向公网 CDN（${resolved}）：自托管失效，跨应用可能加载不同版本。`,
      );
    }
  }

  return { ok: issues.length === 0, fingerprint, issues };
}

/**
 * 运行自检并按环境记录日志。
 *
 * - DEV：warn（不阻断启动，便于本地排查）
 * - PROD：error（嵌入模式缺 importmap 属于硬故障）
 *
 * @returns 自检结果
 */
export function runSharedDependencyCheck(): SingletonCheckResult {
  const result = checkSharedDependencySingletons();

  if (result.ok) {
    logger.debug(
      `Shared dependency singletons OK: ${Object.keys(result.fingerprint).length} deps resolved`,
    );
    return result;
  }

  for (const issue of result.issues) {
    if (import.meta.env.DEV) {
      logger.warn(`[micro-kernel] ${issue}`);
    } else {
      logger.error(`[micro-kernel] ${issue}`);
    }
  }
  return result;
}
