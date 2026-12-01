/**
 * 注册表完整性校验（v4.5 P2-01）
 *
 * <p>gen-registry 在发布产物中写入 `integrity: "sha256-<base64>"`，
 * 覆盖除 integrity 字段外的完整注册表内容；宿主拉取远程注册表时复算比对：
 * <ul>
 *   <li>不匹配 → 判定为投毒/漂移，放弃该注册表并回退静态配置</li>
 *   <li>缺失 integrity → 仅告警（兼容未升级生成器的旧产物）</li>
 * </ul>
 *
 * @path comm\effects\micro-kernel\src\registry-integrity.ts
 * @author ydsz-team
 * @since 4.5.0
 */

/** 摘要算法前缀 */
export const REGISTRY_INTEGRITY_PREFIX = 'sha256-';

/** 计算注册表摘要（忽略 integrity 字段本身）。 */
export async function computeRegistryDigest(registry: unknown): Promise<string> {
  if (!registry || typeof registry !== 'object') {
    throw new Error('registry must be an object');
  }
  const { integrity: _ignored, ...rest } = registry as Record<string, unknown>;
  const text = JSON.stringify(rest);
  const buffer = await globalThis.crypto.subtle.digest(
    'SHA-256',
    new TextEncoder().encode(text),
  );
  const bytes = new Uint8Array(buffer);
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  const base64 = btoa(binary);
  return `${REGISTRY_INTEGRITY_PREFIX}${base64}`;
}

/** 校验结果 */
export interface RegistryIntegrityResult {
  /** 是否通过 */
  ok: boolean;
  /** 原因（missing / mismatch） */
  reason?: 'missing' | 'mismatch';
}

/**
 * 校验注册表完整性。
 *
 * @param registry - 解析后的注册表对象
 * @returns 校验结果
 */
export async function verifyRegistryIntegrity(
  registry: unknown,
): Promise<RegistryIntegrityResult> {
  if (!registry || typeof registry !== 'object') return { ok: false, reason: 'mismatch' };

  const declared = (registry as Record<string, unknown>).integrity;
  if (typeof declared !== 'string' || !declared.startsWith(REGISTRY_INTEGRITY_PREFIX)) {
    return { ok: false, reason: 'missing' };
  }

  const actual = await computeRegistryDigest(registry);
  return declared === actual ? { ok: true } : { ok: false, reason: 'mismatch' };
}
