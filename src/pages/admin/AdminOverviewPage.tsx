import React from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  Library,
  ClipboardCheck,
  UserPlus,
  BookOpen,
  Headphones,
  PlaySquare,
  Route,
  Megaphone,
  AlertCircle,
  ArrowRight,
  History,
} from 'lucide-react';
import { useStore } from '../../lib/store';
import { Badge } from '../../components/ui';
import { formatShortDate } from '../../lib/mediaEmbeds';

const OPEN_DECISIONS = [
  'Admission model (currently set dynamically in Settings)',
  'Membership fees (free / paid — no checkout built yet)',
  'Final domain, hosting & approved business email',
  'Final brand guide & high-res book cover artwork',
  'Official Spotify & YouTube URLs / playlists',
  'Default reflection privacy & live session cadence',
  'Age eligibility / safeguarding policy',
];

export const AdminOverviewPage: React.FC = () => {
  const { state } = useStore();
  const activeMembers = state.users.filter((u) => u.role === 'member' && u.status === 'active').length;
  const pendingApps = state.applications.filter((a) => a.status === 'pending').length;
  const totalContent =
    state.books.filter((b) => b.status === 'published').length +
    state.teachings.filter((t) => t.status === 'published').length;
  const toReview = state.submissions.filter((s) => s.status === 'submitted').length;

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge tone="gold">Founder &amp; Admin Workspace</Badge>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#14243A]">
            The Trailblazers Operations
          </h1>
          <p className="mt-1 text-sm text-[#525F70]">
            Add books, Spotify/YouTube teachings, pathways, assignments, and announcements without code changes.
          </p>
        </div>
        <Link
          to="/admin/content"
          className="inline-flex items-center gap-2 rounded-xl bg-[#14243A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E3350]"
        >
          Manage Content Library <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* KPI Strip */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Active Members', value: activeMembers, icon: Users, to: '/admin/members' },
          { label: 'Pending Applications', value: pendingApps, icon: UserPlus, to: '/admin/members', highlight: pendingApps > 0 },
          { label: 'Published Library Items', value: totalContent, icon: Library, to: '/admin/content' },
          { label: 'Submissions to Review', value: toReview, icon: ClipboardCheck, to: '/admin/assignments', highlight: toReview > 0 },
        ].map(({ label, value, icon: Icon, to, highlight }) => (
          <Link
            key={label}
            to={to}
            className={`rounded-2xl border p-5 transition hover:shadow-sm ${
              highlight
                ? 'border-[#C49B5D]/50 bg-[#C49B5D]/[0.08]'
                : 'border-[#14243A]/10 bg-white'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#606D7E]">{label}</span>
              <Icon className="h-4.5 w-4.5 text-[#A67F43]" />
            </div>
            <p className="mt-3 font-display text-3xl font-bold text-[#14243A]">{value}</p>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="rounded-2xl border border-[#14243A]/10 bg-white p-6">
        <h2 className="font-display text-base font-bold text-[#14243A]">Quick No-Code Actions</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {[
            { label: 'Add / Edit Book', icon: BookOpen, to: '/admin/content' },
            { label: 'Add Spotify Episode', icon: Headphones, to: '/admin/content' },
            { label: 'Add YouTube Video', icon: PlaySquare, to: '/admin/content' },
            { label: 'Build Pathway', icon: Route, to: '/admin/pathways' },
            { label: 'Post Announcement', icon: Megaphone, to: '/admin/announcements' },
          ].map(({ label, icon: Icon, to }) => (
            <Link
              key={label}
              to={to}
              className="flex items-center gap-2.5 rounded-xl border border-[#14243A]/10 bg-[#FAF8F4] px-4 py-3 text-xs font-semibold text-[#14243A] transition hover:border-[#C49B5D] hover:bg-white"
            >
              <Icon className="h-4 w-4 text-[#A67F43]" />
              {label}
            </Link>
          ))}
        </div>
      </div>

      {/* Two-Column Summary */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-[#14243A]/10 bg-white p-6">
          <div className="flex items-center justify-between">
            <h3 className="flex items-center gap-2 font-display text-base font-bold text-[#14243A]">
              <AlertCircle className="h-4 w-4 text-[#A67F43]" /> Open Decisions (Brief §20)
            </h3>
            <Link to="/admin/settings" className="text-xs font-semibold text-[#A67F43] hover:underline">
              Configure
            </Link>
          </div>
          <p className="mt-1 text-xs text-[#6C7888]">
            Intentionally left open until confirmed by Oluwaferanmi Famawode (PD):
          </p>
          <ul className="mt-4 space-y-2 text-xs text-[#4C596A]">
            {OPEN_DECISIONS.map((item) => (
              <li key={item} className="flex items-start gap-2 rounded-lg bg-[#FAF8F4] px-3 py-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C49B5D]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-[#14243A]/10 bg-white p-6">
          <div className="flex items-center justify-between">
            <h3 className="flex items-center gap-2 font-display text-base font-bold text-[#14243A]">
              <History className="h-4 w-4 text-[#A67F43]" /> Recent Audit Activity
            </h3>
            <Link to="/admin/audit-logs" className="text-xs font-semibold text-[#A67F43] hover:underline">
              Full log
            </Link>
          </div>
          <div className="mt-4 divide-y divide-[#14243A]/8">
            {state.auditLogs.slice(0, 6).map((log) => (
              <div key={log.id} className="flex items-start justify-between gap-3 py-3 text-xs">
                <div>
                  <p className="font-semibold text-[#14243A]">{log.action}</p>
                  <p className="text-[#6C7888]">
                    {log.target} · by {log.actorName}
                  </p>
                </div>
                <span className="shrink-0 text-[11px] text-[#7B8797]">
                  {formatShortDate(log.createdAt)}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
