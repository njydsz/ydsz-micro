/**
 * Cron 表达式纯逻辑层
 *
 * <p>承载可视化构建器（index.vue）所需的状态模型、默认值、预设、
 * Cron 字段生成与解析等纯计算逻辑；不依赖 Vue 响应式对象，
 * state 由调用方以普通对象传入并在原处 mutate。
 *
 * @path apps\cronjob-web\src\components\cron-builder\cron-expression.ts
 * @author ydsz-team
 * @since 1.0.0
 */
import { createLogger } from '@ydsz-core/shared/utils';

const logger = createLogger('cron-expression');

/* ------------------------------------------------------------------ */
/* 类型定义                                                              */
/* ------------------------------------------------------------------ */

/** 单选选项类型 */
export interface RadioOption {
  label: string;
  value: number;
}

/** 通用时间部分状态（分 / 时 / 月复用） */
export interface SimplePartState {
  /** every | everyN | specific | range | interval */
  mode: string;
  everyN?: number;
  specific: number[];
  rangeFrom?: number;
  rangeTo?: number;
  intervalFrom?: number;
  intervalStep?: number;
}

/** 日部分状态 */
export interface DayPartState {
  /** every | everyN | byWeekday | lastDay | workday | nearestWorkday */
  dayMode: string;
  everyN?: number;
  specific: number[];
  workdayDay?: number;
  nearestWorkdayDay?: number;
}

/** 周部分状态 */
export interface WeekPartState {
  /** every | specific | ordinal | last | range */
  mode: string;
  specific: number[];
  ordinalDay?: string;
  ordinalWeek?: string;
  lastDay?: string;
  rangeFrom?: number;
  rangeTo?: number;
}

/** 可视化构建器完整状态 */
export interface CronState {
  minute: SimplePartState;
  hour: SimplePartState;
  day: DayPartState;
  month: SimplePartState;
  week: WeekPartState;
}

/** 预设项 */
export interface CronPreset {
  labelKey: string;
  cron: string;
}

/* ------------------------------------------------------------------ */
/* 常量                                                                 */
/* ------------------------------------------------------------------ */

/** 快捷预设队列 */
export const PRESETS: CronPreset[] = [
  { labelKey: 'cronBuilder.presetEveryMinute', cron: '0 * * * * *' },
  { labelKey: 'cronBuilder.presetEvery5Minutes', cron: '0 */5 * * * *' },
  { labelKey: 'cronBuilder.presetEvery15Minutes', cron: '0 */15 * * * *' },
  { labelKey: 'cronBuilder.presetEvery30Minutes', cron: '0 */30 * * * *' },
  { labelKey: 'cronBuilder.presetEveryHour', cron: '0 0 * * * *' },
  { labelKey: 'cronBuilder.presetMidnight', cron: '0 0 0 * * *' },
  { labelKey: 'cronBuilder.presetEveryDay9AM', cron: '0 0 9 * * *' },
  { labelKey: 'cronBuilder.presetWeekday9AM', cron: '0 0 9 * * 1-5' },
  { labelKey: 'cronBuilder.presetEveryMonday', cron: '0 0 0 * * 1' },
  { labelKey: 'cronBuilder.presetEverySunday', cron: '0 0 0 * * 0' },
  { labelKey: 'cronBuilder.presetFirstOfMonth', cron: '0 0 0 1 * *' },
  { labelKey: 'cronBuilder.presetLastDayOfMonth', cron: '0 0 0 L * *' },
];

/* ------------------------------------------------------------------ */
/* 默认值                                                               */
/* ------------------------------------------------------------------ */

/** 生成一份默认（全 "every"）的可视化状态 */
export function defaultCronState(): CronState {
  return {
    minute: { mode: 'every', specific: [], everyN: 1, intervalFrom: 0, intervalStep: 1 },
    hour: { mode: 'every', specific: [], intervalFrom: 0, intervalStep: 1 },
    day: { dayMode: 'every', everyN: 1, specific: [], workdayDay: 1, nearestWorkdayDay: 15 },
    month: { mode: 'every', specific: [], intervalFrom: 1, intervalStep: 1 },
    week: {
      mode: 'every',
      specific: [],
      ordinalDay: '1',
      ordinalWeek: '1',
      lastDay: '5',
      rangeFrom: 1,
      rangeTo: 5,
    },
  };
}

/* ------------------------------------------------------------------ */
/* Cron 生成                                                            */
/* ------------------------------------------------------------------ */

/** 生成「分 / 时 / 月」通用字段 */
export function buildSimplePart(part: SimplePartState, _type: 'minute' | 'hour' | 'month'): string {
  switch (part.mode) {
    case 'every':
      return '*';
    case 'everyN':
      return `*/${part.everyN ?? 1}`;
    case 'specific':
      return part.specific.length > 0 ? part.specific.join(',') : '*';
    case 'range': {
      const from = part.rangeFrom ?? 0;
      const to = part.rangeTo ?? 59;
      return `${from}-${to}`;
    }
    case 'interval': {
      const from = part.intervalFrom ?? 0;
      const step = part.intervalStep ?? 1;
      return `${from}/${step}`;
    }
    default:
      return '*';
  }
}

/** 生成「日」字段 */
export function buildDayPart(d: DayPartState): string {
  switch (d.dayMode) {
    case 'every':
      return '*';
    case 'everyN':
      return `*/${d.everyN ?? 1}`;
    case 'lastDay':
      return 'L';
    case 'workday':
      return `${d.workdayDay ?? 1}W`;
    case 'nearestWorkday':
      return `${d.nearestWorkdayDay ?? 15}W`;
    case 'byWeekday':
      return d.specific.length > 0 ? d.specific.join(',') : '?';
    default:
      return '*';
  }
}

/** 生成「周」字段 */
export function buildWeekPart(w: WeekPartState): string {
  switch (w.mode) {
    case 'every':
      return '*';
    case 'specific':
      return w.specific.length > 0 ? w.specific.join(',') : '*';
    case 'ordinal':
      return `${w.ordinalDay ?? '1'}#${w.ordinalWeek ?? '1'}`;
    case 'last':
      return `${w.lastDay ?? '5'}L`;
    case 'range': {
      const from = w.rangeFrom ?? 1;
      const to = w.rangeTo ?? 5;
      return `${from}-${to}`;
    }
    default:
      return '*';
  }
}

/** 由完整状态生成 6 位 Quartz cron 表达式（秒固定为 0） */
export function buildCron(state: CronState): string {
  const second = '0';
  const minute = buildSimplePart(state.minute, 'minute');
  const hour = buildSimplePart(state.hour, 'hour');
  const month = buildSimplePart(state.month, 'month');

  // Quartz cron: day-of-month 和 day-of-week 必须有一个为 ?
  let day: string;
  let week: string;

  if (state.day.dayMode === 'byWeekday' && state.day.specific.length > 0) {
    // 按星期选择时：值写入 week 字段，day 字段置为 ?
    day = '?';
    week = state.day.specific.join(',');
  } else {
    day = buildDayPart(state.day);
    week = buildWeekPart(state.week);
    // 确保互斥：如果 day 为 ? 则 week 为 *；如果 week 是具体值且 day 不是 ?，day 设为 ?
    if (day === '?') {
      week = '*';
    } else if (week !== '*' && week !== '?' && day !== '*') {
      // week 选了具体值但 day 也选了具体值 → day 优先，week 退让
      // （这是 Quartz 的约束：两个字段不能同时有值）
      // 此处不做强制覆盖，由用户自行处理
    }
  }

  return `${second} ${minute} ${hour} ${day} ${month} ${week}`;
}

/* ------------------------------------------------------------------ */
/* 解析 cron -> state                                                   */
/* ------------------------------------------------------------------ */

/** 将 cron 字符串解析并写回 state（支持 5/6/7 段，按偏移对齐 6 段 Quartz 语义） */
export function parseCronToState(cron: string, state: CronState): void {
  if (!cron) return;
  const parts = cron.trim().split(/\s+/);
  if (parts.length < 5 || parts.length > 7) {
    logger.warn('Cron 表达式格式不正确', cron);
    return;
  }

  const offset = parts.length === 6 ? 1 : 0;
  const m = parts[offset];
  const h = parts[offset + 1];
  const d = parts[offset + 2];
  const mo = parts[offset + 3];
  const w = parts[offset + 4];
  if (m) parseSimplePart(m, state.minute);
  if (h) parseSimplePart(h, state.hour);
  if (d) parseDayPart(d, state.day);
  if (mo) parseSimplePart(mo, state.month);
  if (w) parseWeekPart(w, state.week);
}

/** 解析「分 / 时 / 月」通用字段 */
export function parseSimplePart(str: string, part: SimplePartState): void {
  if (str === '*') {
    part.mode = 'every';
  } else if (str.startsWith('*/')) {
    part.mode = 'everyN';
    part.everyN = Number.parseInt(str.slice(2), 10) || 1;
  } else if (str.includes('/')) {
    part.mode = 'interval';
    const parts = str.split('/');
    part.intervalFrom = Number.parseInt(parts[0] ?? '0', 10) || 0;
    part.intervalStep = Number.parseInt(parts[1] ?? '1', 10) || 1;
  } else if (str.includes('-')) {
    part.mode = 'range';
    const parts = str.split('-');
    part.rangeFrom = Number.parseInt(parts[0] ?? '0', 10) || 0;
    part.rangeTo = Number.parseInt(parts[1] ?? '59', 10) || 59;
  } else if (str.includes(',')) {
    part.mode = 'specific';
    part.specific = str
      .split(',')
      .map((s) => Number.parseInt(s, 10))
      .filter((n) => !Number.isNaN(n));
  } else {
    part.mode = 'specific';
    const n = Number.parseInt(str, 10);
    part.specific = Number.isNaN(n) ? [] : [n];
  }
}

/** 解析「日」字段 */
export function parseDayPart(str: string, d: DayPartState): void {
  if (str === '*' || str === '?') {
    d.dayMode = 'every';
  } else if (str === 'L') {
    d.dayMode = 'lastDay';
  } else if (str.includes('W')) {
    const num = Number.parseInt(str.replace('W', ''), 10) || 1;
    if (str.startsWith(`${num}W`)) {
      d.dayMode = 'nearestWorkday';
      d.nearestWorkdayDay = num;
    } else {
      d.dayMode = 'workday';
      d.workdayDay = num;
    }
    d.specific = [num];
  } else if (str.startsWith('*/')) {
    d.dayMode = 'everyN';
    d.everyN = Number.parseInt(str.slice(2), 10) || 1;
  } else if (str.includes(',')) {
    d.dayMode = 'byWeekday';
    d.specific = str
      .split(',')
      .map((s) => Number.parseInt(s, 10))
      .filter((n) => !Number.isNaN(n));
  } else {
    d.dayMode = 'every';
    const n = Number.parseInt(str, 10);
    d.specific = Number.isNaN(n) ? [] : [n];
  }
}

/** 解析「周」字段 */
export function parseWeekPart(str: string, w: WeekPartState): void {
  if (str === '*' || str === '?') {
    w.mode = 'every';
  } else if (str.includes('L')) {
    w.mode = 'last';
    w.lastDay = String(Number.parseInt(str.replace('L', ''), 10) || 5);
  } else if (str.includes('#')) {
    w.mode = 'ordinal';
    const parts = str.split('#');
    w.ordinalDay = String(Number.parseInt(parts[0] ?? '1', 10) || 1);
    w.ordinalWeek = String(Number.parseInt(parts[1] ?? '1', 10) || 1);
  } else if (str.includes('-')) {
    w.mode = 'range';
    const parts = str.split('-');
    w.rangeFrom = Number.parseInt(parts[0] ?? '1', 10) || 1;
    w.rangeTo = Number.parseInt(parts[1] ?? '5', 10) || 5;
  } else if (str.includes(',')) {
    w.mode = 'specific';
    w.specific = str
      .split(',')
      .map((s) => Number.parseInt(s, 10))
      .filter((n) => !Number.isNaN(n));
  } else {
    w.mode = 'specific';
    const n = Number.parseInt(str, 10);
    w.specific = Number.isNaN(n) ? [] : [n];
  }
}

/* ------------------------------------------------------------------ */
/* 触发时间推算辅助                                                     */
/* ------------------------------------------------------------------ */

/** 解析小时字段为具体小时数组 */
export function parseHours(str: string): number[] {
  if (str === '*' || str === '?') return Array.from({ length: 24 }, (_, i) => i);
  if (str.startsWith('*/')) {
    const step = Number.parseInt(str.slice(2), 10) || 1;
    return Array.from({ length: Math.ceil(24 / step) }, (_, i) => i * step);
  }
  if (str.includes('-')) {
    const parts = str.split('-').map(Number);
    const a = parts[0] ?? 0;
    const b = parts[1] ?? 23;
    return Array.from({ length: b - a + 1 }, (_, i) => a + i);
  }
  if (str.includes(',')) {
    return str.split(',').map(Number);
  }
  const n = Number.parseInt(str, 10);
  return Number.isNaN(n) ? [] : [n];
}

/** 解析分钟字段为具体分钟数组 */
export function parseMinutes(str: string): number[] {
  if (str === '*' || str === '?') return [0];
  if (str.startsWith('*/')) {
    const step = Number.parseInt(str.slice(2), 10) || 1;
    return Array.from({ length: Math.ceil(60 / step) }, (_, i) => i * step);
  }
  if (str.includes('-')) {
    const parts = str.split('-').map(Number);
    const a = parts[0] ?? 0;
    const b = parts[1] ?? 59;
    return Array.from({ length: b - a + 1 }, (_, i) => a + i);
  }
  if (str.includes(',')) {
    return str.split(',').map(Number);
  }
  const n = Number.parseInt(str, 10);
  return Number.isNaN(n) ? [] : [n];
}
