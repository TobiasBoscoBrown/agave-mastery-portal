import { NavLink, useNavigate } from 'react-router-dom';
import type { ReactNode } from 'react';
import Logo from '../../components/Logo';
import ProgressBar from '../../components/ProgressBar';
import { useStore } from '../../state/store';
import { Home, Layers, Download, Logout } from '../../icons';

const nav = [
  { to: '/app', label: 'Dashboard', icon: Home, end: true },
  { to: '/app/curriculum', label: 'Curriculum', icon: Layers, end: false },
  { to: '/app/resources', label: 'Resources', icon: Download, end: false },
];

export default function PortalShell({ children }: { children: ReactNode }) {
  const { user, progressPct, logout } = useStore();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-bone-100 lg:grid lg:grid-cols-[260px_1fr]">
      {/* Sidebar */}
      <aside className="hidden flex-col border-r border-bone-200 bg-bone-50 lg:flex">
        <div className="border-b border-bone-200 px-6 py-5">
          <Logo />
        </div>
        <nav className="flex-1 space-y-1 p-4">
          {nav.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                  isActive ? 'bg-agave-800 text-bone-50 shadow-soft' : 'text-charcoal/65 hover:bg-bone-100'
                }`
              }
            >
              <Icon className="h-5 w-5" /> {label}
            </NavLink>
          ))}
        </nav>
        <div className="space-y-4 border-t border-bone-200 p-4">
          <div className="rounded-2xl bg-agave-900 p-4 text-bone-100">
            <div className="flex items-center justify-between text-xs">
              <span className="text-bone-200/70">Your progress</span>
              <span className="font-semibold text-amber-light">{progressPct}%</span>
            </div>
            <ProgressBar pct={progressPct} className="mt-2 bg-agave-700" />
          </div>
          <div className="flex items-center gap-3 px-1">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-terracotta-500 text-sm font-semibold text-bone-50">
              {(user?.name ?? 'M').charAt(0)}
            </span>
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-medium text-agave-900">{user?.name}</div>
              <div className="truncate text-xs text-charcoal/45">{user?.email}</div>
            </div>
            <button onClick={() => { logout(); navigate('/'); }} aria-label="Log out" className="rounded-lg p-1.5 text-charcoal/40 transition hover:bg-bone-100 hover:text-terracotta-500">
              <Logout className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="flex flex-col">
        <div className="flex items-center justify-between border-b border-bone-200 bg-bone-50 px-5 py-3 lg:hidden">
          <Logo />
          <div className="flex items-center gap-2">
            <NavLink to="/app/curriculum" className="rounded-lg p-2 text-charcoal/60"><Layers className="h-5 w-5" /></NavLink>
            <NavLink to="/app/resources" className="rounded-lg p-2 text-charcoal/60"><Download className="h-5 w-5" /></NavLink>
            <button onClick={() => { logout(); navigate('/'); }} className="rounded-lg p-2 text-charcoal/60"><Logout className="h-5 w-5" /></button>
          </div>
        </div>
        <div className="flex-1">{children}</div>
      </div>
    </div>
  );
}
