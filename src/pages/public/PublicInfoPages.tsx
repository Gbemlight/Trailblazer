import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Headphones,
  PlaySquare,
  Feather,
  Compass,
  ChevronDown,
  Lock,
  ExternalLink,
  ShieldCheck,
  Infinity as InfinityIcon,
} from 'lucide-react';
import { useStore } from '../../lib/store';
import { BookCover } from '../../components/BookCover';
import { Badge, SectionHeading } from '../../components/ui';

export const AboutPage: React.FC = () => {
  const { state } = useStore();
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="About The Trailblazers"
        title="A permanent digital home for founder-led mentorship"
        description={state.settings.positioningStatement}
      />

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-[#14243A]/10 bg-white p-7">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#A67F43]">Vision</p>
          <p className="mt-3 text-[15px] leading-relaxed text-[#3E4C5E]">{state.settings.vision}</p>
        </div>
        <div className="rounded-2xl border border-[#14243A]/10 bg-white p-7">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#A67F43]">Mission</p>
          <p className="mt-3 text-[15px] leading-relaxed text-[#3E4C5E]">{state.settings.mission}</p>
        </div>
      </div>

      <div className="mt-10 rounded-3xl bg-[#14243A] p-8 text-white sm:p-10">
        <Badge tone="gold" className="bg-[#C49B5D]/20 text-[#E5C890] ring-[#C49B5D]/30">
          What makes this different
        </Badge>
        <h3 className="mt-4 font-display text-2xl font-bold">
          Founder-to-mentee — not a mentor marketplace
        </h3>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75">
          Every book, audio teaching, video teaching, pathway, and assignment centres on the work of{' '}
          {state.settings.founderName} (PD). We do not match members to external mentors or force a fixed cohort graduation.
        </p>
        <div className="mt-7 grid gap-4 sm:grid-cols-3">
          {[
            { label: 'Honest Progress', text: 'Self-confirmation paired with reflections & practical application.' },
            { label: 'Individual Pace', text: 'No artificial deadlines or competitive leaderboards.' },
            { label: 'Expanding Library', text: 'New books and teachings slot seamlessly into ongoing journeys.' },
          ].map((item) => (
            <div key={item.label} className="rounded-xl border border-white/10 bg-white/[0.06] p-4">
              <p className="font-display text-sm font-bold text-[#E5C890]">{item.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-white/70">{item.text}</p>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-8 rounded-xl border border-dashed border-[#14243A]/20 bg-[#F3EFE7] px-4 py-3 text-xs text-[#525F70]">
        <strong>Copy approval note:</strong> Vision, mission, values, and purpose statements above are working drafts editable in{' '}
        <span className="font-semibold text-[#14243A]">Admin → Platform Settings</span> pending final founder approval.
      </p>
    </div>
  );
};

export const FounderPage: React.FC = () => {
  const { state } = useStore();
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-4">
          <div className="flex aspect-[4/5] w-full flex-col items-center justify-center rounded-3xl border border-dashed border-[#14243A]/20 bg-[#F3EFE7] p-8 text-center">
            <span className="font-display text-5xl font-bold text-[#14243A]/45">PD</span>
            <p className="mt-3 text-xs font-semibold text-[#4C596A]">
              Founder Portrait Slot
            </p>
            <p className="mt-1 text-[11px] leading-relaxed text-[#6C7888]">
              High-resolution approved photograph to be supplied by {state.settings.founderName}.
            </p>
          </div>
          <div className="mt-5 space-y-2.5">
            {state.settings.spotifyChannelUrl ? (
              <a
                href={state.settings.spotifyChannelUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-[#14243A]/10 bg-white px-4 py-3 text-sm font-semibold text-[#14243A] hover:bg-[#F3EFE7]"
              >
                <span className="flex items-center gap-2">
                  <Headphones className="h-4 w-4 text-emerald-700" /> Spotify Teachings
                </span>
                <ExternalLink className="h-4 w-4 text-[#6C7888]" />
              </a>
            ) : (
              <div className="rounded-xl border border-dashed border-[#14243A]/15 bg-white/70 px-4 py-3 text-xs text-[#606D7E]">
                Spotify channel link pending founder supply (configurable in Admin Settings).
              </div>
            )}
            {state.settings.youtubeChannelUrl ? (
              <a
                href={state.settings.youtubeChannelUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-[#14243A]/10 bg-white px-4 py-3 text-sm font-semibold text-[#14243A] hover:bg-[#F3EFE7]"
              >
                <span className="flex items-center gap-2">
                  <PlaySquare className="h-4 w-4 text-red-700" /> YouTube Teachings
                </span>
                <ExternalLink className="h-4 w-4 text-[#6C7888]" />
              </a>
            ) : (
              <div className="rounded-xl border border-dashed border-[#14243A]/15 bg-white/70 px-4 py-3 text-xs text-[#606D7E]">
                YouTube channel link pending founder supply (configurable in Admin Settings).
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-8">
          <Badge tone="gold">Meet the Founder &amp; Primary Mentor</Badge>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-[#14243A]">
            {state.settings.founderName} (PD)
          </h1>
          <p className="mt-2 text-base font-medium text-[#A67F43]">
            {state.settings.founderShortTitle}
          </p>
          <p className="mt-6 text-[16px] leading-relaxed text-[#3E4C5E]">
            {state.settings.founderBio}
          </p>

          <div className="mt-10 rounded-2xl border border-[#14243A]/10 bg-white p-6">
            <h3 className="font-display text-lg font-bold text-[#14243A]">
              Core Body of Work on This Platform
            </h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl bg-[#FAF8F4] p-4">
                <p className="font-display text-2xl font-bold text-[#14243A]">
                  {state.books.filter((b) => b.status === 'published').length}
                </p>
                <p className="mt-1 text-xs font-medium text-[#525F70]">Books in Library</p>
              </div>
              <div className="rounded-xl bg-[#FAF8F4] p-4">
                <p className="font-display text-2xl font-bold text-[#14243A]">
                  {state.teachings.filter((t) => t.type === 'spotify' && t.status === 'published').length}
                </p>
                <p className="mt-1 text-xs font-medium text-[#525F70]">Spotify Teaching Slots</p>
              </div>
              <div className="rounded-xl bg-[#FAF8F4] p-4">
                <p className="font-display text-2xl font-bold text-[#14243A]">
                  {state.teachings.filter((t) => t.type === 'youtube' && t.status === 'published').length}
                </p>
                <p className="mt-1 text-xs font-medium text-[#525F70]">YouTube Teaching Slots</p>
              </div>
            </div>
            <p className="mt-4 text-[11px] text-[#6C7888]">
              Note: No unapproved awards, claims, statistics, or testimonials are published here until supplied and approved by the founder.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export const PhilosophyPage: React.FC = () => (
  <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
    <SectionHeading
      eyebrow="Learning Philosophy"
      title="Read · Listen · Watch · Reflect · Apply"
      description="Consumption alone rarely transforms a life. The Trailblazers invites members into an honest, unhurried rhythm of learning and practice."
    />

    <div className="mt-12 space-y-4">
      {[
        { icon: BookOpen, step: '01 · READ', title: 'Books & Chapters', desc: 'Engage with the founder’s written body of work chapter by chapter. Keep private reading notes and revisit passages anytime.' },
        { icon: Headphones, step: '02 · LISTEN', title: 'Spotify Audio Teachings', desc: 'Stream teachings directly via official Spotify embeds or links. Mark items as listened and capture what stayed with you.' },
        { icon: PlaySquare, step: '03 · WATCH', title: 'YouTube Video Teachings', desc: 'Watch teachings via official YouTube embeds alongside notes, transcripts, and optional knowledge check-ins.' },
        { icon: Feather, step: '04 · REFLECT', title: 'Honest Reflection Journal', desc: 'Write reflections linked to specific readings or teachings. Control explicitly whether each entry is private, visible to the founder, or submitted for review.' },
        { icon: Compass, step: '05 · APPLY', title: 'Practical Assignments', desc: 'Turn insight into grounded action through assignments reviewed directly by the founder where enabled.' },
      ].map(({ icon: Icon, step, title, desc }) => (
        <div
          key={step}
          className="flex flex-col gap-4 rounded-2xl border border-[#14243A]/10 bg-white p-6 sm:flex-row sm:items-start sm:gap-6"
        >
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#14243A] text-[#E5C890]">
            <Icon className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#A67F43]">
              {step}
            </span>
            <h3 className="mt-0.5 font-display text-xl font-bold text-[#14243A]">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#525F70]">{desc}</p>
          </div>
        </div>
      ))}
    </div>

    <div className="mt-10 grid gap-6 md:grid-cols-2">
      <div className="rounded-2xl border border-[#C49B5D]/30 bg-[#C49B5D]/[0.08] p-6">
        <ShieldCheck className="h-5 w-5 text-[#7F5F29]" />
        <h4 className="mt-3 font-display text-lg font-bold text-[#14243A]">
          Honest Progress Tracking
        </h4>
        <p className="mt-2 text-sm leading-relaxed text-[#4C596A]">
          Spotify and YouTube are third-party services. We never pretend playback clicks prove every minute consumed — instead we pair transparent member confirmation with reflection and practical work.
        </p>
      </div>
      <div className="rounded-2xl border border-[#7C8D74]/30 bg-[#E6EBE3]/60 p-6">
        <InfinityIcon className="h-5 w-5 text-[#3F5239]" />
        <h4 className="mt-3 font-display text-lg font-bold text-[#14243A]">
          Completion Is Not Graduation
        </h4>
        <p className="mt-2 text-sm leading-relaxed text-[#455640]">
          Finishing every currently assigned pathway never triggers automatic graduation or account closure. Membership remains open-ended for as long as you choose to walk with the community.
        </p>
      </div>
    </div>
  </div>
);

export const LibraryPage: React.FC = () => {
  const { state } = useStore();
  const [catFilter, setCatFilter] = useState('all');

  const books = state.books.filter(
    (b) => b.status === 'published' && b.publicPreview && (catFilter === 'all' || b.categoryId === catFilter)
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="Founder’s Library"
          title="Published books & expandable catalogue"
          description="Public visitors can preview approved titles and summaries. Full reading materials, chapter tracking, and reflection prompts are secured inside the Member Portal."
        />
        <Link
          to="/sign-in"
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#14243A] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1E3350]"
        >
          <Lock className="h-4 w-4 text-[#E5C890]" />
          Sign in to read
        </Link>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setCatFilter('all')}
          className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
            catFilter === 'all' ? 'bg-[#14243A] text-white' : 'bg-white text-[#4C596A] ring-1 ring-[#14243A]/12'
          }`}
        >
          All Categories
        </button>
        {state.categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setCatFilter(cat.id)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
              catFilter === cat.id ? 'bg-[#14243A] text-white' : 'bg-white text-[#4C596A] ring-1 ring-[#14243A]/12'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-3">
        {books.map((book) => {
          const cat = state.categories.find((c) => c.id === book.categoryId);
          return (
            <article
              key={book.id}
              className="flex flex-col rounded-2xl border border-[#14243A]/10 bg-white p-6"
            >
              <div className="mx-auto w-full max-w-[220px]">
                <BookCover book={book} />
              </div>
              <div className="mt-6 flex flex-1 flex-col">
                <div className="flex flex-wrap items-center gap-2">
                  {cat && <Badge tone="sage">{cat.name}</Badge>}
                  <Badge tone="neutral">{book.allowDownload ? 'Download enabled' : 'Online only'}</Badge>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-[#14243A]">{book.title}</h3>
                <p className="mt-1 text-xs font-medium text-[#A67F43]">By {book.author}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#525F70]">{book.description}</p>
                <div className="mt-5 border-t border-[#14243A]/8 pt-4 text-xs text-[#606D7E]">
                  {book.chapters.length} chapter / letter entries ·{' '}
                  <Link to="/sign-in" className="font-semibold text-[#14243A] underline-offset-2 hover:underline">
                    Access inside portal
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};

export const HowItWorksPage: React.FC = () => (
  <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
    <SectionHeading
      eyebrow="How It Works"
      title="A calm, clear path from first visit to ongoing mentorship"
      description="No complicated marketplace matching and no expiring cohort schedule. Here is how members experience The Trailblazers."
    />

    <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {[
        { num: '01', title: 'Enquire or Apply', desc: 'Use the Join / Enquire route configured by the founder (open registration, application/approval, or invitation).' },
        { num: '02', title: 'Receive Onboarding', desc: 'Once activated, sign in securely to your private member portal and welcome overview.' },
        { num: '03', title: 'Explore Pathways', desc: 'Follow founder-curated pathways mixing books, chapters, Spotify teachings, YouTube videos, and assignments.' },
        { num: '04', title: 'Read, Listen & Watch', desc: 'Move at your own individual pace across all three first-class learning formats.' },
        { num: '05', title: 'Reflect & Apply', desc: 'Save private journal reflections, submit practical assignments, and receive feedback when shared.' },
        { num: '06', title: 'Keep Growing', desc: 'When new books or teachings are added, your membership stays active — no graduation, no cut-off date.' },
      ].map((step) => (
        <div key={step.num} className="rounded-2xl border border-[#14243A]/10 bg-white p-6">
          <span className="font-display text-3xl font-extrabold text-[#C49B5D]/60">{step.num}</span>
          <h3 className="mt-3 font-display text-lg font-bold text-[#14243A]">{step.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#525F70]">{step.desc}</p>
        </div>
      ))}
    </div>

    <div className="mt-12 text-center">
      <Link
        to="/join"
        className="inline-flex items-center gap-2 rounded-xl bg-[#14243A] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#1E3350]"
      >
        Start Your Enquiry <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  </div>
);

const FAQS = [
  {
    q: 'Is there a graduation date or fixed end to membership?',
    a: 'No. The Trailblazers is a continuous, open-ended mentorship community. Finishing all currently assigned pathways does not graduate you, close your account, or end your access.',
  },
  {
    q: 'Is this a mentor marketplace with external mentors?',
    a: 'No. The core relationship is strictly founder-led: members learn directly from Oluwaferanmi Famawode (PD) through his books, Spotify teachings, YouTube teachings, guidance, and assignments.',
  },
  {
    q: 'Who can see my reflection journal?',
    a: 'Reflections are private to you by default. You explicitly choose on each entry whether to keep it Private, mark it Visible to the Founder, or Submit it for Review. Other members never see your private reflections.',
  },
  {
    q: 'How does progress tracking work for Spotify and YouTube?',
    a: 'Because Spotify and YouTube are third-party platforms, we do not claim a click proves every minute watched or listened. Progress combines honest member self-confirmation with optional reflections, assessments, or assignments.',
  },
  {
    q: 'Is membership free or paid, and is admission open or by approval?',
    a: 'Both membership fees and the final admission method are currently open decisions awaiting confirmation by the founder. No payment checkout is active until officially confirmed.',
  },
  {
    q: 'Can I pause or leave if I no longer wish to participate?',
    a: 'Yes. Member choice is a core principle. You can request account deactivation or closure from your Profile & Settings inside the Member Portal.',
  },
];

export const FaqPage: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="FAQ"
        title="Questions about membership & learning"
        align="center"
      />
      <div className="mt-10 space-y-3">
        {FAQS.map((item, i) => {
          const isOpen = openIdx === i;
          return (
            <div key={item.q} className="overflow-hidden rounded-2xl border border-[#14243A]/10 bg-white">
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
              >
                <span className="font-display text-[15px] font-bold text-[#14243A]">{item.q}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[#6C7888] transition-transform ${isOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {isOpen && (
                <div className="border-t border-[#14243A]/6 px-6 py-4 text-sm leading-relaxed text-[#525F70]">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const LegalPage: React.FC = () => {
  const { slug } = useParams();
  const isPrivacy = slug === 'privacy';
  const isCopyright = slug === 'copyright';

  const title = isPrivacy
    ? 'Privacy Notice (Draft)'
    : isCopyright
      ? 'Content & Copyright Notice (Draft)'
      : 'Terms of Use (Draft)';

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <Badge tone="amber">Legal Review Required Before Production Launch</Badge>
      <h1 className="mt-4 font-display text-3xl font-bold text-[#14243A]">{title}</h1>
      <div className="mt-8 space-y-6 rounded-2xl border border-[#14243A]/10 bg-white p-8 text-sm leading-relaxed text-[#4C596A]">
        {isPrivacy ? (
          <>
            <p>
              The Trailblazers collects only the personal information necessary to operate the mentorship platform (such as name, email, application answers, progress records, and reflections).
            </p>
            <p>
              <strong>Reflection Privacy:</strong> Private journal entries remain strictly private to the owning member. Founder/admin visibility applies only when a member explicitly marks an entry as shared or submitted for review.
            </p>
            <p>
              <strong>Cookies &amp; Storage:</strong> In production, secure server-side sessions and PostgreSQL row-level security protect member data. Essential session cookies only; no invasive third-party advertising trackers.
            </p>
            <p>
              <strong>Data Access &amp; Account Closure:</strong> Active members may request account deactivation, data access, or deletion at any time through Profile &amp; Settings or via the official contact email.
            </p>
          </>
        ) : isCopyright ? (
          <>
            <p>
              All books, chapter structures, written reflections, teaching outlines, and mentorship materials authored by Oluwaferanmi Famawode (PD) remain the intellectual property of the founder.
            </p>
            <p>
              <strong>Download Policy:</strong> Controlled book files are served only to authenticated members according to per-title download permissions configured by the founder.
            </p>
            <p>
              <strong>Third-Party Media:</strong> Audio and video teachings are accessed solely through official Spotify and YouTube embeds and links in compliance with platform terms.
            </p>
          </>
        ) : (
          <>
            <p>
              Membership in The Trailblazers is voluntary, continuous, and open-ended. There is no compulsory graduation, fixed cohort expiry, or guaranteed outcome promise.
            </p>
            <p>
              Members agree not to redistribute private portal books, worksheets, or founder communications without written permission.
            </p>
            <p>
              Accounts may be paused, deactivated, or closed by the member or founder according to the final confirmed membership policy.
            </p>
          </>
        )}
      </div>
    </div>
  );
};
