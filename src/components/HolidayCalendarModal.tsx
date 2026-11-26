import React, { useState } from 'react';
import { Holiday } from '../types';
import { formatThaiDateMedium, parseDateString } from '../utils/thaiDate';
import { Plus, Trash2, AlertCircle, RefreshCw } from 'lucide-react';

interface HolidayCalendarModalProps {
  holidays: Holiday[];
  selectedYearBE: number;
  onAddCustomHoliday: (holiday: Holiday) => void;
  onRemoveHoliday: (id: string) => void;
  onResetHolidays: () => void;
}

export const HolidayCalendarModal: React.FC<HolidayCalendarModalProps> = ({
  holidays,
  selectedYearBE,
  onAddCustomHoliday,
  onRemoveHoliday,
  onResetHolidays,
}) => {
  const [filterYear, setFilterYear] = useState<number>(selectedYearBE);
  const [newDateStr, setNewDateStr] = useState<string>('');
  const [newName, setNewName] = useState<string>('');
  const [isPeaSpecial, setIsPeaSpecial] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [confirmReset, setConfirmReset] = useState<boolean>(false);

  const yearsBE = Array.from(
    new Set([2567, 2568, 2569, 2570, 2571, 2572, 2573, selectedYearBE, filterYear])
  ).sort((a, b) => a - b);

  const yearCE = filterYear - 543;
  const yearStr = String(yearCE);

  // Filter holidays for selected year
  const yearHolidays = holidays.filter((h) => h.dateStr.startsWith(yearStr));
  // Sort chronologically
  yearHolidays.sort((a, b) => a.dateStr.localeCompare(b.dateStr));

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDateStr) {
      setErrorMessage('กรุณาเลือกวันที่');
      return;
    }
    if (!newName.trim()) {
      setErrorMessage('กรุณาระบุชื่อวันหยุด');
      return;
    }

    // Check duplicate
    if (holidays.some((h) => h.dateStr === newDateStr)) {
      setErrorMessage('มีวันหยุดในวันที่นี้อยู่แล้ว');
      return;
    }

    const newHoliday: Holiday = {
      id: `custom-${Date.now()}`,
      dateStr: newDateStr,
      name: newName.trim(),
      isPeaHoliday: isPeaSpecial,
      isCustom: true,
    };

    onAddCustomHoliday(newHoliday);
    setNewDateStr('');
    setNewName('');
    setIsPeaSpecial(false);
    setErrorMessage('');
  };

  return (
    <div className="space-y-6">
      {/* Top Header Card */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 tracking-tight">
            ปฏิทินวันหยุดราชการและวันหยุด กฟภ. (Thailand & PEA Holidays)
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            ใช้สำหรับการตัดคำนวณวันทำการในข้อ 4, 6 และ 7 (ไม่นับวันหยุดราชการ วันหยุด กฟภ. และเสาร์-อาทิตย์)
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-700">ปี พ.ศ.:</span>
            <select
              value={filterYear}
              onChange={(e) => setFilterYear(Number(e.target.value))}
              className="px-3 py-1.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-purple-700 font-bold text-purple-950"
            >
              {yearsBE.map((y) => (
                <option key={y} value={y}>
                  พ.ศ. {y}
                </option>
              ))}
            </select>
          </div>

          {confirmReset ? (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  onResetHolidays();
                  setConfirmReset(false);
                }}
                className="px-3 py-1.5 text-xs font-semibold text-white bg-rose-600 hover:bg-rose-700 rounded-lg transition-colors"
              >
                ยืนยันคืนค่า
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-2.5 py-1.5 text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
              >
                ยกเลิก
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
              title="รีเซ็ตเป็นวันหยุดมาตรฐาน"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>คืนค่ามาตรฐาน</span>
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form to add custom holiday */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs h-fit space-y-4">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Plus className="w-4 h-4 text-purple-700" />
              <span>เพิ่มวันหยุดพิเศษ / วันหยุดท้องถิ่น</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              เช่น วันหยุดประเพณีประจำจังหวัด หรือวันหยุดกรณีพิเศษของ กฟภ.
            </p>
          </div>

          <form onSubmit={handleAdd} className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                วันที่หยุด
              </label>
              <input
                type="date"
                value={newDateStr}
                onChange={(e) => setNewDateStr(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-purple-700"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                ชื่อวันหยุด / เหตุผล
              </label>
              <input
                type="text"
                placeholder="เช่น วันหยุดประเพณีสงกรานต์พระประแดง"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-purple-700"
              />
            </div>

            <div className="flex items-center gap-2 pt-1">
              <input
                type="checkbox"
                id="isPeaCheck"
                checked={isPeaSpecial}
                onChange={(e) => setIsPeaSpecial(e.target.checked)}
                className="rounded border-slate-300 text-purple-700 focus:ring-purple-700"
              />
              <label htmlFor="isPeaCheck" className="text-xs text-slate-700">
                เป็นวันหยุดเฉพาะ กฟภ.
              </label>
            </div>

            {errorMessage && (
              <div className="text-xs text-rose-600 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-2 px-3 text-xs font-semibold text-white bg-purple-900 hover:bg-purple-950 rounded-lg transition-colors flex items-center justify-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>บันทึกวันหยุดลงระบบ</span>
            </button>
          </form>
        </div>

        {/* List of Holidays in Selected Year */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl shadow-xs overflow-hidden">
          <div className="px-5 py-3.5 border-b border-slate-200 bg-slate-50/50 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-900">
              รายการวันหยุดทั้งหมดประจำปี พ.ศ. {filterYear} ({yearHolidays.length} วัน)
            </span>
            <span className="text-[11px] text-slate-500">
              ระบบข้ามวันหยุดเหล่านี้อัตโนมัติ
            </span>
          </div>

          <div className="max-h-[500px] overflow-y-auto divide-y divide-slate-100">
            {yearHolidays.length === 0 ? (
              <div className="py-10 text-center text-xs text-slate-400">
                ไม่มีรายการวันหยุดในปีนี้ สามารถเพิ่มได้ผ่านแบบฟอร์มด้านซ้าย
              </div>
            ) : (
              yearHolidays.map((holiday) => {
                const dateObj = parseDateString(holiday.dateStr);
                return (
                  <div
                    key={holiday.id}
                    className="p-3.5 px-5 flex items-center justify-between hover:bg-slate-50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-purple-50 text-purple-900 flex items-center justify-center font-mono font-bold text-xs shrink-0 border border-purple-100">
                        {dateObj.getDate()}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900 flex items-center gap-2">
                          <span>{holiday.name}</span>
                          {holiday.isPeaHoliday && (
                            <span className="text-[10px] text-amber-800 bg-amber-50 border border-amber-200 px-1.5 py-0.2 rounded font-medium">
                              เฉพาะ กฟภ.
                            </span>
                          )}
                          {holiday.isCustom && (
                            <span className="text-[10px] text-indigo-800 bg-indigo-50 border border-indigo-200 px-1.5 py-0.2 rounded font-medium">
                              กำหนดเอง
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-slate-500 font-mono mt-0.5">
                          {formatThaiDateMedium(dateObj)}
                        </div>
                      </div>
                    </div>

                    {holiday.isCustom && (
                      <button
                        onClick={() => onRemoveHoliday(holiday.id)}
                        className="text-slate-400 hover:text-rose-600 p-1 rounded hover:bg-rose-50 transition-colors"
                        title="ลบวันหยุดนี้"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
