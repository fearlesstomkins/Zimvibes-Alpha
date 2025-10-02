-- Invoices table
create table if not exists public.invoices (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references public.clients(id) on delete cascade,
  invoice_number text unique not null,
  amount numeric(10, 2) not null,
  status text default 'pending' check (status in ('pending', 'paid', 'overdue', 'cancelled')),
  issue_date date not null,
  due_date date not null,
  paid_date date,
  description text,
  created_by uuid references public.profiles(id),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.invoices enable row level security;

-- Updated policies to use get_user_role() helper function to avoid infinite recursion
create policy "Admins and managers can view invoices"
  on public.invoices for select
  using (
    public.get_user_role(auth.uid()) in ('admin', 'manager')
  );

create policy "Admins and managers can manage invoices"
  on public.invoices for all
  using (
    public.get_user_role(auth.uid()) in ('admin', 'manager')
  );

-- Expenses table
create table if not exists public.expenses (
  id uuid primary key default gen_random_uuid(),
  campaign_id uuid references public.campaigns(id) on delete set null,
  category text not null,
  amount numeric(10, 2) not null,
  description text,
  date date not null,
  created_by uuid references public.profiles(id),
  created_at timestamptz default now()
);

alter table public.expenses enable row level security;

-- Updated policies to use get_user_role() helper function to avoid infinite recursion
create policy "Team members can view expenses"
  on public.expenses for select
  using (
    public.get_user_role(auth.uid()) in ('admin', 'manager', 'specialist')
  );

create policy "Admins and managers can manage expenses"
  on public.expenses for all
  using (
    public.get_user_role(auth.uid()) in ('admin', 'manager')
  );
