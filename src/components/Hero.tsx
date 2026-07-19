import { Search, BookOpen, FileText, Award, Calendar } from 'lucide-react';
import { translations } from '../data';
import { Language } from '../types';

interface HeroProps {
  language: Language;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onExploreClick: () => void;
  onGuidelinesClick: () => void;
}

export default function Hero({
  language,
  searchQuery,
  setSearchQuery,
  onExploreClick,
  onGuidelinesClick
}: HeroProps) {
  const t = translations[language];

  return (
    <div className="relative overflow-hidden bg-slate-950 text-white py-16 sm:py-24" id="main-hero">
      {/* Background decorations */}
      <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(circle_at_30%_30%,#3b82f6,transparent_50%)]"></div>
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(circle_at_70%_80%,#eab308,transparent_50%)]"></div>
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-600 rounded-full blur-3xl opacity-20 pointer-events-none"></div>
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-yellow-500 rounded-full blur-3xl opacity-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main Content Column */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-left">
            <div className="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-full text-xs font-semibold text-blue-400 font-khmer">
              <Award className="w-3.5 h-3.5 text-yellow-400" />
              <span>
                {language === 'kh' ? 'ប្រព័ន្ធគ្រប់គ្រងសកម្មភាពសិក្សាផ្លូវការ' : 'Official Professional Licensing Tracker'}
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-khmer tracking-tight text-white leading-tight sm:leading-none">
              {t.heroTitle}
            </h2>

            <p className="text-base sm:text-lg text-slate-300 font-khmer leading-relaxed font-light">
              {t.heroDesc}
            </p>

            {/* Live Search Bar Overlay */}
            <div className="relative max-w-xl bg-white rounded-xl p-1.5 shadow-2xl flex flex-col sm:flex-row items-stretch gap-2 border border-slate-800">
              <div className="relative flex-grow flex items-center">
                <Search className="absolute left-3 w-5 h-5 text-slate-400 pointer-events-none" />
                <input
                  type="text"
                  placeholder={t.searchPlaceholder}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-transparent text-slate-800 placeholder-slate-400 text-sm focus:outline-none"
                  id="hero-search-input"
                />
              </div>
              <button
                id="hero-search-btn"
                onClick={onExploreClick}
                className="bg-moeys-blue hover:bg-moeys-blue-hover text-white px-6 py-3 rounded-lg text-sm font-semibold transition-colors flex items-center justify-center space-x-2 font-khmer cursor-pointer"
              >
                <span>{language === 'kh' ? 'ស្វែងរកវគ្គសិក្សា' : 'Find CPD'}</span>
              </button>
            </div>

            {/* Quick action buttons */}
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                id="hero-explore-btn"
                onClick={onExploreClick}
                className="bg-yellow-500 hover:bg-yellow-600 text-slate-900 font-bold px-6 py-3 rounded-lg text-sm transition-colors shadow flex items-center space-x-2 font-khmer cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>{t.getStarted}</span>
              </button>
              <button
                id="hero-guidelines-btn"
                onClick={onGuidelinesClick}
                className="bg-slate-900/60 hover:bg-slate-900 text-slate-200 border border-slate-700 hover:border-slate-500 font-semibold px-6 py-3 rounded-lg text-sm transition-all flex items-center space-x-2 font-khmer cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>{t.viewGuidelines}</span>
              </button>
            </div>
          </div>

          {/* Graphical/Interactive Promo Panel Column */}
          <div className="lg:col-span-5 hidden lg:block">
            <div className="bg-gradient-to-br from-slate-900 to-slate-900/80 border border-slate-800 p-8 rounded-2xl shadow-3xl space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-yellow-500/5 rounded-full blur-xl"></div>
              
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <span className="text-xs text-yellow-500 font-bold uppercase tracking-wider font-mono">Platform Feature</span>
                <span className="text-xs text-slate-500 flex items-center gap-1">
                  <Calendar className="w-3 h-3" /> Updated 2026
                </span>
              </div>

              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="w-10 h-10 bg-blue-500/10 border border-blue-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-blue-400 font-bold text-sm">01</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white font-khmer">ចុះឈ្មោះវគ្គសិក្សាកម្រិតជាតិ</h4>
                    <p className="text-xs text-slate-400 font-khmer leading-relaxed">ចូលរៀនវគ្គគរុកោសល្យ វិទ្យាសាស្ត្រ និងបច្ចេកវិទ្យា ដោយឥតគិតថ្លៃពីគ្រប់ទិសទី។</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="w-10 h-10 bg-cyan-500/10 border border-cyan-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-cyan-400 font-bold text-sm">02</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white font-khmer">បង្គរឥណទាន CPD ឌីជីថល</h4>
                    <p className="text-xs text-slate-400 font-khmer leading-relaxed">រាល់វគ្គសិក្សា និងសិក្ខាសាលាដែលបានបញ្ចប់ នឹងបញ្ចូលពិន្ទុស្វ័យប្រវត្តក្នុងគណនីរបស់អ្នក។</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="w-10 h-10 bg-emerald-500/10 border border-emerald-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-emerald-400 font-bold text-sm">03</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white font-khmer">វិញ្ញាបនបត្រឌីជីថលផ្លូវការ</h4>
                    <p className="text-xs text-slate-400 font-khmer leading-relaxed">ទទួលបានវិញ្ញាបនបត្រអេឡិចត្រូនិចផ្លូវការពីក្រសួងអប់រំ យុវជន និងកីឡាភ្លាមៗ។</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-500">
                <span>System Status: <span className="text-emerald-400">● Live & Online</span></span>
                <span className="font-mono">v3.4.0</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
