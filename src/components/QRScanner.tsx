import { useState } from 'react';
import { QrCode, Camera, CheckCircle2, Award, RefreshCw, Smartphone, Sparkles, UserCheck, HelpCircle, X } from 'lucide-react';
import { mockQRCodes, translations } from '../data';
import { Language } from '../types';

interface QRScannerProps {
  language: Language;
  isLoggedIn: boolean;
  onScanSuccess: (points: number, activityTitleKh: string, activityTitleEn: string) => void;
  openAuthModal: () => void;
}

export default function QRScanner({
  language,
  isLoggedIn,
  onScanSuccess,
  openAuthModal
}: QRScannerProps) {
  const t = translations[language];

  const [scanning, setScanning] = useState<boolean>(false);
  const [showHelpOverlay, setShowHelpOverlay] = useState<boolean>(false);
  const [successInfo, setSuccessInfo] = useState<{
    titleKh: string;
    titleEn: string;
    points: number;
  } | null>(null);

  const startScanner = () => {
    setSuccessInfo(null);
    setScanning(true);
  };

  // Simulates a scan matching one of our mock QR codes
  const handleSimulateScan = (qrCode: typeof mockQRCodes[0]) => {
    if (!isLoggedIn) {
      setScanning(false);
      openAuthModal();
      return;
    }

    setScanning(false);
    setSuccessInfo({
      titleKh: qrCode.titleKh,
      titleEn: qrCode.titleEn,
      points: qrCode.points
    });

    // Notify parent to add points and logs
    onScanSuccess(qrCode.points, qrCode.titleKh, qrCode.titleEn);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 py-12 text-left" id="qr-scanner-section">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <h2 className="text-2xl sm:text-3xl font-black font-khmer text-slate-900">
          {t.qrScannerTitle}
        </h2>
        <p className="text-sm sm:text-base text-slate-500 font-khmer max-w-xl mx-auto">
          {t.qrScannerDesc}
        </p>
        <div className="w-16 h-1 bg-yellow-500 mx-auto rounded-full"></div>
      </div>

      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 mt-12 items-center">
        {/* Simulator Screen Box */}
        <div className="md:col-span-7 bg-slate-950 rounded-2xl border border-slate-800 p-6 flex flex-col justify-center items-center aspect-video relative overflow-hidden min-h-[320px] shadow-2xl">
          {/* Neon background light */}
          <div className="absolute inset-0 bg-radial-gradient(circle_at_center,rgba(16,185,129,0.1),transparent_70%) pointer-events-none"></div>

          {/* Interactive How to Scan Help button */}
          <button
            id="qr-help-btn"
            onClick={() => setShowHelpOverlay(true)}
            className="absolute top-4 right-4 text-slate-500 hover:text-slate-300 transition-colors z-20 cursor-pointer p-1.5 rounded-full hover:bg-white/5 flex items-center space-x-1"
            title={language === 'kh' ? 'របៀបស្កេន' : 'How to scan'}
          >
            <HelpCircle className="w-4 h-4" />
            <span className="text-[10px] font-bold font-khmer hidden sm:inline">{language === 'kh' ? 'ជំនួយ' : 'How to Scan'}</span>
          </button>

          {successInfo ? (
            /* Success State */
            <div className="text-center space-y-4 p-4 z-10 animate-in zoom-in-95 duration-300">
              <div className="w-16 h-16 bg-emerald-500/10 border-2 border-emerald-500 text-emerald-400 rounded-full flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20">
                <CheckCircle2 className="w-10 h-10 animate-pulse" />
              </div>
              <div className="space-y-1">
                <h4 className="text-emerald-400 text-sm font-bold font-khmer uppercase tracking-wider">
                  {language === 'kh' ? 'កត់ត្រាវត្តមានជោគជ័យ' : 'Attendance Logged'}
                </h4>
                <p className="text-white text-base sm:text-lg font-bold font-khmer px-4 leading-snug">
                  {language === 'kh' ? successInfo.titleKh : successInfo.titleEn}
                </p>
                <div className="inline-flex items-center space-x-1.5 bg-yellow-500/10 border border-yellow-500/20 px-3 py-1 rounded-full text-xs font-bold text-yellow-400 font-sans mt-3">
                  <Award className="w-4 h-4 text-yellow-400" />
                  <span>+{successInfo.points} CPD Credits</span>
                </div>
              </div>
              <div className="pt-4">
                <button
                  id="scan-again-btn"
                  onClick={startScanner}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white px-5 py-2 rounded-lg text-xs font-semibold flex items-center space-x-2 mx-auto border border-slate-700 cursor-pointer transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span className="font-khmer">{language === 'kh' ? 'ស្កេនម្តងទៀត' : 'Scan New QR'}</span>
                </button>
              </div>
            </div>
          ) : scanning ? (
            /* Scanning State with Mock Camera Feed and Tooltip Helper */
            <div className="w-full h-full flex flex-col justify-between items-center p-4 z-10 space-y-3">
              <p className="text-[11px] text-slate-400 font-khmer animate-pulse uppercase tracking-wider">
                {t.cameraActive}
              </p>

              {/* Scanning Target Box */}
              <div className="relative w-36 h-36 sm:w-40 sm:h-40 border-2 border-dashed border-emerald-500 rounded-2xl flex items-center justify-center shrink-0">
                {/* Laser scan line anim */}
                <div className="absolute left-0 right-0 h-0.5 bg-emerald-400 shadow-md shadow-emerald-400/50 top-1/2 -translate-y-1/2 animate-bounce"></div>
                <QrCode className="w-14 h-14 text-emerald-500/40" />
              </div>

              {/* Educational Tooltip Overlay Helper */}
              <div className="text-center px-4 max-w-xs">
                <p className="text-[10.5px] text-slate-400 font-khmer leading-normal">
                  {language === 'kh'
                    ? 'តម្រង់កាមេរ៉ាទៅកាន់កូដ QR សិក្ខាសាលា ឬចុចលើកាតសិក្ខាសាលាខាងស្តាំដើម្បីសាកល្បងស្កេន'
                    : 'Point camera at the workshop QR banner or select one of the interactive event cards on the right.'}
                </p>
              </div>

              <button
                id="cancel-scan-btn"
                onClick={() => setScanning(false)}
                className="bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-400 px-4 py-1.5 rounded-lg text-xs font-semibold cursor-pointer font-khmer shrink-0"
              >
                {t.cancel}
              </button>
            </div>
          ) : (
            /* Idle Screen */
            <div className="text-center space-y-4 p-4 z-10">
              <Smartphone className="w-16 h-16 text-slate-500 mx-auto" />
              <div className="space-y-1">
                <h4 className="text-slate-200 text-base font-bold font-khmer">
                  {language === 'kh' ? 'ម៉ាស៊ីនស្កេនវឌ្ឍនភាព CPD' : 'CPD QR Terminal'}
                </h4>
                <p className="text-xs text-slate-500 font-khmer max-w-sm leading-relaxed">
                  {language === 'kh' 
                    ? 'ចុចប៊ូតុងខាងក្រោម ដើម្បីដំណើរការម៉ាស៊ីនស្កេន និងបំពេញវត្តមានសិក្ខាសាលាជាបន្ទាន់'
                    : 'Click below to initialize your digital scanner and verify workshop check-in.'}
                </p>
              </div>
              <div className="pt-2">
                <button
                  id="start-scanner-btn"
                  onClick={startScanner}
                  className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold px-6 py-2.5 rounded-xl text-xs shadow-lg transition-colors flex items-center space-x-2 mx-auto cursor-pointer font-khmer"
                >
                  <Camera className="w-4 h-4" />
                  <span>{t.simulateCamera}</span>
                </button>
              </div>
            </div>
          )}

          {/* Elegant "How to Scan" Backdrop Overlay Guide */}
          {showHelpOverlay && (
            <div className="absolute inset-0 bg-slate-950/95 backdrop-blur-sm z-30 p-5 flex flex-col justify-between animate-in fade-in zoom-in-95 duration-200" id="qr-instructions-overlay">
              <div className="flex justify-between items-center border-b border-slate-800 pb-2.5">
                <div className="flex items-center space-x-2 text-yellow-500">
                  <HelpCircle className="w-4 h-4" />
                  <h4 className="text-xs sm:text-sm font-black font-khmer text-slate-200 uppercase tracking-wider">
                    {language === 'kh' ? 'ណែនាំអំពីការស្កេនកូដ QR' : 'How to Scan Workshop QR'}
                  </h4>
                </div>
                <button
                  id="close-qr-help-btn"
                  onClick={() => setShowHelpOverlay(false)}
                  className="text-slate-500 hover:text-slate-300 p-1 rounded-full transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3 my-auto text-left text-xs text-slate-300">
                <div className="flex items-start space-x-3">
                  <div className="bg-emerald-500/10 text-emerald-400 w-5 h-5 rounded-full border border-emerald-500/20 flex items-center justify-center font-bold font-sans text-[10px] shrink-0">1</div>
                  <div className="space-y-0.5">
                    <p className="font-bold text-slate-200 text-xs font-khmer">
                      {language === 'kh' ? 'ដំណើរការឧបករណ៍ស្កេន' : 'Activate your Terminal'}
                    </p>
                    <p className="text-slate-400 font-khmer text-[10px] sm:text-[11px] leading-relaxed">
                      {language === 'kh' 
                        ? 'ចុចលើប៊ូតុង "បើកកាមេរ៉ាស្កេន" ដើម្បីឱ្យប្រព័ន្ធដំណើរការផ្ទៃស្កេនកាមេរ៉ា។' 
                        : 'Click "Activate Live Camera" to turn on the educator terminal view.'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="bg-emerald-500/10 text-emerald-400 w-5 h-5 rounded-full border border-emerald-500/20 flex items-center justify-center font-bold font-sans text-[10px] shrink-0">2</div>
                  <div className="space-y-0.5">
                    <p className="font-bold text-slate-200 text-xs font-khmer">
                      {language === 'kh' ? 'តម្រង់កាមេរ៉ាឱ្យចំកូដ QR' : 'Aim at the Banner QR'}
                    </p>
                    <p className="text-slate-400 font-khmer text-[10px] sm:text-[11px] leading-relaxed">
                      {language === 'kh' 
                        ? 'លើកទូរស័ព្ទរបស់អ្នក ហើយតម្រង់កាមេរ៉ាឱ្យចំកូដ QR នៅលើផ្ទាំងបដាសិក្ខាសាលា។' 
                        : 'Align your device camera with the physical QR code displayed in the training room.'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="bg-emerald-500/10 text-emerald-400 w-5 h-5 rounded-full border border-emerald-500/20 flex items-center justify-center font-bold font-sans text-[10px] shrink-0">3</div>
                  <div className="space-y-0.5">
                    <p className="font-bold text-slate-200 text-xs font-khmer">
                      {language === 'kh' ? 'ចុះវត្តមាន និងទទួលបានពិន្ទុ' : 'Instant Attendance Points'}
                    </p>
                    <p className="text-slate-400 font-khmer text-[10px] sm:text-[11px] leading-relaxed">
                      {language === 'kh' 
                        ? 'ប្រព័ន្ធនឹងស្វែងរក និងផ្ទៀងផ្ទាត់វត្តមាន រួចបញ្ចូលពិន្ទុឥណទាន CPD ដោយស្វ័យប្រវត្តិ។' 
                        : 'The portal verifies the session data and instantly adds accredited points to your CPD wallet.'}
                    </p>
                  </div>
                </div>
              </div>

              <button
                id="got-it-qr-help-btn"
                onClick={() => setShowHelpOverlay(false)}
                className="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 py-2 rounded-xl text-xs font-semibold cursor-pointer font-khmer border border-slate-700 transition-colors"
              >
                {language === 'kh' ? 'យល់ព្រម' : 'Got it, thank you'}
              </button>
            </div>
          )}
        </div>

        {/* List of Mock Event QR codes to simulate holding in front of camera */}
        <div className="md:col-span-5 space-y-4 text-left">
          <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 space-y-3">
            <h4 className="text-sm font-bold text-slate-800 font-khmer flex items-center space-x-1.5">
              <Sparkles className="w-4 h-4 text-yellow-500" />
              <span>{language === 'kh' ? 'សាកល្បងស្កេនកម្មវិធីសិក្សា' : 'Available Workshop QR Cards'}</span>
            </h4>
            <p className="text-xs text-slate-500 font-khmer leading-relaxed">
              {language === 'kh'
                ? 'ក្នុងនាមជាគ្រូបង្រៀនចុះឈ្មោះ អ្នកអាចសាកល្បងចុចលើកាតព្រឹត្តិការណ៍ខាងក្រោម ដើម្បីពិសោធការស្កេនស្វ័យប្រវត្តិ និងបញ្ចូលឥណទាន៖'
                : 'As a registered teacher, you can click on any of the active events below to simulate scanning and immediately add credits to your profile:'}
            </p>
          </div>

          <div className="space-y-3">
            {mockQRCodes.map((qr) => (
              <button
                key={qr.code}
                id={`simulate-qr-${qr.code}`}
                onClick={() => handleSimulateScan(qr)}
                disabled={!scanning}
                className={`w-full text-left p-4 rounded-xl border flex items-center justify-between transition-all font-khmer ${
                  scanning
                    ? 'bg-white border-slate-200 hover:border-emerald-500 hover:shadow-md cursor-pointer'
                    : 'bg-slate-50 border-slate-200 opacity-60 cursor-not-allowed'
                }`}
                title={!scanning ? (language === 'kh' ? 'សូមបើកម៉ាស៊ីនស្កេនជាមុនសិន' : 'Please activate the scanner first') : ''}
              >
                <div className="space-y-1 pr-4">
                  <span className="text-[10px] font-mono font-bold text-slate-400 block uppercase tracking-wider">{qr.code}</span>
                  <h5 className="text-xs font-bold text-slate-800 line-clamp-1">
                    {language === 'kh' ? qr.titleKh : qr.titleEn}
                  </h5>
                </div>
                <div className="bg-emerald-50 border border-emerald-100 text-emerald-600 rounded px-2 py-1 flex items-center space-x-1 font-sans text-xs font-extrabold flex-shrink-0">
                  <QrCode className="w-3.5 h-3.5 text-emerald-500" />
                  <span>+{qr.points} pts</span>
                </div>
              </button>
            ))}
          </div>

          {!isLoggedIn && (
            <div className="bg-yellow-50 border border-yellow-100 p-4 rounded-xl text-xs text-slate-600 font-khmer flex items-start space-x-2">
              <Smartphone className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
              <p>
                {language === 'kh'
                  ? 'សូមចូលប្រើប្រាស់គណនីរបស់អ្នកសិន មុននឹងស្កេនចុះវត្តមាន ដើម្បីប្រព័ន្ធអាចកត់ត្រាឥណទានបានត្រឹមត្រូវ។'
                  : 'Please log in to your account before scanning, so the system can correctly credit points to your verified identity.'}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
