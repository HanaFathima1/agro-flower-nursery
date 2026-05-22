import { NavLink, Outlet } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  Receipt,
  BarChart3,
  Leaf,
  Menu,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { LogOut } from 'lucide-react';
import { isProtectionEnabled, logout } from '../lib/auth';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/inventory', icon: Package, label: 'Inventory' },
  { to: '/sales', icon: Receipt, label: 'Daily Sales' },
  { to: '/analytics', icon: BarChart3, label: 'Analytics' },
];

export function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen flex">
      {/* Sidebar - desktop */}
      <aside className="hidden lg:flex w-64 flex-col bg-leaf-900 text-white shrink-0">
        <div className="p-6 border-b border-leaf-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-leaf-600 flex items-center justify-center">
              <Leaf className="w-6 h-6 text-leaf-100" />
            </div>
            <div>
              <h1 className="text-xl font-semibold text-leaf-50 font-malayalam">
                പാനേരി
              </h1>
              <p className="text-[11px] font-semibold tracking-wide text-red-300 uppercase leading-tight mt-0.5">
                Mannuthi Agro Flower Nursery
              </p>
              <p className="text-[10px] text-leaf-300/90 font-malayalam leading-snug mt-0.5">
                മണ്ണുത്തി ആഗ്രോ ഫ്ലവർ നഴ്സറി
              </p>
            </div>
          </div>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActive
                    ? 'bg-leaf-600 text-white shadow-lg shadow-leaf-900/30'
                    : 'text-leaf-200 hover:bg-leaf-800 hover:text-white'
                }`
              }
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="p-4 border-t border-leaf-800 space-y-2">
          {isProtectionEnabled() && (
            <button
              onClick={() => {
                logout();
                window.location.reload();
              }}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm text-leaf-200 hover:bg-leaf-800 hover:text-white transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Lock site
            </button>
          )}
          <p className="text-xs text-leaf-400 text-center leading-relaxed">
            Works offline after first visit. Add to home screen on phone.
          </p>
          <p className="text-[10px] text-leaf-500 text-center">
            Data saved on this device only
          </p>
        </div>
      </aside>

      {/* Mobile header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-leaf-900 text-white px-4 py-3 flex items-center justify-between shadow-lg">
        <div className="flex flex-col">
          <span className="font-semibold font-malayalam leading-tight">പാനേരി</span>
          <span className="text-[9px] text-leaf-300 font-malayalam">മണ്ണുത്തി ആഗ്രോ ഫ്ലവർ നഴ്സറി</span>
        </div>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 rounded-lg hover:bg-leaf-800"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile nav overlay */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-black/50"
          onClick={() => setMobileOpen(false)}
        />
      )}
      <aside
        className={`lg:hidden fixed top-14 left-0 bottom-0 z-40 w-64 bg-leaf-900 text-white transform transition-transform duration-300 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <nav className="p-4 space-y-1">
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl ${
                  isActive ? 'bg-leaf-600' : 'hover:bg-leaf-800'
                }`
              }
            >
              <Icon className="w-5 h-5" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 lg:ml-0 pt-16 lg:pt-0 overflow-auto">
        <div className="p-4 md:p-6 lg:p-8 max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
