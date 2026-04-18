import { useContext, useMemo, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const adminLinks = [
  {
    icon: '\u{1F4CA}',
    label: 'Analytics Dashboard',
    shortLabel: 'Analytics',
    path: '/admin',
  },
  {
    icon: '\u{1F4B0}',
    label: 'Revenue Model',
    shortLabel: 'Revenue',
    path: '/admin/revenue',
  },
  {
    icon: '\u{1F4CB}',
    label: 'Market Survey',
    shortLabel: 'Market Survey',
    path: '/admin/market',
  },
  { divider: true },
  {
    icon: '\u{1F4E2}',
    label: 'Marketing',
    shortLabel: 'Marketing',
    path: '/admin/marketing',
  },
  {
    icon: '\u{1F91D}',
    label: 'CRM',
    shortLabel: 'CRM',
    path: '/admin/crm',
  },
  {
    icon: '\u{1F512}',
    label: 'Security',
    shortLabel: 'Security',
    path: '/admin/security',
  },
];

const AdminShell = ({
  actions = null,
  children,
  eyebrow = 'Admin Panel',
  subtitle = '',
  title = 'Admin Panel \u2014 Supply Chain & Demand Analytics',
}) => {
  const navigate = useNavigate();
  const { logout } = useContext(AuthContext);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const todayLabel = useMemo(
    () => new Intl.DateTimeFormat('en-IN', { dateStyle: 'long' }).format(new Date()),
    []
  );

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="min-h-screen bg-beige-50 text-gray-900">
      <div className="flex min-h-screen">
        {sidebarOpen && (
          <button
            aria-label="Close admin sidebar overlay"
            className="fixed inset-0 z-40 bg-gray-950/45 lg:hidden"
            onClick={() => setSidebarOpen(false)}
            type="button"
          />
        )}

        <aside
          className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-gray-950 px-5 py-6 text-white transition-transform duration-300 lg:static lg:translate-x-0 ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-white/45">StyleStock PRO</p>
              <h1 className="mt-3 text-2xl font-bold">Admin Console</h1>
              <p className="mt-2 text-sm text-white/65">
                Supply chain, revenue, and demand intelligence.
              </p>
            </div>
            <button
              className="rounded-full border border-white/15 px-3 py-1 text-sm text-white/70 lg:hidden"
              onClick={() => setSidebarOpen(false)}
              type="button"
            >
              X
            </button>
          </div>

          <nav className="mt-6 space-y-3">
            {adminLinks.map((link, idx) =>
              link.divider ? (
                <div key={`divider-${idx}`} className="border-t border-white/10 my-2" />
              ) : (
              <NavLink
                key={link.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-white text-gray-950'
                      : 'bg-white/5 text-white/75 hover:bg-white/10 hover:text-white'
                  }`
                }
                end={link.path === '/admin'}
                onClick={() => setSidebarOpen(false)}
                to={link.path}
              >
                <span className="text-base">{link.icon}</span>
                <span>{link.label}</span>
              </NavLink>
              )
            )}
          </nav>

          <div className="mt-auto pt-6">
            <button
              className="flex w-full items-center gap-3 rounded-2xl border border-white/10 px-4 py-3 text-left text-sm font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white"
              onClick={handleLogout}
              type="button"
            >
              <span className="text-base">{'\u{1F6AA}'}</span>
              <span>Logout</span>
            </button>
          </div>
        </aside>

        <div className="flex-1 lg:min-w-0">
          <header className="sticky top-0 z-30 border-b border-gray-200/80 bg-white/95 backdrop-blur">
            <div className="flex flex-col gap-4 px-4 py-4 sm:px-6 lg:px-8">
              <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
                <div className="flex items-start gap-3">
                  <button
                    className="rounded-2xl border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 lg:hidden"
                    onClick={() => setSidebarOpen(true)}
                    type="button"
                  >
                    Menu
                  </button>
                  <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-gray-400">{eyebrow}</p>
                    <h2 className="mt-2 text-2xl font-bold text-gray-900 lg:text-3xl">{title}</h2>
                    {subtitle && (
                      <p className="mt-2 max-w-3xl text-sm text-gray-600">{subtitle}</p>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-beige-100 px-4 py-2 text-sm font-medium text-gray-700">
                    {todayLabel}
                  </span>
                  {actions}
                  <button
                    className="rounded-full bg-red-50 px-4 py-2 text-sm font-medium text-red-600 transition-colors hover:bg-red-100"
                    onClick={handleLogout}
                    type="button"
                  >
                    🚪 Logout
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {adminLinks.filter((l) => !l.divider).map((link) => (
                  <NavLink
                    key={link.path}
                    className={({ isActive }) =>
                      `rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-gray-900 text-white'
                          : 'bg-beige-100 text-gray-700 hover:bg-beige-200'
                      }`
                    }
                    end={link.path === '/admin'}
                    to={link.path}
                  >
                    {link.shortLabel}
                  </NavLink>
                ))}
              </div>
            </div>
          </header>

          <main className="px-4 py-6 sm:px-6 lg:px-8">{children}</main>
        </div>
      </div>
    </div>
  );
};

export default AdminShell;
