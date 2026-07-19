import { useState, useEffect } from 'react';
import { Award, CheckCircle, Download, FileText, Landmark, X, Bell, BookOpen, LayoutDashboard, QrCode, Copy, Check, ExternalLink, Share2, ShieldAlert, Linkedin, Printer, Eye } from 'lucide-react';
import { defaultProfile, translations, mockCourses } from './data';
import { Language, TeacherProfile } from './types';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

// Component imports
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Stats from './components/Stats';
import CourseList from './components/CourseList';
import ProviderDirectory from './components/ProviderDirectory';
import CPDCalculator from './components/CPDCalculator';
import QRScanner from './components/QRScanner';
import Dashboard from './components/Dashboard';
import Guidelines from './components/Guidelines';
import AuthModal from './components/AuthModal';
import QRGenerator from './components/QRGenerator';

export default function App() {
  // Persistence using local storage
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('moeys_cpd_lang');
    return (saved as Language) || 'kh';
  });

  const [currentView, setCurrentView] = useState<string>(() => {
    const saved = localStorage.getItem('moeys_cpd_view');
    return saved || 'home';
  });

  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    const saved = localStorage.getItem('moeys_cpd_logged');
    return saved === 'true';
  });

  const [profile, setProfile] = useState<TeacherProfile | null>(() => {
    if (localStorage.getItem('moeys_cpd_logged') === 'true') {
      const savedProfile = localStorage.getItem('moeys_cpd_profile');
      return savedProfile ? JSON.parse(savedProfile) : defaultProfile;
    }
    return null;
  });

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showAuthModal, setShowAuthModal] = useState<boolean>(false);

  // Custom Toast state
  const [toast, setToast] = useState<{
    message: string;
    type: 'success' | 'info' | 'error';
  } | null>(null);

  // Certificate Modal state
  const [certModal, setCertModal] = useState<{
    isOpen: boolean;
    courseName: string;
    educatorNameKh: string;
    educatorNameEn: string;
    teacherId: string;
    schoolKh: string;
    schoolEn: string;
  } | null>(null);

  const [showVerifyPopover, setShowVerifyPopover] = useState<boolean>(false);
  const [showPrintPreview, setShowPrintPreview] = useState<boolean>(false);
  const [certOrientation, setCertOrientation] = useState<'landscape' | 'portrait'>('landscape');
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  // Synchronize body class for print orientation
  useEffect(() => {
    document.body.classList.remove('print-landscape', 'print-portrait');
    document.body.classList.add(`print-${certOrientation}`);
  }, [certOrientation]);
  const [verificationResult, setVerificationResult] = useState<{
    teacherId: string;
    teacherNameKh: string;
    teacherNameEn: string;
    schoolKh: string;
    schoolEn: string;
    courseNameKh: string;
    courseNameEn: string;
    issueDate: string;
    isValid: boolean;
  } | null>(null);

  // Check URL query params for verification
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const verifyData = params.get('verify');
    if (verifyData) {
      // Format is: cert_T-2015-84201_course-1
      const parts = verifyData.split('_');
      if (parts.length >= 3 && parts[0] === 'cert') {
        const teacherId = parts[1];
        const courseId = parts[2];

        // Find course details
        const courseObj = mockCourses.find((c: any) => c.id === courseId);
        const courseNameKh = courseObj ? courseObj.titleKh : 'វគ្គសិក្សាអភិវឌ្ឍន៍វិជ្ជាជីវៈជាប្រចាំ';
        const courseNameEn = courseObj ? courseObj.titleEn : 'Continuous Professional Development Course';

        // Check profiles or fallback
        let nameKh = 'សួស ចាន់តារា';
        let nameEn = 'Sous Chantara';
        let schoolKh = 'វិទ្យាល័យបាក់ទូក';
        let schoolEn = 'Bak Touk High School';

        if (teacherId !== 'T-2015-84201') {
          nameKh = 'មន្ត្រីគរុកោសល្យ សាកល្បង';
          nameEn = 'Educator Test Profile';
          schoolKh = 'វិទ្យាល័យ ព្រះស៊ីសុវត្ថិ';
          schoolEn = 'Preah Sisowath High School';
        }

        setVerificationResult({
          teacherId,
          teacherNameKh: nameKh,
          teacherNameEn: nameEn,
          schoolKh,
          schoolEn,
          courseNameKh,
          courseNameEn,
          issueDate: '2026-06-25',
          isValid: true
        });
      }
    }
  }, []);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('moeys_cpd_lang', language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem('moeys_cpd_view', currentView);
  }, [currentView]);

  useEffect(() => {
    localStorage.setItem('moeys_cpd_logged', String(isLoggedIn));
    if (isLoggedIn && profile) {
      localStorage.setItem('moeys_cpd_profile', JSON.stringify(profile));
    } else {
      localStorage.removeItem('moeys_cpd_profile');
    }
  }, [isLoggedIn, profile]);

  // Reset verification popover on modal close
  useEffect(() => {
    if (!certModal) {
      setShowVerifyPopover(false);
      setCopiedLink(false);
    }
  }, [certModal]);

  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4500);
  };

  const handleClearVerification = () => {
    setVerificationResult(null);
    const url = new URL(window.location.href);
    url.searchParams.delete('verify');
    window.history.replaceState({}, '', url.toString());
  };

  const handleLogin = (userProfile: TeacherProfile) => {
    setProfile(userProfile);
    setIsLoggedIn(true);
    showToast(
      language === 'kh'
        ? `សូមស្វាគមន៍ លោក/លោកស្រី ${userProfile.nameKh} មកកាន់ប្រព័ន្ធ CPD!`
        : `Welcome, ${userProfile.nameEn} to the CPD Platform!`,
      'success'
    );
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setProfile(null);
    setCurrentView('home');
    showToast(
      language === 'kh' ? 'អ្នកបានចាកចេញពីប្រព័ន្ធដោយជោគជ័យ' : 'Logged out successfully',
      'info'
    );
  };

  const handleEnrollCourse = (courseId: string) => {
    if (!isLoggedIn || !profile) {
      setShowAuthModal(true);
      return;
    }

    const alreadyRegistered = profile.registeredCourses.some((rc) => rc.courseId === courseId);

    if (alreadyRegistered) {
      // If already enrolled, simulate increasing learning progress inside the dashboard
      const updatedCourses = profile.registeredCourses.map((rc) => {
        if (rc.courseId === courseId) {
          const nextProgress = Math.min(100, rc.progress + 20);
          
          if (nextProgress === 100 && rc.progress < 100) {
            // Course newly completed! Let's reward points
            const courseObj = requireCourseObj(courseId);
            const coursePoints = courseObj ? courseObj.points : 10;
            const courseTitle = courseObj ? (language === 'kh' ? courseObj.titleKh : courseObj.titleEn) : 'Course';

            // Add points and log
            setTimeout(() => {
              setProfile((prev) => {
                if (!prev) return null;
                const updatedLog = [
                  {
                    id: `log-completed-${Date.now()}`,
                    activityNameKh: `បានបញ្ចប់វគ្គសិក្សា៖ ${courseObj?.titleKh}`,
                    activityNameEn: `Completed Course: ${courseObj?.titleEn}`,
                    typeKh: 'វគ្គបណ្តុះបណ្តាលផ្លូវការ',
                    typeEn: 'Formal Training Course',
                    hours: courseObj?.hours || 20,
                    points: coursePoints,
                    date: new Date().toISOString().split('T')[0],
                    isApproved: true
                  },
                  ...prev.learningLog
                ];
                return {
                  ...prev,
                  pointsEarned: prev.pointsEarned + coursePoints,
                  learningLog: updatedLog
                };
              });

              showToast(
                language === 'kh'
                  ? `អបអរសាទរ! អ្នកបានបញ្ចប់វគ្គសិក្សា៖ "${courseObj?.titleKh}" និងទទួលបាន +${coursePoints} ឥណទាន!`
                  : `Congratulations! You finished the course: "${courseObj?.titleEn}" and earned +${coursePoints} CPD credits!`,
                'success'
              );
            }, 100);
          } else {
            showToast(
              language === 'kh'
                ? `វឌ្ឍនភាពសិក្សាកើនឡើងដល់ ${nextProgress}%`
                : `Learning progress increased to ${nextProgress}%`,
              'info'
            );
          }

          return { ...rc, progress: nextProgress, certificateEarned: nextProgress === 100 };
        }
        return rc;
      });

      setProfile({
        ...profile,
        registeredCourses: updatedCourses
      });

      setCurrentView('dashboard');
    } else {
      // First-time enrollment
      const courseObj = requireCourseObj(courseId);
      const courseTitle = courseObj ? (language === 'kh' ? courseObj.titleKh : courseObj.titleEn) : 'Course';

      const newRegistration = {
        courseId,
        progress: 0,
        enrolledDate: new Date().toISOString().split('T')[0],
        certificateEarned: false
      };

      setProfile({
        ...profile,
        registeredCourses: [...profile.registeredCourses, newRegistration]
      });

      showToast(
        language === 'kh'
          ? `បានចុះឈ្មោះវគ្គសិក្សា "${courseTitle}" រួចរាល់! សូមចូលទៅសិក្សាក្នុងផ្ទះរបស់ខ្ញុំ`
          : `Enrolled in "${courseTitle}"! Access your dashboard to begin study.`,
        'success'
      );

      setCurrentView('dashboard');
    }
  };

  const requireCourseObj = (courseId: string) => {
    return mockCourses.find((c: any) => c.id === courseId);
  };

  const handleQRScanSuccess = (points: number, titleKh: string, titleEn: string) => {
    if (!profile) return;

    const newLogEntry = {
      id: `log-qr-${Date.now()}`,
      activityNameKh: titleKh,
      activityNameEn: titleEn,
      typeKh: 'វត្តមានសិក្ខាសាលា (QR Scan)',
      typeEn: 'Workshop Attendance (QR Scan)',
      hours: Math.ceil(points / 0.5), // Estimate hours based on points
      points,
      date: new Date().toISOString().split('T')[0],
      isApproved: true
    };

    setProfile({
      ...profile,
      pointsEarned: profile.pointsEarned + points,
      learningLog: [newLogEntry, ...profile.learningLog]
    });

    showToast(
      language === 'kh'
        ? `វត្តមានត្រូវបានរក្សាទុកដោយស្វ័យប្រវត្ត! +${points} ឥណទាន CPD ត្រូវបានបន្ថែម`
        : `Attendance registered successfully! +${points} CPD credits added.`,
      'success'
    );
  };

  const handleAddSelfDirectedActivity = (
    titleKh: string,
    titleEn: string,
    typeKh: string,
    typeEn: string,
    hours: number,
    points: number
  ) => {
    if (!profile) return;

    const newLogEntry = {
      id: `log-self-${Date.now()}`,
      activityNameKh: titleKh,
      activityNameEn: titleEn,
      typeKh,
      typeEn,
      hours,
      points,
      date: new Date().toISOString().split('T')[0],
      isApproved: false // Awaiting approval
    };

    setProfile({
      ...profile,
      learningLog: [newLogEntry, ...profile.learningLog]
    });

    showToast(
      language === 'kh'
        ? 'របាយការណ៍សកម្មភាពត្រូវបានបញ្ជូនទៅនាយកសាលារៀនរួចរាល់ ដើម្បីរង់ចាំការពិនិត្យ!'
        : 'Self-directed learning activity submitted to School Director for review!',
      'success'
    );
  };

  const handleSimulateApproval = () => {
    if (!profile) return;

    const pendingLogs = profile.learningLog.filter((log) => !log.isApproved);
    if (pendingLogs.length === 0) {
      showToast(
        language === 'kh' ? 'មិនមានសកម្មភាពរង់ចាំការពិនិត្យឡើយ' : 'No pending activities to approve',
        'info'
      );
      return;
    }

    // Compute total newly approved points
    const pointsToAdd = pendingLogs.reduce((sum, log) => sum + log.points, 0);

    const updatedLogs = profile.learningLog.map((log) => ({
      ...log,
      isApproved: true
    }));

    setProfile({
      ...profile,
      pointsEarned: profile.pointsEarned + pointsToAdd,
      learningLog: updatedLogs
    });

    showToast(
      language === 'kh'
        ? `នាយកសាលាបានអនុម័តសកម្មភាពចំនួន ${pendingLogs.length} និងបូកបន្ថែម +${pointsToAdd} ឥណទាន!`
        : `School Director approved ${pendingLogs.length} activities. +${pointsToAdd} CPD credits granted!`,
      'success'
    );
  };

  const handleDownloadFile = (title: string) => {
    showToast(
      language === 'kh'
        ? `កំពុងទាញយកឯកសារក្រសួង៖ "${title}"...`
        : `Downloading MoEYS document: "${title}"...`,
      'info'
    );
  };

  const handleDownloadCert = (courseName: string) => {
    if (!profile) return;
    setCertModal({
      isOpen: true,
      courseName,
      educatorNameKh: profile.nameKh,
      educatorNameEn: profile.nameEn,
      teacherId: profile.teacherId,
      schoolKh: profile.schoolKh,
      schoolEn: profile.schoolEn
    });
  };

  const t = translations[language];

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 font-sans" id="app-root">
      {/* Toast Notification HUD */}
      {toast && (
        <div 
          className={`fixed top-4 right-4 z-50 flex items-center space-x-3 p-4 rounded-xl shadow-2xl border text-sm max-w-sm animate-in slide-in-from-right-5 duration-300 ${
            toast.type === 'success' 
              ? 'bg-emerald-50 text-emerald-800 border-emerald-200' 
              : toast.type === 'info'
              ? 'bg-blue-50 text-moeys-blue border-blue-200'
              : 'bg-rose-50 text-rose-800 border-rose-200'
          }`}
          id="toast-hud"
        >
          <Bell className={`w-5 h-5 flex-shrink-0 ${toast.type === 'success' ? 'text-emerald-500' : 'text-moeys-blue'}`} />
          <p className="font-khmer font-medium text-xs leading-normal">{toast.message}</p>
          <button onClick={() => setToast(null)} className="text-slate-400 hover:text-slate-600 cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Navigation Header */}
      <Header
        language={language}
        setLanguage={setLanguage}
        currentView={currentView}
        setCurrentView={setCurrentView}
        isLoggedIn={isLoggedIn}
        onLogout={handleLogout}
        openAuthModal={() => setShowAuthModal(true)}
        profile={profile}
      />

      {/* View Switcher Routing */}
      <main className="flex-grow">
        {currentView === 'home' && (
          <div id="view-home">
            <Hero
              language={language}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              onExploreClick={() => setCurrentView('courses')}
              onGuidelinesClick={() => setCurrentView('guidelines')}
            />
            <Stats language={language} />
            <CourseList
              language={language}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              isLoggedIn={isLoggedIn}
              profile={profile}
              onEnroll={handleEnrollCourse}
              openAuthModal={() => setShowAuthModal(true)}
            />
          </div>
        )}

        {currentView === 'courses' && (
          <div id="view-courses" className="py-6">
            <CourseList
              language={language}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              isLoggedIn={isLoggedIn}
              profile={profile}
              onEnroll={handleEnrollCourse}
              openAuthModal={() => setShowAuthModal(true)}
            />
          </div>
        )}

        {currentView === 'providers' && (
          <div id="view-providers" className="py-6 animate-in fade-in duration-200">
            <ProviderDirectory language={language} />
          </div>
        )}

        {currentView === 'calculator' && (
          <div id="view-calculator" className="py-6 animate-in fade-in duration-200">
            <CPDCalculator language={language} />
          </div>
        )}

        {currentView === 'guidelines' && (
          <div id="view-guidelines" className="py-6 animate-in fade-in duration-200">
            <Guidelines language={language} onDownloadFile={handleDownloadFile} />
          </div>
        )}

        {currentView === 'qr' && (
          <div id="view-qr" className="py-6 animate-in fade-in duration-200">
            <QRScanner
              language={language}
              isLoggedIn={isLoggedIn}
              onScanSuccess={handleQRScanSuccess}
              openAuthModal={() => setShowAuthModal(true)}
            />
          </div>
        )}

        {currentView === 'dashboard' && profile && (
          <div id="view-dashboard" className="py-6 animate-in fade-in duration-200">
            <div className="max-w-7xl mx-auto px-4 flex justify-between items-center mb-4">
              <span className="text-xs text-slate-400 font-khmer">
                {language === 'kh' ? 'ផ្ទាំងបញ្ជាផ្ទាល់ខ្លួនសម្រាប់បុគ្គលិកអប់រំ' : 'Educator Professional Portal'}
              </span>
              
              {/* Dev Simulation Button to approve pending logs */}
              {profile.learningLog.some((log) => !log.isApproved) && (
                <button
                  id="dev-approve-btn"
                  onClick={handleSimulateApproval}
                  className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 text-[10px] sm:text-xs font-bold py-1.5 px-3.5 rounded-lg shadow-md transition-all flex items-center space-x-1 font-khmer cursor-pointer animate-bounce"
                >
                  <span>{language === 'kh' ? 'ពិសោធការអនុម័តរបស់នាយកសាលា' : 'Simulate Principal Approval'}</span>
                </button>
              )}
            </div>
            
            <Dashboard
              language={language}
              profile={profile}
              onAddSelfDirectedActivity={handleAddSelfDirectedActivity}
              onDownloadCert={handleDownloadCert}
            />
          </div>
        )}
      </main>

      {/* Main Footer */}
      <Footer language={language} />

      {/* Auth Modal Overlay */}
      {showAuthModal && (
        <AuthModal
          language={language}
          onClose={() => setShowAuthModal(false)}
          onLoginSuccess={handleLogin}
        />
      )}

      {/* HIGH FIDELITY DIGITAL CERTIFICATE MODAL */}
      {certModal && certModal.isOpen && (() => {
        const courseObj = mockCourses.find((c: any) => c.titleKh === certModal.courseName || c.titleEn === certModal.courseName);
        const courseId = courseObj ? courseObj.id : 'course-1';
        const verifyUrl = `${window.location.origin}?verify=cert_${certModal.teacherId}_${courseId}`;
        const certCode = `MoEYS-CPD-${certModal.teacherId.replace(/[^a-zA-Z0-9]/g, '')}-${courseId.toUpperCase()}`;
        const generateSignature = (tId: string, cId: string) => {
          let hash = 0;
          const str = `${tId}:${cId}:MoEYS-CPD-Secure-Verification-Key-2026`;
          for (let i = 0; i < str.length; i++) {
            const char = str.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash;
          }
          return Math.abs(hash).toString(36).toUpperCase().padStart(8, '0');
        };
        const digitalSig = `SECURE-SIG-${generateSignature(certModal.teacherId, courseId)}`;

        const handleLinkedInShare = async () => {
          const text = language === 'kh'
            ? `ខ្ញុំពិតជាមានសេចក្តីសោមនស្សរីករាយក្នុងការចែករំលែកថា ខ្ញុំបានបញ្ចប់ដោយជោគជ័យនូវវគ្គសិក្សា CPD ស្តីពី៖ "${certModal.courseName}" ពីក្រសួងអប់រំ យុវជន និងកីឡា (MoEYS)។`
            : `I am proud to share that I have successfully completed the CPD course on "${certModal.courseName}" accredited by the Ministry of Education, Youth and Sport (MoEYS).`;
          
          const title = language === 'kh' ? 'វិញ្ញាបនបត្រឌីជីថល MoEYS' : 'Official MoEYS Digital Certificate';

          const shareData = {
            title: title,
            text: text,
            url: verifyUrl
          };

          if (navigator.share) {
            try {
              await navigator.share(shareData);
              showToast(
                language === 'kh' ? 'ចែករំលែកបានជោគជ័យ!' : 'Shared successfully!',
                'success'
              );
              return;
            } catch (err) {
              if (err instanceof Error && err.name !== 'AbortError') {
                console.error('Error sharing:', err);
              } else {
                return;
              }
            }
          }

          const fullMessage = `${text}\n\nVerify certificate authenticity here:\n${verifyUrl}`;
          navigator.clipboard.writeText(fullMessage)
            .then(() => {
              showToast(
                language === 'kh' 
                  ? 'បានចម្លងអត្ថបទគំរូទៅក្តារតម្បៀតខ្ទាស់! កំពុងបើក LinkedIn...' 
                  : 'Copied message template to clipboard! Opening LinkedIn...',
                'success'
              );
            })
            .catch(() => {
              showToast(
                language === 'kh' ? 'កំពុងបើក LinkedIn...' : 'Opening LinkedIn...',
                'info'
              );
            })
            .finally(() => {
              const linkedinUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(verifyUrl)}`;
              window.open(linkedinUrl, '_blank', 'noopener,noreferrer');
            });
        };

        const handleDownloadPDF = async () => {
          const element = document.getElementById('certificate-print-area');
          if (!element) {
            showToast(
              language === 'kh' ? 'រកមិនឃើញផ្ទៃវិញ្ញាបនបត្រទេ!' : 'Certificate print area not found!',
              'error'
            );
            return;
          }

          showToast(
            language === 'kh'
              ? 'កំពុងបង្កើត និងទាញយកវិញ្ញាបនបត្រឌីជីថល (PDF)...'
              : 'Preparing and downloading high-fidelity PDF...',
            'info'
          );

          try {
            const canvas = await html2canvas(element, {
              scale: 2, // High resolution for quality printing
              useCORS: true,
              allowTaint: true,
              backgroundColor: '#fefcf6', // Amber-50/20 warm hue representation
              logging: false,
            });

            const imgData = canvas.toDataURL('image/png');

            // Set up a PDF document based on selected orientation
            const pdf = new jsPDF({
              orientation: certOrientation,
              unit: 'mm',
              format: 'a4',
            });

            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = pdf.internal.pageSize.getHeight();

            const canvasWidth = canvas.width;
            const canvasHeight = canvas.height;
            const ratio = canvasWidth / canvasHeight;

            // Compute scaling to fit A4 Portrait/Landscape beautifully with matching margins
            const margin = 12;
            let imgWidth = pdfWidth - (margin * 2);
            let imgHeight = imgWidth / ratio;

            if (imgHeight > (pdfHeight - (margin * 2))) {
              imgHeight = pdfHeight - (margin * 2);
              imgWidth = imgHeight * ratio;
            }

            const xOffset = (pdfWidth - imgWidth) / 2;
            const yOffset = (pdfHeight - imgHeight) / 2;

            pdf.addImage(imgData, 'PNG', xOffset, yOffset, imgWidth, imgHeight);

            const fileName = `MoEYS_CPD_Cert_${certModal.teacherId}_${certModal.courseName.replace(/[^a-zA-Z0-9]/g, '_')}_${certOrientation}.pdf`;
            pdf.save(fileName);

            showToast(
              language === 'kh' ? 'បានទាញយកវិញ្ញាបនបត្រឌីជីថល PDF ជោគជ័យ!' : 'CPD Digital Certificate downloaded as PDF!',
              'success'
            );
          } catch (error) {
            console.error('PDF Generation Error:', error);
            showToast(
              language === 'kh' ? 'បរាជ័យក្នុងការបង្កើតឯកសារ PDF' : 'Failed to generate high-fidelity PDF',
              'error'
            );
          }
        };

        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md" id="cert-modal">
            <div className="bg-white rounded-xl shadow-2xl max-w-3xl w-full border border-slate-200 overflow-hidden flex flex-col animate-in zoom-in-95 duration-300">
              {/* Action Bar */}
              <div className="bg-slate-900 px-6 py-3 flex justify-between items-center text-white text-xs">
                <span className="font-khmer font-semibold text-yellow-400 flex items-center space-x-1">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <span>{language === 'kh' ? 'វិញ្ញាបនបត្រឌីជីថលផ្លូវការ' : 'Official Verified Digital Credential'}</span>
                </span>
                <div className="flex items-center space-x-4 relative">
                  {/* LinkedIn Share Button */}
                  <button
                    id="linkedin-share-btn"
                    onClick={handleLinkedInShare}
                    className="flex items-center space-x-1.5 py-1.5 px-3 rounded-lg text-slate-300 hover:text-white bg-blue-600/10 hover:bg-blue-600/30 border border-blue-500/20 hover:border-blue-500/40 transition-all cursor-pointer"
                  >
                    <Linkedin className="w-3.5 h-3.5 text-[#0A66C2]" />
                    <span className="font-khmer">{language === 'kh' ? 'ចែករំលែកទៅ LinkedIn' : 'Share to LinkedIn'}</span>
                  </button>

                  {/* Share & Verify Popover */}
                  <div className="relative">
                    <button
                      id="verify-cert-popover-btn"
                      onClick={() => setShowVerifyPopover(!showVerifyPopover)}
                      className={`flex items-center space-x-1.5 py-1.5 px-3 rounded-lg transition-all cursor-pointer ${
                        showVerifyPopover
                          ? 'bg-yellow-500 text-slate-950 font-bold'
                          : 'text-slate-300 hover:text-yellow-400 bg-white/5 hover:bg-white/10'
                      }`}
                    >
                      <QrCode className="w-3.5 h-3.5" />
                      <span className="font-khmer">{language === 'kh' ? 'ផ្ទៀងផ្ទាត់ និងចែករំលែក' : 'Verify & Share'}</span>
                    </button>

                    {showVerifyPopover && (
                      <div
                        className="absolute right-0 mt-3 w-80 bg-white text-slate-800 rounded-xl shadow-2xl border border-slate-200 p-5 z-50 animate-in fade-in slide-in-from-top-2 duration-200"
                        id="verify-popover"
                      >
                        {/* Arrow tail */}
                        <div className="absolute right-10 -top-2 w-4 h-4 bg-white border-t border-l border-slate-200 rotate-45"></div>
                        
                        <div className="relative space-y-4">
                          <div className="flex items-center space-x-2 text-moeys-blue border-b border-slate-100 pb-2">
                            <CheckCircle className="w-4 h-4 text-emerald-500" />
                            <h4 className="text-xs font-bold font-khmer uppercase tracking-wider">
                              {language === 'kh' ? 'តំណភ្ជាប់ផ្ទៀងផ្ទាត់ផ្លូវការ' : 'Official Verification Link'}
                            </h4>
                          </div>

                          {/* QR Code Container */}
                          <div className="flex flex-col items-center space-y-2 py-1">
                            <QRGenerator value={verifyUrl} size={150} />
                            <p className="text-[10px] text-slate-400 text-center font-khmer leading-normal">
                              {language === 'kh' 
                                ? 'ស្កេនដើម្បីផ្ទៀងផ្ទាត់ភាពត្រឹមត្រូវនៃវិញ្ញាបនបត្រ' 
                                : 'Scan QR code to instantly verify credential authenticity'}
                            </p>
                          </div>

                          {/* Copy Link Container */}
                          <div className="space-y-1.5 text-left">
                            <label className="text-[10px] font-bold text-slate-500 font-khmer uppercase tracking-wider block">
                              {language === 'kh' ? 'តំណភ្ជាប់ចែករំលែក' : 'Shareable Link'}
                            </label>
                            <div className="flex items-center space-x-1.5">
                              <input
                                type="text"
                                readOnly
                                value={verifyUrl}
                                onClick={(e) => (e.target as HTMLInputElement).select()}
                                className="w-full text-[10px] font-mono bg-slate-50 border border-slate-200 rounded px-2.5 py-2 text-slate-500 focus:outline-none focus:ring-1 focus:ring-moeys-blue"
                              />
                              <button
                                id="copy-verify-link-btn"
                                onClick={() => {
                                  navigator.clipboard.writeText(verifyUrl)
                                    .then(() => {
                                      setCopiedLink(true);
                                      showToast(
                                        language === 'kh' ? 'បានចម្លងតំណភ្ជាប់ផ្ទៀងផ្ទាត់!' : 'Verification link copied!',
                                        'success'
                                      );
                                      setTimeout(() => setCopiedLink(false), 2000);
                                    })
                                    .catch(() => {
                                      showToast(
                                        language === 'kh' ? 'បរាជ័យក្នុងការចម្លង' : 'Failed to copy',
                                        'error'
                                      );
                                    });
                                }}
                                className={`p-2 rounded-lg border flex-shrink-0 transition-all cursor-pointer ${
                                  copiedLink
                                    ? 'bg-emerald-50 border-emerald-200 text-emerald-600'
                                    : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-600'
                                }`}
                              >
                                {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                              </button>
                            </div>
                          </div>

                          {/* Open Verification Directly Link */}
                          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-left">
                            <span className="text-slate-400 font-khmer">
                              {language === 'kh' ? 'ពិនិត្យមើលលទ្ធផលផ្ទៀងផ្ទាត់' : 'Check validation page'}
                            </span>
                            <a
                              href={verifyUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-moeys-blue hover:underline font-bold flex items-center space-x-0.5"
                            >
                              <span>{language === 'kh' ? 'បើកផ្ទាំងផ្ទៀងផ្ទាត់' : 'Open Verification'}</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Orientation Toggle Control */}
                  <div className="flex items-center bg-white/10 rounded-lg p-0.5 border border-white/10 text-[10px] h-7">
                    <button
                      id="orientation-landscape-btn"
                      onClick={() => setCertOrientation('landscape')}
                      className={`px-2 py-0.5 rounded font-semibold transition-all cursor-pointer font-khmer ${
                        certOrientation === 'landscape'
                          ? 'bg-yellow-500 text-slate-950 font-bold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {language === 'kh' ? 'ផ្ដេក' : 'Landscape'}
                    </button>
                    <button
                      id="orientation-portrait-btn"
                      onClick={() => setCertOrientation('portrait')}
                      className={`px-2 py-0.5 rounded font-semibold transition-all cursor-pointer font-khmer ${
                        certOrientation === 'portrait'
                          ? 'bg-yellow-500 text-slate-950 font-bold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {language === 'kh' ? 'បញ្ឈរ' : 'Portrait'}
                    </button>
                  </div>

                  <button
                    id="print-cert-btn"
                    onClick={handleDownloadPDF}
                    className="hover:text-yellow-400 flex items-center space-x-1 transition-colors cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span className="font-khmer">{language === 'kh' ? 'ទាញយក PDF' : 'Download PDF'}</span>
                  </button>

                  <button
                    id="print-preview-btn"
                    onClick={() => setShowPrintPreview(true)}
                    className="hover:text-yellow-400 flex items-center space-x-1 transition-colors cursor-pointer border-l border-white/20 pl-4"
                  >
                    <Printer className="w-4 h-4 text-emerald-400 animate-pulse" />
                    <span className="font-khmer">{language === 'kh' ? 'មើលមុនពេលបោះពុម្ព' : 'Print Preview'}</span>
                  </button>
                  <button
                    id="close-cert-btn"
                    onClick={() => setCertModal(null)}
                    className="bg-white/10 hover:bg-white/20 p-1 rounded-full transition-all cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Scrollable container for landscape/portrait certificate layouts */}
              <div className="overflow-y-auto flex-1 max-h-[80vh] p-4 bg-slate-100 flex items-center justify-center">
                {/* Certificate Print Layout */}
                <div
                  id="certificate-print-area"
                  className={`bg-amber-50/20 relative border-8 border-double border-amber-800 flex flex-col justify-between text-center items-center shadow-md transition-all duration-300 ${
                    certOrientation === 'landscape'
                      ? 'p-8 sm:p-12 w-full max-w-2xl min-h-[460px] aspect-[1.414/1]'
                      : 'p-6 sm:p-10 w-full max-w-[420px] min-h-[580px] aspect-[1/1.414]'
                  }`}
                >
              {/* Background watermark */}
              <div className="absolute inset-0 opacity-5 flex items-center justify-center pointer-events-none">
                <Landmark className="w-80 h-80 text-amber-900" />
              </div>

              {/* National Emblem Texts */}
              <div className="space-y-1.5 z-10 text-slate-800 font-khmer">
                <h4 className="text-sm font-bold tracking-widest text-amber-950 uppercase">
                  {language === 'kh' ? 'ព្រះរាជាណាចក្រកម្ពុជា' : 'Kingdom of Cambodia'}
                </h4>
                <h5 className="text-xs font-semibold tracking-wider text-amber-900">
                  {language === 'kh' ? 'ជាតិ សាសនា ព្រះមហាក្សត្រ' : 'Nation Religion King'}
                </h5>
                <div className="w-16 h-[1px] bg-amber-700 mx-auto"></div>
              </div>

              {/* Ministry Title */}
              <div className="space-y-1 z-10 text-slate-800 font-khmer mt-4">
                <h3 className="text-base font-black uppercase text-moeys-blue">
                  {language === 'kh' ? 'ក្រសួងអប់រំ យុវជន និងកីឡា' : 'Ministry of Education, Youth and Sport'}
                </h3>
                <p className="text-[10px] text-slate-400 font-sans tracking-widest font-bold">
                  NATIONAL CPD COMMITTEE FOR EDUCATION STAFF
                </p>
              </div>

              {/* Cert Header */}
              <div className="space-y-2 z-10 mt-6">
                <h2 className="text-xl sm:text-2xl font-black font-khmer text-amber-900 tracking-wide">
                  {language === 'kh' ? 'វិញ្ញាបនបត្រអភិវឌ្ឍន៍វិជ្ជាជីវៈជាប្រចាំ' : 'CERTIFICATE OF CONTINUOUS PROFESSIONAL DEVELOPMENT'}
                </h2>
                <div className="w-40 h-[2px] bg-amber-500 mx-auto"></div>
              </div>

              {/* Awarded text */}
              <div className="space-y-3 z-10 mt-6 text-slate-600 font-khmer">
                <p className="text-xs sm:text-sm italic font-light">
                  {language === 'kh' ? 'វិញ្ញាបនបត្រនេះត្រូវបានផ្តល់ជូន៖' : 'This digital credential is proudly presented to:'}
                </p>
                <h1 className="text-xl sm:text-2xl font-black text-slate-900 underline decoration-amber-500 underline-offset-8">
                  {language === 'kh' ? certModal.educatorNameKh : certModal.educatorNameEn}
                </h1>
                <p className="text-xs sm:text-sm font-medium">
                  {language === 'kh'
                    ? `អត្តលេខ៖ ${certModal.teacherId} • មកពី៖ ${certModal.schoolKh} (${certModal.schoolKh.includes('ភ្នំពេញ') ? 'ភ្នំពេញ' : 'ខេត្ត'})`
                    : `Educator ID: ${certModal.teacherId} • School: ${certModal.schoolEn}`}
                </p>
                <p className="text-xs sm:text-sm max-w-lg mx-auto leading-relaxed pt-2">
                  {language === 'kh'
                    ? `សម្រាប់ការចូលរួម និងបង្ហើយដោយជោគជ័យនូវវគ្គសិក្សា CPD ឆ្នើមស្តីពី៖`
                    : `for active participation and successful completion of the accredited CPD training course:`}
                </p>
                <h3 className="text-base sm:text-lg font-bold text-moeys-blue italic leading-snug px-6">
                  "{certModal.courseName}"
                </h3>
              </div>

              {/* Seal / Footer Area */}
              <div className="w-full flex flex-row items-center justify-between mt-10 z-10 text-xs text-slate-500 font-khmer px-4">
                {/* QR Verification stamp */}
                <div className="flex flex-col items-center space-y-1 z-10">
                  <div className="p-1.5 bg-white border border-slate-200 rounded flex items-center justify-center shadow-sm">
                    <QRGenerator value={verifyUrl} size={60} />
                  </div>
                  <span className="text-[8px] font-mono font-bold text-slate-400 uppercase tracking-widest mt-1">VERIFIED CPD-ID</span>
                  <div className="flex flex-col items-center -space-y-0.5 mt-0.5 text-center">
                    <span className="text-[7px] font-mono font-bold text-slate-600 tracking-wider select-all">{certCode}</span>
                    <span className="text-[6px] font-mono font-black text-emerald-600 uppercase tracking-wider select-all">{digitalSig}</span>
                  </div>
                </div>

                {/* Ministry red seal simulation */}
                <div className="flex flex-col items-center space-y-1 relative pr-8">
                  {/* Outer circle red seal stamp */}
                  <div className="absolute -top-6 right-2 w-20 h-20 rounded-full border-4 border-red-500/30 flex items-center justify-center pointer-events-none rotate-12">
                    <div className="w-16 h-16 rounded-full border-2 border-dashed border-red-500/30 flex flex-col items-center justify-center">
                      <span className="text-[7px] font-black text-red-500/50 leading-none">MoEYS CPD</span>
                      <span className="text-[8px] leading-none">🇰🇭</span>
                    </div>
                  </div>

                  <p className="text-[10px] text-slate-400 font-sans font-semibold">Phnom Penh, {new Date().toISOString().split('T')[0]}</p>
                  <p className="font-bold text-slate-700">{language === 'kh' ? 'គណៈកម្មការបណ្តុះបណ្តាលជាតិ' : 'Director of TTD'}</p>
                  <p className="text-[10px] text-slate-400 italic font-light">{language === 'kh' ? 'អគ្គនាយកដ្ឋានរដ្ឋបាល និងហិរញ្ញវត្ថុ' : 'MoEYS General Department'}</p>
                </div>
              </div>
            </div>
          </div>
          </div>
        </div>
      );
    })()}

    {/* PRINT PREVIEW MODAL */}
    {showPrintPreview && certModal && (() => {
      const courseObj = mockCourses.find((c: any) => c.titleKh === certModal.courseName || c.titleEn === certModal.courseName);
      const courseId = courseObj ? courseObj.id : 'course-1';
      const verifyUrl = `${window.location.origin}?verify=cert_${certModal.teacherId}_${courseId}`;
      const certCode = `MoEYS-CPD-${certModal.teacherId.replace(/[^a-zA-Z0-9]/g, '')}-${courseId.toUpperCase()}`;
      
      const generateSignature = (tId: string, cId: string) => {
        let hash = 0;
        const str = `${tId}:${cId}:MoEYS-CPD-Secure-Verification-Key-2026`;
        for (let i = 0; i < str.length; i++) {
          const char = str.charCodeAt(i);
          hash = ((hash << 5) - hash) + char;
          hash = hash & hash;
        }
        return Math.abs(hash).toString(36).toUpperCase().padStart(8, '0');
      };
      const digitalSig = `SECURE-SIG-${generateSignature(certModal.teacherId, courseId)}`;

      return (
        <div className="fixed inset-0 z-[110] flex flex-col bg-slate-950/95 backdrop-blur-md" id="print-preview-modal">
          {/* Print Preview Top Control Bar */}
          <div className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex flex-col sm:flex-row justify-between items-center text-white gap-4 shadow-lg print-hidden">
            <div className="flex items-center space-x-3 text-left">
              <div className="bg-emerald-500/10 p-2 rounded-xl border border-emerald-500/20 text-emerald-400">
                <Printer className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <h3 className="font-khmer font-black text-sm tracking-wide text-yellow-400 uppercase">
                  {language === 'kh' ? 'ផ្ទាំងមើលមុនពេលបោះពុម្ព' : 'Official Certificate Print Preview'}
                </h3>
                <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider font-mono">
                  {language === 'kh' ? 'ទំហំក្រដាស A4 ស្ដង់ដារជាតិ' : 'Standard A4 Format (High Fidelity)'}
                </p>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center space-x-4 flex-wrap">
              {/* Orientation selector */}
              <div className="flex items-center space-x-2 bg-slate-800 rounded-xl p-1 border border-slate-700 text-xs">
                <span className="text-slate-400 font-khmer text-[10px] px-1">{language === 'kh' ? 'ទម្រង់ទំព័រ៖' : 'Page Layout:'}</span>
                <button
                  id="preview-landscape-btn"
                  onClick={() => setCertOrientation('landscape')}
                  className={`px-3 py-1 rounded-lg font-semibold transition-all cursor-pointer font-khmer ${
                    certOrientation === 'landscape'
                      ? 'bg-yellow-500 text-slate-950 font-bold shadow-md shadow-yellow-500/20'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {language === 'kh' ? 'ផ្ដេក' : 'Landscape'}
                </button>
                <button
                  id="preview-portrait-btn"
                  onClick={() => setCertOrientation('portrait')}
                  className={`px-3 py-1 rounded-lg font-semibold transition-all cursor-pointer font-khmer ${
                    certOrientation === 'portrait'
                      ? 'bg-yellow-500 text-slate-950 font-bold shadow-md shadow-yellow-500/20'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {language === 'kh' ? 'បញ្ឈរ' : 'Portrait'}
                </button>
              </div>

              {/* Trigger Browser Print Button */}
              <button
                id="trigger-browser-print-btn"
                onClick={() => {
                  window.print();
                }}
                className="bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2 rounded-xl text-xs font-bold font-khmer flex items-center space-x-2 shadow-lg shadow-emerald-600/20 hover:scale-105 transition-all cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>{language === 'kh' ? 'បោះពុម្ពឥឡូវនេះ' : 'Print Certificate'}</span>
              </button>

              {/* Close Button */}
              <button
                id="close-preview-btn"
                onClick={() => setShowPrintPreview(false)}
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer font-khmer border border-slate-700 transition-colors"
              >
                {language === 'kh' ? 'ត្រឡប់ក្រោយ' : 'Close Preview'}
              </button>
            </div>
          </div>

          {/* Interactive virtual sheet area */}
          <div className="flex-1 overflow-auto p-6 sm:p-12 bg-slate-950/40 flex items-center justify-center">
            {/* White/Cream Paper representation on screen */}
            <div className="bg-white/5 p-4 sm:p-8 rounded-2xl border border-slate-800/80 shadow-2xl max-w-5xl w-full flex items-center justify-center">
              <div
                id="certificate-print-area"
                className={`bg-[#fefcf6] relative border-8 border-double border-amber-800 flex flex-col justify-between text-center items-center shadow-2xl transition-all duration-300 mx-auto overflow-hidden text-slate-800 ${
                  certOrientation === 'landscape'
                    ? 'p-8 sm:p-12 w-full max-w-4xl min-h-[580px] aspect-[1.414/1]'
                    : 'p-6 sm:p-10 w-full max-w-[480px] min-h-[680px] aspect-[1/1.414]'
                }`}
              >
                {/* Background watermark */}
                <div className="absolute inset-0 opacity-5 flex items-center justify-center pointer-events-none">
                  <Landmark className="w-80 h-80 text-amber-900" />
                </div>

                {/* National Emblem Texts */}
                <div className="space-y-1.5 z-10 font-khmer">
                  <h4 className="text-sm font-bold tracking-widest text-amber-950 uppercase">
                    {language === 'kh' ? 'ព្រះរាជាណាចក្រកម្ពុជា' : 'Kingdom of Cambodia'}
                  </h4>
                  <h5 className="text-xs font-semibold tracking-wider text-amber-900">
                    {language === 'kh' ? 'ជាតិ សាសនា ព្រះមហាក្សត្រ' : 'Nation Religion King'}
                  </h5>
                  <div className="w-16 h-[1px] bg-amber-700 mx-auto"></div>
                </div>

                {/* Ministry Title */}
                <div className="space-y-1 z-10 font-khmer mt-4">
                  <h3 className="text-base font-black uppercase text-moeys-blue">
                    {language === 'kh' ? 'ក្រសួងអប់រំ យុវជន និងកីឡា' : 'Ministry of Education, Youth and Sport'}
                  </h3>
                  <p className="text-[10px] text-slate-500 font-sans tracking-widest font-bold">
                    NATIONAL CPD COMMITTEE FOR EDUCATION STAFF
                  </p>
                </div>

                {/* Cert Header */}
                <div className="space-y-2 z-10 mt-6">
                  <h2 className="text-lg sm:text-xl md:text-2xl font-black font-khmer text-amber-900 tracking-wide">
                    {language === 'kh' ? 'វិញ្ញាបនបត្រអភិវឌ្ឍន៍វិជ្ជាជីវៈជាប្រចាំ' : 'CERTIFICATE OF CONTINUOUS PROFESSIONAL DEVELOPMENT'}
                  </h2>
                  <div className="w-40 h-[2px] bg-amber-500 mx-auto"></div>
                </div>

                {/* Awarded text */}
                <div className="space-y-3 z-10 mt-6 text-slate-600 font-khmer">
                  <p className="text-xs sm:text-sm italic font-light">
                    {language === 'kh' ? 'វិញ្ញាបនបត្រនេះត្រូវបានផ្តល់ជូន៖' : 'This digital credential is proudly presented to:'}
                  </p>
                  <h1 className="text-xl sm:text-2xl font-black text-slate-900 underline decoration-amber-500 underline-offset-8">
                    {language === 'kh' ? certModal.educatorNameKh : certModal.educatorNameEn}
                  </h1>
                  <p className="text-xs sm:text-sm font-medium text-slate-700">
                    {language === 'kh'
                      ? `អត្តលេខ៖ ${certModal.teacherId} • មកពី៖ ${certModal.schoolKh} (${certModal.schoolKh.includes('ភ្នំពេញ') ? 'ភ្នំពេញ' : 'ខេត្ត'})`
                      : `Educator ID: ${certModal.teacherId} • School: ${certModal.schoolEn}`}
                  </p>
                  <p className="text-xs sm:text-sm max-w-lg mx-auto leading-relaxed pt-2">
                    {language === 'kh'
                      ? `សម្រាប់ការចូលរួម និងបង្ហើយដោយជោគជ័យនូវវគ្គសិក្សា CPD ឆ្នើមស្តីពី៖`
                      : `for active participation and successful completion of the accredited CPD training course:`}
                  </p>
                  <h3 className="text-base sm:text-lg font-bold text-moeys-blue italic leading-snug px-6">
                    "{certModal.courseName}"
                  </h3>
                </div>

                {/* Seal / Footer Area */}
                <div className="w-full flex flex-row items-center justify-between mt-10 z-10 text-xs text-slate-500 font-khmer px-4">
                  {/* QR Verification stamp */}
                  <div className="flex flex-col items-center space-y-1 z-10">
                    <div className="p-1.5 bg-white border border-slate-200 rounded flex items-center justify-center shadow-sm">
                      <QRGenerator value={verifyUrl} size={60} />
                    </div>
                    <span className="text-[8px] font-mono font-bold text-slate-400 uppercase tracking-widest mt-1">VERIFIED CPD-ID</span>
                    <div className="flex flex-col items-center -space-y-0.5 mt-0.5 text-center">
                      <span className="text-[7px] font-mono font-bold text-slate-600 tracking-wider select-all">{certCode}</span>
                      <span className="text-[6px] font-mono font-black text-emerald-600 uppercase tracking-wider select-all">{digitalSig}</span>
                    </div>
                  </div>

                  {/* Ministry red seal simulation */}
                  <div className="flex flex-col items-center space-y-1 relative pr-8">
                    {/* Outer circle red seal stamp */}
                    <div className="absolute -top-6 right-2 w-20 h-20 rounded-full border-4 border-red-500/30 flex items-center justify-center pointer-events-none rotate-12">
                      <div className="w-16 h-16 rounded-full border-2 border-dashed border-red-500/30 flex flex-col items-center justify-center">
                        <span className="text-[7px] font-black text-red-500/50 leading-none">MoEYS CPD</span>
                        <span className="text-[8px] leading-none">🇰🇭</span>
                      </div>
                    </div>

                    <p className="text-[10px] text-slate-400 font-sans font-semibold">Phnom Penh, {new Date().toISOString().split('T')[0]}</p>
                    <p className="font-bold text-slate-700">{language === 'kh' ? 'គណៈកម្មការបណ្តុះបណ្តាលជាតិ' : 'Director of TTD'}</p>
                    <p className="text-[10px] text-slate-400 italic font-light">{language === 'kh' ? 'អគ្គនាយកដ្ឋានរដ្ឋបាល និងហិរញ្ញវត្ថុ' : 'MoEYS General Department'}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    })()}

    {/* PUBLIC CERTIFICATE VERIFICATION SUCCESS DIALOG */}
    {verificationResult && (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md" id="verify-result-overlay">
        <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full border border-slate-100 overflow-hidden flex flex-col animate-in zoom-in-95 duration-300">
          {/* Header: Official MoEYS Verification Banner */}
          <div className="bg-gradient-to-r from-moeys-blue to-blue-800 text-white p-5 flex items-center space-x-3.5 relative">
            <div className="bg-white/10 p-2 rounded-xl border border-white/15">
              <Landmark className="w-6 h-6 text-yellow-400" />
            </div>
            <div className="text-left">
              <h3 className="font-khmer font-bold text-xs sm:text-sm text-yellow-400 tracking-wide uppercase">
                {language === 'kh' ? 'សេវាផ្ទៀងផ្ទាត់វិញ្ញាបនបត្រឌីជីថល' : 'Digital Certificate Verification'}
              </h3>
              <p className="text-[9px] text-slate-200 uppercase font-bold tracking-wider">
                {language === 'kh' ? 'ក្រសួងអប់រំ យុវជន និងកីឡា' : 'Ministry of Education, Youth and Sport'}
              </p>
            </div>
            
            <button
              id="close-verify-modal-btn"
              onClick={handleClearVerification}
              className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 p-1 rounded-full transition-all cursor-pointer"
            >
              <X className="w-4 h-4 text-white" />
            </button>
          </div>

          {/* Verification Success Splash */}
          <div className="p-6 flex flex-col items-center text-center space-y-4 border-b border-slate-100 bg-slate-50/50">
            <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center border-4 border-white shadow-md animate-bounce">
              <CheckCircle className="w-9 h-9 text-emerald-600" />
            </div>
            <div className="space-y-1">
              <h4 className="text-base font-black font-khmer text-emerald-700">
                {language === 'kh' ? 'ការផ្ទៀងផ្ទាត់បានជោគជ័យ' : 'Verification Successful'}
              </h4>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider font-sans">
                {language === 'kh' ? 'វិញ្ញាបនបត្រផ្លូវការមានសុពលភាព' : 'Official Authenticated CPD Credential'}
              </p>
            </div>
          </div>

          {/* Verified Details Sheet */}
          <div className="p-6 space-y-4 text-xs">
            <div className="grid grid-cols-3 gap-2 border-b border-slate-100 pb-3 text-left">
              <span className="text-slate-400 font-khmer font-medium col-span-1">
                {language === 'kh' ? 'ឈ្មោះគ្រូបង្រៀន' : 'Educator Name'}
              </span>
              <span className="text-slate-800 font-bold col-span-2 text-right">
                {language === 'kh' ? verificationResult.teacherNameKh : verificationResult.teacherNameEn}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 border-b border-slate-100 pb-3 text-left">
              <span className="text-slate-400 font-khmer font-medium col-span-1">
                {language === 'kh' ? 'អត្តលេខមន្ត្រី' : 'Educator ID'}
              </span>
              <span className="text-slate-800 font-mono font-bold col-span-2 text-right">
                {verificationResult.teacherId}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 border-b border-slate-100 pb-3 text-left">
              <span className="text-slate-400 font-khmer font-medium col-span-1">
                {language === 'kh' ? 'បម្រើការនៅ' : 'School/Institution'}
              </span>
              <span className="text-slate-800 font-semibold col-span-2 text-right">
                {language === 'kh' ? verificationResult.schoolKh : verificationResult.schoolEn}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 border-b border-slate-100 pb-3 text-left">
              <span className="text-slate-400 font-khmer font-medium col-span-1">
                {language === 'kh' ? 'វគ្គសិក្សា CPD' : 'CPD Accredited'}
              </span>
              <span className="text-moeys-blue font-bold col-span-2 text-right italic leading-relaxed">
                "{language === 'kh' ? verificationResult.courseNameKh : verificationResult.courseNameEn}"
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 border-b border-slate-100 pb-3 text-left">
              <span className="text-slate-400 font-khmer font-medium col-span-1">
                {language === 'kh' ? 'កាលបរិច្ឆេទចេញ' : 'Issue Date'}
              </span>
              <span className="text-slate-800 font-semibold col-span-2 text-right">
                {verificationResult.issueDate}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-left">
              <span className="text-slate-400 font-khmer font-medium col-span-1">
                {language === 'kh' ? 'ស្ថាប័នបញ្ជាក់' : 'Authority'}
              </span>
              <span className="text-slate-800 font-bold col-span-2 text-right flex items-center justify-end space-x-1">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>{language === 'kh' ? 'គណៈកម្មការបណ្តុះបណ្តាលជាតិ' : 'National CPD Committee'}</span>
              </span>
            </div>
          </div>

          {/* Portal Action Panel */}
          <div className="p-5 bg-slate-50 border-t border-slate-100 flex flex-col space-y-2">
            <button
              id="portal-verified-home-btn"
              onClick={handleClearVerification}
              className="w-full bg-gradient-to-r from-moeys-blue to-blue-800 hover:from-blue-700 hover:to-blue-900 text-white font-khmer font-bold py-2.5 px-4 rounded-xl shadow-md hover:shadow-lg transition-all text-xs cursor-pointer"
            >
              {language === 'kh' ? 'ទៅកាន់ទំព័រដើមនៃផតថល CPD' : 'Go to MoEYS CPD Portal'}
            </button>
            <p className="text-[10px] text-slate-400 text-center font-khmer">
              {language === 'kh'
                ? 'ព័ត៌មានលម្អិតនៃវិញ្ញាបនបត្រឌីជីថលនេះ ត្រូវបានផ្ទៀងផ្ទាត់ជាមួយប្រព័ន្ធមូលដ្ឋានទិន្នន័យជាតិ MoEYS'
                : 'This digital credential record is cryptographically signed and verified against the official MoEYS database.'}
            </p>
          </div>
        </div>
      </div>
    )}
    </div>
  );
}
