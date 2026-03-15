import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, Star, MapPin, Clock, Heart, Share2, BookOpen, Camera } from 'lucide-react';
import { PROVIDERS } from '../data/dummyData';
import { useApp } from '../context/AppContext';
import StarRating from '../components/StarRating';

export default function ProviderProfileScreen() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { user, toggleSaveProvider, showToast } = useApp();
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('services');

  const provider = PROVIDERS.find(p => p.id === id);

  useEffect(() => {
    setTimeout(() => setLoading(false), 800);
  }, []);

  if (!provider) return (
    <div className="screen items-center justify-center">
      <div className="text-6xl mb-4">😕</div>
      <p className="text-gray-500">Provider not found</p>
      <button onClick={() => navigate(-1)} className="btn-primary mt-4">Go Back</button>
    </div>
  );

  const saved = user.savedProviders?.includes(provider.id);

  return (
    <div className="screen bg-white relative">
      {/* Hero Photo */}
      <div className="relative h-64">
        <img
          src={provider.avatar}
          alt={provider.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

        {/* Top Actions */}
        <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-4 pt-12">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center"
          >
            <ChevronLeft size={20} color="white" />
          </button>
          <div className="flex gap-2">
            <button
              onClick={() => { toggleSaveProvider(provider.id); showToast(t('toast_saved')); }}
              className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center"
            >
              <Heart size={18} className={saved ? 'fill-red-500 text-red-500' : 'text-white'} />
            </button>
            <button className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <Share2 size={18} color="white" />
            </button>
          </div>
        </div>

        {/* Name Overlay */}
        <div className="absolute bottom-0 left-0 right-0 px-4 pb-4">
          <h1 className="text-2xl font-black text-white">{provider.name}</h1>
          <div className="flex items-center gap-2 mt-1">
            <div className="bg-primary/90 rounded-full px-2.5 py-1 flex items-center gap-1">
              <Star size={12} className="fill-amber-400 text-amber-400" />
              <span className="text-xs font-bold text-white">{provider.rating}</span>
            </div>
            <span className="text-white/80 text-xs">({provider.reviewCount} reviews)</span>
            <div className="flex items-center gap-1 ml-1">
              <MapPin size={12} className="text-white/70" />
              <span className="text-white/70 text-xs">{provider.area}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="overflow-y-auto pb-28">
        {/* Stats Row */}
        <div className="px-4 pt-4 grid grid-cols-3 gap-3 mb-4">
          {[
            { label: t('total_bookings_stat'), value: provider.totalBookings, icon: '📋' },
            { label: t('years_exp'), value: `${provider.yearsExp}+`, icon: '🏆' },
            { label: t('response_time'), value: provider.responseTime, icon: '⚡' },
          ].map(stat => (
            <div key={stat.label} className="card text-center">
              <div className="text-2xl mb-1">{stat.icon}</div>
              <p className="text-lg font-black text-gray-900">{stat.value}</p>
              <p className="text-[10px] text-gray-500 font-medium leading-tight">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Bio */}
        <div className="px-4 mb-4">
          <div className="card">
            <p className="text-sm text-gray-600 leading-relaxed">{provider.bio}</p>
          </div>
        </div>

        {/* Price Range */}
        <div className="px-4 mb-4">
          <div className="rounded-2xl p-4" style={{ background: 'linear-gradient(135deg, #A8D672 0%, #7FB84A 100%)' }}>
            <p className="text-xs font-semibold text-primary/70 mb-1">{t('price_starts')}</p>
            <p className="text-xl font-black text-primary">{provider.priceRange}</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="px-4 mb-4">
          <div className="bg-card p-1 rounded-2xl flex">
            {['services', 'portfolio', 'reviews'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`tab-btn ${activeTab === tab ? 'tab-btn-active' : 'tab-btn-inactive'}`}
              >
                {tab === 'services' ? '🔧 ' + t('services_offered') :
                 tab === 'portfolio' ? '📷 ' + t('portfolio') :
                 '⭐ ' + t('reviews')}
              </button>
            ))}
          </div>
        </div>

        {/* Services Tab */}
        {activeTab === 'services' && (
          <div className="px-4 animate-fade-in">
            <div className="flex flex-wrap gap-2">
              {provider.serviceLabels.map((label, i) => (
                <span key={i} className="chip chip-accent">
                  {label}
                </span>
              ))}
            </div>
            <p className="text-xs text-gray-400 mt-3">
              Available in: {provider.domains.join(', ')} domains
            </p>
          </div>
        )}

        {/* Portfolio Tab */}
        {activeTab === 'portfolio' && (
          <div className="px-4 animate-fade-in">
            <div className="grid grid-cols-3 gap-2">
              {provider.portfolio.map((img, i) => (
                <div key={i} className="aspect-square rounded-xl overflow-hidden">
                  <img
                    src={img}
                    alt={`Portfolio ${i + 1}`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Reviews Tab */}
        {activeTab === 'reviews' && (
          <div className="px-4 space-y-3 animate-fade-in">
            {provider.reviews.map((review, i) => (
              <div key={i} className="card">
                <div className="flex items-center gap-3 mb-2">
                  <img
                    src={review.avatar}
                    alt={review.name}
                    className="avatar w-9 h-9"
                  />
                  <div className="flex-1">
                    <p className="text-sm font-bold text-gray-900">{review.name}</p>
                    <StarRating rating={review.rating} size={12} />
                  </div>
                  <p className="text-xs text-gray-400">{review.date}</p>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">"{review.comment}"</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Sticky Book Button */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md px-4 pb-6 pt-3 bg-gradient-to-t from-white via-white/95 to-transparent">
        <button
          onClick={() => navigate(`/booking/${provider.id}`)}
          className="btn-primary w-full"
        >
          {t('book_now')} — {provider.priceRange.split('–')[0].trim()}
        </button>
      </div>
    </div>
  );
}
