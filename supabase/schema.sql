-- ============================================================================
-- THE TRAILBLAZERS — Production PostgreSQL Schema (Supabase Ready)
-- Founder-led continuous mentorship & learning platform
-- ============================================================================
-- Core architectural rules enforced by RLS:
--   1. Public visitors can only read approved public site content & book previews.
--   2. Active members can only read/write their own profile, progress,
--      reflections, submissions, and notifications.
--   3. Private reflections are strictly restricted to the owning member.
--      Admins/Founder can only read reflections explicitly marked
--      'visible_to_founder' or 'submitted_for_review'.
--   4. There is NO graduation status or automatic cohort expiry.
-- ============================================================================

create extension if not exists "pgcrypto";

-- Custom types
create type user_role as enum (
  'visitor',
  'applicant',
  'member',
  'content_admin',
  'founder'
);

create type account_status as enum (
  'pending',
  'active',
  'paused',
  'deactivated',
  'rejected'
);

create type content_status as enum ('draft', 'published', 'archived');
create type teaching_type as enum ('spotify', 'youtube', 'other');
create type reflection_visibility as enum (
  'private',
  'visible_to_founder',
  'submitted_for_review'
);
create type completion_requirement as enum (
  'confirmation_only',
  'reflection_required',
  'assessment_required',
  'assignment_required'
);
create type submission_status as enum (
  'submitted',
  'needs_revision',
  'reviewed',
  'completed'
);
create type admission_mode as enum (
  'open_registration',
  'application_approval',
  'invitation_only'
);

-- 1. Profiles (extends auth.users)
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null,
  email text not null unique,
  role user_role not null default 'applicant',
  status account_status not null default 'pending',
  bio text,
  preferred_name text,
  notification_email boolean not null default true,
  notification_in_app boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Membership Applications
create table public.membership_applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles (id) on delete set null,
  full_name text not null,
  email text not null,
  reason text not null,
  how_found text,
  status account_status not null default 'pending',
  review_notes text,
  reviewed_by uuid references public.profiles (id) on delete set null,
  decision_date timestamptz,
  created_at timestamptz not null default now()
);

-- 3. Categories / Topics (Founder-editable, never hard-coded)
create table public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  description text,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- 4. Books
create table public.books (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  subtitle text,
  author text not null default 'Oluwaferanmi Famawode',
  description text not null,
  cover_storage_path text,
  file_storage_path text, -- Private bucket; accessed via signed URLs only
  category_id uuid references public.categories (id) on delete set null,
  public_preview boolean not null default true,
  allow_download boolean not null default false,
  completion_requirement completion_requirement not null default 'confirmation_only',
  status content_status not null default 'draft',
  copyright_notice text,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 5. Book Chapters / Letters
create table public.book_chapters (
  id uuid primary key default gen_random_uuid(),
  book_id uuid not null references public.books (id) on delete cascade,
  title text not null,
  chapter_order int not null,
  summary text,
  content_markdown text,
  file_storage_path text,
  reflection_prompt text,
  created_at timestamptz not null default now()
);

-- 6. Teachings (Spotify Audio & YouTube Video)
create table public.teachings (
  id uuid primary key default gen_random_uuid(),
  type teaching_type not null,
  title text not null,
  url text not null,
  description text not null,
  category_id uuid references public.categories (id) on delete set null,
  playlist_name text,
  duration_label text,
  thumbnail_url text,
  transcript_notes text,
  reflection_prompt text,
  completion_requirement completion_requirement not null default 'confirmation_only',
  status content_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 7. Learning Pathways
create table public.learning_pathways (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  category_id uuid references public.categories (id) on delete set null,
  sort_order int not null default 0,
  is_active boolean not null default true,
  assign_to_all boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 8. Pathway Items (Mixed Content Sequence)
create table public.pathway_items (
  id uuid primary key default gen_random_uuid(),
  pathway_id uuid not null references public.learning_pathways (id) on delete cascade,
  item_type text not null check (item_type in ('book', 'chapter', 'spotify', 'youtube', 'assignment')),
  item_ref_id uuid not null,
  item_order int not null,
  is_required boolean not null default true,
  created_at timestamptz not null default now()
);

-- 9. Pathway Member Targeting (when assign_to_all = false)
create table public.member_pathway_assignments (
  id uuid primary key default gen_random_uuid(),
  member_id uuid not null references public.profiles (id) on delete cascade,
  pathway_id uuid not null references public.learning_pathways (id) on delete cascade,
  assigned_at timestamptz not null default now(),
  unique (member_id, pathway_id)
);

-- 10. Assignments
create table public.assignments (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  instructions text not null,
  linked_content_type text,
  linked_content_id uuid,
  submission_type text not null default 'text' check (submission_type in ('text', 'file', 'both')),
  due_date date,
  requires_review boolean not null default true,
  status content_status not null default 'published',
  created_at timestamptz not null default now()
);

-- 11. Assignment Submissions
create table public.assignment_submissions (
  id uuid primary key default gen_random_uuid(),
  assignment_id uuid not null references public.assignments (id) on delete cascade,
  member_id uuid not null references public.profiles (id) on delete cascade,
  response_text text,
  file_storage_path text,
  status submission_status not null default 'submitted',
  founder_feedback text,
  reviewed_by uuid references public.profiles (id) on delete set null,
  submitted_at timestamptz not null default now(),
  reviewed_at timestamptz
);

-- 12. Reflections (strict privacy enforced)
create table public.reflections (
  id uuid primary key default gen_random_uuid(),
  member_id uuid not null references public.profiles (id) on delete cascade,
  linked_type text not null check (linked_type in ('general', 'book', 'chapter', 'spotify', 'youtube')),
  linked_id uuid,
  linked_title text,
  prompt text,
  content text not null,
  visibility reflection_visibility not null default 'private',
  founder_feedback text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 13. Assessments (optional knowledge checks)
create table public.assessments (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  linked_type text not null check (linked_type in ('book', 'chapter', 'spotify', 'youtube')),
  linked_id uuid not null,
  passing_score int not null default 70,
  questions_json jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create table public.assessment_attempts (
  id uuid primary key default gen_random_uuid(),
  assessment_id uuid not null references public.assessments (id) on delete cascade,
  member_id uuid not null references public.profiles (id) on delete cascade,
  answers_json jsonb not null,
  score int not null,
  passed boolean not null,
  attempted_at timestamptz not null default now()
);

-- 14. Honest Progress Records
create table public.progress_records (
  id uuid primary key default gen_random_uuid(),
  member_id uuid not null references public.profiles (id) on delete cascade,
  item_type text not null check (item_type in ('book', 'chapter', 'spotify', 'youtube', 'assignment')),
  item_id uuid not null,
  status text not null check (status in ('not_started', 'in_progress', 'completed')),
  confirmation_method text not null default 'self_confirmed',
  completed_at timestamptz,
  last_activity_at timestamptz not null default now(),
  unique (member_id, item_type, item_id)
);

-- 15. Mentorship Sessions
create table public.mentorship_sessions (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  starts_at timestamptz not null,
  timezone text not null default 'Africa/Lagos',
  meeting_link text,
  materials_notes text,
  is_visible boolean not null default true,
  created_at timestamptz not null default now()
);

-- 16. Announcements & Notifications
create table public.announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text not null,
  audience text not null default 'all_members',
  status content_status not null default 'published',
  published_at timestamptz not null default now()
);

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  recipient_id uuid not null references public.profiles (id) on delete cascade,
  type text not null,
  message text not null,
  link_path text,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

-- 17. Platform Settings (single-row config)
create table public.platform_settings (
  id int primary key default 1 check (id = 1),
  admission_mode admission_mode not null default 'application_approval',
  default_reflection_visibility reflection_visibility not null default 'private',
  contact_email text,
  spotify_channel_url text,
  youtube_channel_url text,
  hero_headline text not null default 'There is more to become.',
  tagline text not null default 'Learn • Grow • Become',
  positioning_statement text not null,
  founder_bio text not null,
  updated_at timestamptz not null default now()
);

-- 18. Audit Logs
create table public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.profiles (id) on delete set null,
  action text not null,
  target_type text,
  target_id text,
  details jsonb,
  created_at timestamptz not null default now()
);

-- ============================================================================
-- Helper role check functions (security definer)
-- ============================================================================
create or replace function public.is_admin()
returns boolean language sql security definer stable as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid()
      and role in ('founder', 'content_admin')
      and status = 'active'
  );
$$;

create or replace function public.is_active_member()
returns boolean language sql security definer stable as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid()
      and role in ('member', 'content_admin', 'founder')
      and status = 'active'
  );
$$;

-- ============================================================================
-- Row Level Security (RLS)
-- ============================================================================
alter table public.profiles enable row level security;
alter table public.membership_applications enable row level security;
alter table public.categories enable row level security;
alter table public.books enable row level security;
alter table public.book_chapters enable row level security;
alter table public.teachings enable row level security;
alter table public.learning_pathways enable row level security;
alter table public.pathway_items enable row level security;
alter table public.member_pathway_assignments enable row level security;
alter table public.assignments enable row level security;
alter table public.assignment_submissions enable row level security;
alter table public.reflections enable row level security;
alter table public.assessments enable row level security;
alter table public.assessment_attempts enable row level security;
alter table public.progress_records enable row level security;
alter table public.mentorship_sessions enable row level security;
alter table public.announcements enable row level security;
alter table public.notifications enable row level security;
alter table public.platform_settings enable row level security;
alter table public.audit_logs enable row level security;

-- Profiles
create policy "Users view own profile" on public.profiles
  for select using (id = auth.uid() or public.is_admin());
create policy "Users update own profile" on public.profiles
  for update using (id = auth.uid())
  with check (id = auth.uid() and role = (select role from public.profiles where id = auth.uid()));
create policy "Admins manage profiles" on public.profiles
  for all using (public.is_admin());

-- Applications
create policy "Anyone can submit application" on public.membership_applications
  for insert with check (true);
create policy "Applicants view own application" on public.membership_applications
  for select using (user_id = auth.uid() or public.is_admin());
create policy "Admins manage applications" on public.membership_applications
  for all using (public.is_admin());

-- Categories & public book previews
create policy "Public reads categories" on public.categories
  for select using (true);
create policy "Admins manage categories" on public.categories
  for all using (public.is_admin());

create policy "Public previews published books" on public.books
  for select using (
    (status = 'published' and public_preview = true)
    or public.is_active_member()
  );
create policy "Admins manage books" on public.books
  for all using (public.is_admin());

create policy "Members read chapters" on public.book_chapters
  for select using (public.is_active_member());
create policy "Admins manage chapters" on public.book_chapters
  for all using (public.is_admin());

create policy "Members read teachings" on public.teachings
  for select using (
    (status = 'published' and public.is_active_member())
    or public.is_admin()
  );
create policy "Admins manage teachings" on public.teachings
  for all using (public.is_admin());

-- Pathways
create policy "Members view active pathways" on public.learning_pathways
  for select using ((is_active and public.is_active_member()) or public.is_admin());
create policy "Admins manage pathways" on public.learning_pathways
  for all using (public.is_admin());

create policy "Members view pathway items" on public.pathway_items
  for select using (public.is_active_member());
create policy "Admins manage pathway items" on public.pathway_items
  for all using (public.is_admin());

-- Reflections — STRICT PRIVACY: founder/admin CANNOT read 'private' reflections
create policy "Members manage own reflections" on public.reflections
  for all using (member_id = auth.uid())
  with check (member_id = auth.uid());

create policy "Founder views explicitly shared reflections only" on public.reflections
  for select using (
    public.is_admin()
    and visibility in ('visible_to_founder', 'submitted_for_review')
  );

create policy "Founder adds feedback on shared reflections" on public.reflections
  for update using (
    public.is_admin()
    and visibility in ('visible_to_founder', 'submitted_for_review')
  );

-- Submissions & progress
create policy "Members manage own submissions" on public.assignment_submissions
  for all using (member_id = auth.uid()) with check (member_id = auth.uid());
create policy "Admins review submissions" on public.assignment_submissions
  for all using (public.is_admin());

create policy "Members manage own progress" on public.progress_records
  for all using (member_id = auth.uid()) with check (member_id = auth.uid());
create policy "Admins view progress" on public.progress_records
  for select using (public.is_admin());

-- Notifications & announcements
create policy "Users manage own notifications" on public.notifications
  for all using (recipient_id = auth.uid()) with check (recipient_id = auth.uid());
create policy "Members read published announcements" on public.announcements
  for select using ((status = 'published' and public.is_active_member()) or public.is_admin());
create policy "Admins manage announcements" on public.announcements
  for all using (public.is_admin());

-- Sessions
create policy "Members view visible sessions" on public.mentorship_sessions
  for select using ((is_visible and public.is_active_member()) or public.is_admin());
create policy "Admins manage sessions" on public.mentorship_sessions
  for all using (public.is_admin());

-- Settings & audit logs
create policy "Public reads platform settings" on public.platform_settings
  for select using (true);
create policy "Founder updates settings" on public.platform_settings
  for all using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'founder' and status = 'active'
    )
  );
create policy "Admins read audit logs" on public.audit_logs
  for select using (public.is_admin());
