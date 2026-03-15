import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Bell, Calendar, ChevronRight, MapPin, Heart, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SkeletonProviderCard } from '../components/Skeleton';
import { DOMAINS, SERVICES, PROVIDERS, TOP_PROVIDERS } from '../data/dummyData';

export default function HomeScreen() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { user, toggleSaveProvider, showToast } = useApp();
  const [loading, setLoading] = useState(true);
  const [selectedDomain, setSelectedDomain] = useState('all');

  useEffect(() => { setTimeout(() => setLoading(false), 1000); }, []);

  const getGreeting = () => {
    const h = new Date().getHours();
    if (h < 12) return t('good_morning');
    if (h < 17) return t('good_afternoon');
    return t('good_evening');
  };

  const displayedServices =
    selectedDomain === 'all'
      ? Object.entries(SERVICES)
          .flatMap(([domain, svcs]) => svcs.map(s => ({ ...s, domain })))
          .slice(0, 12)
      : (SERVICES[selectedDomain] || []).map(s => ({ ...s, domain: selectedDomain }));

  const domainColor = (domain) => {
    const d = DOMAINS.find(dd => dd.id === domain);
    return d ? d.color : '#F7F8FA';
  };

  return (
    <div className="page-bottom-pad">
      {/* ─── Header ─────────────────────────────────── */}
      <div className="px-page pt-10 lg:pt-8 pb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/profile')}>
            <img src={user.avatar} alt="avatar" className="avatar w-10 h-10 border-2 border-accent/50" />
          </button>
          <div>
            <p className="text-xs text-gray-500 font-medium">{getGreeting()}</p>
            <p className="text-base font-bold text-gray-900">{user.name.split(' ')[0]} 👋</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="w-9 h-9 rounded-xl bg-card lg:bg-gray-50 flex items-center justify-center hover:bg-gray-100 transition-colors">
            <Calendar size={18} className="text-gray-600" />
          </button>
          <button className="w-9 h-9 rounded-xl bg-card lg:bg-gray-50 flex items-center justify-center relative hover:bg-gray-100 transition-colors">
            <Bell size={18} className="text-gray-600" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500" />
          </button>
        </div>
      </div>

      {/* ─── Hero Card ───────────────────────────────── */}
      <div className="px-page mb-4">
        <div className="hero-card">
          <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-white/20 -mr-10 -mt-10 pointer-events-none" />
          <div className="absolute bottom-0 left-20 w-24 h-24 rounded-full bg-white/15 -mb-5 pointer-events-none" />
          <div className="relative z-10">
            <div className="flex items-center gap-1.5 mb-3">
              <MapPin size={14} className="text-primary/70" />
              <span className="text-xs font-semibold text-primary/80">{t('your_city')}</span>
            </div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-primary leading-tight mb-4 max-w-[280px]">
              {t('find_trusted_help')}
            </h2>
            <button
              onClick={() => navigate('/search')}
              className="bg-primary text-white text-sm font-bold px-5 py-2.5 rounded-2xl shadow-md active:scale-95 transition-transform hover:bg-primary/90"
            >
              {t('search')} Services →
            </button>
          </div>
        </div>
      </div>

      {/* ─── Stat Cards ──────────────────────────────── */}
      <div className="px-page mb-5 grid grid-cols-2 lg:grid-cols-4 gap-3">
        {loading ? (
          <>
            <div className="skeleton h-24 rounded-2xl" />
            <div className="skeleton h-24 rounded-2xl" />
            <div className="skeleton h-24 rounded-2xl lg:block hidden" />
            <div className="skeleton h-24 rounded-2xl lg:block hidden" />
          </>
        ) : (
          <>
            <div className="card flex flex-col justify-between">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xl">📅</span>
                <span className="badge badge-green">+2</span>
              </div>
              <div>
                <p className="stat-number">{user.bookingsCount || 3}</p>
                <p className="text-xs text-gray-500 font-medium mt-0.5 leading-tight">{t('bookings_this_month')}</p>
              </div>
            </div>
            <div className="card flex flex-col justify-between">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xl">❤️</span>
                <span className="badge badge-green">Saved</span>
              </div>
              <div>
                <p className="stat-number">{user.savedCount || 2}</p>
                <p className="text-xs text-gray-500 font-medium mt-0.5 leading-tight">{t('saved_providers')}</p>
              </div>
            </div>
            {/* Extra stats for desktop */}
            <div className="card flex-col justify-between hidden lg:flex">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xl">⭐</span>
                <span className="badge badge-green">Avg</span>
              </div>
              <div>
                <p className="stat-number">4.8</p>
                <p className="text-xs text-gray-500 font-medium mt-0.5 leading-tight">Avg Provider Rating</p>
              </div>
            </div>
            <div className="card flex-col justify-between hidden lg:flex">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xl">🏙️</span>
              </div>
              <div>
                <p className="stat-number">20</p>
                <p className="text-xs text-gray-500 font-medium mt-0.5 leading-tight">Providers Near You</p>
              </div>
            </div>
          </>
        )}
      </div>

      {/* ─── Browse by Domain ─────────────────────────── */}
      <div className="mb-5">
        <div className="px-page flex items-center justify-between mb-3">
          <h3 className="section-title">{t('browse_domains')}</h3>
        </div>
        <div className="flex gap-2.5 px-page overflow-x-auto no-scrollbar">
          <button
            onClick={() => setSelectedDomain('all')}
            className={`chip flex-shrink-0 ${selectedDomain === 'all' ? 'chip-active' : ''}`}
          >
            {t('all')}
          </button>
          {DOMAINS.map(domain => (
            <button
              key={domain.id}
              onClick={() => setSelectedDomain(domain.id)}
              className={`chip flex-shrink-0 ${selectedDomain === domain.id ? 'chip-active' : ''}`}
            >
              <span>{domain.icon}</span>
              {domain.label}
            </button>
          ))}
        </div>
      </div>

      {/* ─── Services Grid ───────────────────────────── */}
      <div className="mb-5">
        <div className="px-page flex items-center justify-between mb-3">
          <h3 className="section-title">{t('services')}</h3>
          <button
            onClick={() => navigate('/search')}
            className="text-xs font-semibold text-primary flex items-center gap-1 hover:gap-2 transition-all"
          >
            {t('view_all')} <ChevronRight size={14} />
          </button>
        </div>
        {loading ? (
          /* Skeleton grid — 4 col on mobile, 4 on tablet, 6 on desktop */
          <div className="px-page grid grid-cols-4 md:grid-cols-4 lg:grid-cols-6 gap-2 sm:gap-3">
            {Array(12).fill(0).map((_, i) => (
              <div key={i} className={`skeleton aspect-square rounded-2xl ${i >= 8 ? 'hidden lg:block' : ''}`} />
            ))}
          </div>
        ) : (
          <div className="px-page grid grid-cols-4 md:grid-cols-4 lg:grid-cols-6 gap-2 sm:gap-3">
            {displayedServices.map(service => (
              <button
                key={`${service.domain}-${service.id}`}
                onClick={() => navigate(`/search?service=${service.id}&domain=${service.domain}`)}
                className="service-category-card"
                style={{ backgroundColor: domainColor(service.domain) }}
              >
                <span className="text-xl sm:text-2xl">{service.icon}</span>
                <span className="text-[9px] sm:text-[10px] font-semibold text-gray-700 leading-tight">{service.label}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* ─── Top Rated Near You ──────────────────────── */}
      <div className="mb-5">
        <div className="px-page flex items-center justify-between mb-3">
          <h3 className="section-title">{t('top_rated_near_you')}</h3>
          <button
            onClick={() => navigate('/search')}
            className="text-xs font-semibold text-primary flex items-center gap-1 hover:gap-2 transition-all"
          >
            {t('view_all')} <ChevronRight size={14} />
          </button>
        </div>

        {/* Mobile/Tablet: horizontal scroll  |  Desktop: 4-col grid */}
        {loading ? (
          <div className="flex gap-3 px-page overflow-x-auto no-scrollbar lg:grid lg:grid-cols-4">
            {Array(4).fill(0).map((_, i) => (
              <SkeletonProviderCard key={i} className="w-44 flex-shrink-0 lg:w-auto" />
            ))}
          </div>
        ) : (
          <>
            {/* Mobile/Tablet horizontal scroll */}
            <div className="flex gap-3 px-page overflow-x-auto no-scrollbar pb-2 lg:hidden">
              {TOP_PROVIDERS.slice(0, 6).map(provider => (
                <TopProviderCard
                  key={provider.id}
                  provider={provider}
                  saved={user.savedProviders?.includes(provider.id)}
                  onSave={() => { toggleSaveProvider(provider.id); showToast(t('toast_saved')); }}
                  onClick={() => navigate(`/provider/${provider.id}`)}
                  className="w-44 flex-shrink-0"
                />
              ))}
            </div>
            {/* Desktop 4-col grid */}
            <div className="hidden lg:grid lg:grid-cols-4 gap-4 px-page">
              {TOP_PROVIDERS.slice(0, 4).map(provider => (
                <TopProviderCard
                  key={provider.id}
                  provider={provider}
                  saved={user.savedProviders?.includes(provider.id)}
                  onSave={() => { toggleSaveProvider(provider.id); showToast(t('toast_saved')); }}
                  onClick={() => navigate(`/provider/${provider.id}`)}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function TopProviderCard({ provider, saved, onSave, onClick, className = '' }) {
  return (
    <div className={`provider-card ${className}`} onClick={onClick}>
      <div className="relative bg-gray-100">
        <img
          src={provider.avatar}
          alt={provider.name}
          className="w-full h-40 lg:h-52 object-cover object-top"
          loading="lazy"
        />
        <button
          onClick={e => { e.stopPropagation(); onSave(); }}
          className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center shadow-sm hover:scale-110 transition-transform"
        >
          <Heart size={16} className={saved ? 'fill-red-500 text-red-500' : 'text-gray-400'} />
        </button>
        <div className="absolute bottom-2 left-2 bg-white/90 rounded-full px-2.5 py-1 flex items-center gap-1">
          <Star size={12} className="fill-amber-400 text-amber-400" />
          <span className="text-sm font-bold text-gray-800">{provider.rating}</span>
        </div>
      </div>
      <div className="p-4">
        <p className="text-base font-bold text-gray-900 truncate">{provider.name}</p>
        <p className="text-sm text-gray-500 truncate mt-0.5">{provider.category}</p>
        <div className="flex items-center gap-1 mt-1.5">
          <MapPin size={12} className="text-gray-400" />
          <p className="text-xs text-gray-400 truncate">{provider.area}</p>
        </div>
      </div>
    </div>
  );
}
