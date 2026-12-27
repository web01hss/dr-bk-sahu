-- Dr. B.K. Sahu Dental Clinic - Private Appointment Requests Table
-- Apply via Supabase Dashboard SQL Editor or `npx supabase db push --remote`

create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  patient_name text not null check (char_length(trim(patient_name)) >= 2 and char_length(patient_name) <= 120),
  phone text not null check (char_length(trim(phone)) >= 10 and char_length(phone) <= 24),
  preferred_day text not null check (char_length(preferred_day) <= 40),
  treatment text not null check (char_length(treatment) <= 120),
  payment_mode text not null check (char_length(payment_mode) <= 80),
  notes text default '' check (char_length(notes) <= 1000),
  status text not null default 'requested' check (status in ('requested', 'confirmed', 'completed', 'cancelled')),
  created_at timestamptz not null default now()
);

alter table public.appointments enable row level security;

-- Allow website visitors to submit a new appointment request
drop policy if exists "Allow public appointment submissions" on public.appointments;
create policy "Allow public appointment submissions"
  on public.appointments
  for insert
  to anon, authenticated
  with check (status = 'requested');

-- Keep patient details strictly private: only signed-in clinic staff can read/manage rows
drop policy if exists "Authenticated staff can read appointments" on public.appointments;
create policy "Authenticated staff can read appointments"
  on public.appointments
  for select
  to authenticated
  using (true);

drop policy if exists "Authenticated staff can update appointments" on public.appointments;
create policy "Authenticated staff can update appointments"
  on public.appointments
  for update
  to authenticated
  using (true)
  with check (true);

grant insert on table public.appointments to anon, authenticated;
grant select, update on table public.appointments to authenticated;
