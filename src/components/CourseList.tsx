import { useState } from 'react';
import { BookOpen, Clock, Award, ArrowRight, X, Check, MapPin, School, HelpCircle, GraduationCap, Laptop, BookMarked } from 'lucide-react';
import { mockCourses, translations } from '../data';
import { Course, Language, TeacherProfile } from '../types';

interface CourseListProps {
  language: Language;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  isLoggedIn: boolean;
  profile: TeacherProfile | null;
  onEnroll: (courseId: string) => void;
  openAuthModal: () => void;
}

export default function CourseList({
  language,
  searchQuery,
  setSearchQuery,
  isLoggedIn,
  profile,
  onEnroll,
  openAuthModal
}: CourseListProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const t = translations[language];

  // Course categories tabs
  const categories = [
    { id: 'all', label: t.allCategories },
    { id: 'pedagogy', label: t.pedagogy },
    { id: 'ict', label: t.ict },
    { id: 'leadership', label: t.leadership },
    { id: 'stem', label: t.stem },
    { id: 'general', label: t.general }
  ];

  // Filter courses based on category and search query
  const filteredCourses = mockCourses.filter((course) => {
    const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory;
    
    const searchLower = searchQuery.toLowerCase();
    const title = (language === 'kh' ? course.titleKh : course.titleEn).toLowerCase();
    const description = (language === 'kh' ? course.descriptionKh : course.descriptionEn).toLowerCase();
    const provider = (language === 'kh' ? course.providerNameKh : course.providerNameEn).toLowerCase();
    
    const matchesSearch = 
      title.includes(searchLower) || 
      description.includes(searchLower) || 
      provider.includes(searchLower);

    return matchesCategory && matchesSearch;
  });

  // Check enrollment status of a course for the current profile
  const getEnrollmentStatus = (courseId: string) => {
    if (!isLoggedIn || !profile) return 'unregistered';
    const reg = profile.registeredCourses.find((rc) => rc.courseId === courseId);
    if (!reg) return 'unregistered';
    if (reg.progress === 100) return 'completed';
    return 'ongoing';
  };

  const getCourseProgress = (courseId: string) => {
    if (!isLoggedIn || !profile) return 0;
    const reg = profile.registeredCourses.find((rc) => rc.courseId === courseId);
    return reg ? reg.progress : 0;
  };

  return (
    <section className="max-w-7xl mx-auto px-4 py-12" id="courses-section">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <h2 className="text-2xl sm:text-3xl font-black font-khmer text-slate-900">
          {t.featuredCourses}
        </h2>
        <div className="w-16 h-1 bg-yellow-500 mx-auto rounded-full"></div>
      </div>

      {/* Category Tabs & Local Search */}
      <div className="mt-10 space-y-6">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              id={`cat-btn-${cat.id}`}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all font-khmer border cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-moeys-blue border-moeys-blue text-white shadow-md'
                  : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Local search input inside section */}
        <div className="max-w-md mx-auto block lg:hidden">
          <input
            type="text"
            placeholder={t.searchPlaceholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm placeholder-slate-400 focus:outline-none focus:border-moeys-blue shadow-sm"
          />
        </div>
      </div>

      {/* Courses Grid */}
      {filteredCourses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-10">
          {filteredCourses.map((course) => {
            const status = getEnrollmentStatus(course.id);
            const progress = getCourseProgress(course.id);
            const title = language === 'kh' ? course.titleKh : course.titleEn;
            const provider = language === 'kh' ? course.providerNameKh : course.providerNameEn;
            const level = language === 'kh' ? course.levelKh : course.levelEn;

            return (
              <div
                key={course.id}
                id={`course-card-${course.id}`}
                className="bg-white rounded-xl border border-slate-100 hover:border-slate-200 hover:shadow-lg transition-all flex flex-col overflow-hidden h-full group"
              >
                {/* Course Visual Banner */}
                <div className={`h-40 bg-gradient-to-br ${course.imageBg} p-4 relative flex flex-col justify-between`}>
                  <div className="flex justify-between items-start">
                    <span className="bg-white/95 backdrop-blur-sm text-slate-800 text-[10px] font-bold py-1 px-2.5 rounded-full shadow-sm font-khmer uppercase tracking-wide">
                      {t[course.category]}
                    </span>
                    <span className="bg-yellow-500 text-slate-950 text-[10px] font-extrabold py-1 px-2.5 rounded-full shadow-md font-sans">
                      +{course.points} pts
                    </span>
                  </div>

                  <div className="space-y-1">
                    <p className="text-[10px] font-semibold text-slate-100 uppercase tracking-widest font-mono">
                      {t[course.mode]}
                    </p>
                    <h4 className="text-white text-sm font-bold font-khmer line-clamp-2 leading-tight">
                      {title}
                    </h4>
                  </div>
                </div>

                {/* Course Details Body */}
                <div className="p-4 flex-grow flex flex-col justify-between space-y-4">
                  {/* Meta Details */}
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center space-x-2 text-slate-600">
                      <School className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                      <span className="font-khmer font-semibold line-clamp-1">{provider}</span>
                    </div>

                    <div className="flex items-center space-x-2 text-slate-500">
                      <Clock className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                      <span className="font-mono">{course.hours} {language === 'kh' ? 'ម៉ោង' : 'Hours'}</span>
                    </div>

                    <div className="flex items-center space-x-2 text-slate-500">
                      <BookMarked className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                      <span className="font-khmer">{level}</span>
                    </div>
                  </div>

                  {/* Enrollment status bar if registered */}
                  {status !== 'unregistered' && (
                    <div className="space-y-1 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                      <div className="flex justify-between text-[10px] font-semibold font-khmer">
                        <span className="text-slate-600">
                          {status === 'completed' ? t.approved : t.ongoing}
                        </span>
                        <span className="text-moeys-blue font-mono">{progress}%</span>
                      </div>
                      <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${status === 'completed' ? 'bg-emerald-500' : 'bg-moeys-blue'}`} 
                          style={{ width: `${progress}%` }}
                        ></div>
                      </div>
                    </div>
                  )}

                  {/* Action row */}
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                    <button
                      id={`course-learn-more-${course.id}`}
                      onClick={() => setSelectedCourse(course)}
                      className="text-moeys-blue hover:text-moeys-blue-hover text-xs font-semibold font-khmer flex items-center space-x-1 cursor-pointer"
                    >
                      <span>{language === 'kh' ? 'ព័ត៌មានលម្អិត' : 'Learn More'}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </button>

                    {status === 'completed' ? (
                      <span className="bg-emerald-50 text-emerald-600 border border-emerald-200 font-semibold px-2 py-1 rounded text-[10px] font-khmer flex items-center space-x-1">
                        <Check className="w-3 h-3" />
                        <span>{language === 'kh' ? 'បញ្ចប់រួច' : 'Finished'}</span>
                      </span>
                    ) : status === 'ongoing' ? (
                      <span className="bg-blue-50 text-moeys-blue border border-blue-200 font-semibold px-2 py-1 rounded text-[10px] font-khmer">
                        {language === 'kh' ? 'កំពុងរៀន' : 'Learning'}
                      </span>
                    ) : (
                      <button
                        id={`course-quick-enroll-${course.id}`}
                        onClick={() => isLoggedIn ? onEnroll(course.id) : openAuthModal()}
                        className="bg-slate-900 hover:bg-slate-800 text-white text-[10px] font-bold px-2.5 py-1 rounded transition-colors font-khmer cursor-pointer"
                      >
                        {t.enrollNow}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center bg-white border border-slate-100 rounded-xl p-12 mt-10">
          <HelpCircle className="w-12 h-12 text-slate-300 mx-auto" />
          <p className="text-slate-500 font-khmer text-sm mt-4">{t.noCoursesFound}</p>
        </div>
      )}

      {/* Course Detail Modal */}
      {selectedCourse && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm" id="course-modal">
          <div className="bg-white rounded-2xl max-w-2xl w-full border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200">
            {/* Modal Header banner */}
            <div className={`bg-gradient-to-br ${selectedCourse.imageBg} p-6 text-white relative`}>
              <button
                id="close-course-modal"
                onClick={() => setSelectedCourse(null)}
                className="absolute top-4 right-4 bg-black/20 hover:bg-black/40 text-white p-1.5 rounded-full transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="space-y-2 text-left pr-8">
                <span className="bg-white/20 backdrop-blur-sm text-white text-[10px] font-bold py-1 px-2.5 rounded-full font-khmer uppercase">
                  {t[selectedCourse.category]}
                </span>
                <h3 className="text-xl sm:text-2xl font-black font-khmer leading-snug">
                  {language === 'kh' ? selectedCourse.titleKh : selectedCourse.titleEn}
                </h3>
                <p className="text-xs text-slate-200 flex items-center space-x-2 font-khmer">
                  <span>{t.courseProvider}:</span>
                  <span className="font-semibold">{language === 'kh' ? selectedCourse.providerNameKh : selectedCourse.providerNameEn}</span>
                </p>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-6 text-left flex-grow">
              {/* Core numbers bar */}
              <div className="grid grid-cols-3 gap-4 border-b border-slate-100 pb-4 text-center">
                <div className="space-y-1">
                  <p className="text-xs text-slate-400 font-khmer">{t.coursePoints}</p>
                  <p className="text-lg font-black text-yellow-600 font-sans">+{selectedCourse.points}</p>
                </div>
                <div className="space-y-1 border-x border-slate-100">
                  <p className="text-xs text-slate-400 font-khmer">{t.courseHours}</p>
                  <p className="text-lg font-black text-slate-800 font-sans">{selectedCourse.hours}h</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-slate-400 font-khmer">{t.courseMode}</p>
                  <p className="text-sm font-bold text-slate-700 font-khmer py-1 uppercase">{t[selectedCourse.mode]}</p>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <h4 className="text-sm font-bold text-slate-800 font-khmer">
                  {language === 'kh' ? 'ព័ត៌មានលម្អិតវគ្គសិក្សា' : 'Course Description'}
                </h4>
                <p className="text-sm text-slate-600 font-khmer leading-relaxed">
                  {language === 'kh' ? selectedCourse.descriptionKh : selectedCourse.descriptionEn}
                </p>
              </div>

              {/* Requirements & Target */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100 text-sm">
                <div className="space-y-1">
                  <h5 className="font-bold text-slate-700 font-khmer">{t.courseLevel}</h5>
                  <p className="text-xs text-slate-500 font-khmer">
                    {language === 'kh' ? selectedCourse.levelKh : selectedCourse.levelEn}
                  </p>
                </div>
                <div className="space-y-1 border-t sm:border-t-0 sm:border-l sm:pl-4 border-slate-200">
                  <h5 className="font-bold text-slate-700 font-khmer">
                    {language === 'kh' ? 'កាលបរិច្ឆេទចាប់ផ្តើម' : 'Start Date'}
                  </h5>
                  <p className="text-xs text-slate-500 font-sans">
                    {selectedCourse.date}
                  </p>
                </div>
              </div>
            </div>

            {/* Modal Footer actions */}
            <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
              <button
                id="modal-cancel-btn"
                onClick={() => setSelectedCourse(null)}
                className="text-slate-500 hover:text-slate-800 text-xs font-semibold font-khmer px-4 py-2 cursor-pointer"
              >
                {t.cancel}
              </button>

              <div className="flex items-center space-x-2">
                {getEnrollmentStatus(selectedCourse.id) === 'completed' ? (
                  <span className="bg-emerald-50 text-emerald-600 border border-emerald-200 font-bold px-4 py-2 rounded-lg text-xs font-khmer flex items-center space-x-1.5">
                    <Check className="w-4 h-4" />
                    <span>{language === 'kh' ? 'បានបញ្ចប់ការសិក្សារួច' : 'Course Completed'}</span>
                  </span>
                ) : getEnrollmentStatus(selectedCourse.id) === 'ongoing' ? (
                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-slate-400 font-khmer">
                      {language === 'kh' ? 'កំពុងសិក្សា...' : 'Enrolled'}
                    </span>
                    <button
                      id="modal-goto-learning"
                      onClick={() => {
                        setSelectedCourse(null);
                        // Redirect to dashboard where their progress is shown
                        onEnroll(selectedCourse.id);
                      }}
                      className="bg-moeys-blue hover:bg-moeys-blue-hover text-white text-xs font-bold px-4 py-2 rounded-lg transition-colors font-khmer cursor-pointer"
                    >
                      {language === 'kh' ? 'ចូលទៅរៀនមេរៀន' : 'Go to Class'}
                    </button>
                  </div>
                ) : (
                  <button
                    id="modal-enroll-btn"
                    onClick={() => {
                      setSelectedCourse(null);
                      if (isLoggedIn) {
                        onEnroll(selectedCourse.id);
                      } else {
                        openAuthModal();
                      }
                    }}
                    className="bg-yellow-500 hover:bg-yellow-600 text-slate-900 font-bold px-6 py-2.5 rounded-lg text-xs transition-colors shadow font-khmer cursor-pointer"
                  >
                    {t.enrollNow}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
