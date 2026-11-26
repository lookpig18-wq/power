import React, { useState, useMemo } from 'react';
import { ViewTab, Holiday, StepConfig } from './types';
import { Header } from './components/Header';
import { SingleMonthCalculator } from './components/SingleMonthCalculator';
import { AnnualScheduleView } from './components/AnnualScheduleView';
import { HolidayCalendarModal } from './components/HolidayCalendarModal';
import { RulesGuideModal } from './components/RulesGuideModal';
import { SettingsModal } from './components/SettingsModal';
import { 
  getStoredHolidays, 
  saveStoredHolidays, 
  DEFAULT_HOLIDAYS 
} from './utils/holidays';
import { 
  DEFAULT_STEP_CONFIGS, 
  calculateDisconnectionSchedule, 
  calculateYearlySchedule 
} from './utils/calculator';
import { 
  toBuddhistYear, 
  toDateString 
} from './utils/thaiDate';
import { Zap } from 'lucide-react';

export default function App() {
  const today = new Date();
  const currentYearBE = toBuddhistYear(today.getFullYear());
  const currentMonthIdx = today.getMonth();

  // Navigation State
  const [currentTab, setCurrentTab] = useState<ViewTab>('calculator');

  // Calculation Parameters
  const [selectedYearBE, setSelectedYearBE] = useState<number>(currentYearBE);
  const [selectedMonthIndex, setSelectedMonthIndex] = useState<number>(currentMonthIdx);

  // Custom step configs & safeguards
  const [stepConfigs, setStepConfigs] = useState<StepConfig[]>(DEFAULT_STEP_CONFIGS);
  const [shiftWeekendRelease, setShiftWeekendRelease] = useState<boolean>(true);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);

  // Holidays State with LocalStorage
  const [holidays, setHolidays] = useState<Holiday[]>(() => getStoredHolidays());

  const handleAddCustomHoliday = (newHoliday: Holiday) => {
    const updated = [...holidays, newHoliday];
    setHolidays(updated);
    saveStoredHolidays(updated);
  };

  const handleRemoveHoliday = (id: string) => {
    const updated = holidays.filter((h) => h.id !== id);
    setHolidays(updated);
    saveStoredHolidays(updated);
  };

  const handleResetHolidays = () => {
    setHolidays(DEFAULT_HOLIDAYS);
    saveStoredHolidays(DEFAULT_HOLIDAYS);
  };

  // Memoized current month calculation
  const currentCalculation = useMemo(() => {
    return calculateDisconnectionSchedule({
      yearBE: selectedYearBE,
      monthIndex: selectedMonthIndex,
      stepConfigs,
      holidays,
      shiftWeekendReleaseToMonday: shiftWeekendRelease,
    });
  }, [
    selectedYearBE,
    selectedMonthIndex,
    stepConfigs,
    holidays,
    shiftWeekendRelease,
  ]);

  // Memoized 12-month annual schedule
  const yearlySchedules = useMemo(() => {
    return calculateYearlySchedule(
      selectedYearBE,
      holidays,
      stepConfigs,
      shiftWeekendRelease
    );
  }, [selectedYearBE, holidays, stepConfigs, shiftWeekendRelease]);

  // CSV Export for 12 Months
  const handleExportAnnualCsv = () => {
    let csv = '\uFEFF'; // UTF-8 BOM
    csv += 'รอบบิล,เดือน,ประเภท,1.วันจดหน่วย,2.ครบกำหนดชำระ(10วัน),3.ขยายตัวแทน(3วัน),4.ตัดชำระตัวแทน1,5.เตือนไปรษณีย์(7วัน),6.ตัดชำระตัวแทน2,7.วันปล่อยงานงดจ่ายไฟ,รวมระยะเวลา(วัน)\n';

    yearlySchedules.forEach((sch) => {
      csv += `"${sch.monthIndex + 1}/${selectedYearBE}","${sch.monthName}","${sch.monthType}","${toDateString(sch.meterReadDate)}","${toDateString(sch.customerDueDate)}","${toDateString(sch.agentExtendedDueDate)}","${toDateString(sch.firstRevenueCutoffDate)}","${toDateString(sch.postalNoticeDueDate)}","${toDateString(sch.finalRevenueCutoffDate)}","${toDateString(sch.disconnectionReleaseDate)}",${sch.totalCalendarDays}\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute(
      'download',
      `PEA_Annual_Disconnection_Schedule_${selectedYearBE}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col">
      {/* PEA Brand Header */}
      <Header
        currentTab={currentTab}
        onTabChange={setCurrentTab}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {currentTab === 'calculator' && (
          <SingleMonthCalculator
            calculation={currentCalculation}
            selectedMonthIndex={selectedMonthIndex}
            selectedYearBE={selectedYearBE}
            onMonthChange={setSelectedMonthIndex}
            onYearChange={setSelectedYearBE}
            onOpenSettings={() => setIsSettingsOpen(true)}
          />
        )}

        {currentTab === 'annual' && (
          <AnnualScheduleView
            yearlySchedules={yearlySchedules}
            selectedYearBE={selectedYearBE}
            onYearChange={setSelectedYearBE}
            onSelectMonth={(mIdx) => {
              setSelectedMonthIndex(mIdx);
              setCurrentTab('calculator');
            }}
            onExportAnnualCsv={handleExportAnnualCsv}
          />
        )}

        {currentTab === 'holidays' && (
          <HolidayCalendarModal
            holidays={holidays}
            selectedYearBE={selectedYearBE}
            onAddCustomHoliday={handleAddCustomHoliday}
            onRemoveHoliday={handleRemoveHoliday}
            onResetHolidays={handleResetHolidays}
          />
        )}

        {currentTab === 'rules' && <RulesGuideModal />}
      </main>

      {/* Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        stepConfigs={stepConfigs}
        shiftWeekendRelease={shiftWeekendRelease}
        onClose={() => setIsSettingsOpen(false)}
        onSave={(newConfigs, newShift) => {
          setStepConfigs(newConfigs);
          setShiftWeekendRelease(newShift);
        }}
        onReset={() => {
          setStepConfigs(DEFAULT_STEP_CONFIGS);
          setShiftWeekendRelease(true);
        }}
      />

      {/* Quiet Government Utility Footer */}
      <footer className="mt-auto border-t border-slate-200 bg-white py-6 text-xs text-slate-500 no-print">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-end justify-end text-right">
          <div className="flex items-start sm:items-center gap-2">
            <Zap className="w-4 h-4 text-purple-700 shrink-0 mt-0.5 sm:mt-0" />
            <span className="font-semibold text-slate-800 text-right">
              ผู้พัฒนา นางสาวดวงพร เหลืองเถลิงพงษ์ พบช.3 แผนกบัญชีและการเงิน การไฟฟ้าส่วนภูมิภาคสาขาท่ายาง แผนกบัญชีและการเงิน
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
