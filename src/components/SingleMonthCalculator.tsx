import React from 'react';
import { FullCalculationResult } from '../types';
import { 
  daysDifference,
  formatThaiDateFull, 
  formatThaiDateMedium, 
  THAI_MONTHS, 
  getMonthType,
  toBuddhistYear
} from '../utils/thaiDate';
import { 
  Clock, 
  AlertTriangle, 
  CheckCircle2, 
  ShieldAlert, 
  SlidersHorizontal,
  Info
} from 'lucide-react';

interface SingleMonthCalculatorProps {
  calculation: FullCalculationResult;
  selectedMonthIndex: number;
  selectedYearBE: number;
  onMonthChange: (monthIndex: number) => void;
  onYearChange: (yearBE: number) => void;
  onOpenSettings: () => void;
}

export const SingleMonthCalculator: React.FC<SingleMonthCalculatorProps> = ({
  calculation,
  selectedMonthIndex,
  selectedYearBE,
  onMonthChange,
  onYearChange,
  onOpenSettings,
}) => {
  const currentMonth = THAI_MONTHS[selectedMonthIndex];
  const monthType = getMonthType(selectedMonthIndex);

  // Compare calendar dates (ignoring time of day) to determine status accurately
  const today = new Date();
  const releaseDate = calculation.disconnectionReleaseDate;
  const daysUntilRelease = daysDifference(today, releaseDate);
  const isPastRelease = daysUntilRelease < 0;

  const currentYearBE = toBuddhistYear(today.getFullYear());
  const yearsBE = Array.from(
    new Set([2567, 2568, 2569, 2570, 2571, 2572, 2573, currentYearBE, selectedYearBE])
  ).sort((a, b) => a - b);

  return (
    <div className="space-y-6">
      {/* Top Controls Box: Month, Year, and Route selector */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">
              คำนวณวันปล่อยงานงดจ่ายไฟ ประจำรอบบิล
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onOpenSettings}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>ปรับแต่งเกณฑ์วัน</span>
            </button>
          </div>
        </div>

        {/* Form Inputs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
          {/* Month Selector */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              ประจำรอบบิลเดือน
            </label>
            <select
              value={selectedMonthIndex}
              onChange={(e) => {
                const idx = Number(e.target.value);
                onMonthChange(idx);
              }}
              className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-purple-700 font-medium text-slate-800"
            >
              {THAI_MONTHS.map((m) => (
                <option key={m.index} value={m.index}>
                  {m.name} ({m.type === 'กุมภาพันธ์' ? 'ก.พ. 14' : `${m.type} -> วันที่ ${m.defaultReadDay}`})
                </option>
              ))}
            </select>
            <div className="text-[11px] text-purple-700 mt-1 font-medium flex items-center gap-1">
              <Info className="w-3 h-3 shrink-0" />
              <span>
                {monthType === 'คม'
                  ? 'ลงท้ายด้วย "คม" -> วันจดหน่วยคือ 16'
                  : monthType === 'ยน'
                  ? 'ลงท้ายด้วย "ยน" -> วันจดหน่วยคือ 15'
                  : 'เดือนกุมภาพันธ์ -> ค่าเริ่มต้น 14'}
              </span>
            </div>
          </div>

          {/* Year Selector */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              ปี พ.ศ.
            </label>
            <select
              value={selectedYearBE}
              onChange={(e) => onYearChange(Number(e.target.value))}
              className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-purple-700 font-medium text-slate-800"
            >
              {yearsBE.map((y) => (
                <option key={y} value={y}>
                  พ.ศ. {y} (ค.ศ. {y - 543})
                </option>
              ))}
            </select>
            <span className="text-[11px] text-slate-500 mt-1 block">
              ปีปัจจุบัน: พ.ศ. {toBuddhistYear(today.getFullYear())}
            </span>
          </div>

          {/* Meter Read Day */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold text-slate-700">
                วันจดหน่วย
              </label>
            </div>

            <div className="px-3 py-2 text-sm bg-purple-50 border border-purple-200 rounded-lg font-bold text-purple-900 flex items-center justify-between tabular-nums">
              <span>วันที่ {calculation.meterReadDay}</span>
              <span className="text-xs font-normal text-purple-700">
                {calculation.monthType}
              </span>
            </div>
            <span className="text-[11px] text-slate-500 mt-1 block">
              วันเริ่มต้นนับ 0 วัน (รอบบิล {currentMonth.shortName})
            </span>
          </div>
        </div>
      </div>

      {/* Hero Highlight Result: Target Disconnection Release Date */}
      <div className="bg-gradient-to-br from-purple-900 via-purple-950 to-slate-900 rounded-2xl p-6 sm:p-8 text-white shadow-md">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="text-sm sm:text-base font-semibold text-amber-300">
              วันปล่อยงานงดจ่ายไฟ ประจำรอบบิลเดือน {calculation.monthName} พ.ศ. {calculation.yearBE}
            </div>
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white tabular-nums">
                {formatThaiDateFull(calculation.disconnectionReleaseDate)}
              </span>
            </div>

            {/* Warning if release date was adjusted or touches weekend */}
            {calculation.isReleaseDateHolidayOrWeekend && (
              <div className="flex items-center gap-2 text-xs text-amber-300 bg-amber-950/60 border border-amber-500/30 rounded-lg px-3 py-2 mt-2">
                <AlertTriangle className="w-4 h-4 shrink-0 text-amber-400" />
                <span>
                  หมายเหตุ: วันคำนวณตรงกับวันหยุด จึงเลื่อนปล่อยงานเป็นวันทำการถัดไป ({formatThaiDateMedium(calculation.disconnectionReleaseDate)}) เพื่อให้ชุดปฏิบัติการงดจ่ายไฟออกปฏิบัติงานในวันทำการ
                </span>
              </div>
            )}
          </div>

          {/* Right Status Badge in Hero */}
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 sm:p-5 border border-white/10 text-center shrink-0 min-w-[220px]">
            <div className="text-xs text-purple-200 mb-1">สถานะเมื่อเทียบกับวันนี้</div>
            <div className="text-lg font-bold text-amber-300 tabular-nums">
              {isPastRelease ? (
                <span className="text-emerald-400 flex items-center justify-center gap-1">
                  <CheckCircle2 className="w-5 h-5" /> ผ่านวันปล่อยงานแล้ว
                </span>
              ) : daysUntilRelease === 0 ? (
                <span className="text-amber-400 font-extrabold animate-pulse">
                  วันนี้วันปล่อยงาน!
                </span>
              ) : (
                <span>อีก {daysUntilRelease} วัน</span>
              )}
            </div>
            <div className="text-[11px] text-purple-200/70 mt-1">
              วันที่ปัจจุบัน: {formatThaiDateMedium(today)}
            </div>
            <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-center gap-1 text-[11px] text-purple-200">
              <Clock className="w-3.5 h-3.5" />
              <span>รวมระยะเวลาดำเนินการ: {calculation.totalCalendarDays} วัน</span>
            </div>
          </div>
        </div>
      </div>

      {/* 6 Key Milestones Horizontal Strip */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="bg-white border border-slate-200 rounded-xl p-3.5 shadow-xs">
          <div className="text-[11px] text-slate-500 font-medium">1. จดหน่วย/ประมวลผล</div>
          <div className="text-sm font-bold text-slate-900 mt-1 tabular-nums">
            {formatThaiDateMedium(calculation.meterReadDate)}
          </div>
          <div className="text-[10px] text-purple-700 font-medium mt-0.5">
            {calculation.steps[0]?.configuredDays ?? 0} วัน (เริ่มต้น)
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-3.5 shadow-xs">
          <div className="text-[11px] text-slate-500 font-medium">2. ครบกำหนดชำระบิล</div>
          <div className="text-sm font-bold text-slate-900 mt-1 tabular-nums">
            {formatThaiDateMedium(calculation.customerDueDate)}
          </div>
          <div className="text-[10px] text-blue-700 font-medium mt-0.5">
            +{calculation.steps[1]?.configuredDays ?? 10} วันปฏิทิน
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-3.5 shadow-xs">
          <div className="text-[11px] text-slate-500 font-medium">3. สิ้นสุดขยายตัวแทน</div>
          <div className="text-sm font-bold text-slate-900 mt-1 tabular-nums">
            {formatThaiDateMedium(calculation.agentExtendedDueDate)}
          </div>
          <div className="text-[10px] text-indigo-700 font-medium mt-0.5">
            +{calculation.steps[2]?.configuredDays ?? 3} วันปฏิทิน
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-3.5 shadow-xs">
          <div className="text-[11px] text-slate-500 font-medium">4. ตัดชำระตัวแทน 1</div>
          <div className="text-sm font-bold text-slate-900 mt-1 tabular-nums">
            {formatThaiDateMedium(calculation.firstRevenueCutoffDate)}
          </div>
          <div className="text-[10px] text-emerald-700 font-medium mt-0.5">
            +{calculation.steps[3]?.configuredDays ?? 1} วันทำการ (ไม่รวมวันหยุด)
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-3.5 shadow-xs">
          <div className="text-[11px] text-slate-500 font-medium">5. ครบกำหนดหนังสือเตือน</div>
          <div className="text-sm font-bold text-slate-900 mt-1 tabular-nums">
            {formatThaiDateMedium(calculation.postalNoticeDueDate)}
          </div>
          <div className="text-[10px] text-amber-700 font-medium mt-0.5">
            +{calculation.steps[4]?.configuredDays ?? 7} วันพิมพ์ไปรษณีย์
          </div>
        </div>

        <div className="border border-purple-200 bg-purple-50/50 rounded-xl p-3.5 shadow-xs">
          <div className="text-[11px] text-purple-900 font-medium">6 & 7. ตัดยอด & ปล่อยงาน</div>
          <div className="text-sm font-bold text-purple-950 mt-1 tabular-nums">
            {formatThaiDateMedium(calculation.disconnectionReleaseDate)}
          </div>
          <div className="text-[10px] text-purple-700 font-medium mt-0.5">
            +{calculation.steps[5]?.configuredDays ?? 1} ตัดยอด +{calculation.steps[6]?.configuredDays ?? 1} ขออนุมัติ
          </div>
        </div>
      </div>

      {/* Detailed Step Breakdown Table */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-xs overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              รายละเอียดขั้นตอนการคำนวณ 7 ข้อ (PEA 7-Step Breakdown)
            </h2>
            <p className="text-xs text-slate-500">
              ตรวจสอบการนับวันปฏิทิน วันทำการ และรายการวันหยุดที่ถูกตัดออกในแต่ละขั้นตอน
            </p>
          </div>
          <div className="text-xs text-slate-500 flex items-center gap-1 font-mono">
            <span>รอบบิล: {calculation.monthName} {calculation.yearBE}</span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4 w-12 text-center">ข้อ</th>
                <th className="py-3 px-4">ขั้นตอนการปฏิบัติงาน</th>
                <th className="py-3 px-3 text-center">เกณฑ์วัน</th>
                <th className="py-3 px-3">ประเภทวัน</th>
                <th className="py-3 px-4">วันที่เริ่มต้น</th>
                <th className="py-3 px-4">วันที่สิ้นสุด</th>
                <th className="py-3 px-3 text-center">ปฏิทิน (วัน)</th>
                <th className="py-3 px-4">หมายเหตุและวันหยุดที่ข้าม</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-800">
              {calculation.steps.map((step) => {
                const isWorkDayRule = step.isBusinessDays;
                return (
                  <tr key={step.stepId} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3.5 px-4 text-center font-bold text-purple-900 tabular-nums">
                      {step.stepId}
                    </td>
                    <td className="py-3.5 px-4 font-medium">
                      <div className="font-semibold text-slate-900">{step.stepName}</div>
                      <div className="text-[11px] text-slate-500 mt-0.5">{step.statusText}</div>
                    </td>
                    <td className="py-3.5 px-3 text-center font-bold text-slate-900 tabular-nums">
                      {step.configuredDays} วัน
                    </td>
                    <td className="py-3.5 px-3">
                      {isWorkDayRule ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded">
                          วันทำการ (ไม่รวมวันหยุด)
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                          วันปฏิทิน
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 tabular-nums text-slate-700 whitespace-nowrap">
                      {formatThaiDateMedium(step.startDate)}
                    </td>
                    <td className="py-3.5 px-4 tabular-nums font-semibold text-slate-900 whitespace-nowrap">
                      {formatThaiDateMedium(step.endDate)}
                    </td>
                    <td className="py-3.5 px-3 text-center font-bold text-slate-900 tabular-nums">
                      {step.calendarDaysElapsed}
                    </td>
                    <td className="py-3.5 px-4 text-slate-600">
                      <div>{step.note}</div>
                      {step.skippedHolidays.length > 0 && (
                        <div className="mt-1 flex flex-wrap gap-1">
                          {step.skippedHolidays.map((h, i) => (
                            <span 
                              key={i} 
                              className="text-[10px] text-rose-800 bg-rose-50 border border-rose-200 rounded px-1.5 py-0.5 inline-flex items-center gap-1"
                            >
                              <ShieldAlert className="w-3 h-3 text-rose-600" />
                              {h.name} ({formatThaiDateMedium(h.date, false)})
                            </span>
                          ))}
                        </div>
                      )}
                      {step.skippedWeekendDays > 0 && (
                        <div className="text-[10px] text-slate-500 mt-0.5">
                          (ข้ามวันเสาร์-อาทิตย์ {step.skippedWeekendDays} วัน)
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot className="bg-purple-50/70 border-t border-purple-200 text-xs font-semibold text-purple-950">
              <tr>
                <td colSpan={6} className="py-3 px-4 text-right">
                  สรุปรวมระยะเวลาตั้งแต่จดหน่วยจนถึงวันปล่อยงานงดจ่ายไฟ:
                </td>
                <td className="py-3 px-3 text-center text-sm font-extrabold text-purple-950 tabular-nums">
                  {calculation.totalCalendarDays} วัน
                </td>
                <td className="py-3 px-4 text-slate-600">
                  วันออกใบสั่งงดจ่ายไฟ: {formatThaiDateMedium(calculation.disconnectionReleaseDate, false)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
};
