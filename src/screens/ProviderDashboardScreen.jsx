import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Bell, Calendar, ToggleLeft, ToggleRight, ChevronRight, Clock, MapPin, TrendingUp } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BOOKINGS } from '../data/dummyData';

export default function ProviderDashboardScreen() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { user } = useApp();
  const [available, setAvailable] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => { setTimeout(() => setLoading(false), 800); }, []);

  const getGreeting = () => {
    const h = new Date().getHours();
    if (h < 12) return t('good_morning');
    if (h < 17) return t('good_afternoon');
    return t('good_evening');
  };

  const todaysBookings  = BOOKINGS.filter(b => b.status === 'confirmed').slice(0, 2);
  const upcomingBookings = BOOKINGS.filter(b => b.status === 'pending').slice(0, 3);

  return (
    <div className="page-bottom-pad">
      {/* Header */}
      <div className="px-page pt-10 lg:pt-8 pb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src={user.avatar} alt="avatar" className="avatar w-10 h-10 border-2 border-accent/50" />
          <div>
            <p className="text-xs text-gray-500 font-medium">{getGreeting()}</p>
            <p className="text-base font-bold text-gray-900">{user.name.split(' ')[0]} 🔧</p>
          </div>
        </div>
        <button className="w-9 h-9 rounded-xl bg-card flex items-center justify-center relative hover:bg-gray-100">
          <Bell size={18} className="text-gray-600" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500" />
        </button>
      </div>

      {/* Desktop: 2-column layout */}
      <div className="px-page lg:grid lg:grid-cols-2 lg:gap-5">
        {/* Left column */}
        <div>
          {/* Hero */}
          <div className="mb-4">
            <div className="hero-card">
              <div className="absolute top-0 right-0 w-28 h-28 rounded-full bg-white/20 -mr-8 -mt-8 pointer-events-none" />
              <div className="relative z-10">
                <p className="text-xs font-semibold text-primary/70 mb-1">Today</p>
                <h2 className="text-xl font-black text-primary">
                  You have <span className="text-4xl">{todaysBookings.length}</span> bookings today
                </h2>
                <button
                  onClick={() => navigate('/my-bookings')}
                  className="mt-3 bg-primary text-white text-sm font-bold px-4 py-2 rounded-xl active:scale-95 transition-transform hover:bg-primary/90"
                >
                  View All →
                </button>
              </div>
            </div>
          </div>

          {/* Availability Toggle */}
          <div className="mb-4">
            <div className="card flex items-center justify-between">
              <div>
                <p className="font-bold text-gray-900">{t('availability_status')}</p>
                <p className={`text-sm font-semibold ${available ? 'text-primary' : 'text-gray-400'}`}>
                  {available ? '🟢 ' + t('available') : '🔴 ' + t('not_available')}
                </p>
              </div>
              <button onClick={() => setAvailable(!available)} className="transition-all duration-300">
                {available
                  ? <ToggleRight size={48} className="text-primary" />
                  : <ToggleLeft  size={48} className="text-gray-300" />}
              </button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="mb-4">
            <h3 className="section-title mb-3">This Week</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="card bg-primary text-white">
                <p className="text-xs text-white/70 mb-1">Earnings</p>
                <p className="text-2xl font-black">₹8,450</p>
                <p className="text-xs text-white/60 mt-0.5">+12% from last week</p>
              </div>
              <div className="card">
                <p className="text-xs text-gray-500 mb-1">Completed</p>
                <p className="text-2xl font-black text-primary">8</p>
                <p className="text-xs text-gray-400">bookings</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right column */}
        <div>
          {/* Today's Bookings */}
          <div className="mb-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="section-title">{t('todays_bookings')}</h3>
              <button onClick={() => navigate('/my-bookings')} className="text-xs font-semibold text-primary flex items-center gap-1">
                {t('view_all')} <ChevronRight size={14} />
              </button>
            </div>
            {todaysBookings.length === 0 ? (
              <div className="card text-center py-8">
                <p className="text-3xl mb-2">☀️</p>
                <p className="text-gray-500 text-sm">{t('no_bookings_today')}</p>
              </div>
            ) : (
              <div className="space-y-2">
                {todaysBookings.map(booking => (
                  <div key={booking.id} className="card flex items-center gap-3">
                    <img src={booking.providerAvatar} className="w-12 h-12 rounded-xl object-cover" alt="" loading="lazy" />
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-gray-900 text-sm truncate">{booking.providerName}</p>
                      <p className="text-xs text-gray-500">{booking.service}</p>
                      <div className="flex gap-2 text-xs text-gray-400 mt-1">
                        <span className="flex items-center gap-1"><Clock size={10} />{booking.time}</span>
                        <span className="flex items-center gap-1"><MapPin size={10} />Kukatpally</span>
                      </div>
                    </div>
                    <span className="badge badge-green text-[10px]">{booking.amount}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Upcoming */}
          <div className="mb-4">
            <h3 className="section-title mb-3">{t('upcoming_bookings')}</h3>
            {upcomingBookings.length === 0 ? (
              <div className="card text-center py-6">
                <p className="text-gray-400 text-sm">No upcoming bookings</p>
              </div>
            ) : (
              <div className="space-y-2">
                {upcomingBookings.map(booking => (
                  <div key={booking.id} className="card flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center flex-shrink-0">
                      <Calendar size={18} className="text-amber-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-gray-900 text-sm truncate">{booking.service}</p>
                      <p className="text-xs text-gray-500">{booking.date} · {booking.time}</p>
                    </div>
                    <span className="badge badge-amber text-[10px]">Pending</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
