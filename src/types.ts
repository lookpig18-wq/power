export interface StepConfig {
  id: number;
  name: string;
  shortName: string;
  days: number;
  isBusinessDays: boolean; // if true, excludes weekends and holidays
  description: string;
  ruleExplanation: string;
  badgeType: 'start' | 'customer' | 'agent' | 'revenue' | 'notice' | 'approval' | 'release';
}

export interface CalculationStepResult {
  stepId: number;
  stepName: string;
  shortName: string;
  configuredDays: number;
  isBusinessDays: boolean;
  startDate: Date;
  endDate: Date;
  calendarDaysElapsed: number;
  workingDaysElapsed: number;
  skippedWeekendDays: number;
  skippedHolidays: { date: Date; name: string }[];
  note: string;
  statusText: string;
}

export interface FullCalculationResult {
  yearBE: number; // พ.ศ.
  monthIndex: number; // 0-11
  monthName: string;
  meterReadDay: number;
  monthType: 'คม' | 'ยน' | 'กุมภาพันธ์';
  isCustomMeterReadDay: boolean;
  meterRouteName?: string;
  
  steps: CalculationStepResult[];
  
  // Quick Access Key Dates
  meterReadDate: Date;
  customerDueDate: Date;
  agentExtendedDueDate: Date;
  firstRevenueCutoffDate: Date;
  postalNoticeDueDate: Date;
  finalRevenueCutoffDate: Date;
  approvalDate: Date;
  disconnectionReleaseDate: Date;
  
  totalCalendarDays: number;
  isReleaseDateHolidayOrWeekend: boolean;
  adjustedReleaseDateIfHoliday?: Date;
}

export interface Holiday {
  id: string;
  dateStr: string; // YYYY-MM-DD
  name: string;
  isPeaHoliday: boolean; // specific to PEA e.g. PEA Foundation Day
  isCustom?: boolean;
}

export type ViewTab = 'calculator' | 'annual' | 'holidays' | 'rules';
