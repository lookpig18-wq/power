export const THAI_MONTHS = [
  { index: 0, name: 'มกราคม', shortName: 'ม.ค.', type: 'คม' as const, defaultDays: 31, defaultReadDay: 16 },
  { index: 1, name: 'กุมภาพันธ์', shortName: 'ก.พ.', type: 'กุมภาพันธ์' as const, defaultDays: 28, defaultReadDay: 14 },
  { index: 2, name: 'มีนาคม', shortName: 'มี.ค.', type: 'คม' as const, defaultDays: 31, defaultReadDay: 16 },
  { index: 3, name: 'เมษายน', shortName: 'เม.ย.', type: 'ยน' as const, defaultDays: 30, defaultReadDay: 15 },
  { index: 4, name: 'พฤษภาคม', shortName: 'พ.ค.', type: 'คม' as const, defaultDays: 31, defaultReadDay: 16 },
  { index: 5, name: 'มิถุนายน', shortName: 'มิ.ย.', type: 'ยน' as const, defaultDays: 30, defaultReadDay: 15 },
  { index: 6, name: 'กรกฎาคม', shortName: 'ก.ค.', type: 'คม' as const, defaultDays: 31, defaultReadDay: 16 },
  { index: 7, name: 'สิงหาคม', shortName: 'ส.ค.', type: 'คม' as const, defaultDays: 31, defaultReadDay: 16 },
  { index: 8, name: 'กันยายน', shortName: 'ก.ย.', type: 'ยน' as const, defaultDays: 30, defaultReadDay: 15 },
  { index: 9, name: 'ตุลาคม', shortName: 'ต.ค.', type: 'คม' as const, defaultDays: 31, defaultReadDay: 16 },
  { index: 10, name: 'พฤศจิกายน', shortName: 'พ.ย.', type: 'ยน' as const, defaultDays: 30, defaultReadDay: 15 },
  { index: 11, name: 'ธันวาคม', shortName: 'ธ.ค.', type: 'คม' as const, defaultDays: 31, defaultReadDay: 16 },
];

export const THAI_DAYS = ['อาทิตย์', 'จันทร์', 'อังคาร', 'พุธ', 'พฤหัสบดี', 'ศุกร์', 'เสาร์'];
export const THAI_DAYS_SHORT = ['อา.', 'จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.'];

/**
 * Returns default meter reading day based on rule:
 * - เดือนที่ลงท้ายด้วย ยน -> 15
 * - เดือนที่ลงท้ายด้วย คม -> 16
 * - เดือนกุมภาพันธ์ -> 14
 */
export function getDefaultMeterReadDay(monthIndex: number): number {
  return THAI_MONTHS[monthIndex]?.defaultReadDay ?? 16;
}

/**
 * Get Month Category ('คม', 'ยน', 'กุมภาพันธ์')
 */
export function getMonthType(monthIndex: number): 'คม' | 'ยน' | 'กุมภาพันธ์' {
  return THAI_MONTHS[monthIndex]?.type ?? 'คม';
}

/**
 * Convert Christian Year (CE) to Buddhist Era (BE)
 */
export function toBuddhistYear(yearCE: number): number {
  return yearCE + 543;
}

/**
 * Convert Buddhist Era (BE) to Christian Year (CE)
 */
export function toChristianYear(yearBE: number): number {
  return yearBE - 543;
}

/**
 * Check if a year is leap year in Gregorian calendar
 */
export function isLeapYear(yearCE: number): boolean {
  return (yearCE % 4 === 0 && yearCE % 100 !== 0) || yearCE % 400 === 0;
}

/**
 * Formats a Date object to Thai full format:
 * e.g. "วันศุกร์ที่ 16 มกราคม 2569"
 */
export function formatThaiDateFull(date: Date, includeDayName = true): string {
  const dayName = THAI_DAYS[date.getDay()];
  const day = date.getDate();
  const monthName = THAI_MONTHS[date.getMonth()].name;
  const yearBE = toBuddhistYear(date.getFullYear());
  
  if (includeDayName) {
    return `วัน${dayName}ที่ ${day} ${monthName} พ.ศ. ${yearBE}`;
  }
  return `${day} ${monthName} พ.ศ. ${yearBE}`;
}

/**
 * Formats a Date object to Thai medium format:
 * e.g. "16 ม.ค. 2569 (ศ.)"
 */
export function formatThaiDateMedium(date: Date, showDayShort = true): string {
  const day = date.getDate();
  const monthShort = THAI_MONTHS[date.getMonth()].shortName;
  const yearBE = toBuddhistYear(date.getFullYear());
  const dayShort = THAI_DAYS_SHORT[date.getDay()];
  
  if (showDayShort) {
    return `${day} ${monthShort} ${yearBE} (${dayShort})`;
  }
  return `${day} ${monthShort} ${yearBE}`;
}

/**
 * Formats a Date object to standard YYYY-MM-DD string
 */
export function toDateString(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Parses YYYY-MM-DD string to Date (local time)
 */
export function parseDateString(str: string): Date {
  const [y, m, d] = str.split('-').map(Number);
  return new Date(y, m - 1, d);
}

/**
 * Clone a date
 */
export function cloneDate(date: Date): Date {
  return new Date(date.getTime());
}

/**
 * Add calendar days to a date
 */
export function addCalendarDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

/**
 * Check if two dates represent the same calendar day
 */
export function isSameDay(d1: Date, d2: Date): boolean {
  return (
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate()
  );
}

/**
 * Difference in calendar days (d2 - d1)
 */
export function daysDifference(d1: Date, d2: Date): number {
  const utc1 = Date.UTC(d1.getFullYear(), d1.getMonth(), d1.getDate());
  const utc2 = Date.UTC(d2.getFullYear(), d2.getMonth(), d2.getDate());
  return Math.round((utc2 - utc1) / (1000 * 60 * 60 * 24));
}
