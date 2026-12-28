-- =====================================================================
-- Auto-create a `profiles` row whenever a new user signs up via Auth.
-- Default role is ALWAYS 'student' (users can never self-promote to admin).
-- Run this in Supabase Dashboard -> SQL Editor -> New Query.
-- =====================================================================

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, role)
  values (
    new.id,
    coalesce(nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''), split_part(new.email, '@', 1)),
    'student'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- =====================================================================
-- AFTER creating your own admin account in Supabase Auth (or Sign Up),
-- promote ONLY your own email to admin by running:
--
--   update public.profiles
--   set role = 'admin'
--   where id = (
--     select id from auth.users where email = 'YOUR-ADMIN-EMAIL@example.com'
--   );
-- =====================================================================
