-- Projects table
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references public.clients(id) on delete cascade,
  name text not null,
  description text,
  status text default 'planning' check (status in ('planning', 'in-progress', 'review', 'completed', 'on-hold')),
  priority text default 'medium' check (priority in ('low', 'medium', 'high', 'urgent')),
  start_date date,
  due_date date,
  completed_date date,
  assigned_to uuid references public.profiles(id),
  created_by uuid references public.profiles(id),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.projects enable row level security;

-- Updated policies to use helper function
create policy "Team members can view projects"
  on public.projects for select
  using (
    public.get_user_role(auth.uid()) in ('admin', 'manager', 'specialist')
  );

create policy "Team members can manage projects"
  on public.projects for all
  using (
    public.get_user_role(auth.uid()) in ('admin', 'manager', 'specialist')
  );

-- Tasks table
create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references public.projects(id) on delete cascade,
  title text not null,
  description text,
  status text default 'todo' check (status in ('todo', 'in-progress', 'review', 'done')),
  priority text default 'medium' check (priority in ('low', 'medium', 'high')),
  assigned_to uuid references public.profiles(id),
  due_date date,
  created_by uuid references public.profiles(id),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.tasks enable row level security;

-- Updated policies to use helper function
create policy "Team members can view tasks"
  on public.tasks for select
  using (
    public.get_user_role(auth.uid()) in ('admin', 'manager', 'specialist')
  );

create policy "Team members can manage tasks"
  on public.tasks for all
  using (
    public.get_user_role(auth.uid()) in ('admin', 'manager', 'specialist')
  );
