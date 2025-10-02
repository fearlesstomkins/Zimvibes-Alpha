-- Content calendar table
create table if not exists public.content_items (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references public.clients(id) on delete cascade,
  campaign_id uuid references public.campaigns(id) on delete set null,
  title text not null,
  content_type text check (content_type in ('post', 'article', 'video', 'image', 'story')),
  platform text, -- facebook, instagram, linkedin, twitter, blog
  status text default 'draft' check (status in ('draft', 'scheduled', 'published', 'archived')),
  scheduled_date timestamptz,
  published_date timestamptz,
  content text,
  media_urls text[],
  assigned_to uuid references public.profiles(id),
  created_by uuid references public.profiles(id),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.content_items enable row level security;

-- Updated policies to use get_user_role() helper function to avoid infinite recursion
create policy "Team members can view content"
  on public.content_items for select
  using (
    public.get_user_role(auth.uid()) in ('admin', 'manager', 'specialist')
  );

create policy "Team members can manage content"
  on public.content_items for all
  using (
    public.get_user_role(auth.uid()) in ('admin', 'manager', 'specialist')
  );
