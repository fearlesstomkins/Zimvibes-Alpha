-- Analytics metrics table
create table if not exists public.analytics_metrics (
  id uuid primary key default gen_random_uuid(),
  campaign_id uuid references public.campaigns(id) on delete cascade,
  date date not null,
  impressions integer default 0,
  clicks integer default 0,
  conversions integer default 0,
  cost numeric(10, 2) default 0,
  revenue numeric(10, 2) default 0,
  platform text, -- google, facebook, linkedin, etc.
  created_at timestamptz default now()
);

alter table public.analytics_metrics enable row level security;

-- Updated policies to use get_user_role() helper function to avoid infinite recursion
create policy "Team members can view analytics"
  on public.analytics_metrics for select
  using (
    public.get_user_role(auth.uid()) in ('admin', 'manager', 'specialist')
  );

create policy "Team members can insert analytics"
  on public.analytics_metrics for insert
  with check (
    public.get_user_role(auth.uid()) in ('admin', 'manager', 'specialist')
  );
