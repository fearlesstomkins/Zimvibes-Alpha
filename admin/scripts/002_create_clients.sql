-- Clients table
create table if not exists public.clients (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text,
  phone text,
  company text,
  website text,
  address text,
  status text default 'active' check (status in ('active', 'inactive', 'onboarding')),
  service_package text,
  contract_start_date date,
  contract_end_date date,
  notes text,
  created_by uuid references public.profiles(id),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.clients enable row level security;

-- Updated policies to use get_user_role() helper function to avoid infinite recursion
create policy "Team members can view clients"
  on public.clients for select
  using (
    public.get_user_role(auth.uid()) in ('admin', 'manager', 'specialist')
  );

create policy "Admins and managers can insert clients"
  on public.clients for insert
  with check (
    public.get_user_role(auth.uid()) in ('admin', 'manager')
  );

create policy "Admins and managers can update clients"
  on public.clients for update
  using (
    public.get_user_role(auth.uid()) in ('admin', 'manager')
  );

create policy "Admins can delete clients"
  on public.clients for delete
  using (
    public.get_user_role(auth.uid()) = 'admin'
  );
