import React, { useState, useEffect } from 'react';
import { StepConfig } from '../types';
import { DEFAULT_STEP_CONFIGS } from '../utils/calculator';
import { X, RotateCcw, Check, SlidersHorizontal } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  stepConfigs: StepConfig[];
  shiftWeekendRelease: boolean;
  onClose: () => void;
  onSave: (newConfigs: StepConfig[], shiftWeekend: boolean) => void;
  onReset: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  stepConfigs,
  shiftWeekendRelease,
  onClose,
  onSave,
  onReset,
}) => {
  const [localConfigs, setLocalConfigs] = useState<StepConfig[]>(stepConfigs);
  const [localShift, setLocalShift] = useState<boolean>(shiftWeekendRelease);

  useEffect(() => {
    if (isOpen) {
      setLocalConfigs(stepConfigs);
      setLocalShift(shiftWeekendRelease);
    }
  }, [isOpen, stepConfigs, shiftWeekendRelease]);

  if (!isOpen) return null;

  const handleDayChange = (id: number, days: number) => {
    const clamped = Number.isNaN(days) ? 0 : Math.min(60, Math.max(0, Math.floor(days)));
    setLocalConfigs(prev =>
      prev.map(c => (c.id === id ? { ...c, days: clamped } : c))
    );
  };

  const handleSave = () => {
    onSave(localConfigs, localShift);
    onClose();
  };

  const handleResetDefaults = () => {
    setLocalConfigs(DEFAULT_STEP_CONFIGS);
    setLocalShift(true);
    onReset();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between sticky top-0 bg-white z-10">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-5 h-5 text-purple-700" />
            <h2 className="text-base font-bold text-slate-900">
              กำหนดเกณฑ์จำนวนวัน (Customizable Step Parameters)
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 p-1 rounded-md"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <p className="text-xs text-slate-500">
            ท่านสามารถปรับแต่งจำนวนวันของแต่ละขั้นตอนได้ตามนโยบายพิเศษของ กฟภ. หรือกรณีมีคำสั่งขยายระยะเวลาชำระเงิน
          </p>

          <div className="space-y-3">
            {localConfigs.map((step) => (
              <div
                key={step.id}
                className="flex items-center justify-between p-3 rounded-lg border border-slate-200 bg-slate-50 gap-4"
              >
                <div>
                  <div className="text-xs font-bold text-slate-900">
                    ข้อ {step.id}. {step.name}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {step.isBusinessDays ? 'ประเภท: วันทำการ (ไม่รวมวันหยุด)' : 'ประเภท: วันปฏิทิน'}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <input
                    type="number"
                    min={0}
                    max={60}
                    disabled={step.id === 1} // Step 1 is meter reading day 0
                    value={step.days}
                    onChange={(e) => handleDayChange(step.id, Number(e.target.value))}
                    className="w-20 px-2.5 py-1.5 text-center text-sm font-bold bg-white border border-slate-300 rounded-md focus:ring-2 focus:ring-purple-700 disabled:bg-slate-100 disabled:text-slate-400 tabular-nums"
                  />
                  <span className="text-xs text-slate-600 font-medium w-8">วัน</span>
                </div>
              </div>
            ))}
          </div>

          {/* Operational Dispatch Safeguard Option */}
          <div className="p-4 bg-purple-50 rounded-xl border border-purple-200 space-y-2">
            <div className="flex items-start gap-2">
              <input
                type="checkbox"
                id="shiftCheck"
                checked={localShift}
                onChange={(e) => setLocalShift(e.target.checked)}
                className="rounded border-purple-300 text-purple-700 focus:ring-purple-700 mt-0.5"
              />
              <label htmlFor="shiftCheck" className="text-xs font-semibold text-purple-950">
                หากวันปล่อยงานงดจ่ายไฟตรงกับวันหยุดเสาร์-อาทิตย์หรือวันหยุดราชการ ให้เลื่อนเป็นวันทำการถัดไปโดยอัตโนมัติ (แนะนำ)
              </label>
            </div>
            <p className="text-[11px] text-purple-800 leading-relaxed pl-5">
              เพื่อป้องกันการออกใบสั่งงดจ่ายไฟในวันหยุด ซึ่งพนักงานและผู้รับจ้างตัดไฟไม่สามารถออกปฏิบัติงานภาคสนามได้
            </p>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
          <button
            type="button"
            onClick={handleResetDefaults}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>คืนค่ามาตรฐาน (10, 3, 1, 7, 1, 1 วัน)</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-200 rounded-lg transition-colors"
            >
              ยกเลิก
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-purple-900 hover:bg-purple-950 rounded-lg transition-colors shadow-xs"
            >
              <Check className="w-4 h-4" />
              <span>บันทึกการตั้งค่า</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
