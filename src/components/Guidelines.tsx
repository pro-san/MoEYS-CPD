import { FileText, Download, ShieldCheck, Library, Info, BookOpen, Award } from 'lucide-react';
import { mockDocuments, translations } from '../data';
import { Language } from '../types';

interface GuidelinesProps {
  language: Language;
  onDownloadFile: (title: string) => void;
}

export default function Guidelines({ language, onDownloadFile }: GuidelinesProps) {
  const t = translations[language];

  return (
    <section className="max-w-7xl mx-auto px-4 py-12 text-left" id="guidelines-section">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <h2 className="text-2xl sm:text-3xl font-black font-khmer text-slate-900">
          {t.guidelines}
        </h2>
        <div className="w-16 h-1 bg-yellow-500 mx-auto rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-12 items-start max-w-5xl mx-auto">
        {/* Policy Text Description Column */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 sm:p-8 space-y-4">
            <h3 className="text-lg font-bold text-slate-800 font-khmer flex items-center space-x-2">
              <Library className="w-5 h-5 text-moeys-blue" />
              <span>{t.guideIntro}</span>
            </h3>
            <p className="text-sm sm:text-base text-slate-600 font-khmer leading-relaxed font-light">
              {t.guideText}
            </p>
          </div>

          {/* Credit rules overview */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 sm:p-8 space-y-4">
            <h3 className="text-base sm:text-lg font-bold text-slate-800 font-khmer flex items-center space-x-2">
              <Award className="w-5 h-5 text-yellow-500" />
              <span>{language === 'kh' ? 'តារាងពិន្ទុ/ឥណទាន CPD ផ្លូវការ' : 'Official CPD Credit Allocation'}</span>
            </h3>
            
            <div className="space-y-3 text-xs sm:text-sm text-slate-600 font-khmer">
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                <h4 className="font-bold text-slate-800 mb-1">១. វគ្គបណ្តុះបណ្តាលផ្លូវការ (Accredited Formal Courses)</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  រាល់វគ្គបណ្តុះបណ្តាលដែលផ្តល់ដោយនាយកដ្ឋានជំនាញ គ្រឹះស្ថានបណ្តុះបណ្តាលគ្រូ និងដៃគូដែលត្រូវបានទទួលស្គាល់។ មេគុណ៖ ១ ម៉ោងសិក្សា = ០,៥ ឥណទាន CPD ។
                </p>
              </div>

              <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                <h4 className="font-bold text-slate-800 mb-1">២. សកម្មភាពក្នុងសាលា និងសហការ (School-Based & Collaborative)</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  ការប្រជុំបច្ចេកទេសប្រចាំខែ ក្រុមប្រឹក្សាគរុកោសល្យ សហគមន៍សិក្សាវិជ្ជាជីវៈ (PLC) និងការណែនាំគ្រូថ្មី (Mentoring)។ មេគុណ៖ ១ ម៉ោង = ០,៤ ទៅ ១,០ ឥណទាន។
                </p>
              </div>

              <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                <h4 className="font-bold text-slate-800 mb-1">៣. ស្វ័យសិក្សា និងការរួមចំណែកសិក្សា (Self-Directed & Contributions)</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  ស្វ័យសិក្សាតាមសៀវភៅបច្ចេកទេស ការតែងនិពន្ធសៀវភៅសិក្សាផ្លូវការ ឬការផលិតឧបករណ៍បង្រៀន/មេរៀនឌីជីថល។ ឥណទានទទួលបានចន្លោះពី ៣ ទៅ ២០ ឥណទាន ក្នុងមួយមុខសកម្មភាព។
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Resources Download Column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 sm:p-8 space-y-4">
            <h3 className="text-base sm:text-lg font-bold text-slate-800 font-khmer flex items-center space-x-2">
              <FileText className="w-5 h-5 text-moeys-blue" />
              <span>{t.policyResources}</span>
            </h3>

            <div className="space-y-4">
              {mockDocuments.map((doc) => {
                const title = language === 'kh' ? doc.titleKh : doc.titleEn;
                const cat = language === 'kh' ? doc.categoryKh : doc.categoryEn;

                return (
                  <div
                    key={doc.id}
                    id={`doc-card-${doc.id}`}
                    className="p-4 rounded-xl border border-slate-100 hover:border-blue-100 bg-slate-50/40 hover:bg-white hover:shadow-md transition-all space-y-3 flex flex-col justify-between"
                  >
                    <div className="space-y-1">
                      <span className="text-[9px] font-bold text-moeys-blue bg-blue-50 border border-blue-100 px-2 py-0.5 rounded font-khmer uppercase block w-max">
                        {cat}
                      </span>
                      <h4 className="text-xs font-bold text-slate-800 font-khmer leading-snug line-clamp-2">
                        {title}
                      </h4>
                    </div>

                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400 font-sans">
                      <span>{doc.format} • {doc.size}</span>
                      <button
                        id={`download-doc-btn-${doc.id}`}
                        onClick={() => onDownloadFile(title)}
                        className="text-moeys-blue hover:text-moeys-blue-hover font-khmer font-bold flex items-center space-x-1 cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>{t.downloadFile}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Secure validation notice */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-2xl p-6 space-y-4 shadow-xl">
            <div className="flex items-center space-x-2 text-yellow-400">
              <ShieldCheck className="w-5 h-5 flex-shrink-0" />
              <h4 className="text-xs font-bold font-khmer uppercase tracking-wider">
                {language === 'kh' ? 'ការបញ្ជាក់ឥណទានឌីជីថល' : 'Digital Verification Standards'}
              </h4>
            </div>
            <p className="text-xs text-slate-400 font-khmer leading-relaxed font-light">
              {language === 'kh'
                ? 'រាល់ការទាញយកវិញ្ញាបនបត្រ និងឯកសារពីប្រព័ន្ធផតថល CPD ផ្លូវការនេះ គឺមានភ្ជាប់ជាស្រេចនូវហត្ថលេខាឌីជីថល និង QR Code សុពលភាព ដើម្បីធានាភាពត្រឹមត្រូវតាមច្បាប់។'
                : 'All digital certificates generated and downloaded from this CPD portal contain an encrypted digital signature and verification QR code ensuring official, legally compliant credentials.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
