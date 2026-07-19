import { Mail, Phone, MapPin, Globe, Award } from 'lucide-react';
import { translations } from '../data';
import { Language } from '../types';

interface FooterProps {
  language: Language;
}

export default function Footer({ language }: FooterProps) {
  const t = translations[language];

  return (
    <footer className="bg-slate-900 text-slate-300 mt-12 border-t border-slate-800" id="main-footer">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Intro column */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center border border-yellow-400 p-0.5">
                <div className="w-full h-full rounded-full bg-moeys-blue flex flex-col items-center justify-center overflow-hidden border border-amber-500 relative">
                  <span className="text-[6px] font-bold text-yellow-400 text-center leading-none tracking-tight">MoEYS</span>
                  <span className="text-[10px] leading-none">🇰🇭</span>
                  <span className="text-[5px] font-bold text-white text-center leading-none mt-0.5">CPD</span>
                </div>
              </div>
              <div>
                <h3 className="text-base font-bold font-khmer text-white tracking-wide text-yellow-400">
                  {t.moeysName}
                </h3>
                <p className="text-[10px] text-slate-400 uppercase tracking-widest font-sans">
                  Continuous Professional Development Platform
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-400 font-khmer leading-relaxed">
              {language === 'kh' 
                ? 'ប្រព័ន្ធអភិវឌ្ឍន៍វិជ្ជាជីវៈជាប្រចាំ (CPD) ត្រូវបានបង្កើតឡើងដើម្បីគាំទ្រដល់ការរៀនសូត្រពេញមួយជីវិត និងការពង្រឹងសមត្ថភាពវិជ្ជាជីវៈរបស់មន្ត្រីគរុកោសល្យ និងបុគ្គលិកអប់រំនៅទូទាំងប្រទេសកម្ពុជា។'
                : 'The CPD system was established to support lifelong learning and professional capability growth of pedagogical officers and educational staff across Cambodia.'}
            </p>
            <div className="flex items-center space-x-2 text-xs bg-slate-800/60 p-3 rounded-lg border border-slate-800 text-slate-400 font-khmer">
              <Award className="w-5 h-5 text-yellow-400 flex-shrink-0" />
              <span>
                {language === 'kh'
                  ? 'ប្រព័ន្ធត្រូវបានទទួលស្គាល់ និងគ្រប់គ្រងដោយ នាយកដ្ឋានបណ្តុះបណ្តាល និងវិក្រឹតការ (TTD)'
                  : 'System accredited & managed by the Teacher Training Department (TTD)'}
              </span>
            </div>
          </div>

          {/* Quick links */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white font-khmer uppercase tracking-wider text-yellow-500">
              {language === 'kh' ? 'តំណភ្ជាប់មានប្រយោជន៍' : 'Useful Links'}
            </h4>
            <ul className="space-y-2 text-sm font-khmer">
              <li>
                <a href="https://www.moeys.gov.kh" target="_blank" rel="noreferrer" className="hover:text-yellow-400 transition-colors flex items-center space-x-1">
                  <Globe className="w-4 h-4" />
                  <span>{language === 'kh' ? 'គេហទំព័រក្រសួងអប់រំ' : 'MoEYS Website'}</span>
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-yellow-400 transition-colors">
                  {language === 'kh' ? 'ប្រព័ន្ធអប់រំឌីជីថល (LMS)' : 'MoEYS eLearning Platform'}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-yellow-400 transition-colors">
                  {language === 'kh' ? 'ក្របខ័ណ្ឌគរុកោសល្យជាតិ' : 'National Pedagogy Framework'}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-yellow-400 transition-colors">
                  {language === 'kh' ? 'សៀវភៅណែនាំផ្លូវការ' : 'Technical Handbooks'}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white font-khmer uppercase tracking-wider text-yellow-500">
              {language === 'kh' ? 'ទំនាក់ទំនង' : 'Contact Us'}
            </h4>
            <ul className="space-y-3 text-sm font-khmer text-slate-400">
              <li className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 mt-0.5 text-slate-500 flex-shrink-0" />
                <span>
                  {language === 'kh'
                    ? 'អគារលេខ ២៣, វិថីព្រះសីហនុ (៣៦០), សង្កាត់បឹងកេងកងទី១, ខណ្ឌបឹងកេងកង, ភ្នំពេញ, កម្ពុជា'
                    : '#23, Preah Sihanouk Blvd (360), Boeung Keng Kang I, Boeung Keng Kang, Phnom Penh, Cambodia'}
                </span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-slate-500 flex-shrink-0" />
                <span className="font-mono">+855 (0) 23 219 251</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-slate-500 flex-shrink-0" />
                <span className="font-mono">cpd.support@moeys.gov.kh</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 my-8"></div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 font-khmer text-center space-y-4 sm:space-y-0">
          <div>
            <p>
              {language === 'kh'
                ? `រក្សាសិទ្ធិគ្រប់យ៉ាង © ${new Date().getFullYear()} ក្រសួងអប់រំ យុវជន និងកីឡា`
                : `Copyright © ${new Date().getFullYear()} Ministry of Education, Youth and Sport. All rights reserved.`}
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <span>{language === 'kh' ? 'គាំទ្របច្ចេកទេសដោយ៖' : 'Supported by:'}</span>
            <span className="font-sans font-semibold text-slate-400">UNICEF Cambodia & KAPE</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
