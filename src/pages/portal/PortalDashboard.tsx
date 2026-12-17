import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Headphones,
  PlaySquare,
  ClipboardList,
  Calendar,
  Megaphone,
  Infinity as InfinityIcon,
  Compass,
  CheckCircle2,
} from 'lucide-react';
import { useStore } from '../../lib/store';
import { Badge, ProgressBar } from '../../components/ui';
import { formatDateTime, formatShortDate } from '../../lib/mediaEmbeds';

export const PortalDashboard: React.FC = () => {
  const { currentUser, state } = useStore();
  const memberId = currentUser?.id ?? '';

  const myProgress = state.progress.filter((p) => p.memberId === memberId && p.status === 'completed');
  const totalChapters = state.books
    .filter((b) => b.status === 'published')
    .reduce((sum, b) => sum + b.chapters.length, 0);
  const completedChapters = myProgress.filter((p) => p.itemType === 'chapter').length;

  const publishedSpotify = state.teachings.filter((t) => t.type === 'spotify' && t.status === 'published');
  const completedSpotify = myProgress.filter((p) => p.itemType === 'spotify').length;

  const publishedYouTube = state.teachings.filter((t) => t.type === 'youtube' && t.status === 'published');
  const completedYouTube = myProgress.filter((p) => p.itemType === 'youtube').length;

  const publishedAssignments = state.assignments.filter((a) => a.status === 'published');
  const mySubmissions = state.submissions.filter((s) => s.memberId === memberId);

  const upcomingSessions = state.sessions.filter((s) => s.isVisible);
  const announcements = state.announcements.filter((a) => a.status === 'published').slice(0, 2);

  // Pick next unfinished pathway item for "Continue Learning"
  const nextItem = (() => {
    for (const pathway of state.pathways.filter((p) => p.isActive)) {
      const sorted = [...pathway.items].sort((a, b) => a.order - b.order);
      for (const item of sorted) {
        const done = myProgress.some((p) => p.itemType === item.itemType && p.itemId === item.itemRefId);
        if (!done) {
          if (item.itemType === 'book') {
            const b = state.books.find((x) => x.id === item.itemRefId);
            if (b) return { label: b.title, type: 'Book', pathway: pathway.title, to: `/portal/books/${b.id}` };
          }
          if (item.itemType === 'spotify' || item.itemType === 'youtube') {
            const t = state.teachings.find((x) => x.id === item.itemRefId);
            if (t) return { label: t.title, type: item.itemType === 'spotify' ? 'Spotify Teaching' : 'YouTube Teaching', pathway: pathway.title, to: `/portal/${item.itemType}` };
          }
          if (item.itemType === 'assignment') {
            const a = state.assignments.find((x) => x.id === item.itemRefId);
            if (a) return { label: a.title, type: 'Assignment', pathway: pathway.title, to: '/portal/assignments' };
          }
        }
      }
    }
    return null;
  })();

  const firstName = currentUser?.preferredName || currentUser?.fullName.split(' ')[0] || 'Member';

  return (
    <div className="space-y-7">
      {/* Welcome Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-[#14243A] p-7 text-white sm:p-9">
        <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#C49B5D]/15 blur-2xl" />
        <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5C890]/30 bg-[#C49B5D]/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#E5C890]">
              <InfinityIcon className="h-3 w-3" /> Continuous Journey · No Graduation Date
            </span>
            <h1 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Welcome back, {firstName}.
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/75">
              Move thoughtfully at your own pace. There is more to become — read, listen, watch, reflect, and apply whenever you are ready.
            </p>
          </div>
          <Link
            to="/portal/hub"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#C49B5D] px-5 py-3 text-sm font-semibold text-[#14243A] transition hover:bg-[#D4AD72]"
          >
            <Compass className="h-4 w-4" />
            Explore Complete Library
          </Link>
        </div>
      </section>

      {/* Continue Learning Card */}
      <section className="rounded-2xl border border-[#C49B5D]/35 bg-white p-6 shadow-xs sm:p-7">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#A67F43]">
              Continue Learning
            </p>
            {nextItem ? (
              <>
                <h2 className="mt-1 font-display text-xl font-bold text-[#14243A]">
                  {nextItem.label}
                </h2>
                <p className="mt-1 text-xs text-[#606D7E]">
                  {nextItem.type} · Pathway: <span className="font-semibold text-[#14243A]">{nextItem.pathway}</span>
                </p>
              </>
            ) : (
              <>
                <h2 className="mt-1 flex items-center gap-2 font-display text-xl font-bold text-[#14243A]">
                  <CheckCircle2 className="h-5 w-5 text-[#6F8268]" /> You are up to date with current items
                </h2>
                <p className="mt-1 text-xs text-[#606D7E]">
                  Your membership remains active. Revisit past books or reflections anytime as new teachings are added.
                </p>
              </>
            )}
          </div>
          <Link
            to={nextItem ? nextItem.to : '/portal/reflections'}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#14243A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E3350]"
          >
            {nextItem ? 'Resume Activity' : 'Open Journal'}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Calm Personal Progress Summary (NO competitive leaderboard) */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: 'Book Chapters Read',
            value: `${completedChapters} / ${totalChapters}`,
            pct: totalChapters ? (completedChapters / totalChapters) * 100 : 0,
            icon: BookOpen,
            to: '/portal/books',
            tone: 'navy' as const,
          },
          {
            label: 'Spotify Teachings',
            value: `${completedSpotify} / ${publishedSpotify.length}`,
            pct: publishedSpotify.length ? (completedSpotify / publishedSpotify.length) * 100 : 0,
            icon: Headphones,
            to: '/portal/spotify',
            tone: 'sage' as const,
          },
          {
            label: 'YouTube Teachings',
            value: `${completedYouTube} / ${publishedYouTube.length}`,
            pct: publishedYouTube.length ? (completedYouTube / publishedYouTube.length) * 100 : 0,
            icon: PlaySquare,
            to: '/portal/youtube',
            tone: 'gold' as const,
          },
          {
            label: 'Assignments Submitted',
            value: `${mySubmissions.length} / ${publishedAssignments.length}`,
            pct: publishedAssignments.length ? (mySubmissions.length / publishedAssignments.length) * 100 : 0,
            icon: ClipboardList,
            to: '/portal/assignments',
            tone: 'navy' as const,
          },
        ].map(({ label, value, pct, icon: Icon, to, tone }) => (
          <Link
            key={label}
            to={to}
            className="group rounded-2xl border border-[#14243A]/10 bg-white p-5 transition hover:border-[#C49B5D]/50 hover:shadow-sm"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#606D7E]">{label}</span>
              <Icon className="h-4 w-4 text-[#A67F43]" />
            </div>
            <p className="mt-3 font-display text-2xl font-bold text-[#14243A]">{value}</p>
            <div className="mt-3">
              <ProgressBar value={pct} tone={tone} />
            </div>
          </Link>
        ))}
      </section>

      {/* Sessions & Announcements */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-[#14243A]/10 bg-white p-6">
          <div className="flex items-center justify-between">
            <h3 className="flex items-center gap-2 font-display text-base font-bold text-[#14243A]">
              <Calendar className="h-4 w-4 text-[#A67F43]" /> Upcoming Mentorship Sessions
            </h3>
            <Link to="/portal/sessions" className="text-xs font-semibold text-[#A67F43] hover:underline">
              View all
            </Link>
          </div>
          <div className="mt-4 space-y-3">
            {upcomingSessions.length === 0 ? (
              <p className="text-sm text-[#6C7888]">No sessions scheduled right now.</p>
            ) : (
              upcomingSessions.slice(0, 2).map((s) => (
                <div key={s.id} className="rounded-xl bg-[#FAF8F4] p-4">
                  <p className="text-sm font-bold text-[#14243A]">{s.title}</p>
                  <p className="mt-1 text-xs font-medium text-[#A67F43]">
                    {formatDateTime(s.startsAt)} · {s.timezone}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#525F70]">{s.description}</p>
                </div>
              ))
            )}
          </div>
        </section>

        <section className="rounded-2xl border border-[#14243A]/10 bg-white p-6">
          <div className="flex items-center justify-between">
            <h3 className="flex items-center gap-2 font-display text-base font-bold text-[#14243A]">
              <Megaphone className="h-4 w-4 text-[#A67F43]" /> Latest Announcements
            </h3>
            <Link to="/portal/announcements" className="text-xs font-semibold text-[#A67F43] hover:underline">
              View all
            </Link>
          </div>
          <div className="mt-4 space-y-3">
            {announcements.map((a) => (
              <div key={a.id} className="rounded-xl bg-[#FAF8F4] p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-bold text-[#14243A]">{a.title}</p>
                  <Badge tone="neutral">{formatShortDate(a.publishedAt)}</Badge>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#525F70]">{a.body}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
