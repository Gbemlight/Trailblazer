import React, { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Compass,
  BookOpen,
  Headphones,
  PlaySquare,
  Route,
  ClipboardList,
  BookMarked,
  CheckSquare,
  TrendingUp,
  Calendar,
  Megaphone,
  Settings,
  HelpCircle,
  Bell,
  Menu,
  X,
  LogOut,
  ShieldCheck,
  Globe,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useStore } from '../lib/store';
import { formatShortDate } from '../lib/mediaEmbeds';

const PORTAL_NAV = [
  { group: 'Journey', items: [
    { to: '/portal', label: 'Dashboard', icon: LayoutDashboard, end: true },
    { to: '/portal/hub', label: 'Learning Hub', icon: Compass },
    { to: '/portal/pathways', label: 'Learning Pathways', icon: Route },
  ]},
  { group: 'Library', items: [
    { to: '/portal/books', label: 'My Bookshelf', icon: BookOpen },
    { to: '/portal/spotify', label: 'Spotify Teachings', icon: Headphones },
    { to: '/portal/youtube', label: 'YouTube Teachings', icon: PlaySquare },
  ]},
  { group: 'Growth & Practice', items: [
    { to: '/portal/assignments', label: 'Assignments', icon: ClipboardList },
    { to: '/portal/reflections', label: 'Reflection Journal', icon: BookMarked },
    { to: '/portal/assessments', label: 'Assessments', icon: CheckSquare },
    { to: '/portal/progress', label: 'My Progress', icon: TrendingUp },
  ]},
  { group: 'Community', items: [
    { to: '/portal/sessions', label: 'Mentorship Sessions', icon: Calendar },
    { to: '/portal/announcements', label: 'Announcements', icon: Megaphone },
    { to: '/portal/settings', label: 'Profile & Settings', icon: Settings },
    { to: '/portal/help', label: 'Help / Contact', icon: HelpCircle },
  ]},
];

export const PortalLayout: React.FC = () => {
  const { currentUser, isAdmin, state, signOut, markNotificationRead, markAllNotificationsRead } = useStore();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const navigate = useNavigate();

  const myNotifs = state.notifications.filter((n) => n.recipientId === currentUser?.id);
  const unreadCount = myNotifs.filter((n) => !n.isRead).length;

  const handleSignOut = () => {
    signOut();
    navigate('/');
  };

  return (
    <div className="flex min-h-screen bg-[#F5F2EB] text-[#14243A]">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#0D1826]/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-[#14243A]/10 bg-[#FAF8F4] transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-[#14243A]/8 px-5">
          <Link to="/portal" onClick={() => setSidebarOpen(false)}>
            <BrandLogo compact />
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1.5 text-[#525F70] lg:hidden"
            aria-label="Close navigation"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-5" aria-label="Member portal navigation">
          {PORTAL_NAV.map((section) => (
            <div key={section.group}>
              <p className="mb-1.5 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#838F9E]">
                {section.group}
              </p>
              <div className="space-y-0.5">
                {section.items.map(({ to, label, icon: Icon, end }) => (
                  <NavLink
                    key={to}
                    to={to}
                    end={end}
                    onClick={() => setSidebarOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-xl px-3 py-2 text-[13.5px] font-medium transition ${
                        isActive
                          ? 'bg-[#14243A] text-white shadow-sm'
                          : 'text-[#425063] hover:bg-[#14243A]/6 hover:text-[#14243A]'
                      }`
                    }
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span className="truncate">{label}</span>
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>

        <div className="border-t border-[#14243A]/10 p-4">
          <div className="rounded-xl bg-[#E6EBE3]/70 p-3">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#3F5239]">
              Continuous Membership
            </p>
            <p className="mt-0.5 text-[11px] leading-relaxed text-[#4C5F46]">
              Learn at your own pace. There is no graduation date.
            </p>
          </div>
          <div className="mt-3 flex flex-col gap-1.5">
            {isAdmin && (
              <Link
                to="/admin"
                className="flex items-center gap-2 rounded-xl border border-[#C49B5D]/35 bg-[#C49B5D]/12 px-3 py-2 text-xs font-semibold text-[#7F5F29] transition hover:bg-[#C49B5D]/20"
              >
                <ShieldCheck className="h-4 w-4" />
                Switch to Founder / Admin
              </Link>
            )}
            <Link
              to="/"
              className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-[#525F70] transition hover:bg-[#14243A]/6 hover:text-[#14243A]"
            >
              <Globe className="h-4 w-4" />
              Public Website
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-[#7A3B3B] transition hover:bg-rose-50"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#14243A]/8 bg-[#FAF8F4]/90 px-4 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl border border-[#14243A]/12 bg-white p-2 text-[#14243A] lg:hidden"
              aria-label="Open navigation"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="hidden sm:block">
              <p className="text-xs font-medium text-[#6C7888]">Member Portal</p>
              <p className="text-sm font-semibold text-[#14243A]">
                {currentUser?.fullName}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Notifications */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen((o) => !o)}
                className="relative rounded-xl border border-[#14243A]/10 bg-white p-2 text-[#14243A] transition hover:bg-[#F3EFE7]"
                aria-label="Notifications"
              >
                <Bell className="h-4.5 w-4.5" />
                {unreadCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-[#C49B5D] text-[10px] font-bold text-[#14243A]">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <>
                  <div className="fixed inset-0 z-30" onClick={() => setNotifOpen(false)} />
                  <div className="absolute right-0 z-40 mt-2 w-80 overflow-hidden rounded-2xl border border-[#14243A]/10 bg-white shadow-xl">
                    <div className="flex items-center justify-between border-b border-[#14243A]/8 px-4 py-3">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#14243A]">
                        Notifications
                      </span>
                      {unreadCount > 0 && (
                        <button
                          type="button"
                          onClick={markAllNotificationsRead}
                          className="text-[11px] font-semibold text-[#A67F43] hover:underline"
                        >
                          Mark all read
                        </button>
                      )}
                    </div>
                    <div className="max-h-72 overflow-y-auto divide-y divide-[#14243A]/6">
                      {myNotifs.length === 0 ? (
                        <p className="px-4 py-8 text-center text-xs text-[#6C7888]">
                          You’re all caught up.
                        </p>
                      ) : (
                        myNotifs.map((n) => (
                          <button
                            key={n.id}
                            type="button"
                            onClick={() => {
                              markNotificationRead(n.id);
                              setNotifOpen(false);
                              if (n.linkPath) navigate(n.linkPath);
                            }}
                            className={`flex w-full flex-col items-start gap-1 px-4 py-3 text-left transition hover:bg-[#FAF8F4] ${
                              n.isRead ? 'opacity-70' : 'bg-[#C49B5D]/[0.06]'
                            }`}
                          >
                            <p className="text-xs font-medium leading-snug text-[#14243A]">
                              {n.message}
                            </p>
                            <span className="text-[10px] text-[#7B8797]">
                              {formatShortDate(n.createdAt)}
                            </span>
                          </button>
                        ))
                      )}
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#14243A] font-display text-xs font-bold text-[#E5C890]">
              {(currentUser?.preferredName || currentUser?.fullName || 'M')[0].toUpperCase()}
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-7 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
