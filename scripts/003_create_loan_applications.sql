-- Create loan applications table
create table if not exists public.loan_applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,

  -- Personal info
  full_name text not null,
  email text,
  phone text,
  date_of_birth date,
  gender text,
  family_status text,
  dependents integer default 0,
  education_level text,

  -- Financial info
  income_total numeric not null,
  employment_type text,
  years_employed numeric default 0,
  loan_amount numeric not null,
  loan_annuity numeric,
  loan_purpose text,
  owns_car boolean default false,
  owns_property boolean default false,

  -- External scores
  ext_source_1 numeric,
  ext_source_2 numeric,
  ext_source_3 numeric,

  -- Status
  status text not null default 'pending' check (status in ('pending', 'approved', 'denied', 'review')),
  
  -- Timestamps
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Enable RLS
alter table public.loan_applications enable row level security;

-- Individual users can see their own applications
create policy "applications_select_own" on public.loan_applications
  for select using (auth.uid() = user_id);

-- Business users can see all applications
create policy "applications_select_business" on public.loan_applications
  for select using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'business'
    )
  );

-- Individual users can insert their own applications
create policy "applications_insert_own" on public.loan_applications
  for insert with check (auth.uid() = user_id);

-- Users can update their own applications
create policy "applications_update_own" on public.loan_applications
  for update using (auth.uid() = user_id);

-- Business users can update any application (approve/deny)
create policy "applications_update_business" on public.loan_applications
  for update using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'business'
    )
  );

-- Indexes for performance
create index if not exists idx_applications_user_id on public.loan_applications(user_id);
create index if not exists idx_applications_status on public.loan_applications(status);
create index if not exists idx_applications_created on public.loan_applications(created_at desc);
