import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronRight, Globe, Bell, HelpCircle, LogOut, MapPin, Phone, Camera } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ProfileScreen() {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const { user, changeLanguage } = useApp();
  const [showLangPicker, setShowLangPicker] = useState(false);
  const [localLang, setLocalLang] = useState(i18n.language);

  const langs = [
    { code: 'en', label: 'English',  native: 'English' },
    { code: 'hi', label: 'Hindi',    native: 'हिन्दी' },
    { code: 'te', label: 'Telugu',   native: 'తెలుగు' },
  ];

  const handleLangChange = (code) => {
    setLocalLang(code);
    i18n.changeLanguage(code);
    changeLanguage(code);
    setShowLangPicker(false);
  };

  const settings = [
    {
      icon: Globe, label: t('language_pref'),
      value: langs.find(l => l.code === localLang)?.native || 'English',
      onClick: () => setShowLangPicker(!showLangPicker),
      isLang: true,
    },
    { icon: Bell,        label: t('notifications'), value: 'Enabled',  onClick: () => {} },
    { icon: HelpCircle,  label: t('help_support'),  value: '',          onClick: () => {} },
    { icon: LogOut,      label: t('logout'),         value: '',          onClick: () => navigate('/'), danger: true },
  ];

  return (
    <div className="page-bottom-pad">
      <div className="px-page pt-10 lg:pt-8 pb-4">
        <h1 className="text-2xl font-black text-gray-900">{t('profile')}</h1>
      </div>

      {/* Responsive grid: single col on mobile, two col on desktop */}
      <div className="px-page lg:flex lg:gap-8 lg:items-start">

        {/* ─── Left: Avatar & Stats ─────── */}
        <div className="lg:w-72 lg:flex-shrink-0 mb-6 lg:mb-0">
          <div className="flex flex-col items-center mb-5 lg:items-start lg:flex-row lg:gap-4">
            {/* Avatar */}
            <div className="relative mb-3 lg:mb-0">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-24 h-24 lg:w-20 lg:h-20 rounded-full object-cover border-4 border-accent/50 shadow-card"
              />
              <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-primary flex items-center justify-center cursor-pointer hover:bg-primary/90">
                <Camera size={14} color="white" />
              </button>
            </div>
            {/* Info */}
            <div className="text-center lg:text-left">
              <h2 className="text-xl font-black text-gray-900">{user.name}</h2>
              <span className="badge badge-green capitalize text-xs">{user.role}</span>
              <div className="flex items-center gap-3 mt-2 text-xs text-gray-500 justify-center lg:justify-start">
                <div className="flex items-center gap-1"><Phone size={11} />{user.phone}</div>
                <div className="flex items-center gap-1"><MapPin size={11} />{user.city}</div>
              </div>
            </div>
          </div>

          {/* Stat cards */}
          <div className="grid grid-cols-3 gap-2 lg:grid-cols-1 lg:space-y-0 lg:gap-2">
            {[
              { val: user.bookingsCount || 3, label: 'Bookings', icon: '📅' },
              { val: user.savedCount || 2,    label: 'Saved',    icon: '❤️' },
              { val: '4.8⭐',                  label: 'Avg Rating', icon: '⭐' },
            ].map(s => (
              <div key={s.label} className="card text-center lg:flex lg:items-center lg:gap-3 lg:text-left">
                <div className="text-xl lg:text-2xl mb-1 lg:mb-0">{s.icon}</div>
                <div>
                  <p className="text-lg font-black text-primary">{s.val}</p>
                  <p className="text-[10px] text-gray-500">{s.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ─── Right: Settings ───────────── */}
        <div className="flex-1 space-y-2">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1 mb-2">Settings</p>
          {settings.map((item, i) => (
            <div key={i}>
              <button
                onClick={item.onClick}
                className={`w-full card flex items-center gap-4 text-left active:scale-[0.98] transition-transform hover:shadow-card-lg
                  ${item.danger ? 'border border-red-100' : ''}`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                  item.danger ? 'bg-red-50' : 'bg-primary/10'
                }`}>
                  <item.icon size={18} className={item.danger ? 'text-red-500' : 'text-primary'} />
                </div>
                <div className="flex-1">
                  <p className={`font-semibold text-sm ${item.danger ? 'text-red-500' : 'text-gray-800'}`}>{item.label}</p>
                  {item.value && <p className="text-xs text-gray-400">{item.value}</p>}
                </div>
                {!item.danger && (
                  <ChevronRight size={16} className={`text-gray-400 transition-transform duration-200 ${
                    item.isLang && showLangPicker ? 'rotate-90' : ''
                  }`} />
                )}
              </button>

              {item.isLang && showLangPicker && (
                <div className="mt-1 ml-2 card animate-slide-up border border-primary/10">
                  {langs.map(lang => (
                    <button
                      key={lang.code}
                      onClick={() => handleLangChange(lang.code)}
                      className={`w-full flex items-center justify-between py-3 px-2 rounded-xl transition-colors ${
                        localLang === lang.code ? 'bg-primary/5 text-primary' : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <span className="font-medium text-sm">{lang.native}</span>
                      {localLang === lang.code && <span className="text-primary font-bold text-sm">✓</span>}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
          <p className="text-center text-xs text-gray-300 pt-4">{t('version')}</p>
        </div>
      </div>
    </div>
  );
}
