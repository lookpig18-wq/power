import { Holiday } from '../types';
import { cloneDate, toDateString } from './thaiDate';

// Standard Thai Public Holidays
// Included: New Year, Makha Bucha, Chakri, Songkran, Labor Day, Coronation Day, Visakha Bucha, Queen's Birthday, Asahna Bucha, Buddhist Lent, King's Birthday, Queen Mother's Birthday, King Bhumibol Memorial Day, Chulalongkorn Day, National Day/Father's Day, Constitution Day, New Year's Eve + Compensations.

export const DEFAULT_HOLIDAYS: Holiday[] = [
  // 2024 (2567)
  { id: 'h2024-01-01', dateStr: '2024-01-01', name: 'วันขึ้นปีใหม่', isPeaHoliday: false },
  { id: 'h2024-01-02', dateStr: '2024-01-02', name: 'วันหยุดชดเชยวันสิ้นปี', isPeaHoliday: false },
  { id: 'h2024-02-26', dateStr: '2024-02-26', name: 'วันหยุดชดเชยวันมาฆบูชา', isPeaHoliday: false },
  { id: 'h2024-04-06', dateStr: '2024-04-06', name: 'วันจักรี', isPeaHoliday: false },
  { id: 'h2024-04-08', dateStr: '2024-04-08', name: 'วันหยุดชดเชยวันจักรี', isPeaHoliday: false },
  { id: 'h2024-04-13', dateStr: '2024-04-13', name: 'วันสงกรานต์', isPeaHoliday: false },
  { id: 'h2024-04-14', dateStr: '2024-04-14', name: 'วันสงกรานต์', isPeaHoliday: false },
  { id: 'h2024-04-15', dateStr: '2024-04-15', name: 'วันสงกรานต์', isPeaHoliday: false },
  { id: 'h2024-04-16', dateStr: '2024-04-16', name: 'วันหยุดชดเชยวันสงกรานต์', isPeaHoliday: false },
  { id: 'h2024-05-01', dateStr: '2024-05-01', name: 'วันแรงงานแห่งชาติ', isPeaHoliday: false },
  { id: 'h2024-05-04', dateStr: '2024-05-04', name: 'วันฉัตรมงคล', isPeaHoliday: false },
  { id: 'h2024-05-06', dateStr: '2024-05-06', name: 'วันหยุดชดเชยวันฉัตรมงคล', isPeaHoliday: false },
  { id: 'h2024-05-22', dateStr: '2024-05-22', name: 'วันวิสาขบูชา', isPeaHoliday: false },
  { id: 'h2024-06-03', dateStr: '2024-06-03', name: 'วันเฉลิมพระชนมพรรษาสมเด็จพระนางเจ้าฯ พระบรมราชินี', isPeaHoliday: false },
  { id: 'h2024-07-20', dateStr: '2024-07-20', name: 'วันอาสาฬหบูชา', isPeaHoliday: false },
  { id: 'h2024-07-22', dateStr: '2024-07-22', name: 'วันหยุดชดเชยวันอาสาฬหบูชา', isPeaHoliday: false },
  { id: 'h2024-07-28', dateStr: '2024-07-28', name: 'วันเฉลิมพระชนมพรรษาพระบาทสมเด็จพระเจ้าอยู่หัว', isPeaHoliday: false },
  { id: 'h2024-07-29', dateStr: '2024-07-29', name: 'วันหยุดชดเชยวันเฉลิมพระชนมพรรษา', isPeaHoliday: false },
  { id: 'h2024-08-12', dateStr: '2024-08-12', name: 'วันแม่แห่งชาติ / วันเฉลิมพระชนมพรรษาพระบรมราชชนนีพันปีหลวง', isPeaHoliday: false },
  { id: 'h2024-10-13', dateStr: '2024-10-13', name: 'วันนวมินทรมหาราช', isPeaHoliday: false },
  { id: 'h2024-10-14', dateStr: '2024-10-14', name: 'วันหยุดชดเชยวันนวมินทรมหาราช', isPeaHoliday: false },
  { id: 'h2024-10-23', dateStr: '2024-10-23', name: 'วันปิยมหาราช', isPeaHoliday: false },
  { id: 'h2024-12-05', dateStr: '2024-12-05', name: 'วันพ่อแห่งชาติ / วันชาติ', isPeaHoliday: false },
  { id: 'h2024-12-10', dateStr: '2024-12-10', name: 'วันรัฐธรรมนูญ', isPeaHoliday: false },
  { id: 'h2024-12-31', dateStr: '2024-12-31', name: 'วันสิ้นปี', isPeaHoliday: false },

  // 2025 (2568)
  { id: 'h2025-01-01', dateStr: '2025-01-01', name: 'วันขึ้นปีใหม่', isPeaHoliday: false },
  { id: 'h2025-02-12', dateStr: '2025-02-12', name: 'วันมาฆบูชา', isPeaHoliday: false },
  { id: 'h2025-04-06', dateStr: '2025-04-06', name: 'วันจักรี', isPeaHoliday: false },
  { id: 'h2025-04-07', dateStr: '2025-04-07', name: 'วันหยุดชดเชยวันจักรี', isPeaHoliday: false },
  { id: 'h2025-04-13', dateStr: '2025-04-13', name: 'วันสงกรานต์', isPeaHoliday: false },
  { id: 'h2025-04-14', dateStr: '2025-04-14', name: 'วันสงกรานต์', isPeaHoliday: false },
  { id: 'h2025-04-15', dateStr: '2025-04-15', name: 'วันสงกรานต์', isPeaHoliday: false },
  { id: 'h2025-04-16', dateStr: '2025-04-16', name: 'วันหยุดชดเชยวันสงกรานต์', isPeaHoliday: false },
  { id: 'h2025-05-01', dateStr: '2025-05-01', name: 'วันแรงงานแห่งชาติ', isPeaHoliday: false },
  { id: 'h2025-05-04', dateStr: '2025-05-04', name: 'วันฉัตรมงคล', isPeaHoliday: false },
  { id: 'h2025-05-05', dateStr: '2025-05-05', name: 'วันหยุดชดเชยวันฉัตรมงคล', isPeaHoliday: false },
  { id: 'h2025-05-11', dateStr: '2025-05-11', name: 'วันวิสาขบูชา', isPeaHoliday: false },
  { id: 'h2025-05-12', dateStr: '2025-05-12', name: 'วันหยุดชดเชยวันวิสาขบูชา', isPeaHoliday: false },
  { id: 'h2025-06-03', dateStr: '2025-06-03', name: 'วันเฉลิมพระชนมพรรษาสมเด็จพระนางเจ้าฯ พระบรมราชินี', isPeaHoliday: false },
  { id: 'h2025-07-10', dateStr: '2025-07-10', name: 'วันอาสาฬหบูชา', isPeaHoliday: false },
  { id: 'h2025-07-11', dateStr: '2025-07-11', name: 'วันเข้าพรรษา', isPeaHoliday: false },
  { id: 'h2025-07-28', dateStr: '2025-07-28', name: 'วันเฉลิมพระชนมพรรษาพระบาทสมเด็จพระเจ้าอยู่หัว', isPeaHoliday: false },
  { id: 'h2025-08-12', dateStr: '2025-08-12', name: 'วันแม่แห่งชาติ', isPeaHoliday: false },
  { id: 'h2025-10-13', dateStr: '2025-10-13', name: 'วันนวมินทรมหาราช', isPeaHoliday: false },
  { id: 'h2025-10-23', dateStr: '2025-10-23', name: 'วันปิยมหาราช', isPeaHoliday: false },
  { id: 'h2025-12-05', dateStr: '2025-12-05', name: 'วันพ่อแห่งชาติ', isPeaHoliday: false },
  { id: 'h2025-12-10', dateStr: '2025-12-10', name: 'วันรัฐธรรมนูญ', isPeaHoliday: false },
  { id: 'h2025-12-31', dateStr: '2025-12-31', name: 'วันสิ้นปี', isPeaHoliday: false },

  // 2026 (2569) - Current Year in prompt metadata
  { id: 'h2026-01-01', dateStr: '2026-01-01', name: 'วันขึ้นปีใหม่', isPeaHoliday: false },
  { id: 'h2026-01-02', dateStr: '2026-01-02', name: 'วันหยุดราชการพิเศษปีใหม่', isPeaHoliday: false },
  { id: 'h2026-03-03', dateStr: '2026-03-03', name: 'วันมาฆบูชา', isPeaHoliday: false },
  { id: 'h2026-04-06', dateStr: '2026-04-06', name: 'วันจักรี', isPeaHoliday: false },
  { id: 'h2026-04-13', dateStr: '2026-04-13', name: 'วันสงกรานต์', isPeaHoliday: false },
  { id: 'h2026-04-14', dateStr: '2026-04-14', name: 'วันสงกรานต์', isPeaHoliday: false },
  { id: 'h2026-04-15', dateStr: '2026-04-15', name: 'วันสงกรานต์', isPeaHoliday: false },
  { id: 'h2026-05-01', dateStr: '2026-05-01', name: 'วันแรงงานแห่งชาติ', isPeaHoliday: false },
  { id: 'h2026-05-04', dateStr: '2026-05-04', name: 'วันฉัตรมงคล', isPeaHoliday: false },
  { id: 'h2026-05-31', dateStr: '2026-05-31', name: 'วันวิสาขบูชา', isPeaHoliday: false },
  { id: 'h2026-06-01', dateStr: '2026-06-01', name: 'วันหยุดชดเชยวันวิสาขบูชา', isPeaHoliday: false },
  { id: 'h2026-06-03', dateStr: '2026-06-03', name: 'วันเฉลิมพระชนมพรรษาสมเด็จพระนางเจ้าฯ พระบรมราชินี', isPeaHoliday: false },
  { id: 'h2026-07-28', dateStr: '2026-07-28', name: 'วันเฉลิมพระชนมพรรษาพระบาทสมเด็จพระเจ้าอยู่หัว', isPeaHoliday: false },
  { id: 'h2026-07-29', dateStr: '2026-07-29', name: 'วันอาสาฬหบูชา', isPeaHoliday: false },
  { id: 'h2026-07-30', dateStr: '2026-07-30', name: 'วันเข้าพรรษา', isPeaHoliday: false },
  { id: 'h2026-08-12', dateStr: '2026-08-12', name: 'วันแม่แห่งชาติ', isPeaHoliday: false },
  { id: 'h2026-10-13', dateStr: '2026-10-13', name: 'วันนวมินทรมหาราช', isPeaHoliday: false },
  { id: 'h2026-10-23', dateStr: '2026-10-23', name: 'วันปิยมหาราช', isPeaHoliday: false },
  { id: 'h2026-12-05', dateStr: '2026-12-05', name: 'วันพ่อแห่งชาติ', isPeaHoliday: false },
  { id: 'h2026-12-07', dateStr: '2026-12-07', name: 'วันหยุดชดเชยวันพ่อแห่งชาติ', isPeaHoliday: false },
  { id: 'h2026-12-10', dateStr: '2026-12-10', name: 'วันรัฐธรรมนูญ', isPeaHoliday: false },
  { id: 'h2026-12-31', dateStr: '2026-12-31', name: 'วันสิ้นปี', isPeaHoliday: false },

  // 2027 (2570)
  { id: 'h2027-01-01', dateStr: '2027-01-01', name: 'วันขึ้นปีใหม่', isPeaHoliday: false },
  { id: 'h2027-02-21', dateStr: '2027-02-21', name: 'วันมาฆบูชา', isPeaHoliday: false },
  { id: 'h2027-02-22', dateStr: '2027-02-22', name: 'วันหยุดชดเชยวันมาฆบูชา', isPeaHoliday: false },
  { id: 'h2027-04-06', dateStr: '2027-04-06', name: 'วันจักรี', isPeaHoliday: false },
  { id: 'h2027-04-13', dateStr: '2027-04-13', name: 'วันสงกรานต์', isPeaHoliday: false },
  { id: 'h2027-04-14', dateStr: '2027-04-14', name: 'วันสงกรานต์', isPeaHoliday: false },
  { id: 'h2027-04-15', dateStr: '2027-04-15', name: 'วันสงกรานต์', isPeaHoliday: false },
  { id: 'h2027-05-01', dateStr: '2027-05-01', name: 'วันแรงงานแห่งชาติ', isPeaHoliday: false },
  { id: 'h2027-05-03', dateStr: '2027-05-03', name: 'วันหยุดชดเชยวันแรงงานแห่งชาติ', isPeaHoliday: false },
  { id: 'h2027-05-04', dateStr: '2027-05-04', name: 'วันฉัตรมงคล', isPeaHoliday: false },
  { id: 'h2027-05-20', dateStr: '2027-05-20', name: 'วันวิสาขบูชา', isPeaHoliday: false },
  { id: 'h2027-06-03', dateStr: '2027-06-03', name: 'วันเฉลิมพระชนมพรรษาสมเด็จพระนางเจ้าฯ พระบรมราชินี', isPeaHoliday: false },
  { id: 'h2027-07-18', dateStr: '2027-07-18', name: 'วันอาสาฬหบูชา', isPeaHoliday: false },
  { id: 'h2027-07-19', dateStr: '2027-07-19', name: 'วันหยุดชดเชยวันอาสาฬหบูชา', isPeaHoliday: false },
  { id: 'h2027-07-28', dateStr: '2027-07-28', name: 'วันเฉลิมพระชนมพรรษาพระบาทสมเด็จพระเจ้าอยู่หัว', isPeaHoliday: false },
  { id: 'h2027-08-12', dateStr: '2027-08-12', name: 'วันแม่แห่งชาติ', isPeaHoliday: false },
  { id: 'h2027-10-13', dateStr: '2027-10-13', name: 'วันนวมินทรมหาราช', isPeaHoliday: false },
  { id: 'h2027-10-23', dateStr: '2027-10-23', name: 'วันปิยมหาราช', isPeaHoliday: false },
  { id: 'h2027-10-25', dateStr: '2027-10-25', name: 'วันหยุดชดเชยวันปิยมหาราช', isPeaHoliday: false },
  { id: 'h2027-12-05', dateStr: '2027-12-05', name: 'วันพ่อแห่งชาติ', isPeaHoliday: false },
  { id: 'h2027-12-06', dateStr: '2027-12-06', name: 'วันหยุดชดเชยวันพ่อแห่งชาติ', isPeaHoliday: false },
  { id: 'h2027-12-10', dateStr: '2027-12-10', name: 'วันรัฐธรรมนูญ', isPeaHoliday: false },
  { id: 'h2027-12-31', dateStr: '2027-12-31', name: 'วันสิ้นปี', isPeaHoliday: false },
];

const STORAGE_KEY = 'pea_holidays_custom_v1';

const REMOVED_DEFAULT_HOLIDAY_IDS = new Set([
  'h2024-09-28',
  'h2024-09-30',
  'h2025-09-28',
  'h2025-09-29',
  'h2026-09-28',
  'h2027-09-28',
]);

export function getStoredHolidays(): Holiday[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.filter((h: Holiday) => !REMOVED_DEFAULT_HOLIDAY_IDS.has(h.id));
      }
    }
  } catch (e) {
    console.error('Failed to load custom holidays', e);
  }
  return DEFAULT_HOLIDAYS;
}

export function saveStoredHolidays(holidays: Holiday[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(holidays));
  } catch (e) {
    console.error('Failed to save custom holidays', e);
  }
}

export function isWeekend(date: Date): boolean {
  const day = date.getDay();
  return day === 0 || day === 6; // Sunday = 0, Saturday = 6
}

export function getHolidayOnDate(date: Date, holidays: Holiday[]): Holiday | undefined {
  const str = toDateString(date);
  return holidays.find(h => h.dateStr === str);
}

export function isNonWorkingDay(date: Date, holidays: Holiday[]): { isNonWorking: boolean; reason?: string } {
  if (isWeekend(date)) {
    const dayName = date.getDay() === 0 ? 'วันอาทิตย์' : 'วันเสาร์';
    return { isNonWorking: true, reason: `วันหยุดสุดสัปดาห์ (${dayName})` };
  }
  const holiday = getHolidayOnDate(date, holidays);
  if (holiday) {
    return { isNonWorking: true, reason: holiday.name };
  }
  return { isNonWorking: false };
}

export interface BusinessDaysResult {
  targetDate: Date;
  calendarDaysElapsed: number;
  skippedWeekends: Date[];
  skippedHolidays: { date: Date; name: string }[];
}

/**
 * Adds business days to a date, skipping weekends and holidays.
 * E.g., adding 1 business day from Friday results in next Monday (or Tuesday if Monday is a holiday).
 */
export function addBusinessDays(
  startDate: Date,
  daysToAdd: number,
  holidays: Holiday[]
): BusinessDaysResult {
  let current = cloneDate(startDate);
  let added = 0;
  const skippedWeekends: Date[] = [];
  const skippedHolidays: { date: Date; name: string }[] = [];

  while (added < daysToAdd) {
    current.setDate(current.getDate() + 1);
    const dateCopy = cloneDate(current);

    if (isWeekend(current)) {
      skippedWeekends.push(dateCopy);
      continue;
    }

    const holiday = getHolidayOnDate(current, holidays);
    if (holiday) {
      skippedHolidays.push({ date: dateCopy, name: holiday.name });
      continue;
    }

    // It's a valid business day!
    added++;
  }

  const calendarDaysElapsed = Math.round(
    (current.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)
  );

  return {
    targetDate: current,
    calendarDaysElapsed,
    skippedWeekends,
    skippedHolidays,
  };
}
