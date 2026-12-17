import React, { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Library,
  Route,
  ClipboardCheck,
  MessageSquareHeart,
  CheckSquare,
  BarChart3,
  Calendar,
  Megaphone,
  History,
  Settings,
  Menu,
  X,
  LogOut,
  Compass,
  Globe,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useStore } from '../lib/store';

const ADMIN_NAV = [
  { group: 'Overview', items: [
    { to: '/admin', label: 'Founder Dashboard', icon: LayoutDashboard, end: true },
    { to: '/admin/members', label: 'Members & Applications', icon: Users },
    { to: '/admin/progress', label: 'Progress & Reports', icon: BarChart3 },
  ]},
  { group: 'Curriculum', items: [
    { to: '/admin/content', label: 'Content Library', icon: Library },
    { to: '/admin/pathways', label: 'Pathway Builder', icon: Route },
    { to: '/admin/assignments', label: 'Assignments & Reviews', icon: ClipboardCheck },
    { to: '/admin/reflections', label: 'Shared Reflections', icon: MessageSquareHeart },
    { to: '/admin/assessments', label: 'Assessments', icon: CheckSquare },
  ]},
  { group: 'Operations', items: [
    { to: '/admin/sessions', label: 'Mentorship Sessions', icon: Calendar },
    { to: '/admin/announcements', label: 'Announcements', icon: Megaphone },
    { to: '/admin/audit-logs', label: 'Audit Logs', icon: History },
    { to: '/admin/settings', label: 'Platform Settings', icon: Settings },
  ]},
];

export const AdminLayout: React.FC = () => {
  const { currentUser, signOut } = useStore();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const handleSignOut = () => {
    signOut();
    navigate('/');
  };

  return (
    <div className="flex min-h-screen bg-[#F3EFE8] text-[#14243A]">
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#0D1826]/60 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Executive Deep Navy Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-[#14243A] text-white transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
          <Link to="/admin" onClick={() => setSidebarOpen(false)}>
            <BrandLogo variant="light" compact />
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1.5 text-white/70 lg:hidden"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="border-b border-white/10 px-5 py-3">
          <span className="inline-flex items-center rounded-full bg-[#C49B5D]/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#E5C890]">
            {currentUser?.role === 'founder' ? 'Founder · Super Admin' : 'Content Administrator'}
          </span>
        </div>

        <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-5" aria-label="Admin navigation">
          {ADMIN_NAV.map((section) => (
            <div key={section.group}>
              <p className="mb-1.5 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-white/40">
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
                          ? 'bg-[#C49B5D] text-[#14243A] shadow-sm font-semibold'
                          : 'text-white/75 hover:bg-white/8 hover:text-white'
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

        <div className="space-y-1.5 border-t border-white/10 p-4">
          <Link
            to="/portal"
            className="flex items-center gap-2 rounded-xl bg-white/8 px-3 py-2 text-xs font-medium text-white/85 transition hover:bg-white/14"
          >
            <Compass className="h-4 w-4" />
            Member Portal View
          </Link>
          <Link
            to="/"
            className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-white/70 transition hover:bg-white/8 hover:text-white"
          >
            <Globe className="h-4 w-4" />
            Public Website
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-rose-300 transition hover:bg-rose-500/15"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#14243A]/10 bg-[#FAF8F4]/95 px-4 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl border border-[#14243A]/12 bg-white p-2 text-[#14243A] lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <p className="text-xs font-medium text-[#6C7888]">Founder &amp; Admin Console</p>
              <p className="text-sm font-semibold text-[#14243A]">
                No-code management for books, teachings, pathways &amp; members
              </p>
            </div>
          </div>
          <div className="hidden items-center gap-2 sm:flex">
            <span className="rounded-full bg-[#E6EBE3] px-3 py-1 text-[11px] font-semibold text-[#3F5239]">
              Changes sync live across portal
            </span>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-7 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
