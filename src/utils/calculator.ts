import {
  CalculationStepResult,
  FullCalculationResult,
  Holiday,
  StepConfig,
} from '../types';
import {
  addBusinessDays,
  isNonWorkingDay,
} from './holidays';
import {
  addCalendarDays,
  cloneDate,
  daysDifference,
  formatThaiDateMedium,
  getDefaultMeterReadDay,
  getMonthType,
  THAI_MONTHS,
} from './thaiDate';

export const DEFAULT_STEP_CONFIGS: StepConfig[] = [
  {
    id: 1,
    name: 'วันจดหน่วยและประมวลผล',
    shortName: 'จดหน่วย/ประมวลผล',
    days: 0,
    isBusinessDays: false,
    description: 'วันอ่านหน่วยการใช้ไฟฟ้าและประมวลผลออกใบแจ้งหนี้ค่าไฟฟ้า',
    ruleExplanation: 'เดือนที่ลงท้ายด้วย "ยน" จดหน่วยวันที่ 15, ลงท้ายด้วย "คม" จดหน่วยวันที่ 16, กุมภาพันธ์ วันที่ 14',
    badgeType: 'start',
  },
  {
    id: 2,
    name: 'ระยะเวลาชำระเงินของผู้ใช้ไฟ',
    shortName: 'ชำระเงินผู้ใช้ไฟ',
    days: 10,
    isBusinessDays: false,
    description: 'กำหนดระยะเวลาให้ผู้ใช้ไฟฟ้าชำระเงินตามใบแจ้งหนี้ค่าไฟ',
    ruleExplanation: 'นับจากวันจดหน่วย 10 วันปฏิทิน (ครบกำหนดชำระตามบิล)',
    badgeType: 'customer',
  },
  {
    id: 3,
    name: 'ขยายการรับชำระเงินที่ตัวแทนจุดบริการ',
    shortName: 'ขยายรับชำระตัวแทน',
    days: 3,
    isBusinessDays: false,
    description: 'ขยายเวลาให้ชำระผ่านตัวแทนจุดบริการ (Counter Service, ร้านสะดวกซื้อ, ตู้เติมเงิน, แอปธนาคาร)',
    ruleExplanation: 'นับต่อจากวันครบกำหนดชำระเงิน 3 วันปฏิทิน',
    badgeType: 'agent',
  },
  {
    id: 4,
    name: 'กองรายได้ตัดชำระตัวแทนจุดบริการ (รอบที่ 1)',
    shortName: 'ตัดชำระตัวแทน 1',
    days: 1,
    isBusinessDays: true,
    description: 'กองรายได้/แผนกพัฒนารายได้ กฟภ. ดึงยอดตัดชำระเงินจากระบบตัวแทนภายนอกเข้าสู่ระบบบัญชี',
    ruleExplanation: '1 วันทำการ (ไม่นับวันหยุดเสาร์-อาทิตย์ และวันหยุดนักขัตฤกษ์/วันหยุด กฟภ.)',
    badgeType: 'revenue',
  },
  {
    id: 5,
    name: 'แจ้งเตือนหลังครบกำหนดชำระเงิน (เตือนปริ้นไปรษณีย์)',
    shortName: 'พิมพ์เตือนไปรษณีย์',
    days: 7,
    isBusinessDays: false,
    description: 'พิมพ์และส่งหนังสือเตือนงดจ่ายกระแสไฟฟ้าทางไปรษณีย์ พร้อมให้ระยะเวลาชำระเงิน 7 วัน',
    ruleExplanation: 'กำหนดเวลา 7 วันปฏิทินตามระเบียบ กฟภ. เพื่อให้โอกาสผู้ใช้ไฟมาชำระ',
    badgeType: 'notice',
  },
  {
    id: 6,
    name: 'กองรายได้ตัดชำระตัวแทนจุดบริการ (รอบสุดท้าย)',
    shortName: 'ตัดชำระตัวแทน 2',
    days: 1,
    isBusinessDays: true,
    description: 'กองรายได้ตัดชำระตัวแทนรอบสุดท้าย เพื่อป้องกันการตัดไฟผู้ใช้ไฟฟ้าที่ชำระเงินแล้ว',
    ruleExplanation: '1 วันทำการ (ไม่นับวันหยุดเสาร์-อาทิตย์ และวันหยุดนักขัตฤกษ์/วันหยุด กฟภ.)',
    badgeType: 'revenue',
  },
  {
    id: 7,
    name: 'ขออนุมัติงดจ่ายไฟ และปล่อยงาน',
    shortName: 'ขออนุมัติงดจ่ายไฟ',
    days: 1,
    isBusinessDays: true,
    description: 'จัดทำหนังสือขออนุมัติผู้จัดการ/ผู้บริหาร และปล่อยคำสั่งงานงดจ่ายกระแสไฟสู่ชุดปฏิบัติการ',
    ruleExplanation: '1 วันทำการ เพื่อเสนอผู้บังคับบัญชาลงนามอนุมัติและปล่อยใบสั่งงาน WBS/CSB',
    badgeType: 'approval',
  },
];

export interface CalculationOptions {
  yearBE: number; // e.g. 2569
  monthIndex: number; // 0 = Jan, 11 = Dec
  customMeterReadDay?: number; // override if user specified custom route
  meterRouteName?: string;
  stepConfigs?: StepConfig[];
  holidays: Holiday[];
  shiftWeekendReleaseToMonday?: boolean; // standard PEA policy: field disconnection only occurs on working days
}

export function calculateDisconnectionSchedule(options: CalculationOptions): FullCalculationResult {
  const {
    yearBE,
    monthIndex,
    customMeterReadDay,
    meterRouteName,
    stepConfigs = DEFAULT_STEP_CONFIGS,
    holidays,
    shiftWeekendReleaseToMonday = true,
  } = options;

  const yearCE = yearBE - 543;
  const monthInfo = THAI_MONTHS[monthIndex];
  const monthType = getMonthType(monthIndex);
  
  const meterReadDay = customMeterReadDay !== undefined 
    ? customMeterReadDay 
    : getDefaultMeterReadDay(monthIndex);

  // Step 1 Date (Day 0)
  const meterReadDate = new Date(yearCE, monthIndex, meterReadDay);
  
  const stepResults: CalculationStepResult[] = [];
  let currentDate = cloneDate(meterReadDate);

  // 1. Step 1: Meter reading & processing (0 days)
  const step1Config = stepConfigs.find(s => s.id === 1) || DEFAULT_STEP_CONFIGS[0];
  stepResults.push({
    stepId: 1,
    stepName: step1Config.name,
    shortName: step1Config.shortName,
    configuredDays: step1Config.days,
    isBusinessDays: false,
    startDate: cloneDate(meterReadDate),
    endDate: cloneDate(meterReadDate),
    calendarDaysElapsed: 0,
    workingDaysElapsed: 0,
    skippedWeekendDays: 0,
    skippedHolidays: [],
    note: `เดือน${monthInfo.name} (${monthType === 'กุมภาพันธ์' ? 'เดือนกุมภาพันธ์' : `ลงท้ายด้วย "${monthType}"`}) -> วันที่ ${meterReadDay}`,
    statusText: 'เริ่มต้นประมวลผล',
  });

  // 2. Step 2: Customer payment period (10 days)
  const step2Config = stepConfigs.find(s => s.id === 2) || DEFAULT_STEP_CONFIGS[1];
  const step2Start = cloneDate(currentDate);
  const step2End = addCalendarDays(step2Start, step2Config.days);
  currentDate = cloneDate(step2End);
  
  stepResults.push({
    stepId: 2,
    stepName: step2Config.name,
    shortName: step2Config.shortName,
    configuredDays: step2Config.days,
    isBusinessDays: false,
    startDate: step2Start,
    endDate: step2End,
    calendarDaysElapsed: step2Config.days,
    workingDaysElapsed: step2Config.days,
    skippedWeekendDays: 0,
    skippedHolidays: [],
    note: `ผู้ใช้ไฟฟ้าชำระเงินได้ภายใน ${step2Config.days} วันปฏิทิน (ครบกำหนดวันที่ ${formatThaiDateMedium(step2End, false)})`,
    statusText: 'ครบกำหนดชำระตามบิล',
  });
  const customerDueDate = cloneDate(step2End);

  // 3. Step 3: Agent extended payment period (3 days)
  const step3Config = stepConfigs.find(s => s.id === 3) || DEFAULT_STEP_CONFIGS[2];
  const step3Start = cloneDate(currentDate);
  const step3End = addCalendarDays(step3Start, step3Config.days);
  currentDate = cloneDate(step3End);

  stepResults.push({
    stepId: 3,
    stepName: step3Config.name,
    shortName: step3Config.shortName,
    configuredDays: step3Config.days,
    isBusinessDays: false,
    startDate: step3Start,
    endDate: step3End,
    calendarDaysElapsed: step3Config.days,
    workingDaysElapsed: step3Config.days,
    skippedWeekendDays: 0,
    skippedHolidays: [],
    note: `ขยายรับชำระผ่านจุดบริการตัวแทน (7-Eleven, เคาน์เตอร์เซอร์วิส) อีก ${step3Config.days} วันปฏิทิน`,
    statusText: 'สิ้นสุดรับชำระตัวแทนรอบแรก',
  });
  const agentExtendedDueDate = cloneDate(step3End);

  // 4. Step 4: Revenue cut-off 1 (1 business day, skipping weekends & holidays)
  const step4Config = stepConfigs.find(s => s.id === 4) || DEFAULT_STEP_CONFIGS[3];
  const step4Start = cloneDate(currentDate);
  const step4BizResult = addBusinessDays(step4Start, step4Config.days, holidays);
  const step4End = cloneDate(step4BizResult.targetDate);
  currentDate = cloneDate(step4End);

  let step4Note = `นับ ${step4Config.days} วันทำการ (ไม่รวมวันหยุด)`;
  if (step4BizResult.skippedWeekends.length > 0) {
    step4Note += ` ข้ามเสาร์-อาทิตย์ ${step4BizResult.skippedWeekends.length} วัน`;
  }
  if (step4BizResult.skippedHolidays.length > 0) {
    step4Note += ` ข้ามวันหยุด: ${step4BizResult.skippedHolidays.map(h => h.name).join(', ')}`;
  }

  stepResults.push({
    stepId: 4,
    stepName: step4Config.name,
    shortName: step4Config.shortName,
    configuredDays: step4Config.days,
    isBusinessDays: true,
    startDate: step4Start,
    endDate: step4End,
    calendarDaysElapsed: step4BizResult.calendarDaysElapsed,
    workingDaysElapsed: step4Config.days,
    skippedWeekendDays: step4BizResult.skippedWeekends.length,
    skippedHolidays: step4BizResult.skippedHolidays,
    note: step4Note,
    statusText: 'ตัดยอดตัวแทนเข้า กฟภ. รอบที่ 1',
  });
  const firstRevenueCutoffDate = cloneDate(step4End);

  // 5. Step 5: Post-due postal reminder notice (7 days)
  const step5Config = stepConfigs.find(s => s.id === 5) || DEFAULT_STEP_CONFIGS[4];
  const step5Start = cloneDate(currentDate);
  const step5End = addCalendarDays(step5Start, step5Config.days);
  currentDate = cloneDate(step5End);

  stepResults.push({
    stepId: 5,
    stepName: step5Config.name,
    shortName: step5Config.shortName,
    configuredDays: step5Config.days,
    isBusinessDays: false,
    startDate: step5Start,
    endDate: step5End,
    calendarDaysElapsed: step5Config.days,
    workingDaysElapsed: step5Config.days,
    skippedWeekendDays: 0,
    skippedHolidays: [],
    note: `พิมพ์จัดส่งหนังสือเตือนทางไปรษณีย์ ให้ระยะเวลาผู้ใช้ไฟฟ้า ${step5Config.days} วันปฏิทินตามระเบียบ`,
    statusText: 'ครบกำหนดหนังสือเตือนไปรษณีย์',
  });
  const postalNoticeDueDate = cloneDate(step5End);

  // 6. Step 6: Final revenue cut-off (1 business day, skipping weekends & holidays)
  const step6Config = stepConfigs.find(s => s.id === 6) || DEFAULT_STEP_CONFIGS[5];
  const step6Start = cloneDate(currentDate);
  const step6BizResult = addBusinessDays(step6Start, step6Config.days, holidays);
  const step6End = cloneDate(step6BizResult.targetDate);
  currentDate = cloneDate(step6End);

  let step6Note = `นับ ${step6Config.days} วันทำการ (ไม่รวมวันหยุด)`;
  if (step6BizResult.skippedWeekends.length > 0) {
    step6Note += ` ข้ามเสาร์-อาทิตย์ ${step6BizResult.skippedWeekends.length} วัน`;
  }
  if (step6BizResult.skippedHolidays.length > 0) {
    step6Note += ` ข้ามวันหยุด: ${step6BizResult.skippedHolidays.map(h => h.name).join(', ')}`;
  }

  stepResults.push({
    stepId: 6,
    stepName: step6Config.name,
    shortName: step6Config.shortName,
    configuredDays: step6Config.days,
    isBusinessDays: true,
    startDate: step6Start,
    endDate: step6End,
    calendarDaysElapsed: step6BizResult.calendarDaysElapsed,
    workingDaysElapsed: step6Config.days,
    skippedWeekendDays: step6BizResult.skippedWeekends.length,
    skippedHolidays: step6BizResult.skippedHolidays,
    note: step6Note,
    statusText: 'ตัดยอดตัวแทนรอบสุดท้ายก่อนงดจ่ายไฟ',
  });
  const finalRevenueCutoffDate = cloneDate(step6End);

  // 7. Step 7: Request approval and release disconnection (1 business day)
  const step7Config = stepConfigs.find(s => s.id === 7) || DEFAULT_STEP_CONFIGS[6];
  const step7Start = cloneDate(currentDate);
  const step7BizResult = addBusinessDays(step7Start, step7Config.days, holidays);
  const step7End = cloneDate(step7BizResult.targetDate);
  
  let step7Note = `ขออนุมัติผู้จัดการ กฟภ. ${step7Config.days} วันทำการ`;
  if (step7BizResult.skippedWeekends.length > 0) {
    step7Note += ` ข้ามเสาร์-อาทิตย์ ${step7BizResult.skippedWeekends.length} วัน`;
  }
  if (step7BizResult.skippedHolidays.length > 0) {
    step7Note += ` ข้ามวันหยุด: ${step7BizResult.skippedHolidays.map(h => h.name).join(', ')}`;
  }

  stepResults.push({
    stepId: 7,
    stepName: step7Config.name,
    shortName: step7Config.shortName,
    configuredDays: step7Config.days,
    isBusinessDays: true,
    startDate: step7Start,
    endDate: step7End,
    calendarDaysElapsed: step7BizResult.calendarDaysElapsed,
    workingDaysElapsed: step7Config.days,
    skippedWeekendDays: step7BizResult.skippedWeekends.length,
    skippedHolidays: step7BizResult.skippedHolidays,
    note: step7Note,
    statusText: 'วันปล่อยงานงดจ่ายไฟ (วันออกใบสั่งงดจ่ายไฟ)',
  });
  const approvalDate = cloneDate(step7End);

  // Check if release date is holiday or weekend
  const releaseNonWorkingCheck = isNonWorkingDay(approvalDate, holidays);
  const isReleaseDateHolidayOrWeekend = releaseNonWorkingCheck.isNonWorking;

  let adjustedReleaseDateIfHoliday: Date | undefined = undefined;
  if (isReleaseDateHolidayOrWeekend && shiftWeekendReleaseToMonday) {
    // Advance to next business day
    const nextBiz = addBusinessDays(approvalDate, 1, holidays);
    adjustedReleaseDateIfHoliday = nextBiz.targetDate;
  }

  const finalReleaseDate = adjustedReleaseDateIfHoliday || approvalDate;
  const totalCalendarDays = daysDifference(meterReadDate, finalReleaseDate);

  return {
    yearBE,
    monthIndex,
    monthName: monthInfo.name,
    meterReadDay,
    monthType,
    isCustomMeterReadDay: customMeterReadDay !== undefined,
    meterRouteName,
    steps: stepResults,
    meterReadDate,
    customerDueDate,
    agentExtendedDueDate,
    firstRevenueCutoffDate,
    postalNoticeDueDate,
    finalRevenueCutoffDate,
    approvalDate,
    disconnectionReleaseDate: finalReleaseDate,
    totalCalendarDays,
    isReleaseDateHolidayOrWeekend,
    adjustedReleaseDateIfHoliday,
  };
}

/**
 * Calculates all 12 billing cycles for a given Buddhist Year
 */
export function calculateYearlySchedule(
  yearBE: number,
  holidays: Holiday[],
  stepConfigs?: StepConfig[],
  shiftWeekendReleaseToMonday = true
): FullCalculationResult[] {
  const results: FullCalculationResult[] = [];
  for (let m = 0; m < 12; m++) {
    results.push(
      calculateDisconnectionSchedule({
        yearBE,
        monthIndex: m,
        holidays,
        stepConfigs,
        shiftWeekendReleaseToMonday,
      })
    );
  }
  return results;
}
