import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Headphones,
  PlaySquare,
  Feather,
  Compass,
  Infinity as InfinityIcon,
  ShieldCheck,
  UserCheck,
  CheckCircle2,
} from 'lucide-react';
import { useStore } from '../../lib/store';
import { BookCover } from '../../components/BookCover';
import { SectionHeading, Badge } from '../../components/ui';

export const HomePage: React.FC = () => {
  const { state } = useStore();
  const publishedBooks = state.books.filter((b) => b.status === 'published' && b.publicPreview);

  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#14243A]/8 bg-[#FAF8F4]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(196,155,93,0.12),transparent_42%),radial-gradient(circle_at_12%_80%,rgba(124,141,116,0.12),transparent_40%)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C49B5D]/35 bg-white/80 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#7F5F29] shadow-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C49B5D]" />
              {state.settings.tagline}
            </div>

            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-[#14243A] sm:text-5xl lg:text-[62px]">
              {state.settings.heroHeadline}
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#4C596A]">
              {state.settings.positioningStatement}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                to="/join"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#14243A] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1E3350]"
              >
                Join / Enquire
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/library"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#14243A]/15 bg-white px-6 py-3.5 text-sm font-semibold text-[#14243A] transition hover:bg-[#F3EFE7]"
              >
                <BookOpen className="h-4 w-4 text-[#A67F43]" />
                Explore Founder’s Library
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-[#14243A]/10 pt-6 text-xs font-medium text-[#525F70]">
              <span className="inline-flex items-center gap-2">
                <UserCheck className="h-4 w-4 text-[#7C8D74]" />
                Founder-led (not a marketplace)
              </span>
              <span className="inline-flex items-center gap-2">
                <InfinityIcon className="h-4 w-4 text-[#C49B5D]" />
                Continuous, no-graduation journey
              </span>
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#14243A]" />
                Private reflections &amp; member space
              </span>
            </div>
          </div>

          {/* Editorial Mountain / Journey Visual Panel */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-[#14243A]/10 bg-[#14243A] p-8 text-white shadow-2xl sm:p-10">
              <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#C49B5D]/15 blur-2xl" />
              <div className="pointer-events-none absolute -bottom-16 -left-10 h-56 w-56 rounded-full bg-[#7C8D74]/20 blur-2xl" />

              <div className="relative z-10">
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#E5C890]">
                  The Learning Rhythm
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight">
                  One permanent home for intentional becoming.
                </h2>

                {/* Refined Mountain Horizon SVG Motif */}
                <div className="my-7 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                  <svg viewBox="0 0 360 120" fill="none" className="h-28 w-full" aria-hidden="true">
                    <path
                      d="M0 105L78 46L134 80L212 22L286 74L360 36V120H0V105Z"
                      fill="url(#mtnGrad)"
                    />
                    <path
                      d="M0 105L78 46L134 80L212 22L286 74L360 36"
                      stroke="#E5C890"
                      strokeWidth="1.5"
                      strokeOpacity="0.65"
                    />
                    <path
                      d="M42 118C90 98 118 88 156 80C194 72 206 48 212 26"
                      stroke="#FAF8F4"
                      strokeWidth="1.4"
                      strokeDasharray="3 5"
                      strokeOpacity="0.6"
                    />
                    <circle cx="212" cy="22" r="4" fill="#E5C890" />
                    <defs>
                      <linearGradient id="mtnGrad" x1="180" y1="22" x2="180" y2="120" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#C49B5D" stopOpacity="0.28" />
                        <stop offset="1" stopColor="#14243A" stopOpacity="0.05" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  {[
                    { label: 'READ', sub: 'Books & chapters' },
                    { label: 'LISTEN', sub: 'Spotify teachings' },
                    { label: 'WATCH', sub: 'YouTube teachings' },
                    { label: 'REFLECT & APPLY', sub: 'Journal & practice' },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-white/10 bg-white/[0.05] px-3.5 py-3"
                    >
                      <p className="font-display font-bold tracking-wider text-[#E5C890]">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-white/65">{item.sub}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THREE FIRST-CLASS LEARNING FORMATS */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Learning System"
          title="Three first-class sources, one coherent journey"
          description="Books, Spotify audio teachings, and YouTube video teachings are woven into structured learning pathways — paired with honest completion tracking, private reflection, and practical application."
          align="center"
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            {
              icon: BookOpen,
              mode: 'READ',
              title: 'Founder’s Books',
              desc: 'Chapter-level reading progress, controlled member access, reading notes, and prompts tied directly to each book or letter.',
              accent: 'bg-[#14243A] text-[#E5C890]',
            },
            {
              icon: Headphones,
              mode: 'LISTEN',
              title: 'Spotify Teachings',
              desc: 'Audio teachings embedded officially from Spotify, organised into pathways with optional transcripts, reflection prompts, and self-confirmation.',
              accent: 'bg-[#E6EBE3] text-[#354B31]',
            },
            {
              icon: PlaySquare,
              mode: 'WATCH',
              title: 'YouTube Teachings',
              desc: 'Video teachings rendered via official YouTube embeds alongside study notes, honest completion actions, and optional check-ins.',
              accent: 'bg-[#C49B5D]/18 text-[#7F5F29]',
            },
          ].map(({ icon: Icon, mode, title, desc, accent }) => (
            <div
              key={mode}
              className="group flex flex-col rounded-2xl border border-[#14243A]/10 bg-white p-7 transition duration-200 hover:-translate-y-0.5 hover:shadow-lg"
            >
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${accent}`}>
                <Icon className="h-5.5 w-5.5" />
              </div>
              <span className="mt-5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#A67F43]">
                {mode}
              </span>
              <h3 className="mt-1 font-display text-xl font-bold text-[#14243A]">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#525F70]">{desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-4 rounded-2xl border border-[#14243A]/10 bg-[#F3EFE7] p-6 sm:grid-cols-2 sm:p-8">
          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#14243A] shadow-xs">
              <Feather className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-display text-base font-bold text-[#14243A]">
                REFLECT — Private by Default
              </h4>
              <p className="mt-1 text-sm text-[#525F70]">
                Record personal reflections connected to any chapter, audio teaching, or video. Keep them private to you, share with the founder, or submit for review.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#14243A] shadow-xs">
              <Compass className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-display text-base font-bold text-[#14243A]">
                APPLY — Real-Life Mentorship
              </h4>
              <p className="mt-1 text-sm text-[#525F70]">
                Complete practical assignments at your own pace and receive direct feedback from the founder where enabled — never a competitive leaderboard.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FOUNDER'S LIBRARY PREVIEW */}
      <section className="border-y border-[#14243A]/8 bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Founder’s Library"
              title="Foundational books in the expanding catalogue"
              description="Preview the initial three titles from Oluwaferanmi Famawode. Full digital reading materials, chapter lists, and reflections stay protected inside the member portal."
            />
            <Link
              to="/library"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#14243A] hover:text-[#A67F43]"
            >
              View full catalogue <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {publishedBooks.slice(0, 3).map((book) => (
              <article key={book.id} className="flex flex-col">
                <div className="mx-auto w-full max-w-[260px] transition duration-300 hover:-translate-y-1">
                  <BookCover book={book} />
                </div>
                <div className="mt-6 flex flex-1 flex-col text-center">
                  <h3 className="font-display text-lg font-bold text-[#14243A]">{book.title}</h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#525F70]">
                    {book.description}
                  </p>
                  <div className="mt-4">
                    <Badge tone="neutral">{book.chapters.length} provisional chapters</Badge>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CONTINUOUS JOURNEY & MEET THE FOUNDER */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Founder Preview Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#14243A]/10 bg-white p-8 sm:p-10 lg:col-span-7">
            <div>
              <Badge tone="gold">Meet the Founder</Badge>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#14243A]">
                {state.settings.founderName}{' '}
                <span className="font-normal text-[#7B8797]">(PD)</span>
              </h2>
              <p className="mt-1 text-sm font-medium text-[#A67F43]">
                Founder &amp; Primary Mentor — The Trailblazers
              </p>

              <div className="mt-6 grid gap-6 sm:grid-cols-[140px_1fr] sm:items-start">
                <div className="flex aspect-[4/5] w-full flex-col items-center justify-center rounded-2xl border border-dashed border-[#14243A]/20 bg-[#F3EFE7] p-4 text-center">
                  <span className="font-display text-2xl font-bold text-[#14243A]/50">PD</span>
                  <span className="mt-1 text-[10px] leading-snug text-[#6C7888]">
                    Approved founder portrait pending
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-[#4E5B6C] sm:text-[15px]">
                  {state.settings.founderBio}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#14243A]/8 pt-6">
              <Link
                to="/founder"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#14243A] hover:text-[#A67F43]"
              >
                Read founder profile <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/philosophy"
                className="text-sm font-medium text-[#606D7E] hover:text-[#14243A]"
              >
                Our learning philosophy
              </Link>
            </div>
          </div>

          {/* Continuous Principle Card */}
          <div className="flex flex-col justify-between rounded-3xl bg-[#14243A] p-8 text-white sm:p-10 lg:col-span-5">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E5C890]/30 bg-[#C49B5D]/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#E5C890]">
                <InfinityIcon className="h-3.5 w-3.5" /> Non-Negotiable Principle
              </span>
              <h3 className="mt-5 font-display text-2xl font-bold leading-snug">
                Completion is not graduation.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/75">
                The Trailblazers is an ongoing mentorship community — not a cohort course with a closing date.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-white/85">
                {[
                  'No compulsory graduation or final exit exam',
                  'Move at your own individual pace',
                  'Retain full access after finishing current pathways',
                  'Grow alongside new books and teachings as they arrive',
                  'Choose freely to pause or leave at any time',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E5C890]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              to="/how-it-works"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-[#C49B5D] px-5 py-3 text-sm font-semibold text-[#14243A] transition hover:bg-[#D2AB6F]"
            >
              See How It Works
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-[#C49B5D]/30 bg-gradient-to-br from-[#F3EFE7] via-[#FAF8F4] to-[#E6EBE3]/60 px-6 py-14 text-center sm:px-12">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#A67F43]">
            Begin When You Are Ready
          </p>
          <h2 className="mx-auto mt-3 max-w-2xl font-display text-3xl font-bold tracking-tight text-[#14243A] sm:text-4xl">
            Step into a calmer, deeper rhythm of personal growth.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-[#525F70]">
            Enquire about joining The Trailblazers, or sign in to continue your current pathway inside the Member Portal.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/join"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#14243A] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#1E3350]"
            >
              Join / Enquire <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/sign-in"
              className="inline-flex items-center justify-center rounded-xl border border-[#14243A]/15 bg-white px-6 py-3.5 text-sm font-semibold text-[#14243A] transition hover:bg-[#FAF8F4]"
            >
              Member Sign In / Preview Portal
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
