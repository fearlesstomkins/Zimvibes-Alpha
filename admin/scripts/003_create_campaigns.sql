-- Campaigns table
create table if not exists public.campaigns (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references public.clients(id) on delete cascade,
  name text not null,
  description text,
  status text default 'draft' check (status in ('draft', 'active', 'paused', 'completed', 'cancelled')),
  channels text[] default '{}', -- social, email, ppc, seo
  budget numeric(10, 2),
  spent numeric(10, 2) default 0,
  start_date date,
  end_date date,
  goals text,
  assigned_to uuid references public.profiles(id),
  created_by uuid references public.profiles(id),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.campaigns enable row level security;

-- Updated policies to use get_user_role() helper function to avoid infinite recursion
create policy "Team members can view campaigns"
  on public.campaigns for select
  using (
    public.get_user_role(auth.uid()) in ('admin', 'manager', 'specialist')
  );

create policy "Admins and managers can insert campaigns"
  on public.campaigns for insert
  with check (
    public.get_user_role(auth.uid()) in ('admin', 'manager')
  );

create policy "Admins and managers can update campaigns"
  on public.campaigns for update
  using (
    public.get_user_role(auth.uid()) in ('admin', 'manager')
  );

create policy "Admins can delete campaigns"
  on public.campaigns for delete
  using (
    public.get_user_role(auth.uid()) = 'admin'
  );
