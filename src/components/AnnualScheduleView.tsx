import React from 'react';
import { FullCalculationResult } from '../types';
import { formatThaiDateMedium } from '../utils/thaiDate';
import { FileSpreadsheet, ArrowUpRight, Zap, Info } from 'lucide-react';

interface AnnualScheduleViewProps {
  yearlySchedules: FullCalculationResult[];
  selectedYearBE: number;
  onYearChange: (yearBE: number) => void;
  onSelectMonth: (monthIndex: number) => void;
  onExportAnnualCsv: () => void;
}

export const AnnualScheduleView: React.FC<AnnualScheduleViewProps> = ({
  yearlySchedules,
  selectedYearBE,
  onYearChange,
  onSelectMonth,
  onExportAnnualCsv,
}) => {
  const yearsBE = Array.from(
    new Set([2567, 2568, 2569, 2570, 2571, 2572, 2573, selectedYearBE])
  ).sort((a, b) => a - b);

  return (
    <div className="space-y-6">
      {/* Header of Annual View */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-lg text-slate-900 tracking-tight">
              ตารางกำหนดการปล่อยงานงดจ่ายไฟ 12 รอบบิล ประจำปี พ.ศ. {selectedYearBE}
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            แผนงานงดจ่ายกระแสไฟฟ้าประจำปีสำหรับพนักงานบัญชี แผนกพัฒนารายได้ และชุดปฏิบัติการตัดไฟ กฟภ.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-700 whitespace-nowrap">เลือกปี พ.ศ.:</span>
            <select
              value={selectedYearBE}
              onChange={(e) => onYearChange(Number(e.target.value))}
              className="px-3 py-1.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-purple-700 font-semibold text-purple-950"
            >
              {yearsBE.map((y) => (
                <option key={y} value={y}>
                  พ.ศ. {y}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={onExportAnnualCsv}
            className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-white bg-purple-900 hover:bg-purple-950 rounded-lg shadow-xs transition-colors"
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>ดาวน์โหลดตารางทั้งปี (Excel/CSV)</span>
          </button>
        </div>
      </div>

      {/* Info notice about rules */}
      <div className="bg-purple-50 border border-purple-200 rounded-xl p-4 text-xs text-purple-900 flex items-start gap-3">
        <Info className="w-4 h-4 text-purple-700 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-semibold">
            เกณฑ์รอบบิลมาตรฐาน กฟภ. ในแต่ละเดือน:
          </p>
          <div className="text-purple-800 flex flex-wrap gap-x-4 gap-y-1">
            <span>• เดือนลงท้ายด้วย "ยน" (เม.ย., มิ.ย., ก.ย., พ.ย.) : วันจดหน่วยวันที่ 15</span>
            <span>• เดือนลงท้ายด้วย "คม" (ม.ค., มี.ค., พ.ค., ก.ค., ส.ค., ต.ค., ธ.ค.) : วันจดหน่วยวันที่ 16</span>
            <span>• เดือนกุมภาพันธ์ : วันจดหน่วยวันที่ 14</span>
          </div>
        </div>
      </div>

      {/* 12-Month Table */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200">
              <tr>
                <th className="py-3 px-3 text-center">รอบบิล</th>
                <th className="py-3 px-3">เดือน</th>
                <th className="py-3 px-3 text-center">ประเภท</th>
                <th className="py-3 px-3">1. วันจดหน่วย</th>
                <th className="py-3 px-3">2. ชำระบิล (10 วัน)</th>
                <th className="py-3 px-3">3. ขยายตัวแทน (3 วัน)</th>
                <th className="py-3 px-3">4. ตัดยอดตัวแทน 1</th>
                <th className="py-3 px-3">5. เตือนไปรษณีย์ (7 วัน)</th>
                <th className="py-3 px-3">6. ตัดยอดตัวแทน 2</th>
                <th className="py-3 px-3 font-bold text-purple-950 bg-purple-100/50">
                  7. วันปล่อยงานงดจ่ายไฟ
                </th>
                <th className="py-3 px-3 text-center">รวม (วัน)</th>
                <th className="py-3 px-3 text-center">ดูรายละเอียด</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-800">
              {yearlySchedules.map((schedule, index) => {
                const isEven = index % 2 === 0;
                return (
                  <tr 
                    key={schedule.monthIndex} 
                    className={`hover:bg-purple-50/40 transition-colors ${isEven ? 'bg-white' : 'bg-slate-50/50'}`}
                  >
                    <td className="py-3 px-3 text-center font-mono font-bold text-slate-500 tabular-nums">
                      {String(schedule.monthIndex + 1).padStart(2, '0')}/{selectedYearBE}
                    </td>
                    <td className="py-3 px-3 font-semibold text-slate-900 whitespace-nowrap">
                      {schedule.monthName}
                    </td>
                    <td className="py-3 px-3 text-center">
                      <span className="text-[11px] font-medium text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded">
                        {schedule.monthType}
                      </span>
                    </td>
                    <td className="py-3 px-3 tabular-nums whitespace-nowrap font-medium text-slate-700">
                      {formatThaiDateMedium(schedule.meterReadDate, false)}
                    </td>
                    <td className="py-3 px-3 tabular-nums whitespace-nowrap text-slate-600">
                      {formatThaiDateMedium(schedule.customerDueDate, false)}
                    </td>
                    <td className="py-3 px-3 tabular-nums whitespace-nowrap text-slate-600">
                      {formatThaiDateMedium(schedule.agentExtendedDueDate, false)}
                    </td>
                    <td className="py-3 px-3 tabular-nums whitespace-nowrap text-slate-600">
                      {formatThaiDateMedium(schedule.firstRevenueCutoffDate, false)}
                    </td>
                    <td className="py-3 px-3 tabular-nums whitespace-nowrap text-slate-600">
                      {formatThaiDateMedium(schedule.postalNoticeDueDate, false)}
                    </td>
                    <td className="py-3 px-3 tabular-nums whitespace-nowrap text-slate-600">
                      {formatThaiDateMedium(schedule.finalRevenueCutoffDate, false)}
                    </td>
                    <td className="py-3 px-3 tabular-nums whitespace-nowrap font-bold text-purple-900 bg-purple-50/60">
                      <div className="flex items-center gap-1.5">
                        <Zap className="w-3.5 h-3.5 text-amber-500 shrink-0 fill-amber-400" />
                        <span>{formatThaiDateMedium(schedule.disconnectionReleaseDate)}</span>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-center font-bold text-slate-800 tabular-nums">
                      {schedule.totalCalendarDays}
                    </td>
                    <td className="py-3 px-3 text-center">
                      <button
                        onClick={() => onSelectMonth(schedule.monthIndex)}
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-purple-700 hover:text-purple-950 hover:underline"
                      >
                        <span>เปิดคำนวณ</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
