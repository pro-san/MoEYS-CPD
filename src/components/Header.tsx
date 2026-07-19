import { useState } from 'react';
import { BookOpen, User, Globe, Menu, X, Calculator, QrCode, LogOut, FileText, Building2, LayoutDashboard, ShieldAlert } from 'lucide-react';
import { translations } from '../data';
import { Language, TeacherProfile } from '../types';

interface HeaderProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  currentView: string;
  setCurrentView: (view: string) => void;
  isLoggedIn: boolean;
  onLogout: () => void;
  openAuthModal: () => void;
  profile: TeacherProfile | null;
}

export default function Header({
  language,
  setLanguage,
  currentView,
  setCurrentView,
  isLoggedIn,
  onLogout,
  openAuthModal,
  profile
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = translations[language];

  const navItems = [
    { id: 'home', label: t.home, icon: BookOpen },
    { id: 'courses', label: t.courses, icon: BookOpen },
    { id: 'providers', label: t.providers, icon: Building2 },
    { id: 'calculator', label: t.calculator, icon: Calculator },
    { id: 'guidelines', label: t.guidelines, icon: FileText },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm" id="main-header">
      {/* Top bar with logo and ministry info */}
      <div className="bg-moeys-blue text-white px-4 py-2 sm:py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setCurrentView('home')}>
            {/* MoEYS Cambodia style Seal Representation */}
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full flex items-center justify-center border border-yellow-400 p-0.5 shadow">
              <div className="w-full h-full rounded-full bg-moeys-blue flex flex-col items-center justify-center overflow-hidden border border-amber-500 relative">
                <span className="text-[7px] font-bold text-yellow-400 text-center leading-none tracking-tight">MoEYS</span>
                <span className="text-[12px] leading-none">🇰🇭</span>
                <span className="text-[6px] font-bold text-white text-center leading-none mt-0.5">CPD</span>
              </div>
            </div>
            <div>
              <h1 className="text-sm sm:text-base font-bold font-khmer tracking-wide leading-tight text-yellow-300">
                {t.moeysName}
              </h1>
              <p className="text-[10px] sm:text-xs text-slate-100 font-sans tracking-wider font-light opacity-90 hidden sm:block">
                MINISTRY OF EDUCATION, YOUTH AND SPORT
              </p>
              <p className="text-[10px] text-slate-200 font-khmer leading-none block sm:hidden">
                {t.brandShort}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {/* Language Switcher */}
            <div className="flex items-center space-x-1 bg-moeys-blue-hover rounded-lg p-1 border border-slate-600/40">
              <button
                id="lang-kh"
                onClick={() => setLanguage('kh')}
                className={`flex items-center space-x-1 px-2 py-1 rounded text-xs transition-colors font-khmer ${
                  language === 'kh'
                    ? 'bg-yellow-500 text-slate-900 font-semibold'
                    : 'text-slate-200 hover:text-white'
                }`}
              >
                <span>🇰🇭</span>
                <span className="hidden md:inline">ខ្មែរ</span>
              </button>
              <button
                id="lang-en"
                onClick={() => setLanguage('en')}
                className={`flex items-center space-x-1 px-2 py-1 rounded text-xs transition-colors font-sans ${
                  language === 'en'
                    ? 'bg-yellow-500 text-slate-900 font-semibold'
                    : 'text-slate-200 hover:text-white'
                }`}
              >
                <span>🇬🇧</span>
                <span className="hidden md:inline">EN</span>
              </button>
            </div>

            {/* User Profile Info / Login */}
            <div className="hidden md:flex items-center space-x-3">
              {isLoggedIn && profile ? (
                <div className="flex items-center space-x-3">
                  <div 
                    onClick={() => setCurrentView('dashboard')}
                    className="flex items-center space-x-2 bg-moeys-blue-hover py-1.5 px-3 rounded-lg border border-slate-600/40 cursor-pointer hover:border-yellow-400 transition-colors"
                  >
                    <div className="w-7 h-7 rounded-full bg-yellow-500 text-slate-900 flex items-center justify-center font-bold text-xs">
                      {language === 'kh' ? profile.nameKh.charAt(0) : profile.nameEn.charAt(0)}
                    </div>
                    <div className="text-left text-xs">
                      <p className="font-semibold text-yellow-300 leading-tight">
                        {language === 'kh' ? profile.nameKh : profile.nameEn}
                      </p>
                      <p className="text-[10px] text-slate-300 leading-none mt-0.5 font-mono">
                        {profile.teacherId}
                      </p>
                    </div>
                  </div>
                  <button
                    id="logout-btn"
                    onClick={onLogout}
                    className="p-2 text-slate-300 hover:text-red-400 hover:bg-slate-800 rounded-lg transition-colors"
                    title={t.logout}
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <button
                  id="header-login-btn"
                  onClick={openAuthModal}
                  className="bg-yellow-500 hover:bg-yellow-600 text-slate-900 font-semibold text-xs py-1.5 px-4 rounded-lg shadow transition-colors flex items-center space-x-1.5 font-khmer"
                >
                  <User className="w-3.5 h-3.5" />
                  <span>{t.login}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Primary navigation bar */}
      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
        <div className="hidden md:flex items-center space-x-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => setCurrentView(item.id)}
                className={`flex items-center space-x-1.5 px-4 py-2 rounded-lg text-sm transition-all font-khmer ${
                  isActive
                    ? 'text-moeys-blue bg-blue-50 font-semibold border-b-2 border-moeys-blue rounded-b-none'
                    : 'text-slate-600 hover:text-moeys-blue hover:bg-slate-50'
                }`}
              >
                <span>{item.label}</span>
              </button>
            );
          })}
          {isLoggedIn && (
            <button
              id="nav-dashboard"
              onClick={() => setCurrentView('dashboard')}
              className={`flex items-center space-x-1.5 px-4 py-2 rounded-lg text-sm transition-all font-khmer ${
                currentView === 'dashboard'
                  ? 'text-moeys-blue bg-blue-50 font-semibold border-b-2 border-moeys-blue rounded-b-none'
                  : 'text-slate-600 hover:text-moeys-blue hover:bg-slate-50'
              }`}
            >
              <LayoutDashboard className="w-4 h-4 text-moeys-blue" />
              <span>{t.dashboard}</span>
            </button>
          )}
        </div>

        {/* Quick actions for mobile / Right actions */}
        <div className="flex items-center justify-between w-full md:w-auto space-x-3">
          <button
            id="nav-qr"
            onClick={() => setCurrentView('qr')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
              currentView === 'qr'
                ? 'bg-moeys-blue text-white border-moeys-blue shadow'
                : 'bg-white border-slate-200 text-slate-700 hover:border-moeys-blue hover:text-moeys-blue'
            }`}
          >
            <QrCode className="w-4 h-4" />
            <span className="font-khmer">{language === 'kh' ? 'ស្កេនវត្តមាន' : 'Attendance QR'}</span>
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-600 hover:text-moeys-blue hover:bg-slate-100 rounded-lg"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white shadow-lg animate-in slide-in-from-top-4 duration-200" id="mobile-menu">
          <div className="px-4 py-3 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`mobile-nav-${item.id}`}
                onClick={() => {
                  setCurrentView(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium block font-khmer ${
                  currentView === item.id
                    ? 'text-moeys-blue bg-blue-50 font-semibold'
                    : 'text-slate-600 hover:text-moeys-blue hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
            {isLoggedIn && (
              <button
                id="mobile-nav-dashboard"
                onClick={() => {
                  setCurrentView('dashboard');
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium block font-khmer ${
                  currentView === 'dashboard'
                    ? 'text-moeys-blue bg-blue-50 font-semibold'
                    : 'text-slate-600 hover:text-moeys-blue hover:bg-slate-50'
                }`}
              >
                {t.dashboard}
              </button>
            )}

            {/* Mobile login / logout indicator */}
            <div className="pt-4 pb-2 border-t border-slate-100">
              {isLoggedIn && profile ? (
                <div className="space-y-2">
                  <div className="px-3 py-2 bg-slate-50 rounded-lg flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full bg-yellow-500 text-slate-900 flex items-center justify-center font-bold text-xs">
                      {language === 'kh' ? profile.nameKh.charAt(0) : profile.nameEn.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">
                        {language === 'kh' ? profile.nameKh : profile.nameEn}
                      </p>
                      <p className="text-xs text-slate-500 font-mono">{profile.teacherId}</p>
                    </div>
                  </div>
                  <button
                    id="mobile-logout-btn"
                    onClick={() => {
                      onLogout();
                      setMobileMenuOpen(false);
                    }}
                    className="w-full flex items-center justify-center space-x-2 bg-rose-50 text-rose-600 hover:bg-rose-100 py-2 rounded-lg text-sm font-semibold transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    <span className="font-khmer">{t.logout}</span>
                  </button>
                </div>
              ) : (
                <button
                  id="mobile-login-btn"
                  onClick={() => {
                    openAuthModal();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full bg-yellow-500 hover:bg-yellow-600 text-slate-900 py-2 rounded-lg text-sm font-bold shadow transition-colors flex items-center justify-center space-x-2 font-khmer"
                >
                  <User className="w-4 h-4" />
                  <span>{t.login}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
