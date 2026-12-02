/**
 * useChartTheme —— design-tokens → ECharts 主题令牌。
 *
 * <p>运行期优先读取 CSS 变量（`--ydsz-*`），因此宿主切换暗色 / density / 主题
 * preset 时图表自动跟随；非浏览器环境（SSR / 单测）回退到与 tokens 对齐的
 * 静态兜底色板。
 *
 * @path comm\@core\ui-kit\chart-ui\src\composables\use-chart-theme.ts
 * @author ydsz-team
 * @since 0.1.0
 */

/** 图表主题令牌 */
export interface ChartThemeTokens {
  /** 语义色板（与 --ydsz-color-* 对齐，长度建议 ≥6） */
  colorPalette: string[];
  /** 主文本色 */
  textColor: string;
  /** 次文本色 */
  subtextColor: string;
  /** 坐标轴/分割线色 */
  splitLineColor: string;
  /** 坐标轴线色 */
  axisLineColor: string;
  /** 背景色（透明优先，交给容器） */
  backgroundColor: string;
}

/** 静态兜底（与 design-tokens primitive 色阶对齐；CSS 变量可用时不会被使用） */
const FALLBACK_PALETTE = ['#3b5bdb', '#2f9e44', '#e8590c', '#7048e8', '#1098ad', '#f08c00'];

/** 读取根元素 CSS 变量；非浏览器环境或未设置时返回 fallback */
export function readTokenVar(name: string, fallback: string): string {
  if (typeof window === 'undefined') return fallback;
  try {
    const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return value || fallback;
  } catch {
    return fallback;
  }
}

/**
 * 解析当前 design-tokens 主题为图表令牌。
 *
 * @remarks 每次调用重新读取 CSS 变量，宿主主题切换后重新调用即可拿到新值；
 * 不是响应式数据源，请配合主题切换事件或 watch 使用。
 */
export function useChartTheme(): ChartThemeTokens {
  const primary = readTokenVar('--ydsz-color-primary', FALLBACK_PALETTE[0]!);
  const success = readTokenVar('--ydsz-color-success-500', FALLBACK_PALETTE[1]!);
  const warning = readTokenVar('--ydsz-color-warning-500', FALLBACK_PALETTE[2]!);
  const destructive = readTokenVar('--ydsz-color-destructive-500', FALLBACK_PALETTE[3]!);
  const info = readTokenVar('--ydsz-color-info-500', FALLBACK_PALETTE[4]!);

  return {
    colorPalette: [primary, success, warning, destructive, info],
    textColor: readTokenVar('--ydsz-text-primary', '#1f2329'),
    subtextColor: readTokenVar('--ydsz-text-secondary', '#646a73'),
    splitLineColor: readTokenVar('--ydsz-border-subtle', '#e5e6eb'),
    axisLineColor: readTokenVar('--ydsz-border-default', '#c9cdd4'),
    backgroundColor: 'transparent',
  };
}

/**
 * withChartTheme —— 把主题令牌合并进 ECharts option。
 *
 * @param option 原始图表配置
 * @param tokens useChartTheme() 的结果
 * @returns 注入 color / 文本 / 轴线主题后的新 option
 */
export function withChartTheme<T extends Record<string, unknown>>(
  option: T,
  tokens: ChartThemeTokens,
): T {
  const themed = { ...option } as Record<string, unknown>;
  themed.color = [...tokens.colorPalette];

  const xAxis = themed.xAxis;
  if (xAxis && typeof xAxis === 'object') {
    themed.xAxis = injectAxisTheme(xAxis as Record<string, unknown>, tokens);
  }
  const yAxis = themed.yAxis;
  if (yAxis && typeof yAxis === 'object') {
    themed.yAxis = injectAxisTheme(yAxis as Record<string, unknown>, tokens);
  }

  if (themed.title && typeof themed.title === 'object') {
    const title = { ...(themed.title as Record<string, unknown>) };
    title.textStyle = { color: tokens.textColor, ...(title.textStyle as object) };
    themed.title = title;
  }

  return themed as T;
}

function injectAxisTheme(
  axis: Record<string, unknown>,
  tokens: ChartThemeTokens,
): Record<string, unknown> {
  return {
    ...axis,
    axisLine: { lineStyle: { color: tokens.axisLineColor }, ...(axis.axisLine as object) },
    splitLine: { lineStyle: { color: tokens.splitLineColor }, ...(axis.splitLine as object) },
    axisLabel: { color: tokens.subtextColor, ...(axis.axisLabel as object) },
  };
}
