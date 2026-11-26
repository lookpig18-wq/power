import React from 'react';
import { DEFAULT_STEP_CONFIGS } from '../utils/calculator';
import { ShieldCheck, Building2 } from 'lucide-react';

export const RulesGuideModal: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Intro Header */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-9 h-9 rounded-lg bg-purple-100 text-purple-900 flex items-center justify-center font-bold">
            <Building2 className="w-5 h-5 text-purple-800" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              คู่มือและคำอธิบายเกณฑ์การคำนวณ 7 ขั้นตอน (PEA Disconnection Criteria)
            </h2>
            <p className="text-xs text-slate-500">
              อ้างอิงตามระเบียบการจัดเก็บเงินค่าไฟฟ้าและแนวปฏิบัติการงดจ่ายกระแสไฟฟ้าของการไฟฟ้าส่วนภูมิภาค
            </p>
          </div>
        </div>
      </div>

      {/* The 7 Steps Cards */}
      <div className="space-y-4">
        {DEFAULT_STEP_CONFIGS.map((step) => {
          return (
            <div
              key={step.id}
              className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs hover:border-purple-300 transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-purple-900 text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    {step.id}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">
                      {step.name}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-xs font-bold text-purple-950 bg-purple-50 border border-purple-200 px-2.5 py-1 rounded-md tabular-nums">
                    {step.days} วัน
                  </span>
                  <span className={`text-[11px] font-semibold px-2 py-1 rounded-md ${
                    step.isBusinessDays 
                      ? 'bg-amber-50 text-amber-800 border border-amber-200' 
                      : 'bg-slate-100 text-slate-700'
                  }`}>
                    {step.isBusinessDays ? 'ไม่นับวันหยุด (วันทำการ)' : 'วันปฏิทิน'}
                  </span>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-slate-100 text-xs text-purple-900 bg-purple-50/50 rounded-lg p-3">
                <div className="font-semibold flex items-center gap-1.5 mb-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-purple-700" />
                  <span>หลักเกณฑ์การคำนวณและข้อควรระวัง:</span>
                </div>
                <div className="text-[11px] text-slate-700 leading-relaxed">
                  {step.ruleExplanation}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
