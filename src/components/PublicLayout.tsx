import React, { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { Menu, X, ArrowRight, ShieldCheck, LayoutDashboard } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useStore } from '../lib/store';

const NAV_LINKS = [
  { to: '/about', label: 'About' },
  { to: '/founder', label: 'Founder' },
  { to: '/philosophy', label: 'Philosophy' },
  { to: '/library', label: 'Library' },
  { to: '/how-it-works', label: 'How It Works' },
  { to: '/faq', label: 'FAQ' },
];

export const PublicLayout: React.FC = () => {
  const { currentUser, isAdmin, state } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F4] text-[#14243A]">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-[#14243A]/8 bg-[#FAF8F4]/90 backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" onClick={() => setMobileOpen(false)}>
            <BrandLogo />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                    isActive
                      ? 'bg-[#14243A]/6 text-[#14243A]'
                      : 'text-[#4A5768] hover:bg-[#14243A]/4 hover:text-[#14243A]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            {currentUser ? (
              <>
                {isAdmin && (
                  <Link
                    to="/admin"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#C49B5D]/40 bg-[#C49B5D]/10 px-3.5 py-2 text-xs font-semibold text-[#7F5F29] transition hover:bg-[#C49B5D]/20"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Admin
                  </Link>
                )}
                <Link
                  to="/portal"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#14243A] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1E3350]"
                >
                  <LayoutDashboard className="h-4 w-4" />
                  Member Portal
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/sign-in"
                  className="rounded-xl px-3.5 py-2 text-sm font-semibold text-[#14243A] transition hover:bg-[#14243A]/5"
                >
                  Member Sign In
                </Link>
                <Link
                  to="/join"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#14243A] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1E3350]"
                >
                  Join / Enquire
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex items-center justify-center rounded-xl border border-[#14243A]/12 bg-white p-2 text-[#14243A] lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileOpen && (
          <div className="border-t border-[#14243A]/10 bg-[#FAF8F4] px-4 pb-6 pt-3 lg:hidden">
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-2.5 text-sm font-medium ${
                      isActive ? 'bg-[#14243A]/8 text-[#14243A]' : 'text-[#445163]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-2.5 text-sm font-medium text-[#445163]"
              >
                Contact
              </Link>
            </div>
            <div className="mt-4 flex flex-col gap-2 border-t border-[#14243A]/10 pt-4">
              {currentUser ? (
                <>
                  <Link
                    to="/portal"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-center gap-2 rounded-xl bg-[#14243A] px-4 py-3 text-sm font-semibold text-white"
                  >
                    Open Member Portal
                  </Link>
                  {isAdmin && (
                    <Link
                      to="/admin"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-center gap-2 rounded-xl border border-[#C49B5D]/40 bg-[#C49B5D]/10 px-4 py-3 text-sm font-semibold text-[#7F5F29]"
                    >
                      Open Founder / Admin
                    </Link>
                  )}
                </>
              ) : (
                <>
                  <Link
                    to="/sign-in"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-center rounded-xl border border-[#14243A]/15 bg-white px-4 py-3 text-sm font-semibold text-[#14243A]"
                  >
                    Member Sign In
                  </Link>
                  <Link
                    to="/join"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-center gap-2 rounded-xl bg-[#14243A] px-4 py-3 text-sm font-semibold text-white"
                  >
                    Join / Enquire <ArrowRight className="h-4 w-4" />
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      {/* Editorial Footer */}
      <footer className="border-t border-[#14243A]/10 bg-[#14243A] text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            <div className="lg:col-span-1">
              <BrandLogo variant="light" />
              <p className="mt-4 text-sm leading-relaxed text-white/65">
                A founder-led mentorship and continuous learning community shaped by the books,
                teachings and guidance of {state.settings.founderName} (PD).
              </p>
              <p className="mt-4 inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium text-[#E5C890]">
                No graduation · Open-ended journey
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#E5C890]">
                Explore
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-white/70">
                <li><Link to="/about" className="transition hover:text-white">About The Trailblazers</Link></li>
                <li><Link to="/founder" className="transition hover:text-white">Meet the Founder</Link></li>
                <li><Link to="/philosophy" className="transition hover:text-white">Learning Philosophy</Link></li>
                <li><Link to="/library" className="transition hover:text-white">Founder’s Library</Link></li>
                <li><Link to="/how-it-works" className="transition hover:text-white">How It Works</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#E5C890]">
                Membership
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-white/70">
                <li><Link to="/join" className="transition hover:text-white">Join / Enquire</Link></li>
                <li><Link to="/sign-in" className="transition hover:text-white">Member Sign In</Link></li>
                <li><Link to="/faq" className="transition hover:text-white">Frequently Asked Questions</Link></li>
                <li><Link to="/contact" className="transition hover:text-white">Contact</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#E5C890]">
                Legal &amp; Notices
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-white/70">
                <li><Link to="/legal/privacy" className="transition hover:text-white">Privacy Notice</Link></li>
                <li><Link to="/legal/terms" className="transition hover:text-white">Terms of Use</Link></li>
                <li><Link to="/legal/copyright" className="transition hover:text-white">Content &amp; Copyright</Link></li>
              </ul>
              <p className="mt-4 text-xs leading-relaxed text-white/45">
                {state.settings.brandStatusNote}
              </p>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} {state.settings.platformName}. Founder: {state.settings.founderName} (PD).</p>
            <p>Independent platform · Official Spotify &amp; YouTube embeds only</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
