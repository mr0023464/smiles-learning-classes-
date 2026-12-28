-- =====================================================================
-- Smile's Learning Classes — Supabase (PostgreSQL) Database Schema
-- Run this entire script in: Supabase Dashboard -> SQL Editor -> New Query
-- =====================================================================

-- Enable UUID helper (already enabled on most Supabase projects)
create extension if not exists "pgcrypto";

-- 1. PROFILES (students, teachers, admins linked to Supabase Auth users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  role text not null default 'student' check (role in ('student', 'teacher', 'admin')),
  phone text,
  class_level text,
  stream text,
  batch_name text,
  created_at timestamptz not null default now()
);

-- 2. COURSES (Class 5th-12th batches & streams)
create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null,
  stream text,
  subjects text[] not null default '{}',
  monthly_fee numeric(10, 2) default 0,
  timing text,
  batch_size integer default 25,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- 3. ENROLLMENTS (student <-> course mapping)
create table if not exists public.enrollments (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  status text not null default 'active' check (status in ('active', 'completed', 'dropped')),
  enrolled_on date not null default current_date,
  unique (student_id, course_id)
);

-- 4. ENQUIRIES (admission leads from /contact form)
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  email text,
  student_class text not null default 'Not specified',
  message text,
  status text not null default 'New' check (status in ('New', 'Contacted', 'Enrolled')),
  source text not null default 'Website Form',
  created_at timestamptz not null default now()
);

-- 5. ATTENDANCE (daily batch attendance)
create table if not exists public.attendance (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  attendance_date date not null default current_date,
  status text not null check (status in ('present', 'absent', 'late')),
  unique (student_id, course_id, attendance_date)
);

-- 6. TEST RESULTS (weekly / unit test marks)
create table if not exists public.test_results (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  subject text not null,
  test_name text not null,
  marks_obtained numeric(6, 2) not null,
  max_marks numeric(6, 2) not null check (max_marks > 0),
  test_date date not null default current_date,
  created_at timestamptz not null default now()
);

-- 7. STUDY MATERIALS (PDF notes, worksheets, sample papers)
create table if not exists public.study_materials (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  subject text not null,
  class_level text not null,
  material_type text not null default 'PDF Notes',
  file_url text not null,
  uploaded_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

-- 8. PAYMENTS (monthly fees & receipts)
create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  amount numeric(10, 2) not null check (amount >= 0),
  month_label text not null,
  status text not null default 'pending' check (status in ('paid', 'pending')),
  paid_at timestamptz,
  receipt_no text,
  created_at timestamptz not null default now()
);

-- 9. PAGE EVENTS (website analytics events)
create table if not exists public.page_events (
  id bigserial primary key,
  event_name text not null,
  path text not null default '/',
  meta jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- Helpful indexes for dashboard queries
create index if not exists idx_enquiries_created_at on public.enquiries (created_at desc);
create index if not exists idx_enquiries_status on public.enquiries (status);
create index if not exists idx_page_events_created_at on public.page_events (created_at desc);
create index if not exists idx_page_events_name on public.page_events (event_name);
create index if not exists idx_attendance_date on public.attendance (attendance_date desc);
create index if not exists idx_test_results_date on public.test_results (test_date desc);

-- =====================================================================
-- Row Level Security (RLS)
-- =====================================================================
alter table public.profiles enable row level security;
alter table public.courses enable row level security;
alter table public.enrollments enable row level security;
alter table public.enquiries enable row level security;
alter table public.attendance enable row level security;
alter table public.test_results enable row level security;
alter table public.study_materials enable row level security;
alter table public.payments enable row level security;
alter table public.page_events enable row level security;

-- Helper function to check if the signed-in user is admin/teacher
create or replace function public.is_staff()
returns boolean
language sql
stable
security definer
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role in ('admin', 'teacher')
  );
$$;

-- Courses: anyone can view active courses; only staff can edit
drop policy if exists "Public can read active courses" on public.courses;
create policy "Public can read active courses"
  on public.courses for select
  using (is_active = true);

drop policy if exists "Staff can manage courses" on public.courses;
create policy "Staff can manage courses"
  on public.courses for all
  using (public.is_staff())
  with check (public.is_staff());

-- Enquiries: visitors can submit a new enquiry; ONLY staff can read/update
drop policy if exists "Anyone can submit enquiries" on public.enquiries;
create policy "Anyone can submit enquiries"
  on public.enquiries for insert
  to anon, authenticated
  with check (
    length(trim(name)) > 0
    and length(trim(phone)) > 0
    and status = 'New'
  );

drop policy if exists "Staff can view enquiries" on public.enquiries;
create policy "Staff can view enquiries"
  on public.enquiries for select
  to authenticated
  using (public.is_staff());

drop policy if exists "Staff can update enquiries" on public.enquiries;
create policy "Staff can update enquiries"
  on public.enquiries for update
  to authenticated
  using (public.is_staff())
  with check (public.is_staff());

-- Page Events: visitors can insert analytics events; ONLY staff can read them
drop policy if exists "Anyone can log page events" on public.page_events;
create policy "Anyone can log page events"
  on public.page_events for insert
  to anon, authenticated
  with check (length(trim(event_name)) > 0);

drop policy if exists "Staff can read page events" on public.page_events;
create policy "Staff can read page events"
  on public.page_events for select
  to authenticated
  using (public.is_staff());

-- Profiles: users read own profile; staff read all
drop policy if exists "Users read own profile" on public.profiles;
create policy "Users read own profile"
  on public.profiles for select
  to authenticated
  using (id = auth.uid() or public.is_staff());

-- Enrollments, Attendance, Test Results, Payments: students see own, staff manage all
drop policy if exists "Read own enrollments" on public.enrollments;
create policy "Read own enrollments"
  on public.enrollments for select
  to authenticated
  using (student_id = auth.uid() or public.is_staff());

drop policy if exists "Staff manage enrollments" on public.enrollments;
create policy "Staff manage enrollments"
  on public.enrollments for all
  to authenticated
  using (public.is_staff())
  with check (public.is_staff());

drop policy if exists "Read own attendance" on public.attendance;
create policy "Read own attendance"
  on public.attendance for select
  to authenticated
  using (student_id = auth.uid() or public.is_staff());

drop policy if exists "Staff manage attendance" on public.attendance;
create policy "Staff manage attendance"
  on public.attendance for all
  to authenticated
  using (public.is_staff())
  with check (public.is_staff());

drop policy if exists "Read own test results" on public.test_results;
create policy "Read own test results"
  on public.test_results for select
  to authenticated
  using (student_id = auth.uid() or public.is_staff());

drop policy if exists "Staff manage test results" on public.test_results;
create policy "Staff manage test results"
  on public.test_results for all
  to authenticated
  using (public.is_staff())
  with check (public.is_staff());

drop policy if exists "Read own payments" on public.payments;
create policy "Read own payments"
  on public.payments for select
  to authenticated
  using (student_id = auth.uid() or public.is_staff());

drop policy if exists "Staff manage payments" on public.payments;
create policy "Staff manage payments"
  on public.payments for all
  to authenticated
  using (public.is_staff())
  with check (public.is_staff());

-- Study materials: authenticated students & staff can read; staff manage
drop policy if exists "Authenticated read study materials" on public.study_materials;
create policy "Authenticated read study materials"
  on public.study_materials for select
  to authenticated
  using (true);

drop policy if exists "Staff manage study materials" on public.study_materials;
create policy "Staff manage study materials"
  on public.study_materials for all
  to authenticated
  using (public.is_staff())
  with check (public.is_staff());

-- =====================================================================
-- Seed Courses (safe to run once)
-- =====================================================================
insert into public.courses (title, category, stream, subjects, timing, batch_size)
values
  ('Class 5th to 8th (Foundation)', 'Class 5th - 10th', 'Foundation', array['Mathematics','Science','English','Hindi','Social Science'], '4:00 PM - 5:30 PM', 20),
  ('Class 9th & 10th (Board Prep)', 'Class 5th - 10th', 'Board', array['Mathematics','Science','English','Hindi','Social Science'], '5:30 PM - 7:00 PM', 25),
  ('Class 11th & 12th (PCM)', 'Class 11th - 12th', 'PCM', array['Physics','Chemistry','Mathematics','English'], '8:00 AM - 10:30 AM', 25),
  ('Class 11th & 12th (BCM & Commerce)', 'Class 11th - 12th', 'Commerce', array['Accountancy','Business Studies','Economics','Biology / Maths'], '10:30 AM - 12:30 PM', 25),
  ('Class 11th & 12th (Arts)', 'Class 11th - 12th', 'Arts', array['History','Political Science','Geography','Hindi / English'], '3:00 PM - 4:30 PM', 20),
  ('Class 11th & 12th (Agriculture)', 'Class 11th - 12th', 'Agriculture', array['Crop Production','Animal Husbandry','Elements of Science','English / Hindi'], '4:30 PM - 6:00 PM', 20)
on conflict do nothing;

-- =====================================================================
-- IMPORTANT NOTE FOR ADMIN LOGIN:
-- 1. Create your admin user in Supabase -> Authentication -> Users -> Add user.
-- 2. Copy that user's UUID and run (replace with your real UUID & name):
--
--    insert into public.profiles (id, full_name, role)
--    values ('YOUR-AUTH-USER-UUID', 'Admin', 'admin');
--
-- 3. Until you add real Supabase Auth sign-in on the frontend, you can
--    view all incoming enquiries & page_events safely inside:
--    Supabase Dashboard -> Table Editor -> enquiries / page_events.
-- =====================================================================
