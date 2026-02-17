-- Create predictions table
create table if not exists public.predictions (
  id uuid primary key default gen_random_uuid(),
  application_id uuid not null references public.loan_applications(id) on delete cascade,

  -- ML prediction results
  default_probability numeric not null,
  prediction_class integer not null default 0,
  risk_level text not null check (risk_level in ('low', 'medium', 'high')),

  -- Computed features from the model
  credit_income_ratio numeric,
  annuity_income_ratio numeric,
  credit_term numeric,
  days_employed_ratio numeric,
  income_per_family_member numeric,

  -- Feature importance (JSONB for flexibility)
  feature_importance jsonb,

  -- Model metadata
  model_version text default 'v1.0',

  -- Timestamps
  created_at timestamptz default now()
);

-- Enable RLS
alter table public.predictions enable row level security;

-- Users can see predictions for their own applications
create policy "predictions_select_own" on public.predictions
  for select using (
    exists (
      select 1 from public.loan_applications la
      where la.id = application_id and la.user_id = auth.uid()
    )
  );

-- Business users can see all predictions
create policy "predictions_select_business" on public.predictions
  for select using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'business'
    )
  );

-- Users can insert predictions for their own applications
create policy "predictions_insert_own" on public.predictions
  for insert with check (
    exists (
      select 1 from public.loan_applications la
      where la.id = application_id and la.user_id = auth.uid()
    )
  );

-- Index for fast lookup
create index if not exists idx_predictions_application on public.predictions(application_id);
