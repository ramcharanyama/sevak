import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useApp } from '../context/AppContext';

export default function SplashScreen() {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const { changeLanguage } = useApp();
  const [selectedLang, setSelectedLang] = useState(i18n.language || 'en');
  const [logoVisible, setLogoVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setLogoVisible(true), 200);
  }, []);

  const langs = [
    { code: 'te', label: 'తెలుగు' },
    { code: 'hi', label: 'हिन्दी' },
    { code: 'en', label: 'English' },
  ];

  const handleContinue = () => {
    i18n.changeLanguage(selectedLang);
    changeLanguage(selectedLang);
    navigate('/login');
  };

  return (
    <div className="screen items-center justify-between py-16 px-6 bg-white">
      {/* Logo Area */}
      <div
        className={`flex flex-col items-center gap-5 mt-16 transition-all duration-700 ${
          logoVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        {/* Circular Logo */}
        <div className="w-28 h-28 rounded-3xl bg-primary flex items-center justify-center shadow-card-lg">
          <span className="text-5xl">🏡</span>
        </div>
        <div className="text-center">
          <h1 className="text-5xl font-black text-primary tracking-tight">Sevak</h1>
          <p className="text-gray-500 text-base font-medium mt-2">
            {t('tagline')}
          </p>
        </div>

        {/* Decorative dots */}
        <div className="flex gap-2 mt-4">
          <div className="w-2 h-2 rounded-full bg-accent" />
          <div className="w-2 h-2 rounded-full bg-primary" />
          <div className="w-2 h-2 rounded-full bg-accent" />
        </div>
      </div>

      {/* Language Selector */}
      <div
        className={`w-full transition-all duration-700 delay-300 ${
          logoVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <p className="text-center text-gray-500 text-sm font-medium mb-4">
          {t('select_language')}
        </p>
        <div className="flex gap-3 justify-center">
          {langs.map(lang => (
            <button
              key={lang.code}
              onClick={() => setSelectedLang(lang.code)}
              className={`px-5 py-2.5 rounded-full font-semibold text-sm transition-all duration-200 active:scale-95 ${
                selectedLang === lang.code
                  ? 'bg-primary text-white shadow-md scale-105'
                  : 'bg-card text-gray-600 border border-gray-100'
              }`}
            >
              {lang.label}
            </button>
          ))}
        </div>

        <button
          onClick={handleContinue}
          className="btn-primary w-full mt-8"
        >
          {t('continue')} →
        </button>
      </div>
    </div>
  );
}
