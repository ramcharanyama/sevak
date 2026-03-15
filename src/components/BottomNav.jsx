import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Home, Search, CalendarCheck, User, Plus, BarChart2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation();
  const { user } = useApp();
  const path = location.pathname;

  const isProvider = user?.role === 'provider';

  const customerItems = [
    { icon: Home,          label: t('home'),        route: '/home' },
    { icon: Search,        label: t('search'),      route: '/search' },
    null, // center button
    { icon: CalendarCheck, label: t('bookings'),    route: '/my-bookings' },
    { icon: User,          label: t('nav_profile'), route: '/profile' },
  ];

  const providerItems = [
    { icon: Home,          label: t('home'),        route: '/provider-dashboard' },
    { icon: CalendarCheck, label: t('bookings'),    route: '/my-bookings' },
    null,
    { icon: BarChart2,     label: t('stats'),       route: '/stats' },
    { icon: User,          label: t('nav_profile'), route: '/profile' },
  ];

  const items = isProvider ? providerItems : customerItems;

  const isActive = (route) =>
    path === route ||
    (route !== '/home' && route !== '/provider-dashboard' && path.startsWith(route));

  return (
    // lg:hidden — hides completely on desktop (sidebar takes over)
    <nav className="bottom-nav">
      {items.map((item, idx) => {
        if (!item) {
          return (
            <div key="center" className="flex flex-col items-center">
              <button
                className="nav-center-btn"
                onClick={() => navigate(isProvider ? '/onboarding' : '/search')}
                aria-label="Quick action"
              >
                <Plus size={24} color="white" />
              </button>
            </div>
          );
        }
        const Icon = item.icon;
        const active = isActive(item.route);
        return (
          <button
            key={item.route}
            className={`nav-item ${active ? 'nav-item-active' : ''}`}
            onClick={() => navigate(item.route)}
          >
            <Icon size={21} strokeWidth={active ? 2.5 : 1.8} />
            <span className="text-[10px] leading-none mt-0.5">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
