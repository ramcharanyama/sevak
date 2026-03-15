import { useState, useEffect, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Search, X, SlidersHorizontal, MapPin, Star, Heart, Filter } from 'lucide-react';
import { DOMAINS, SERVICES, PROVIDERS } from '../data/dummyData';
import { useApp } from '../context/AppContext';

export default function SearchScreen() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { t } = useTranslation();
  const { user, toggleSaveProvider, showToast } = useApp();

  const [query, setQuery] = useState('');
  const [selectedDomain, setSelectedDomain] = useState(searchParams.get('domain') || 'all');
  const [selectedService, setSelectedService] = useState(searchParams.get('service') || 'all');
  const [showFilter, setShowFilter] = useState(false);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('rating');
  const [maxPrice, setMaxPrice] = useState(5000);
  const [minRating, setMinRating] = useState(0);
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    setTimeout(() => setLoading(false), 700);
    inputRef.current?.focus();
  }, []);

  const domainServices = selectedDomain === 'all' ? [] : (SERVICES[selectedDomain] || []);

  const filtered = PROVIDERS
    .filter(p => {
      const q = query.toLowerCase();
      const matchQuery = !q
        || p.name.toLowerCase().includes(q)
        || p.category.toLowerCase().includes(q)
        || p.serviceLabels.some(s => s.toLowerCase().includes(q));
      const matchDomain  = selectedDomain === 'all' || p.domains.includes(selectedDomain);
      const matchService = selectedService === 'all' || p.services.includes(selectedService);
      const matchRating  = p.rating >= minRating;
      const matchAvail   = !onlyAvailable || p.available;
      const matchPrice   = p.minPrice <= maxPrice;
      return matchQuery && matchDomain && matchService && matchRating && matchAvail && matchPrice;
    })
    .sort((a, b) => {
      if (sortBy === 'rating')   return b.rating - a.rating;
      if (sortBy === 'price')    return a.minPrice - b.minPrice;
      if (sortBy === 'distance') return a.distance - b.distance;
      return 0;
    });

  return (
    <div className="page-bottom-pad min-h-dvh bg-white">
      {/* ─── Search Bar ─────────────────────────────── */}
      <div className="px-page pt-10 lg:pt-8 pb-3 bg-white sticky top-0 z-10 border-b border-gray-50">
        <div className="flex items-center gap-3 mb-2">
          <div className="flex-1 flex items-center gap-2.5 bg-card rounded-2xl px-4 py-3 border border-gray-100">
            <Search size={18} className="text-gray-400 flex-shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder={t('search_services')}
              className="flex-1 outline-none bg-transparent text-sm text-gray-800 placeholder-gray-400"
            />
            {query && (
              <button onClick={() => setQuery('')}>
                <X size={16} className="text-gray-400 hover:text-gray-700" />
              </button>
            )}
          </div>
          <button
            onClick={() => setShowFilter(true)}
            className="w-11 h-11 rounded-2xl bg-primary flex items-center justify-center flex-shrink-0 shadow-sm hover:bg-primary/90 active:scale-95 transition-all"
          >
            <SlidersHorizontal size={17} color="white" />
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <MapPin size={13} className="text-primary" />
          <span className="text-xs text-gray-500 font-medium">{t('near_location')}</span>
        </div>
      </div>

      {/* ─── Domain Chips ──────────────────────────── */}
      <div className="flex gap-2.5 px-page overflow-x-auto no-scrollbar py-3 border-b border-gray-50">
        <button
          onClick={() => { setSelectedDomain('all'); setSelectedService('all'); }}
          className={`chip flex-shrink-0 ${selectedDomain === 'all' ? 'chip-active' : ''}`}
        >
          {t('all')}
        </button>
        {DOMAINS.map(d => (
          <button
            key={d.id}
            onClick={() => { setSelectedDomain(d.id); setSelectedService('all'); }}
            className={`chip flex-shrink-0 ${selectedDomain === d.id ? 'chip-active' : ''}`}
          >
            <span>{d.icon}</span>
            {d.label}
          </button>
        ))}
      </div>

      {/* ─── Service Sub-chips ──────────────────────── */}
      {domainServices.length > 0 && (
        <div className="flex gap-2 px-page overflow-x-auto no-scrollbar py-2 border-b border-gray-50">
          <button
            onClick={() => setSelectedService('all')}
            className={`chip flex-shrink-0 text-xs ${selectedService === 'all' ? 'chip-accent' : ''}`}
          >
            All
          </button>
          {domainServices.map(s => (
            <button
              key={s.id}
              onClick={() => setSelectedService(s.id)}
              className={`chip flex-shrink-0 text-xs ${selectedService === s.id ? 'chip-accent' : ''}`}
            >
              {s.icon} {s.label}
            </button>
          ))}
        </div>
      )}

      {/* ─── Results Header ─────────────────────────── */}
      <div className="px-page py-3 flex items-center justify-between">
        <p className="text-sm text-gray-500">
          <span className="font-bold text-gray-900">{filtered.length}</span> providers found
        </p>
        <div className="flex items-center gap-1 text-xs text-gray-400">
          <Filter size={12} />
          Sort: <span className="font-semibold text-primary capitalize">{sortBy}</span>
        </div>
      </div>

      {/* ─── Results Grid ───────────────────────────── */}
      <div className="px-page">
        {loading ? (
          /* Skeleton: 1 col on mobile, 2 on tablet, 3 on desktop */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {Array(6).fill(0).map((_, i) => (
              <div key={i} className="card flex gap-3">
                <div className="skeleton w-20 h-20 rounded-xl flex-shrink-0" />
                <div className="flex-1 space-y-2 py-1">
                  <div className="skeleton h-4 w-3/4 rounded-lg" />
                  <div className="skeleton h-3 w-1/2 rounded-lg" />
                  <div className="skeleton h-3 w-2/3 rounded-lg" />
                  <div className="skeleton h-7 w-24 rounded-xl mt-2" />
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-lg font-bold text-gray-800 mb-1">{t('no_results')}</h3>
            <p className="text-sm text-gray-500">{t('try_different')}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 pb-4">
            {filtered.map(provider => (
              <ProviderCard
                key={provider.id}
                provider={provider}
                saved={user.savedProviders?.includes(provider.id)}
                onSave={() => { toggleSaveProvider(provider.id); showToast(t('toast_saved')); }}
                onBook={() => navigate(`/booking/${provider.id}`)}
                onClick={() => navigate(`/provider/${provider.id}`)}
              />
            ))}
          </div>
        )}
      </div>

      {/* ─── Filter Drawer ──────────────────────────── */}
      {showFilter && (
        <>
          <div className="drawer-overlay" onClick={() => setShowFilter(false)} />
          <div className="drawer shadow-xl max-h-[80vh] overflow-y-auto">
            <div className="w-10 h-1 rounded-full bg-gray-200 mx-auto mb-5 lg:hidden" />
            <h3 className="text-lg font-bold text-gray-900 mb-5">🎛 {t('filter')}</h3>

            {/* Sort By */}
            <p className="text-sm font-semibold text-gray-700 mb-2">{t('sort_by')}</p>
            <div className="flex gap-2 mb-5 flex-wrap">
              {['rating', 'price', 'distance'].map(s => (
                <button key={s} onClick={() => setSortBy(s)} className={`chip capitalize ${sortBy === s ? 'chip-active' : ''}`}>
                  {t(`sort_${s}`)}
                </button>
              ))}
            </div>

            {/* Price Range */}
            <p className="text-sm font-semibold text-gray-700 mb-2">
              {t('price_range')}: <span className="text-primary">up to ₹{maxPrice.toLocaleString()}</span>
            </p>
            <input
              type="range" min="200" max="10000" step="100"
              value={maxPrice}
              onChange={e => setMaxPrice(Number(e.target.value))}
              className="w-full mb-5 accent-primary"
            />

            {/* Min Rating */}
            <p className="text-sm font-semibold text-gray-700 mb-2">{t('min_rating')}</p>
            <div className="flex gap-2 mb-5 flex-wrap">
              {[0, 3, 4, 4.5].map(r => (
                <button key={r} onClick={() => setMinRating(r)} className={`chip text-xs ${minRating === r ? 'chip-active' : ''}`}>
                  {r === 0 ? 'Any' : `${r}+ ⭐`}
                </button>
              ))}
            </div>

            {/* Availability */}
            <div className="flex items-center justify-between mb-6">
              <span className="text-sm font-semibold text-gray-700">{t('availability')}</span>
              <button onClick={() => setOnlyAvailable(!onlyAvailable)} className="toggle-switch">
                <div className={`toggle-track w-12 h-6 ${onlyAvailable ? 'bg-primary' : 'bg-gray-200'}`}>
                  <div className={`toggle-thumb ${onlyAvailable ? 'translate-x-6' : 'translate-x-0'}`} />
                </div>
              </button>
            </div>

            <button onClick={() => setShowFilter(false)} className="btn-primary w-full">
              Apply Filters ({filtered.length} results)
            </button>
          </div>
        </>
      )}
    </div>
  );
}

function ProviderCard({ provider, saved, onSave, onBook, onClick }) {
  return (
    <div className="bg-white rounded-2xl shadow-card overflow-hidden cursor-pointer hover:shadow-card-lg hover:-translate-y-0.5 transition-all duration-150" onClick={onClick}>
      <div className="flex gap-3 p-3">
        <img
          src={provider.avatar}
          alt={provider.name}
          className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover flex-shrink-0"
          loading="lazy"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-1">
            <div className="min-w-0">
              <p className="font-bold text-gray-900 truncate text-sm">{provider.name}</p>
              <p className="text-xs text-gray-500 truncate">{provider.category}</p>
            </div>
            <button onClick={e => { e.stopPropagation(); onSave(); }} className="w-7 h-7 flex-shrink-0 flex items-center justify-center">
              <Heart size={16} className={saved ? 'fill-red-500 text-red-500' : 'text-gray-300'} />
            </button>
          </div>

          <div className="flex items-center gap-1.5 mt-1 flex-wrap">
            <div className="flex items-center gap-0.5 bg-amber-50 px-1.5 py-0.5 rounded-full">
              <Star size={10} className="fill-amber-400 text-amber-400" />
              <span className="text-xs font-bold text-amber-700">{provider.rating}</span>
            </div>
            <span className="text-gray-300 text-xs">·</span>
            <span className="text-xs text-gray-500">({provider.reviewCount})</span>
            <span className="text-gray-300 text-xs">·</span>
            <span className="text-xs text-gray-500">{provider.distance} km</span>
          </div>

          <div className="flex flex-wrap gap-1 mt-1.5">
            {provider.serviceLabels.slice(0, 2).map(s => (
              <span key={s} className="badge badge-green text-[10px]">{s}</span>
            ))}
            {provider.serviceLabels.length > 2 && (
              <span className="badge badge-gray text-[10px]">+{provider.serviceLabels.length - 2}</span>
            )}
          </div>

          <div className="flex items-center justify-between mt-2">
            <span className="text-xs text-gray-500 truncate mr-2">{provider.priceRange}</span>
            <button
              onClick={e => { e.stopPropagation(); onBook(); }}
              disabled={!provider.available}
              className="bg-primary text-white text-xs font-bold px-3 py-1.5 rounded-xl active:scale-95 transition-transform flex-shrink-0 disabled:opacity-40"
            >
              {provider.available ? 'Book' : 'N/A'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
