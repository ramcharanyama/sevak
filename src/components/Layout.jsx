import Sidebar from './Sidebar';
import BottomNav from './BottomNav';

/**
 * Layout wraps all main app screens with:
 * - Desktop: Sidebar (fixed left, 260px) + main content scrolls independently
 * - Mobile/Tablet: regular screen + BottomNav (fixed bottom)
 */
export default function Layout({ children, hideNav = false }) {
  return (
    <div className="flex w-full min-h-dvh">
      {/* Desktop Sidebar — fixed position, rendered outside flow */}
      {!hideNav && <Sidebar />}

      {/* Main Content — on desktop, offset by sidebar width and scroll independently */}
      <main className="flex-1 min-w-0 bg-white lg:ml-[260px] lg:h-dvh lg:overflow-y-auto">
        {children}
      </main>

      {/* Mobile/Tablet Bottom Navigation */}
      {!hideNav && <BottomNav />}
    </div>
  );
}
