import { useState, FormEvent } from 'react';
import { User, School, MapPin, Award, CheckCircle2, Clock, Calendar, Download, Plus, BookOpen, AlertTriangle, FileText, ChevronRight, X, FileUp } from 'lucide-react';
import { translations, mockCourses, provincesList, provincesListKh } from '../data';
import { Language, TeacherProfile } from '../types';

interface DashboardProps {
  language: Language;
  profile: TeacherProfile;
  onAddSelfDirectedActivity: (
    titleKh: string,
    titleEn: string,
    typeKh: string,
    typeEn: string,
    hours: number,
    points: number
  ) => void;
  onDownloadCert: (courseName: string) => void;
}

export default function Dashboard({
  language,
  profile,
  onAddSelfDirectedActivity,
  onDownloadCert
}: DashboardProps) {
  const t = translations[language];

  const [activeTab, setActiveTab] = useState<'courses' | 'log'>('courses');
  const [showAddForm, setShowAddForm] = useState<boolean>(false);

  // Form states for self-directed reporting
  const [formTitleKh, setFormTitleKh] = useState<string>('');
  const [formTitleEn, setFormTitleEn] = useState<string>('');
  const [formType, setFormType] = useState<string>('self-study');
  const [formHours, setFormHours] = useState<number>(10);

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formTitleKh || !formTitleEn) return;

    // Define multipliers for self-directed learning types
    const typesConfig = {
      'self-study': {
        kh: 'ស្វ័យសិក្សា និងការស្រាវជ្រាវ',
        en: 'Self-Directed Study',
        multiplier: 0.2
      },
      'collaboration': {
        kh: 'ការរៀនសហការ និងការចែករំលែកបទពិសោធន៍',
        en: 'Collaborative Learning & Mentoring',
        multiplier: 0.4
      },
      'creation': {
        kh: 'ការផលិតឧបករណ៍បង្រៀន ឬមេរៀនឌីជីថល',
        en: 'Learning Tool Creation',
        multiplier: 1.0
      }
    };

    const config = typesConfig[formType as keyof typeof typesConfig] || typesConfig['self-study'];
    const calculatedPoints = Number((formHours * config.multiplier).toFixed(1));

    onAddSelfDirectedActivity(
      formTitleKh,
      formTitleEn,
      config.kh,
      config.en,
      formHours,
      calculatedPoints
    );

    // Reset Form
    setFormTitleKh('');
    setFormTitleEn('');
    setFormType('self-study');
    setFormHours(10);
    setShowAddForm(false);
  };

  // Find course title by courseId
  const getCourseTitle = (courseId: string) => {
    const course = mockCourses.find((c) => c.id === courseId);
    if (!course) return { kh: 'វគ្គសិក្សាទូទៅ', en: 'General Course' };
    return { kh: course.titleKh, en: course.titleEn };
  };

  const getCourseProviderName = (courseId: string) => {
    const course = mockCourses.find((c) => c.id === courseId);
    if (!course) return { kh: '', en: '' };
    return { kh: course.providerNameKh, en: course.providerNameEn };
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 text-left" id="dashboard-section">
      <div className="space-y-6">
        <h2 className="text-2xl sm:text-3xl font-black font-khmer text-slate-900 border-b border-slate-100 pb-4">
          {t.dashboardTitle}
        </h2>

        {/* Profile Info Header Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left card: personal info */}
          <div className="bg-white rounded-2xl border border-slate-100 p-6 sm:p-8 lg:col-span-4 flex flex-col justify-between shadow-sm space-y-6">
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 rounded-full bg-moeys-blue text-white flex items-center justify-center font-black text-xl shadow-md border-2 border-yellow-400">
                  {language === 'kh' ? profile.nameKh.charAt(0) : profile.nameEn.charAt(0)}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-800 font-khmer">
                    {language === 'kh' ? profile.nameKh : profile.nameEn}
                  </h3>
                  <p className="text-xs text-slate-400 font-mono font-bold uppercase tracking-wider">{profile.teacherId}</p>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-4 space-y-3 text-xs sm:text-sm">
                <div className="flex items-center space-x-2.5 text-slate-600 font-khmer">
                  <School className="w-4 h-4 text-slate-400 flex-shrink-0" />
                  <span>{language === 'kh' ? profile.schoolKh : profile.schoolEn}</span>
                </div>
                <div className="flex items-center space-x-2.5 text-slate-600 font-khmer">
                  <MapPin className="w-4 h-4 text-slate-400 flex-shrink-0" />
                  <span>
                    {language === 'kh'
                      ? `ខេត្ត/ក្រុង៖ ${profile.provinceKh}`
                      : `Province: ${profile.provinceEn}`}
                  </span>
                </div>
              </div>
            </div>

            {/* License Status Badge */}
            <div className="bg-emerald-50 border border-emerald-100 p-3.5 rounded-xl flex items-center justify-between font-khmer">
              <div className="space-y-0.5">
                <span className="text-[10px] text-slate-400 font-semibold block uppercase tracking-wider">{t.licenseStatus}</span>
                <span className="text-xs font-bold text-emerald-800 leading-none">
                  {t.licenseValid}
                </span>
              </div>
              <span className="bg-emerald-500 text-white rounded-full p-1 text-xs">
                <CheckCircle2 className="w-4 h-4" />
              </span>
            </div>
          </div>

          {/* Right card: CPD progress tracking */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-2xl shadow-xl p-6 sm:p-8 lg:col-span-8 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/5 rounded-full blur-2xl pointer-events-none"></div>

            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-slate-800 pb-4">
                <div className="flex items-center space-x-2">
                  <Award className="w-5 h-5 text-yellow-400" />
                  <h4 className="text-sm font-bold text-yellow-400 font-khmer uppercase tracking-wider">
                    {t.cpdTarget}
                  </h4>
                </div>
                <span className="text-xs text-slate-400 font-sans font-semibold">2025 - 2027 Cycle</span>
              </div>

              {/* Progress visual metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-center">
                <div className="sm:col-span-2 space-y-4">
                  <div className="flex justify-between text-xs sm:text-sm font-semibold font-khmer">
                    <span>{t.pointsEarnedLabel}</span>
                    <span className="text-yellow-400 font-bold font-sans">
                      {profile.pointsEarned} / {profile.pointsGoal} credits
                    </span>
                  </div>

                  {/* Horizontal Bar */}
                  <div className="w-full bg-slate-800 h-3 rounded-full overflow-hidden border border-slate-700/60 shadow-inner">
                    <div 
                      className="bg-gradient-to-r from-yellow-500 to-amber-500 h-full rounded-full shadow"
                      style={{ width: `${Math.min(100, (profile.pointsEarned / profile.pointsGoal) * 100)}%` }}
                    ></div>
                  </div>

                  <p className="text-xs text-slate-400 font-khmer leading-normal font-light">
                    {language === 'kh'
                      ? `អ្នកសម្រេចបាន ${Math.round((profile.pointsEarned / profile.pointsGoal) * 100)}% នៃគោលដៅអប្បបរមារបស់ក្រសួង។ ខ្វះតែ ${Math.max(0, profile.pointsGoal - profile.pointsEarned)} ឥណទានទៀតប៉ុណ្ណោះ!`
                      : `You have completed ${Math.round((profile.pointsEarned / profile.pointsGoal) * 100)}% of MoEYS minimal requirement. Only ${Math.max(0, profile.pointsGoal - profile.pointsEarned)} credits remaining!`}
                  </p>
                </div>

                {/* Big point badge on right */}
                <div className="bg-slate-800/60 p-4 rounded-2xl border border-slate-800 text-center flex flex-col justify-center items-center">
                  <span className="text-3xl sm:text-4xl font-black text-yellow-400 font-sans leading-none">{profile.pointsEarned}</span>
                  <span className="text-[10px] text-slate-400 font-bold font-khmer uppercase tracking-wider mt-1">CPD Credits</span>
                </div>
              </div>
            </div>

            {/* Quick Warning/Tip bar */}
            <div className="mt-6 pt-4 border-t border-slate-800 flex items-center space-x-2 text-xs text-slate-400 font-khmer font-light">
              <Clock className="w-4 h-4 text-slate-500 flex-shrink-0" />
              <span>
                {language === 'kh'
                  ? 'ការបន្តអាជ្ញាប័ណ្ណបន្ទាប់នឹងត្រូវធ្វើឡើងនៅថ្ងៃទី ៣០ ខែមិថុនា ឆ្នាំ២០២៧។'
                  : 'Your professional educator license is valid until June 30, 2027.'}
              </span>
            </div>
          </div>
        </div>

        {/* Tab Menu & Actions */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-slate-200 gap-4">
          <div className="flex space-x-1">
            <button
              id="tab-courses"
              onClick={() => setActiveTab('courses')}
              className={`px-4 py-2.5 font-bold text-xs sm:text-sm font-khmer tracking-wide border-b-2 transition-all cursor-pointer ${
                activeTab === 'courses'
                  ? 'border-moeys-blue text-moeys-blue'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              {t.registeredCoursesTab} ({profile.registeredCourses.length})
            </button>
            <button
              id="tab-log"
              onClick={() => setActiveTab('log')}
              className={`px-4 py-2.5 font-bold text-xs sm:text-sm font-khmer tracking-wide border-b-2 transition-all cursor-pointer ${
                activeTab === 'log'
                  ? 'border-moeys-blue text-moeys-blue'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              {t.activityLogTab} ({profile.learningLog.length})
            </button>
          </div>

          <button
            id="report-self-btn"
            onClick={() => setShowAddForm(true)}
            className="bg-moeys-blue hover:bg-moeys-blue-hover text-white text-xs font-bold py-2 px-4 rounded-xl flex items-center space-x-1.5 shadow-sm transition-all cursor-pointer self-start sm:self-auto font-khmer"
          >
            <Plus className="w-4 h-4" />
            <span>{t.addSelfDirected}</span>
          </button>
        </div>

        {/* Tab Contents */}
        <div className="py-4">
          {activeTab === 'courses' ? (
            /* Registered Courses List */
            profile.registeredCourses.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {profile.registeredCourses.map((rc) => {
                  const titles = getCourseTitle(rc.courseId);
                  const provider = getCourseProviderName(rc.courseId);
                  const titleStr = language === 'kh' ? titles.kh : titles.en;
                  const provStr = language === 'kh' ? provider.kh : provider.en;

                  return (
                    <div 
                      key={rc.courseId} 
                      id={`registered-course-${rc.courseId}`}
                      className="bg-white border border-slate-100 rounded-xl p-5 flex flex-col justify-between shadow-sm hover:shadow-md transition-all space-y-4"
                    >
                      <div className="space-y-2 text-left">
                        <div className="flex justify-between items-start">
                          <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider font-sans block">
                            Enrolled {rc.enrolledDate}
                          </span>
                          {rc.progress === 100 ? (
                            <span className="bg-emerald-50 text-emerald-600 border border-emerald-200 text-[10px] font-bold px-2 py-0.5 rounded font-khmer">
                              {t.approved}
                            </span>
                          ) : (
                            <span className="bg-blue-50 text-moeys-blue border border-blue-200 text-[10px] font-bold px-2 py-0.5 rounded font-khmer">
                              {t.ongoing}
                            </span>
                          )}
                        </div>

                        <h4 className="text-sm font-bold text-slate-800 font-khmer leading-snug line-clamp-2">
                          {titleStr}
                        </h4>
                        {provStr && (
                          <p className="text-xs text-slate-400 font-khmer leading-none">{provStr}</p>
                        )}
                      </div>

                      {/* Progress Bar indicator */}
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs font-semibold font-khmer">
                          <span className="text-slate-500">{language === 'kh' ? 'វឌ្ឍនភាពសិក្សា' : 'Learning Progress'}</span>
                          <span className="text-moeys-blue font-mono">{rc.progress}%</span>
                        </div>
                        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden border border-slate-200/40">
                          <div 
                            className={`h-full rounded-full transition-all duration-300 ${rc.progress === 100 ? 'bg-emerald-500' : 'bg-moeys-blue'}`} 
                            style={{ width: `${rc.progress}%` }}
                          ></div>
                        </div>
                      </div>

                      {/* Download Cert Action if completed */}
                      {rc.progress === 100 && (
                        <div className="pt-2 border-t border-slate-100 flex justify-end">
                          <button
                            id={`download-cert-${rc.courseId}`}
                            onClick={() => onDownloadCert(titleStr)}
                            className="text-moeys-blue hover:text-moeys-blue-hover text-xs font-bold font-khmer flex items-center space-x-1 shadow-sm px-3.5 py-1.5 border border-blue-200 rounded-lg bg-blue-50/40 hover:bg-blue-50 cursor-pointer"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>{t.downloadCertificate}</span>
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-12 bg-white rounded-xl border border-slate-100 font-khmer text-slate-500 space-y-3">
                <BookOpen className="w-12 h-12 text-slate-300 mx-auto" />
                <p>{language === 'kh' ? 'អ្នកមិនទាន់ចុះឈ្មោះវគ្គសិក្សាណាមួយនៅឡើយទេ' : 'You have not registered for any courses yet.'}</p>
              </div>
            )
          ) : (
            /* Historical Learning Activity Log Table */
            profile.learningLog.length > 0 ? (
              <div className="bg-white border border-slate-100 rounded-xl shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 text-slate-500 text-xs font-bold border-b border-slate-100 font-khmer uppercase tracking-wider">
                        <th className="py-3.5 px-4">{language === 'kh' ? 'កាលបរិច្ឆេទ' : 'Date'}</th>
                        <th className="py-3.5 px-4">{language === 'kh' ? 'សកម្មភាពអភិវឌ្ឍន៍វិជ្ជាជីវៈ' : 'CPD Activity Name'}</th>
                        <th className="py-3.5 px-4">{language === 'kh' ? 'ប្រភេទ' : 'Type'}</th>
                        <th className="py-3.5 px-4 text-center">{language === 'kh' ? 'ម៉ោង' : 'Hours'}</th>
                        <th className="py-3.5 px-4 text-center">{language === 'kh' ? 'ឥណទាន' : 'Points'}</th>
                        <th className="py-3.5 px-4 text-right">{language === 'kh' ? 'ស្ថានភាព' : 'Status'}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs sm:text-sm text-slate-700 font-khmer font-light">
                      {profile.learningLog.map((log) => (
                        <tr key={log.id} className="hover:bg-slate-50/50 transition-colors" id={`log-tr-${log.id}`}>
                          <td className="py-4 px-4 font-mono font-normal text-slate-500 text-xs whitespace-nowrap">{log.date}</td>
                          <td className="py-4 px-4 font-bold text-slate-800 max-w-xs sm:max-w-md">
                            <p className="line-clamp-2">{language === 'kh' ? log.activityNameKh : log.activityNameEn}</p>
                          </td>
                          <td className="py-4 px-4 whitespace-nowrap text-slate-500 text-xs">
                            {language === 'kh' ? log.typeKh : log.typeEn}
                          </td>
                          <td className="py-4 px-4 text-center font-mono font-medium whitespace-nowrap">{log.hours} h</td>
                          <td className="py-4 px-4 text-center font-mono font-black text-yellow-600 whitespace-nowrap">+{log.points}</td>
                          <td className="py-4 px-4 text-right whitespace-nowrap">
                            {log.isApproved ? (
                              <span className="bg-emerald-50 text-emerald-600 border border-emerald-200 px-2.5 py-1 rounded-full text-[10px] font-bold">
                                {t.approved}
                              </span>
                            ) : (
                              <span className="bg-amber-50 text-amber-600 border border-amber-200 px-2.5 py-1 rounded-full text-[10px] font-bold animate-pulse">
                                {t.awaitingApproval}
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 bg-white rounded-xl border border-slate-100 font-khmer text-slate-500 space-y-3">
                <FileText className="w-12 h-12 text-slate-300 mx-auto" />
                <p>{language === 'kh' ? 'មិនមានសកម្មភាពក្នុងកំណត់ត្រានៅឡើយទេ' : 'No learning activities in log yet.'}</p>
              </div>
            )
          )}
        </div>
      </div>

      {/* Add Self-Directed Activity Modal Popup */}
      {showAddForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm" id="self-activity-modal">
          <div className="bg-white rounded-2xl max-w-lg w-full border border-slate-200 shadow-2xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-200 text-left">
            {/* Header */}
            <div className="bg-moeys-blue text-white p-5 flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <FileText className="w-5 h-5 text-yellow-400" />
                <h3 className="text-sm sm:text-base font-bold font-khmer leading-none">
                  {t.addSelfTitle}
                </h3>
              </div>
              <button
                id="close-self-activity-modal"
                onClick={() => setShowAddForm(false)}
                className="text-slate-200 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleFormSubmit} className="p-6 space-y-4 overflow-y-auto">
              <p className="text-xs text-slate-500 font-khmer leading-relaxed">
                {t.addSelfDesc}
              </p>

              {/* Title Khmer */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 font-khmer" htmlFor="act-title-kh">
                  {t.activityNameKhLabel} <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="act-title-kh"
                  required
                  placeholder="ឧ. ស្វ័យសិក្សាលើសៀវភៅវិធីសាស្ត្រគណិតវិទ្យា"
                  value={formTitleKh}
                  onChange={(e) => setFormTitleKh(e.target.value)}
                  className="w-full bg-white border border-slate-200 px-4 py-2 rounded-lg text-sm focus:outline-none focus:border-moeys-blue shadow-sm font-khmer"
                />
              </div>

              {/* Title English */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 font-khmer" htmlFor="act-title-en">
                  {t.activityNameEnLabel} <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="act-title-en"
                  required
                  placeholder="e.g. Self-study on Mathematics Pedagogy Book"
                  value={formTitleEn}
                  onChange={(e) => setFormTitleEn(e.target.value)}
                  className="w-full bg-white border border-slate-200 px-4 py-2 rounded-lg text-sm focus:outline-none focus:border-moeys-blue shadow-sm font-sans"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Hours */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 font-khmer" htmlFor="act-hours">
                    {t.hoursLabel} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    id="act-hours"
                    required
                    min="1"
                    max="100"
                    value={formHours}
                    onChange={(e) => setFormHours(Math.max(1, Number(e.target.value)))}
                    className="w-full bg-white border border-slate-200 px-4 py-2 rounded-lg text-sm focus:outline-none focus:border-moeys-blue shadow-sm font-sans font-semibold"
                  />
                </div>

                {/* Study Type */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 font-khmer" htmlFor="act-type">
                    {t.activityType}
                  </label>
                  <select
                    id="act-type"
                    value={formType}
                    onChange={(e) => setFormType(e.target.value)}
                    className="w-full bg-white border border-slate-200 px-3 py-2 rounded-lg text-sm focus:outline-none focus:border-moeys-blue shadow-sm font-khmer font-semibold"
                  >
                    <option value="self-study">ស្វ័យសិក្សា (0.2x)</option>
                    <option value="collaboration">ការរៀនសហការ (0.4x)</option>
                    <option value="creation">ផលិតមេរៀន/ឧបករណ៍ (1.0x)</option>
                  </select>
                </div>
              </div>

              {/* Upload Document Field */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 font-khmer">
                  {t.uploadEvidence}
                </label>
                <div className="border-2 border-dashed border-slate-200 hover:border-moeys-blue rounded-xl p-4 text-center cursor-pointer hover:bg-blue-50/20 transition-all">
                  <FileUp className="w-8 h-8 text-slate-400 mx-auto" />
                  <p className="text-xs text-slate-500 font-khmer mt-2 font-medium">
                    {language === 'kh' ? 'ចុចទីនេះដើម្បីជ្រើសរើសឯកសារ ឬអូសចូល' : 'Click to select file or drag & drop'}
                  </p>
                  <p className="text-[10px] text-slate-400 mt-1 uppercase font-mono">PDF, JPG, PNG up to 5MB</p>
                </div>
              </div>

              {/* Form Buttons */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="text-slate-500 hover:text-slate-800 text-xs font-semibold font-khmer px-4 py-2 cursor-pointer"
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  className="bg-moeys-blue hover:bg-moeys-blue-hover text-white text-xs font-bold px-6 py-2.5 rounded-lg transition-colors shadow font-khmer cursor-pointer"
                >
                  {t.submitReport}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
