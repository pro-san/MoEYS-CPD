import { Users, BookOpen, GraduationCap, Award, CheckCircle2 } from 'lucide-react';
import { translations } from '../data';
import { Language } from '../types';

interface StatsProps {
  language: Language;
}

export default function Stats({ language }: StatsProps) {
  const t = translations[language];

  const statsData = [
    {
      id: 'educators',
      value: '85,240+',
      label: t.statsEducators,
      icon: Users,
      color: 'bg-blue-50 text-blue-600 border-blue-100'
    },
    {
      id: 'courses',
      value: '342',
      label: t.statsCourses,
      icon: BookOpen,
      color: 'bg-emerald-50 text-emerald-600 border-emerald-100'
    },
    {
      id: 'providers',
      value: '45',
      label: t.statsProviders,
      icon: GraduationCap,
      color: 'bg-amber-50 text-amber-600 border-amber-100'
    },
    {
      id: 'credits',
      value: '1,240,500+',
      label: t.statsCredits,
      icon: Award,
      color: 'bg-rose-50 text-rose-600 border-rose-100'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 -mt-10 sm:-mt-12 relative z-25" id="stats-section">
      <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-6 sm:p-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {statsData.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div 
                key={stat.id} 
                id={`stat-card-${stat.id}`}
                className="flex items-center space-x-4 p-4 rounded-xl border border-slate-50 hover:border-slate-100 hover:shadow-sm transition-all"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${stat.color} flex-shrink-0`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-black font-sans text-slate-800 leading-none">
                    {stat.value}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 font-khmer mt-1 font-medium">
                    {stat.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Verification banner inside statistics */}
        <div className="mt-6 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-khmer text-slate-500">
          <div className="flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
            <span>
              {language === 'kh'
                ? 'ទិន្នន័យត្រូវបានធ្វើបច្ចុប្បន្នភាពស្វ័យប្រវត្តចុងក្រោយ៖ ថ្ងៃនេះ (ប្រភពពី HRMIS របស់ក្រសួង)'
                : 'Data automatically synced from MoEYS HRMIS integration: Today'}
            </span>
          </div>
          <div className="flex items-center space-x-2 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-100">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>
              {language === 'kh' ? 'ប្រព័ន្ធបញ្ជាក់សុពលភាពត្រឹមត្រូវ' : 'Accredited Verification Protocol'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
