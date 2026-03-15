import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Star } from 'lucide-react';
import { BOOKINGS } from '../data/dummyData';
import { useApp } from '../context/AppContext';

const STATUS_STYLES = {
  confirmed: 'badge-green',
  pending:   'badge-amber',
  completed: 'bg-blue-100 text-blue-700',
  cancelled: 'badge-red',
};

export default function MyBookingsScreen() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { showToast } = useApp();
  const [activeTab, setActiveTab] = useState('upcoming');

  const upcoming  = BOOKINGS.filter(b => b.status === 'confirmed' || b.status === 'pending');
  const completed = BOOKINGS.filter(b => b.status === 'completed');
  const cancelled = BOOKINGS.filter(b => b.status === 'cancelled');

  const tabs = [
    { key: 'upcoming',  label: t('upcoming'),  data: upcoming },
    { key: 'completed', label: t('completed'), data: completed },
    { key: 'cancelled', label: t('cancelled'), data: cancelled },
  ];

  const currentData = tabs.find(t => t.key === activeTab)?.data || [];

  return (
    <div className="page-bottom-pad">
      {/* Header */}
      <div className="px-page pt-10 lg:pt-8 pb-4">
        <h1 className="text-2xl font-black text-gray-900">{t('my_bookings')}</h1>
        <p className="text-sm text-gray-500 mt-0.5">Track all your service bookings</p>
      </div>

      {/* Tabs */}
      <div className="px-page mb-4">
        <div className="bg-card p-1 rounded-2xl flex gap-1">
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`tab-btn flex-1 text-xs sm:text-sm ${activeTab === tab.key ? 'tab-btn-active' : 'tab-btn-inactive'}`}
            >
              {tab.label}
              {tab.data.length > 0 && (
                <span className={`ml-1 text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                  activeTab === tab.key ? 'bg-white/20 text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  {tab.data.length}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Booking Cards — 1 col mobile, 2 col tablet+, 3 col desktop */}
      <div className="px-page">
        {currentData.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="text-6xl mb-4">📋</div>
            <h3 className="text-lg font-bold text-gray-800 mb-1">No bookings yet</h3>
            <p className="text-sm text-gray-500 mb-6">Your {activeTab} bookings will appear here</p>
            <button onClick={() => navigate('/search')} className="btn-primary">Browse Services</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {currentData.map(booking => (
              <BookingCard
                key={booking.id}
                booking={booking}
                onRate    ={() => navigate(`/rate/${booking.providerId}`)}
                onCancel  ={() => showToast(t('toast_booking_cancelled'))}
                onView    ={() => navigate(`/provider/${booking.providerId}`)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function BookingCard({ booking, onRate, onCancel, onView }) {
  const { t } = useTranslation();
  return (
    <div className="card animate-fade-in flex flex-col">
      <div className="flex gap-3 mb-3">
        <img
          src={booking.providerAvatar}
          alt={booking.providerName}
          className="w-14 h-14 rounded-xl object-cover flex-shrink-0"
          loading="lazy"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-1 mb-1">
            <div className="min-w-0">
              <p className="font-bold text-gray-900 truncate text-sm">{booking.providerName}</p>
              <p className="text-xs text-gray-500">{booking.service}</p>
            </div>
            <span className={`badge flex-shrink-0 text-[10px] font-bold capitalize ${STATUS_STYLES[booking.status] || 'badge-gray'}`}>
              {booking.status}
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <span>📅 {booking.date}</span>
            <span>·</span>
            <span>🕐 {booking.time}</span>
          </div>
        </div>
      </div>

      <div className="h-px bg-gray-100 mb-3" />

      <div className="flex items-center justify-between mb-3">
        <div>
          <p className="text-[10px] text-gray-400">Booking ID</p>
          <p className="text-xs font-bold text-gray-600">{booking.bookingId}</p>
        </div>
        <p className="text-base font-bold text-primary">{booking.amount}</p>
      </div>

      <div className="flex gap-2 mt-auto">
        <button onClick={onView} className="btn-outline flex-1 py-2 text-sm">View</button>
        {booking.status === 'completed' && !booking.rated && (
          <button onClick={onRate} className="btn-primary flex-1 py-2 text-sm">
            <Star size={13} />
            {t('rate_review')}
          </button>
        )}
        {booking.status === 'completed' && booking.rated && (
          <div className="flex-1 flex items-center justify-center gap-1 bg-gray-100 rounded-xl px-3 py-2 text-xs text-gray-500">
            ✅ Rated
          </div>
        )}
        {(booking.status === 'confirmed' || booking.status === 'pending') && (
          <button onClick={onCancel} className="btn-ghost text-sm text-red-500 flex-1 py-2 border border-red-100 rounded-xl">
            Cancel
          </button>
        )}
      </div>
    </div>
  );
}
