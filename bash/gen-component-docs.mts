/**
 * 组件 API 文档自动生成器（P1-9 升级为 vue-component-meta 解析）。
 *
 * <p>扫描 ydsz-ui 组件目录，用 vue-component-meta 从 SFC 的类型定义中提取
 * Props / Emits / Slots / Expose（支持泛型 defineProps/defineEmits、withDefaults、
 * 跨文件类型引用），生成 Markdown API 参考到 apps/docs-site/ui-kit/ydsz-ui/api/。
 *
 * <p>升级背景：旧实现用正则匹配类型字符串，遇到泛型/别名/联合类型即失真，
 * 且头部注释宣称使用 vue-component-meta 而实际没有（宣称与实现不符）。
 *
 * @path bash\gen-component-docs.mts
 * @author ydsz-team
 * @since 1.0.0
 */

import { readdir, mkdir, writeFile, readFile, unlink } from 'node:fs/promises';
import { join, relative, basename } from 'node:path';

import { createChecker } from 'vue-component-meta';

// ===== 类型定义 =====

interface PropInfo {
  name: string;
  type: string;
  required: boolean;
  description: string;
  defaultValue?: string;
}

interface EmitInfo {
  name: string;
  type: string;
  description: string;
}

interface SlotInfo {
  name: string;
  props: string;
  description: string;
}

interface ExposeInfo {
  name: string;
  type: string;
  description: string;
}

interface ComponentApi {
  name: string;
  description: string;
  props: PropInfo[];
  emits: EmitInfo[];
  slots: SlotInfo[];
  expose: ExposeInfo[];
  filePath: string;
}

// ===== 配置 =====

const UI_SRC = join(process.cwd(), 'comm/@core/ui-kit/ydsz-ui/src/components');
const UI_TSCONFIG = join(process.cwd(), 'comm/@core/ui-kit/ydsz-ui/tsconfig.json');
const OUTPUT_DIR = join(process.cwd(), 'apps/docs-site/ui-kit/ydsz-ui/api');

// 跳过测试/story/类型文件
const SKIP_PATTERNS = ['.test.', '.stories.', '.story.', '-types.ts', 'types.ts', 'index.ts'];

/**
 * vue-component-meta 已知解析失败组件（类型别名 emits 中引用外部泛型类型时触发
 * TS 内部 TypeError，详见 docs/decisions/adr-013 同批跟进项）。
 *
 * <p>登记而非静默忽略：升级 vue-component-meta 或修复对应类型后应移出本清单，
 * 并由 gen 输出的 skipped 计数归零验证。
 */
const KNOWN_UNPARSEABLE: string[] = [
  // tag/tag.vue：TagEmits 经类型别名引入
  'tag/tag.vue',
  // auto-complete/auto-complete.vue：AutoCompleteEmits<T> 泛型别名 + AutoCompleteOption<T> 引用链
  'auto-complete/auto-complete.vue',
];

function isKnownUnparseable(filePath: string): boolean {
  const rel = relative(UI_SRC, filePath).replaceAll('\\', '/');
  return KNOWN_UNPARSEABLE.includes(rel);
}

// ===== 工具函数 =====

/**
 * 递归读取目录下所有 .vue 文件。
 */
async function scanVueFiles(dir: string): Promise<string[]> {
  const results: string[] = [];
  const entries = await readdir(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...(await scanVueFiles(fullPath)));
    } else if (entry.name.endsWith('.vue') && !SKIP_PATTERNS.some((p) => entry.name.includes(p))) {
      results.push(fullPath);
    }
  }

  return results;
}

/**
 * 从 SFC 文件头部的 HTML 注释提取组件描述（前 2 行非 @ 标签文本）。
 */
function extractDescription(content: string): string {
  const commentMatch = content.match(/<!--([\s\S]*?)-->/);
  if (!commentMatch) return '';

  return commentMatch[1]
    .split('\n')
    .map((l) => l.replace(/^\s*\*\s?/, '').trim())
    .filter((l) => l && !l.startsWith('@'))
    .slice(0, 2)
    .join(' ');
}

/**
 * 用 vue-component-meta 提取单个组件的 API 元数据。
 */
function extractComponentApi(checker: ReturnType<typeof createChecker>, filePath: string): ComponentApi | null {
  const exportNames = checker.getExportNames(filePath);
  if (exportNames.length === 0) return null;

  const meta = checker.getComponentMeta(filePath, exportNames[0]);

  const componentName = basename(filePath, '.vue');

  return {
    name: componentName,
    description: '', // 由调用方合并文件头注释（checker 不含描述）
    props: meta.props.map((p) => ({
      name: p.name,
      type: p.type,
      required: p.required,
      description: p.description.replaceAll('\n', ' ').trim(),
      defaultValue: p.default?.replaceAll('\n', ' ').trim() || undefined,
    })),
    emits: meta.events.map((e) => ({
      name: e.name,
      type: e.type,
      description: e.description.replaceAll('\n', ' ').trim(),
    })),
    slots: meta.slots.map((s) => ({
      name: s.name,
      props: s.type,
      description: s.description.replaceAll('\n', ' ').trim(),
    })),
    expose: meta.exposed.map((exp) => ({
      name: exp.name,
      type: exp.type,
      description: exp.description.replaceAll('\n', ' ').trim(),
    })),
    filePath,
  };
}

/**
 * Markdown 表格单元格净化。
 *
 * <p>组件描述可能携带原始 HTML（JSDoc 中的 `<ul><li>`），直接进入 md 表格会被
 * VitePress 当作 HTML 解析并导致编译错误；同时 `|` 会破坏表格结构。
 */
function sanitizeCell(text: string): string {
  const cleaned = text
    .replaceAll('|', '\\|')
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return cleaned || '-';
}

/**
 * 生成 Markdown 文档。
 */
function generateMarkdown(api: ComponentApi): string {
  const lines: string[] = [];

  lines.push(`# ${api.name}`);
  lines.push('');
  if (api.description) {
    lines.push(api.description);
    lines.push('');
  }
  lines.push(`> 源文件：\`${relative(process.cwd(), api.filePath)}\``);
  lines.push('');

  // Props
  if (api.props.length > 0) {
    lines.push('## Props');
    lines.push('');
    lines.push('| 属性 | 类型 | 必填 | 默认值 | 说明 |');
    lines.push('|------|------|------|--------|------|');
    for (const prop of api.props) {
      lines.push(
        `| \`${prop.name}\` | \`${sanitizeCell(prop.type)}\` | ${prop.required ? '是' : '否'} | ${prop.defaultValue ? `\`${sanitizeCell(prop.defaultValue)}\`` : '-'} | ${sanitizeCell(prop.description)} |`,
      );
    }
    lines.push('');
  }

  // Emits
  if (api.emits.length > 0) {
    lines.push('## Emits');
    lines.push('');
    lines.push('| 事件 | 参数 | 说明 |');
    lines.push('|------|------|------|');
    for (const emit of api.emits) {
      lines.push(`| \`${emit.name}\` | \`${sanitizeCell(emit.type)}\` | ${sanitizeCell(emit.description)} |`);
    }
    lines.push('');
  }

  // Slots
  if (api.slots.length > 0) {
    lines.push('## Slots');
    lines.push('');
    lines.push('| 名称 | Props | 说明 |');
    lines.push('|------|-------|------|');
    for (const slot of api.slots) {
      lines.push(`| \`${slot.name}\` | \`${sanitizeCell(slot.props)}\` | ${sanitizeCell(slot.description)} |`);
    }
    lines.push('');
  }

  // Expose
  if (api.expose.length > 0) {
    lines.push('## Expose');
    lines.push('');
    lines.push('| 方法/属性 | 类型 | 说明 |');
    lines.push('|-----------|------|------|');
    for (const exp of api.expose) {
      lines.push(`| \`${exp.name}\` | \`${sanitizeCell(exp.type)}\` | ${sanitizeCell(exp.description)} |`);
    }
    lines.push('');
  }

  return lines.join('\n');
}

/**
 * 生成索引文件。
 */
function generateIndex(apis: ComponentApi[]): string {
  const lines: string[] = [];

  lines.push('# YDSZ UI — 组件 API 参考');
  lines.push('');
  lines.push('> 本目录由 `bash/gen-component-docs.mts` 自动生成（vue-component-meta 解析），请勿手动编辑。');
  lines.push(`> 共 ${apis.length} 个组件。`);
  lines.push('');
  lines.push('## 组件索引');
  lines.push('');
  lines.push('| 组件 | 说明 |');
  lines.push('|------|------|');

  // 按名称排序
  const sorted = [...apis].sort((a, b) => a.name.localeCompare(b.name));

  for (const api of sorted) {
    const fileName = basename(api.filePath, '.vue');
    const desc = sanitizeCell(api.description);
    lines.push(`| [${api.name}](./${fileName}.md) | ${desc} |`);
  }

  lines.push('');
  return lines.join('\n');
}

// ===== 主流程 =====

async function main() {
  console.log('🔍 扫描 ydsz-ui 组件目录...');

  const vueFiles = await scanVueFiles(UI_SRC);
  console.log(`📦 发现 ${vueFiles.length} 个组件文件`);

  const checker = createChecker(UI_TSCONFIG, { noDeclarations: true });

  const apis: ComponentApi[] = [];
  let failures = 0;
  let skipped = 0;

  for (const filePath of vueFiles) {
    if (isKnownUnparseable(filePath)) {
      skipped += 1;
      continue;
    }
    try {
      const api = extractComponentApi(checker, filePath);
      if (api && (api.props.length > 0 || api.emits.length > 0 || api.slots.length > 0)) {
        api.description = extractDescription(await readFile(filePath, 'utf-8'));
        apis.push(api);
      }
    } catch (error) {
      failures += 1;
      console.warn(`⚠️ 解析失败: ${filePath}`, error);
    }
  }

  console.log(`✅ 提取了 ${apis.length} 个组件的 API 信息（失败 ${failures}，跳过已知不可解析 ${skipped}）`);

  // 文件名冲突检测：Windows/macOS 文件系统大小写不敏感，仅大小写不同的
  // 组件（如 YdScrollBar.vue / YdScrollbar.vue）会互相覆盖导致死链。
  const byLowerCase = new Map<string, string>();
  const conflicts: Array<[string, string]> = [];
  for (const api of apis) {
    const fileName = basename(api.filePath, '.vue').toLowerCase();
    const existing = byLowerCase.get(fileName);
    if (existing && existing !== basename(api.filePath, '.vue')) {
      conflicts.push([existing, basename(api.filePath, '.vue')]);
    } else {
      byLowerCase.set(fileName, basename(api.filePath, '.vue'));
    }
  }
  if (conflicts.length > 0) {
    console.error(
      `❌ 检测到 ${conflicts.length} 组仅大小写不同的组件文件名（会导致产物互相覆盖）：\n${conflicts
        .map(([a, b]) => `  - ${a} ↔ ${b}`)
        .join('\n')}\n👉 请为重名组件改名（建议语义化区分），再重新生成文档。`,
    );
    process.exit(1);
  }

  // 创建输出目录并清理陈旧 *.md（只删本目录直属 md，避免历次生成残留造成文档漂移）
  await mkdir(OUTPUT_DIR, { recursive: true });
  for (const entry of await readdir(OUTPUT_DIR)) {
    if (entry.endsWith('.md')) {
      await unlink(join(OUTPUT_DIR, entry));
    }
  }

  // 生成每个组件的文档
  for (const api of apis) {
    const fileName = basename(api.filePath, '.vue');
    const outputPath = join(OUTPUT_DIR, `${fileName}.md`);
    await writeFile(outputPath, generateMarkdown(api), 'utf-8');
  }

  // 生成索引
  await writeFile(join(OUTPUT_DIR, 'index.md'), generateIndex(apis), 'utf-8');

  console.log(`📝 文档已生成到 ${relative(process.cwd(), OUTPUT_DIR)}`);
  console.log(`📄 共生成 ${apis.length} 个组件文档 + 1 个索引文件`);

  // 漂移门禁信号：失败数非零时给出非零退出码，便于 CI 判定
  if (failures > 0) {
    process.exitCode = 1;
  }
}

main().catch((error) => {
  console.error('❌ 文档生成失败:', error);
  process.exit(1);
});
