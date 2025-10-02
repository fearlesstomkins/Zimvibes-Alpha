-- Leads table
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text,
  phone text,
  company text,
  source text, -- website, referral, social, etc.
  status text default 'new' check (status in ('new', 'contacted', 'qualified', 'proposal', 'won', 'lost')),
  score integer default 0,
  notes text,
  assigned_to uuid references public.profiles(id),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.leads enable row level security;

-- Updated policies to use get_user_role() helper function to avoid infinite recursion
create policy "Team members can view leads"
  on public.leads for select
  using (
    public.get_user_role(auth.uid()) in ('admin', 'manager', 'specialist')
  );

create policy "Team members can manage leads"
  on public.leads for all
  using (
    public.get_user_role(auth.uid()) in ('admin', 'manager', 'specialist')
  );
