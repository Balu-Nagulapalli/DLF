import { Outlet, Link, useLocation } from 'react-router';
import { Home, Calendar, Trophy, ImageIcon } from 'lucide-react';

export function MainLayout() {
  const location = useLocation();

  const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/schedule', icon: Calendar, label: 'Schedule' },
    { path: '/points', icon: Trophy, label: 'Points' },
    { path: '/gallery', icon: ImageIcon, label: 'Gallery' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f8f9fa] to-[#e9ecef] pb-20">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-gradient-to-r from-[var(--vb-gradient-start)] to-[var(--vb-gradient-end)] text-white shadow-lg">
        <div className="px-4 py-4">
          <div className="flex items-center justify-center gap-3 mb-2">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md">
              <span className="text-2xl">🏐</span>
            </div>
            <div className="flex-1 text-center">
              <h1 className="text-xl tracking-tight leading-tight">
                ASR Volleyball Tournament
              </h1>
              <p className="text-xs text-[var(--vb-yellow)] opacity-90 mt-0.5">
                Gollavilli
              </p>
            </div>
            <div className="w-12" /> {/* Spacer for centering */}
          </div>
          <div className="flex items-center justify-center gap-2 text-xs">
            <span className="bg-[var(--vb-orange)] px-2 py-0.5 rounded-full">DAY</span>
            <span className="text-[var(--vb-yellow)]">&</span>
            <span className="bg-[var(--vb-orange)] px-2 py-0.5 rounded-full">NIGHT</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pb-4">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="fixed bottom-20 left-0 right-0 px-4">
        <div className="text-center text-xs text-gray-600 bg-white/80 backdrop-blur-sm py-2 rounded-lg shadow-sm">
          Powered by ASR Volleyball Association
        </div>
      </footer>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50">
        <div className="flex items-center justify-around px-2 py-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex flex-col items-center gap-1 px-4 py-1 rounded-lg transition-all ${
                  isActive
                    ? 'text-[var(--vb-dark-green)] bg-[var(--vb-yellow)]/20'
                    : 'text-gray-600 hover:text-[var(--vb-dark-green)]'
                }`}
              >
                <Icon className={`w-6 h-6 ${isActive ? 'scale-110' : ''}`} />
                <span className="text-xs">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
