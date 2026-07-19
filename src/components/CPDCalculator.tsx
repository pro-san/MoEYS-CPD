import { useState } from 'react';
import { Calculator, Award, ArrowRight, HelpCircle, CheckCircle, Info } from 'lucide-react';
import { cpdActivityCategories, translations } from '../data';
import { Language } from '../types';

interface CPDCalculatorProps {
  language: Language;
}

export default function CPDCalculator({ language }: CPDCalculatorProps) {
  const t = translations[language];

  const [selectedCatId, setSelectedCatId] = useState<string>(cpdActivityCategories[0].id);
  const [selectedActId, setSelectedActId] = useState<string>(cpdActivityCategories[0].activities[0].id);
  const [volume, setVolume] = useState<number>(10);
  const [result, setResult] = useState<number | null>(null);

  // Get activities based on selected category
  const activeCategory = cpdActivityCategories.find((cat) => cat.id === selectedCatId);
  const activitiesList = activeCategory ? activeCategory.activities : [];

  // Update selected activity when category changes
  const handleCatChange = (catId: string) => {
    setSelectedCatId(catId);
    const cat = cpdActivityCategories.find((c) => c.id === catId);
    if (cat && cat.activities.length > 0) {
      setSelectedActId(cat.activities[0].id);
    }
  };

  const handleCalculate = () => {
    const act = activitiesList.find((a) => a.id === selectedActId);
    if (act) {
      const pts = Number((volume * act.factor).toFixed(1));
      setResult(pts);
    }
  };

  const selectedActivityObj = activitiesList.find((a) => a.id === selectedActId);

  return (
    <section className="max-w-7xl mx-auto px-4 py-12 text-left" id="calculator-section">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <h2 className="text-2xl sm:text-3xl font-black font-khmer text-slate-900">
          {t.calculatorTitle}
        </h2>
        <p className="text-sm sm:text-base text-slate-500 font-khmer max-w-xl mx-auto">
          {t.calculatorDesc}
        </p>
        <div className="w-16 h-1 bg-yellow-500 mx-auto rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mt-12 max-w-5xl mx-auto">
        {/* Calculator Inputs Card */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-xl p-6 sm:p-8 lg:col-span-7 space-y-6">
          <div className="flex items-center space-x-3 border-b border-slate-100 pb-4">
            <Calculator className="w-6 h-6 text-moeys-blue" />
            <h3 className="text-base sm:text-lg font-bold text-slate-800 font-khmer">
              {language === 'kh' ? 'គណនាឥណទានកម្មវិធីសិក្សា' : 'CPD Points Calculator'}
            </h3>
          </div>

          <div className="space-y-4">
            {/* Category Dropdown */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider font-khmer" htmlFor="calc-cat">
                {t.activityCategory}
              </label>
              <select
                id="calc-cat"
                value={selectedCatId}
                onChange={(e) => handleCatChange(e.target.value)}
                className="w-full bg-white border border-slate-200 hover:border-slate-300 px-4 py-2.5 rounded-lg text-sm text-slate-800 focus:outline-none focus:border-moeys-blue shadow-sm font-khmer"
              >
                {cpdActivityCategories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {language === 'kh' ? cat.nameKh : cat.nameEn}
                  </option>
                ))}
              </select>
            </div>

            {/* Specific Activity Dropdown */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider font-khmer" htmlFor="calc-act">
                {t.subActivity}
              </label>
              <select
                id="calc-act"
                value={selectedActId}
                onChange={(e) => setSelectedActId(e.target.value)}
                className="w-full bg-white border border-slate-200 hover:border-slate-300 px-4 py-2.5 rounded-lg text-sm text-slate-800 focus:outline-none focus:border-moeys-blue shadow-sm font-khmer"
              >
                {activitiesList.map((act) => (
                  <option key={act.id} value={act.id}>
                    {language === 'kh' ? act.nameKh : act.nameEn}
                  </option>
                ))}
              </select>
            </div>

            {/* Volume Input */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider font-khmer" htmlFor="calc-vol">
                {t.calcVolume}
              </label>
              <div className="flex space-x-2">
                <input
                  type="number"
                  id="calc-vol"
                  value={volume}
                  onChange={(e) => setVolume(Math.max(1, Number(e.target.value)))}
                  className="bg-white border border-slate-200 hover:border-slate-300 px-4 py-2.5 rounded-lg text-sm text-slate-800 focus:outline-none focus:border-moeys-blue shadow-sm font-sans w-32"
                  min="1"
                />
                <span className="bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-lg text-xs text-slate-500 flex items-center font-khmer font-medium">
                  {selectedActivityObj?.nameEn.includes('points') || selectedActivityObj?.nameKh.includes('ឥណទាន')
                    ? (language === 'kh' ? 'ម៉ោង / មុខសកម្មភាព' : 'Hours / Units')
                    : (language === 'kh' ? 'ម៉ោង' : 'Hours')}
                </span>
              </div>
            </div>
          </div>

          <button
            id="calc-action-btn"
            onClick={handleCalculate}
            className="w-full bg-moeys-blue hover:bg-moeys-blue-hover text-white py-3 rounded-xl font-bold text-sm transition-colors flex items-center justify-center space-x-2 shadow-md cursor-pointer font-khmer"
          >
            <Calculator className="w-4 h-4" />
            <span>{t.calculate}</span>
          </button>
        </div>

        {/* Calculator Output / Result Card */}
        <div className="lg:col-span-5 space-y-6">
          {/* Result Panel */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-2xl shadow-xl p-6 sm:p-8 space-y-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/5 rounded-full blur-2xl pointer-events-none"></div>

            <h4 className="text-sm font-bold text-yellow-400 font-khmer uppercase tracking-wider">
              {t.estimatedPoints}
            </h4>

            {result !== null ? (
              <div className="space-y-4">
                <div className="flex items-baseline space-x-2">
                  <span className="text-4xl sm:text-5xl font-black text-white font-sans">
                    {result}
                  </span>
                  <span className="text-base text-yellow-400 font-khmer font-bold">
                    {language === 'kh' ? 'ឥណទាន CPD' : 'CPD Credits'}
                  </span>
                </div>

                <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-800 text-xs text-slate-300 font-khmer leading-relaxed space-y-2">
                  <div className="flex items-start gap-1.5">
                    <Info className="w-4 h-4 text-yellow-500 flex-shrink-0 mt-0.5" />
                    <span>
                      {language === 'kh'
                        ? `គណនាផ្អែកលើមេគុណ៖ ${selectedActivityObj?.factor} ឥណទាន ក្នុង១ឯកតា។`
                        : `Calculated based on a multiplier coefficient of ${selectedActivityObj?.factor} credits per unit.`}
                    </span>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span>
                      {language === 'kh'
                        ? 'លទ្ធផលនេះគឺជាការប៉ាន់ស្មានដំបូងសម្រាប់ការគ្រោងទុក។ ឥណទានពិតប្រាកដនឹងត្រូវវាយតម្លៃដោយនាយកសាលា ឬគណៈកម្មការជំនាញ។'
                        : 'This score is a planning estimate. Actual credits will be evaluated and approved by your School Director or the CPD Committee.'}
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="py-10 text-center text-slate-400 font-khmer space-y-2">
                <Award className="w-12 h-12 text-slate-600 mx-auto animate-bounce" />
                <p className="text-xs">
                  {language === 'kh'
                    ? 'សូមជ្រើសរើសប្រភេទសកម្មភាព រួចចុចប៊ូតុង "គណនាពិន្ទុ" ដើម្បីមើលលទ្ធផល'
                    : 'Please select an activity and click "Calculate Points" to view the estimated credits.'}
                </p>
              </div>
            )}
          </div>

          {/* Regulation Details */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 text-xs text-slate-500 font-khmer space-y-4">
            <h4 className="font-bold text-slate-800 text-sm flex items-center space-x-1.5">
              <Info className="w-4 h-4 text-yellow-500 flex-shrink-0" />
              <span>{t.rulesSummary}</span>
            </h4>
            <p className="leading-relaxed">
              {t.rulesNote}
            </p>
            <div className="border-t border-slate-100 pt-3 text-[10px] space-y-2">
              <p>
                {language === 'kh'
                  ? '១. សកម្មភាពផ្លូវការ (Accredited Courses) អាចបង្គរបានរហូតដល់ ១០០% នៃតម្រូវការសរុប។'
                  : '1. Accredited CPD courses can contribute up to 100% of the total cycle requirements.'}
              </p>
              <p>
                {language === 'kh'
                  ? '២. សកម្មភាពសិក្សាស្វ័យសិក្សា និងការអភិវឌ្ឍផ្ទាល់ខ្លួន អាចបង្គរបានជាអតិបរមា ៣០% នៃឥណទានសរុប។'
                  : '2. Self-directed and school-based learning activities can contribute up to a maximum of 30% of total requirements.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
