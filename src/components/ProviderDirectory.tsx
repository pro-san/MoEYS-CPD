import { Building2, Mail, Calendar, BookOpen, CheckCircle, ShieldCheck } from 'lucide-react';
import { mockProviders, translations } from '../data';
import { Language } from '../types';

interface ProviderDirectoryProps {
  language: Language;
}

export default function ProviderDirectory({ language }: ProviderDirectoryProps) {
  const t = translations[language];

  const providerTypeLabels = {
    ministry: language === 'kh' ? 'នាយកដ្ឋានក្រសួង' : 'Ministry Department',
    university: language === 'kh' ? 'សាកលវិទ្យាល័យ / វិទ្យាស្ថានជាតិ' : 'National University / Institute',
    ngo: language === 'kh' ? 'អង្គការសង្គមស៊ីវិល' : 'NGO Partner',
    international: language === 'kh' ? 'ដៃគូអភិវឌ្ឍន៍អន្តរជាតិ' : 'International Dev Partner'
  };

  return (
    <section className="max-w-7xl mx-auto px-4 py-12" id="providers-section">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <h2 className="text-2xl sm:text-3xl font-black font-khmer text-slate-900">
          {t.providerTitle}
        </h2>
        <p className="text-sm sm:text-base text-slate-500 font-khmer max-w-xl mx-auto">
          {t.providerDesc}
        </p>
        <div className="w-16 h-1 bg-yellow-500 mx-auto rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
        {mockProviders.map((provider) => {
          const name = language === 'kh' ? provider.nameKh : provider.nameEn;
          const desc = language === 'kh' ? provider.descriptionKh : provider.descriptionEn;

          return (
            <div
              key={provider.id}
              id={`provider-card-${provider.id}`}
              className="bg-white rounded-xl border border-slate-100 hover:border-slate-200 hover:shadow-lg transition-all p-6 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4 text-left">
                {/* Provider Identity Row */}
                <div className="flex items-start space-x-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white font-black text-lg shadow-sm ${provider.logoBg} flex-shrink-0`}>
                    {provider.logoChar}
                  </div>
                  <div className="space-y-1">
                    <span className="bg-blue-50 text-moeys-blue text-[10px] font-bold px-2 py-0.5 rounded border border-blue-100 font-khmer uppercase">
                      {providerTypeLabels[provider.type]}
                    </span>
                    <h3 className="text-sm sm:text-base font-bold text-slate-800 font-khmer leading-tight">
                      {name}
                    </h3>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-500 font-khmer leading-relaxed">
                  {desc}
                </p>
              </div>

              {/* Provider Info Row */}
              <div className="pt-4 border-t border-slate-100 space-y-3">
                <div className="grid grid-cols-2 gap-4 text-xs font-semibold text-slate-600">
                  <div className="flex items-center space-x-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-slate-400" />
                    <span className="font-sans">{provider.coursesCount} Courses</span>
                  </div>
                  <div className="flex items-center space-x-1.5 justify-end">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span className="font-sans">Since {provider.approvedDate.split('-')[0]}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[10px] font-khmer text-slate-500 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                  <div className="flex items-center space-x-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    <span className="text-emerald-700 font-bold">
                      {language === 'kh' ? 'អង្គភាពទទួលស្គាល់ផ្លូវការ' : 'Accredited CPD Provider'}
                    </span>
                  </div>
                  <span className="font-mono text-[9px] text-slate-400 select-all">{provider.email}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Certification requirement alert block */}
      <div className="mt-12 bg-blue-50 border border-blue-100 rounded-2xl p-6 sm:p-8 text-left max-w-4xl mx-auto flex flex-col sm:flex-row items-start space-y-4 sm:space-y-0 sm:space-x-6">
        <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center flex-shrink-0 border border-blue-200">
          <Building2 className="w-6 h-6 text-moeys-blue" />
        </div>
        <div className="space-y-2">
          <h4 className="text-base font-bold text-moeys-blue font-khmer">
            {language === 'kh' ? 'ចង់ចុះបញ្ជីជាអង្គភាពផ្តល់ការអភិវឌ្ឍវិជ្ជាជីវៈមែនទេ?' : 'Want to register as an approved CPD Provider?'}
          </h4>
          <p className="text-xs sm:text-sm text-slate-600 font-khmer leading-relaxed">
            {language === 'kh'
              ? 'គ្រឹះស្ថានសិក្សា សាកលវិទ្យាល័យ អង្គការសង្គមស៊ីវិល និងដៃគូអភិវឌ្ឍន៍ជាតិ-អន្តរជាតិទាំងអស់ អាចស្នើសុំចុះបញ្ជីជាអង្គភាពផ្តល់សេវា CPD ផ្លូវការបាន។ ការស្នើសុំត្រូវឆ្លងកាត់ការវាយតម្លៃលក្ខណៈវិនិច្ឆ័យលើកម្មវិធីសិក្សា និងគ្រូឧទ្ទេស ដោយគណៈកម្មការ CPD ជាតិ នៃក្រសួងអប់រំ។'
              : 'All academic institutions, universities, civil society organizations, and development partners can apply to register as official CPD providers. Applications are evaluated based on curriculum criteria and trainer qualifications by the National CPD Committee of MoEYS.'}
          </p>
          <div className="pt-2">
            <button
              id="provider-apply-btn"
              className="bg-moeys-blue hover:bg-moeys-blue-hover text-white text-xs font-bold py-2 px-4 rounded-lg transition-colors font-khmer cursor-pointer"
            >
              {language === 'kh' ? 'ដាក់ពាក្យស្នើសុំចុះបញ្ជី' : 'Apply for Accreditation'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
