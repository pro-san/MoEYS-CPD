import { useState, FormEvent } from 'react';
import { X, ShieldAlert, KeyRound, User, School, MapPin, Sparkles, Building, Landmark } from 'lucide-react';
import { translations, provincesList, provincesListKh } from '../data';
import { Language, TeacherProfile } from '../types';

interface AuthModalProps {
  language: Language;
  onClose: () => void;
  onLoginSuccess: (profile: TeacherProfile) => void;
}

export default function AuthModal({
  language,
  onClose,
  onLoginSuccess
}: AuthModalProps) {
  const t = translations[language];

  const [authTab, setAuthTab] = useState<'login' | 'register'>('login');

  // Login form states
  const [loginId, setLoginId] = useState<string>('T-2015-84201');
  const [loginPass, setLoginPass] = useState<string>('••••••••');

  // Register form states
  const [regNameKh, setRegNameKh] = useState<string>('');
  const [regNameEn, setRegNameEn] = useState<string>('');
  const [regId, setRegId] = useState<string>('');
  const [regSchoolKh, setRegSchoolKh] = useState<string>('');
  const [regSchoolEn, setRegSchoolEn] = useState<string>('');
  const [regProvinceIdx, setRegProvinceIdx] = useState<number>(0);

  const handleLoginSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!loginId) return;

    // Simulate logged in user profile (if default ID, use Sous Chantara, else generate)
    const mockUser: TeacherProfile = {
      id: 'user-001',
      nameKh: loginId === 'T-2015-84201' ? 'សួស ចាន់តារា' : 'មន្ត្រីគរុកោសល្យ សាកល្បង',
      nameEn: loginId === 'T-2015-84201' ? 'Sous Chantara' : 'Test Educator Profile',
      teacherId: loginId,
      schoolKh: loginId === 'T-2015-84201' ? 'វិទ្យាល័យបាក់ទូក' : 'វិទ្យាល័យ ព្រះស៊ីសុវត្ថិ',
      schoolEn: loginId === 'T-2015-84201' ? 'Bak Touk High School' : 'Preah Sisowath High School',
      provinceKh: loginId === 'T-2015-84201' ? 'ភ្នំពេញ' : 'ភ្នំពេញ',
      provinceEn: loginId === 'T-2015-84201' ? 'Phnom Penh' : 'Phnom Penh',
      pointsEarned: loginId === 'T-2015-84201' ? 48 : 0,
      pointsGoal: 80,
      registeredCourses: loginId === 'T-2015-84201' ? [
        { courseId: 'course-1', progress: 100, enrolledDate: '2026-06-10', certificateEarned: true },
        { courseId: 'course-2', progress: 60, enrolledDate: '2026-07-01', certificateEarned: false }
      ] : [],
      learningLog: loginId === 'T-2015-84201' ? [
        {
          id: 'log-1',
          activityNameKh: 'ការអភិវឌ្ឍវិជ្ជាជីវៈជាប្រចាំ ស្តីពីវិធីសាស្ត្របង្រៀនបែបសកម្ម (NIE)',
          activityNameEn: 'Active Learning Pedagogy Training Course (NIE)',
          typeKh: 'វគ្គបណ្តុះបណ្តាលផ្លូវការ',
          typeEn: 'Formal Training Course',
          hours: 40,
          points: 20,
          date: '2026-06-25',
          isApproved: true,
          certificateUrl: 'https://images.unsplash.com/photo-1589330273594-fade1ee91647?q=80&w=600&auto=format&fit=crop'
        },
        {
          id: 'log-2',
          activityNameKh: 'សហការសម្របសម្រួលសិក្ខាសាលាស្ដីពីបច្ចេកវិទ្យាបង្រៀនក្នុងសាលា',
          activityNameEn: 'Co-facilitating School-based Digital Teaching Workshop',
          typeKh: 'ការរៀនសហការ និងការចែករំលែកបទពិសោធន៍',
          typeEn: 'Collaborative Learning & Mentoring',
          hours: 10,
          points: 5,
          date: '2026-07-10',
          isApproved: true
        }
      ] : []
    };

    onLoginSuccess(mockUser);
    onClose();
  };

  const handleRegisterSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!regNameKh || !regNameEn || !regId) return;

    const newUser: TeacherProfile = {
      id: `user-${Math.floor(Math.random() * 10000)}`,
      nameKh: regNameKh,
      nameEn: regNameEn,
      teacherId: regId,
      schoolKh: regSchoolKh || 'សាលារៀនគំរូ',
      schoolEn: regSchoolEn || 'Model Demonstration School',
      provinceKh: provincesListKh[regProvinceIdx],
      provinceEn: provincesList[regProvinceIdx],
      pointsEarned: 0,
      pointsGoal: 80,
      registeredCourses: [],
      learningLog: []
    };

    onLoginSuccess(newUser);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm" id="auth-modal">
      <div className="bg-white rounded-2xl max-w-md w-full border border-slate-200 shadow-2xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-200 text-left">
        {/* Header decoration */}
        <div className="bg-moeys-blue text-white p-5 flex justify-between items-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-yellow-500/10 rounded-full blur-xl pointer-events-none"></div>
          <div className="flex items-center space-x-3 z-10">
            {/* Ministry logo symbol representation */}
            <div className="w-9 h-9 bg-white rounded-full flex items-center justify-center border border-yellow-400 p-0.5">
              <div className="w-full h-full rounded-full bg-moeys-blue flex flex-col items-center justify-center overflow-hidden border border-amber-500 relative">
                <span className="text-[5px] font-bold text-yellow-400 leading-none">MoEYS</span>
                <span className="text-[8px] leading-none">🇰🇭</span>
              </div>
            </div>
            <div>
              <h3 className="text-sm font-bold font-khmer text-yellow-300 leading-tight">
                {t.moeysName}
              </h3>
              <p className="text-[10px] text-slate-200 font-sans tracking-wide leading-none opacity-80 mt-0.5">
                SINGLE SIGN-ON PORTAL
              </p>
            </div>
          </div>
          <button
            id="close-auth-modal"
            onClick={onClose}
            className="text-slate-200 hover:text-white transition-colors cursor-pointer z-10 p-1 rounded-full hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selection */}
        <div className="flex border-b border-slate-100 text-center text-xs font-bold font-khmer">
          <button
            id="auth-tab-login"
            onClick={() => setAuthTab('login')}
            className={`w-1/2 py-3.5 transition-all border-b-2 cursor-pointer ${
              authTab === 'login'
                ? 'border-moeys-blue text-moeys-blue'
                : 'border-transparent text-slate-400 hover:text-slate-600'
            }`}
          >
            {t.login}
          </button>
          <button
            id="auth-tab-register"
            onClick={() => setAuthTab('register')}
            className={`w-1/2 py-3.5 transition-all border-b-2 cursor-pointer ${
              authTab === 'register'
                ? 'border-moeys-blue text-moeys-blue'
                : 'border-transparent text-slate-400 hover:text-slate-600'
            }`}
          >
            {t.register}
          </button>
        </div>

        {authTab === 'login' ? (
          /* Login Tab */
          <div className="p-6 space-y-6">
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-slate-800 font-khmer">{t.loginTitle}</h4>
              <p className="text-xs text-slate-400 font-khmer">
                {language === 'kh' 
                  ? 'សូមបញ្ចូលអត្តលេខគ្រូបង្រៀនផ្លូវការរបស់អ្នក ដើម្បីចូលគណនីបណ្តុះបណ្តាល'
                  : 'Please enter your Ministry educator credentials to manage your learning records.'}
              </p>
            </div>

            {/* Ministry SSO Button Sim */}
            <button
              id="sso-sign-in"
              onClick={() => {
                // Instantly logs in as default
                setLoginId('T-2015-84201');
                const mockEv = { preventDefault: () => {} };
                handleLoginSubmit(mockEv as any);
              }}
              className="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-xl py-2.5 px-4 text-xs font-semibold text-slate-700 flex items-center justify-center space-x-2.5 cursor-pointer hover:bg-slate-100/50 transition-colors"
            >
              <Landmark className="w-4 h-4 text-moeys-blue" />
              <span className="font-khmer">{t.loginSso}</span>
            </button>

            {/* Divider */}
            <div className="relative flex items-center justify-center text-xs text-slate-400">
              <div className="absolute left-0 right-0 h-[1px] bg-slate-100"></div>
              <span className="relative bg-white px-3 uppercase font-sans tracking-widest text-[10px] font-bold z-10">{t.or}</span>
            </div>

            {/* Standard Login form */}
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              {/* Teacher ID */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 font-khmer uppercase tracking-wider" htmlFor="login-id">
                  {t.teacherId}
                </label>
                <div className="relative flex items-center">
                  <User className="absolute left-3 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    id="login-id"
                    required
                    placeholder={t.teacherIdPlaceholder}
                    value={loginId}
                    onChange={(e) => setLoginId(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-moeys-blue shadow-sm font-sans font-semibold"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 font-khmer uppercase tracking-wider" htmlFor="login-pass">
                  {t.password}
                </label>
                <div className="relative flex items-center">
                  <KeyRound className="absolute left-3 w-4 h-4 text-slate-400" />
                  <input
                    type="password"
                    id="login-pass"
                    required
                    placeholder={t.passwordPlaceholder}
                    value={loginPass}
                    onChange={(e) => setLoginPass(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-moeys-blue shadow-sm font-sans"
                  />
                </div>
              </div>

              <button
                type="submit"
                id="login-submit-btn"
                className="w-full bg-moeys-blue hover:bg-moeys-blue-hover text-white py-2.5 rounded-lg font-bold text-sm transition-colors shadow flex items-center justify-center space-x-2 cursor-pointer font-khmer"
              >
                <span>{t.login}</span>
              </button>
            </form>

            <div className="text-center">
              <button
                id="auth-go-register"
                onClick={() => setAuthTab('register')}
                className="text-xs text-moeys-blue hover:underline font-khmer"
              >
                {t.notRegistered} <span className="font-bold">{t.registerTeacher}</span>
              </button>
            </div>
          </div>
        ) : (
          /* Register Tab */
          <form onSubmit={handleRegisterSubmit} className="p-6 space-y-4 overflow-y-auto max-h-[70vh]">
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-slate-800 font-khmer">{t.registerTeacher}</h4>
              <p className="text-xs text-slate-400 font-khmer">{t.registerDesc}</p>
            </div>

            {/* Khmer Name */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 font-khmer" htmlFor="reg-name-kh">
                {t.fullNameKh} <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="reg-name-kh"
                required
                placeholder="ឧ. សួស ចាន់តារា"
                value={regNameKh}
                onChange={(e) => setRegNameKh(e.target.value)}
                className="w-full bg-white border border-slate-200 px-3 py-2 rounded-lg text-sm focus:outline-none focus:border-moeys-blue shadow-sm font-khmer"
              />
            </div>

            {/* English Name */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 font-khmer" htmlFor="reg-name-en">
                {t.fullNameEn} <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="reg-name-en"
                required
                placeholder="e.g. Sous Chantara"
                value={regNameEn}
                onChange={(e) => setRegNameEn(e.target.value)}
                className="w-full bg-white border border-slate-200 px-3 py-2 rounded-lg text-sm focus:outline-none focus:border-moeys-blue shadow-sm font-sans"
              />
            </div>

            {/* Teacher ID */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 font-khmer uppercase tracking-wider" htmlFor="reg-id">
                {t.teacherId} <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="reg-id"
                required
                placeholder="ឧ. T-2015-84201"
                value={regId}
                onChange={(e) => setRegId(e.target.value)}
                className="w-full bg-white border border-slate-200 px-3 py-2 rounded-lg text-sm focus:outline-none focus:border-moeys-blue shadow-sm font-sans font-semibold"
              />
            </div>

            {/* School Khmer */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 font-khmer" htmlFor="reg-school-kh">
                {t.schoolNameKh}
              </label>
              <input
                type="text"
                id="reg-school-kh"
                placeholder="ឧ. វិទ្យាល័យបាក់ទូក"
                value={regSchoolKh}
                onChange={(e) => setRegSchoolKh(e.target.value)}
                className="w-full bg-white border border-slate-200 px-3 py-2 rounded-lg text-sm focus:outline-none focus:border-moeys-blue shadow-sm font-khmer"
              />
            </div>

            {/* School English */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 font-khmer" htmlFor="reg-school-en">
                {t.schoolNameEn}
              </label>
              <input
                type="text"
                id="reg-school-en"
                placeholder="e.g. Bak Touk High School"
                value={regSchoolEn}
                onChange={(e) => setRegSchoolEn(e.target.value)}
                className="w-full bg-white border border-slate-200 px-3 py-2 rounded-lg text-sm focus:outline-none focus:border-moeys-blue shadow-sm font-sans"
              />
            </div>

            {/* Province Selection */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 font-khmer" htmlFor="reg-prov">
                {t.province}
              </label>
              <select
                id="reg-prov"
                value={regProvinceIdx}
                onChange={(e) => setRegProvinceIdx(Number(e.target.value))}
                className="w-full bg-white border border-slate-200 px-3 py-2 rounded-lg text-sm focus:outline-none focus:border-moeys-blue shadow-sm font-khmer font-semibold"
              >
                {provincesListKh.map((pKh, idx) => (
                  <option key={idx} value={idx}>
                    {language === 'kh' ? pKh : provincesList[idx]}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              id="register-submit-btn"
              className="w-full bg-moeys-blue hover:bg-moeys-blue-hover text-white py-2.5 rounded-lg font-bold text-sm transition-colors shadow flex items-center justify-center space-x-2 cursor-pointer font-khmer"
            >
              <span>{t.registerButton}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
