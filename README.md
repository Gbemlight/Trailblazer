# The Trailblazers — Website & Membership Platform

A founder-led mentorship and continuous learning platform built for **Oluwaferanmi Famawode (PD)** using **React**, **TypeScript**, **Tailwind CSS v4**, and **React Router**.

## What Is Included

All three connected parts of the platform from the Developer Handoff Brief (v1.0):

1. **Public Website (`/`)** — Home, About, Meet the Founder, Learning Philosophy, Founder's Library (preview of the 3 initial books), How It Works, dynamic Join / Enquire form, Contact, FAQ, Legal Notice drafts (Privacy, Terms, Copyright), Sign In & Password Reset.
2. **Member Portal (`/portal`)** — Personalised Dashboard, Learning Hub, My Bookshelf & Chapter Reader (respecting per-book download permissions), official Spotify Teachings & YouTube Teachings embed players, Learning Pathways, Assignments & Feedback, Private Reflection Journal (strictly private by default), Optional Assessments, Non-Competitive Progress view, Mentorship Sessions, Announcements, Profile & Settings (with account closure request), and Help / Contact.
3. **Founder / Admin Dashboard (`/admin`)** — Operations Overview (including Section 20 Open Decisions checklist), Members & Applications approval + CSV export, Content Library CRUD (Books, Chapters, Spotify & YouTube URLs — zero code changes required), Pathway Builder (mixed-content ordering, required/optional flags), Assignments & Founder Feedback, Shared Reflections (private entries strictly hidden), Assessments Builder, Progress Monitoring + CSV export, Mentorship Sessions, Announcements, Audit Logs, and Platform Settings (live site copy, editable categories, configurable admission model).

## Non-Negotiable Rules Enforced

- **Founder-led only** — no external mentor marketplace.
- **Continuous membership** — no compulsory graduation, final exit exam, or cohort expiry.
- **Honest progress tracking** — Spotify and YouTube confirmations are transparently labelled as self-confirmation paired with reflection/practice, never claiming playback proves full consumption.
- **Strict reflection privacy** — reflections marked `private` are hidden from other members and from the Founder/Admin view (enforced in both UI state and `supabase/schema.sql` RLS policies).
- **No fabricated claims or assets** — provisional typographic book jackets, portrait slot, and copy approval markers are used until Oluwaferanmi Famawode (PD) supplies final approved files, biography, and media links.

## Running Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Production Database Readiness (Supabase)

- Full PostgreSQL schema and **Row Level Security (RLS)** policies are ready in [`supabase/schema.sql`](./supabase/schema.sql).
- Copy [`.env.example`](./.env.example) to `.env.local` and supply your Supabase URL & public anon key when connecting the live backend. Never expose service-role keys in frontend code.
- Without live Supabase credentials, the app runs safely in interactive **Preview Mode** using `src/lib/store.tsx` so all three connected workspaces can be tested end to end right away.

## Preview Accounts (Inside `/sign-in`)

- **Active Member:** `adaeze@demo.trailblazers.example`
- **Founder / Super Admin:** `founder@thetrailblazers.example`

Or use the one-click preview buttons on `/sign-in`.
