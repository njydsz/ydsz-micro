/**
 * cron-expression 纯逻辑单测
 *
 * <p>覆盖预设、字段生成、cron -> state 解析与触发时间辅助函数，
 * 作为 index.vue 抽离纯逻辑后的行为回归契约。
 *
 * @path apps\cronjob-web\src\components\cron-builder\cron-expression.test.ts
 * @author ydsz-team
 * @since 1.0.0
 */
import { describe, expect, it } from 'vitest';

import {
  PRESETS,
  buildCron,
  buildDayPart,
  buildSimplePart,
  buildWeekPart,
  defaultCronState,
  parseCronToState,
  parseHours,
  parseMinutes,
} from './cron-expression';

describe('cron-expression 默认值', () => {
  it('defaultCronState 全字段为 every 语义', () => {
    const state = defaultCronState();
    expect(state.minute.mode).toBe('every');
    expect(state.hour.mode).toBe('every');
    expect(state.day.dayMode).toBe('every');
    expect(state.month.mode).toBe('every');
    expect(state.week.mode).toBe('every');
    expect(buildCron(state)).toBe('0 * * * * *');
  });
});

describe('cron-expression 字段生成', () => {
  it('buildSimplePart 支持 every / everyN / specific / range / interval', () => {
    expect(buildSimplePart({ mode: 'every', specific: [] }, 'minute')).toBe('*');
    expect(buildSimplePart({ mode: 'everyN', specific: [], everyN: 5 }, 'minute')).toBe('*/5');
    expect(buildSimplePart({ mode: 'specific', specific: [1, 2, 3] }, 'minute')).toBe('1,2,3');
    expect(
      buildSimplePart({ mode: 'range', specific: [], rangeFrom: 10, rangeTo: 20 }, 'hour'),
    ).toBe('10-20');
    expect(
      buildSimplePart(
        { mode: 'interval', specific: [], intervalFrom: 2, intervalStep: 3 },
        'month',
      ),
    ).toBe('2/3');
  });

  it('buildDayPart 覆盖 L / W / byWeekday', () => {
    expect(buildDayPart({ dayMode: 'lastDay', specific: [] })).toBe('L');
    expect(buildDayPart({ dayMode: 'workday', specific: [], workdayDay: 3 })).toBe('3W');
    expect(buildDayPart({ dayMode: 'nearestWorkday', specific: [], nearestWorkdayDay: 15 })).toBe(
      '15W',
    );
    expect(buildDayPart({ dayMode: 'byWeekday', specific: [1, 5] })).toBe('1,5');
  });

  it('buildWeekPart 覆盖 ordinal / last / range', () => {
    expect(
      buildWeekPart({ mode: 'ordinal', specific: [], ordinalDay: '1', ordinalWeek: '2' }),
    ).toBe('1#2');
    expect(buildWeekPart({ mode: 'last', specific: [], lastDay: '5' })).toBe('5L');
    expect(buildWeekPart({ mode: 'range', specific: [], rangeFrom: 1, rangeTo: 5 })).toBe('1-5');
  });

  it('按星期选择时 day 置 ? 且值写入 week', () => {
    const state = defaultCronState();
    state.day = { dayMode: 'byWeekday', specific: [1, 2, 3] };
    expect(buildCron(state)).toBe('0 * * ? * 1,2,3');
  });
});

describe('cron-expression 解析回状态', () => {
  it('解析 6 段表达式并回填各部分', () => {
    const state = defaultCronState();
    parseCronToState('0 */5 9-17 ? 1 1-5', state);
    expect(state.minute.mode).toBe('everyN');
    expect(state.minute.everyN).toBe(5);
    expect(state.hour.mode).toBe('range');
    expect(state.hour.rangeFrom).toBe(9);
    expect(state.hour.rangeTo).toBe(17);
    expect(state.day.dayMode).toBe('every');
    expect(state.week.mode).toBe('range');
    expect(state.week.rangeFrom).toBe(1);
    expect(state.week.rangeTo).toBe(5);
  });

  it('解析日字段 L / W / 逗号', () => {
    const state = defaultCronState();
    parseCronToState('0 0 0 L * *', state);
    expect(state.day.dayMode).toBe('lastDay');

    parseCronToState('0 0 0 15W * *', state);
    expect(state.day.dayMode).toBe('nearestWorkday');
    expect(state.day.nearestWorkdayDay).toBe(15);

    parseCronToState('0 0 0 1,2,3 * *', state);
    expect(state.day.dayMode).toBe('byWeekday');
    expect(state.day.specific).toEqual([1, 2, 3]);
  });

  it('解析周字段 # 与 L', () => {
    const state = defaultCronState();
    parseCronToState('0 0 0 ? * 1#2', state);
    expect(state.week.mode).toBe('ordinal');
    expect(state.week.ordinalDay).toBe('1');
    expect(state.week.ordinalWeek).toBe('2');

    parseCronToState('0 0 0 ? * 5L', state);
    expect(state.week.mode).toBe('last');
    expect(state.week.lastDay).toBe('5');
  });

  it('空值与超长/超短表达式安全返回', () => {
    const state = defaultCronState();
    parseCronToState('', state);
    parseCronToState('0 0 0', state);
    parseCronToState('0 0 0 * * * * * *', state);
    expect(state.minute.mode).toBe('every');
  });
});

describe('cron-expression 触发时间辅助', () => {
  it('parseHours / parseMinutes 覆盖通配与步长', () => {
    expect(parseHours('*')).toHaveLength(24);
    expect(parseHours('9-11')).toEqual([9, 10, 11]);
    expect(parseMinutes('*/15')).toEqual([0, 15, 30, 45]);
    expect(parseMinutes('30')).toEqual([30]);
    expect(parseHours('abc')).toEqual([]);
  });
});

describe('cron-expression 预设', () => {
  it('预设均为 6 段表达式且键名以 cronBuilder 开头', () => {
    expect(PRESETS.length).toBeGreaterThan(0);
    for (const preset of PRESETS) {
      expect(preset.labelKey.startsWith('cronBuilder.')).toBe(true);
      expect(preset.cron.trim().split(/\s+/)).toHaveLength(6);
    }
  });
});
