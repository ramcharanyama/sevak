import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Home, Search, CalendarCheck, User, BarChart2,
  Plus, Settings, LogOut, Bell, ChevronRight
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation();
  const { user } = useApp();
  const path = location.pathname;

  const isProvider = user?.role === 'provider';

  const customerItems = [
    { icon: Home,         label: t('home'),        route: '/home' },
    { icon: Search,       label: t('search'),      route: '/search' },
    { icon: CalendarCheck,label: t('bookings'),    route: '/my-bookings' },
    { icon: User,         label: t('nav_profile'), route: '/profile' },
  ];

  const providerItems = [
    { icon: Home,         label: t('home'),        route: '/provider-dashboard' },
    { icon: CalendarCheck,label: t('bookings'),    route: '/my-bookings' },
    { icon: BarChart2,    label: t('stats'),       route: '/stats' },
    { icon: User,         label: t('nav_profile'), route: '/profile' },
  ];

  const items = isProvider ? providerItems : customerItems;

  const isActive = (route) =>
    path === route || (route !== '/home' && route !== '/provider-dashboard' && path.startsWith(route));

  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="px-5 pt-8 pb-6 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center flex-shrink-0">
            <span className="text-2xl">🏡</span>
          </div>
          <div>
            <h1 className="text-2xl font-black text-primary">Sevak</h1>
            <p className="text-xs text-gray-400 font-medium">Local Services</p>
          </div>
        </div>
      </div>

      {/* User Card */}
      <div className="px-4 py-4 border-b border-gray-100">
        <div
          className="flex items-center gap-3 p-3 rounded-2xl bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors"
          onClick={() => navigate('/profile')}
        >
          <img src={user.avatar} alt={user.name} className="w-11 h-11 rounded-full object-cover border-2 border-accent/40 flex-shrink-0" />
          <div className="min-w-0 flex-1">
            <p className="font-bold text-gray-900 text-base truncate">{user.name}</p>
            <span className="badge badge-green text-xs capitalize">{user.role}</span>
          </div>
          <ChevronRight size={16} className="text-gray-400 flex-shrink-0" />
        </div>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest px-3 mb-2">
          Navigation
        </p>
        {items.map((item) => (
          <button
            key={item.route}
            onClick={() => navigate(item.route)}
            className={`sidebar-item w-full ${isActive(item.route) ? 'sidebar-item-active' : ''}`}
          >
            <item.icon
              size={20}
              strokeWidth={isActive(item.route) ? 2.5 : 1.8}
              className={isActive(item.route) ? 'text-primary' : 'text-gray-500'}
            />
            <span className="flex-1 text-left">{item.label}</span>
            {isActive(item.route) && (
              <div className="w-2 h-2 rounded-full bg-primary" />
            )}
          </button>
        ))}

        {/* Quick Action Button */}
        <div className="pt-3">
          <button
            onClick={() => navigate(isProvider ? '/onboarding' : '/search')}
            className="btn-primary w-full text-base py-3.5"
          >
            <Plus size={18} />
            {isProvider ? 'Add Availability' : 'Book a Service'}
          </button>
        </div>
      </nav>

      {/* Bottom Settings */}
      <div className="px-3 py-4 border-t border-gray-100 space-y-1">
        <button className="sidebar-item w-full">
          <Bell size={19} className="text-gray-500" />
          <span className="flex-1 text-left">Notifications</span>
          <span className="w-6 h-6 rounded-full bg-red-500 text-white text-xs font-bold flex items-center justify-center">3</span>
        </button>
        <button className="sidebar-item w-full" onClick={() => navigate('/profile')}>
          <Settings size={19} className="text-gray-500" />
          <span className="flex-1 text-left">Settings</span>
        </button>
        <button
          className="sidebar-item w-full text-red-500 hover:bg-red-50"
          onClick={() => navigate('/')}
        >
          <LogOut size={19} className="text-red-400" />
          <span className="flex-1 text-left">Logout</span>
        </button>
      </div>
    </aside>
  );
}
