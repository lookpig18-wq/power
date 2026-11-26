import React from 'react';
import { ViewTab } from '../types';
import { 
  Zap, 
  CalendarDays, 
  TableProperties, 
  HelpCircle, 
  CalendarCheck2
} from 'lucide-react';

interface HeaderProps {
  currentTab: ViewTab;
  onTabChange: (tab: ViewTab) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  onTabChange,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-white border-b border-slate-200 shadow-xs no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8 h-16">
          {/* Zone 1: PEA Brand title */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-700 to-indigo-900 flex items-center justify-center text-amber-300 shadow-sm">
              <Zap className="w-5 h-5 fill-amber-300 stroke-purple-950" />
            </div>
            <span className="font-bold text-lg text-purple-950 tracking-tight whitespace-nowrap shrink-0">
              PEA DISCONNECT
            </span>
          </div>

          {/* Zone 2: 4-5 Navigation items (single-line, clean text hover) */}
          <nav className="hidden lg:flex items-center gap-1 sm:gap-2">
            <button
              onClick={() => onTabChange('calculator')}
              className={`flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                currentTab === 'calculator'
                  ? 'bg-purple-50 text-purple-900 font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <CalendarDays className="w-4 h-4 text-purple-700" />
              คำนวณรอบบิล
            </button>

            <button
              onClick={() => onTabChange('annual')}
              className={`flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                currentTab === 'annual'
                  ? 'bg-purple-50 text-purple-900 font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <TableProperties className="w-4 h-4 text-purple-700" />
              ตาราง 12 เดือน (ทั้งปี)
            </button>

            <button
              onClick={() => onTabChange('holidays')}
              className={`flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                currentTab === 'holidays'
                  ? 'bg-purple-50 text-purple-900 font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <CalendarCheck2 className="w-4 h-4 text-purple-700" />
              ปฏิทินวันหยุดราชการ/กฟภ.
            </button>

            <button
              onClick={() => onTabChange('rules')}
              className={`flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                currentTab === 'rules'
                  ? 'bg-purple-50 text-purple-900 font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <HelpCircle className="w-4 h-4 text-purple-700" />
              เกณฑ์ 7 ขั้นตอน
            </button>
          </nav>
        </div>

        {/* Mobile Navigation bar */}
        <div className="lg:hidden flex items-center justify-between overflow-x-auto py-2 border-t border-slate-100 gap-1 text-xs">
          <button
            onClick={() => onTabChange('calculator')}
            className={`px-2.5 py-1.5 rounded font-medium whitespace-nowrap ${
              currentTab === 'calculator' ? 'bg-purple-100 text-purple-950 font-semibold' : 'text-slate-600'
            }`}
          >
            คำนวณรอบบิล
          </button>
          <button
            onClick={() => onTabChange('annual')}
            className={`px-2.5 py-1.5 rounded font-medium whitespace-nowrap ${
              currentTab === 'annual' ? 'bg-purple-100 text-purple-950 font-semibold' : 'text-slate-600'
            }`}
          >
            ตารางทั้งปี
          </button>
          <button
            onClick={() => onTabChange('holidays')}
            className={`px-2.5 py-1.5 rounded font-medium whitespace-nowrap ${
              currentTab === 'holidays' ? 'bg-purple-100 text-purple-950 font-semibold' : 'text-slate-600'
            }`}
          >
            ปฏิทินวันหยุด
          </button>
          <button
            onClick={() => onTabChange('rules')}
            className={`px-2.5 py-1.5 rounded font-medium whitespace-nowrap ${
              currentTab === 'rules' ? 'bg-purple-100 text-purple-950 font-semibold' : 'text-slate-600'
            }`}
          >
            เกณฑ์ 7 ข้อ
          </button>
        </div>
      </div>
    </header>
  );
};
