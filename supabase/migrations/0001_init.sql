-- AgentWhisper schema. Run in the Supabase SQL editor (or `supabase db push`).

create table public.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 120),
  brand_voice text not null default 'Friendly, concise and accurate.',
  playbook text not null default '',
  created_at timestamptz not null default now()
);

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text not null default '',
  created_at timestamptz not null default now()
);

create table public.memberships (
  org_id uuid not null references public.organizations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null default 'member' check (role in ('owner','admin','member')),
  primary key (org_id, user_id)
);

-- Billing state: readable by members, writable only by the service role.
create table public.subscriptions (
  org_id uuid primary key references public.organizations(id) on delete cascade,
  plan text not null default 'free' check (plan in ('free','starter','plus','pro')),
  status text not null default 'active',
  stripe_customer_id text,
  stripe_subscription_id text,
  updated_at timestamptz not null default now()
);

create table public.payment_events (
  id text primary key,
  type text not null,
  email text,
  amount integer,
  org_id uuid references public.organizations(id) on delete set null,
  applied boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.usage_events (
  id bigint generated always as identity primary key,
  org_id uuid not null references public.organizations(id) on delete cascade,
  user_id uuid,
  feature text not null,
  credits integer not null default 1,
  created_at timestamptz not null default now()
);
create index on public.usage_events (org_id, created_at);

-- Application records. Each module stores typed JSON validated by the server.
create table public.records (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organizations(id) on delete cascade,
  kind text not null check (kind in ('conversation','agent','session','document','workflow','scorecard','evaluation','coaching','simulation','persona','report','discovery','assist')),
  parent_id uuid references public.records(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 200),
  status text not null default 'open',
  data jsonb not null default '{}'::jsonb,
  created_by uuid default auth.uid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index on public.records (org_id, kind, created_at desc);
create index on public.records (parent_id);

create table public.notifications (
  id bigint generated always as identity primary key,
  org_id uuid not null references public.organizations(id) on delete cascade,
  body text not null,
  href text,
  read boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.api_keys (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organizations(id) on delete cascade,
  name text not null,
  prefix text not null,
  key_hash text not null unique,
  created_at timestamptz not null default now(),
  last_used_at timestamptz
);

create table public.leads (
  id uuid primary key default gen_random_uuid(),
  kind text not null,
  email text not null,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create or replace function public.is_member(o uuid) returns boolean
language sql stable security definer set search_path = public as
$$ select exists (select 1 from memberships where org_id = o and user_id = auth.uid()) $$;

create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
declare o uuid;
begin
  insert into profiles (id, email, full_name) values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name',''));
  insert into organizations (name) values (coalesce(nullif(left(new.raw_user_meta_data->>'company',120),''), 'My workspace')) returning id into o;
  insert into memberships (org_id, user_id, role) values (o, new.id, 'owner');
  insert into subscriptions (org_id) values (o);
  insert into notifications (org_id, body, href) values (o, 'Welcome to AgentWhisper. Start by adding a conversation.', '/dashboard/conversations');
  return new;
end $$;

create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

create or replace function public.touch() returns trigger language plpgsql as $$ begin new.updated_at = now(); return new; end $$;
create trigger records_touch before update on public.records for each row execute function public.touch();

-- A child record must belong to the same organization as its parent.
create or replace function public.check_parent() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.parent_id is not null and not exists (select 1 from records where id = new.parent_id and org_id = new.org_id) then
    raise exception 'parent record belongs to another organization';
  end if;
  return new;
end $$;
create trigger records_parent before insert or update on public.records for each row execute function public.check_parent();

-- Atomically spend credits. Plan limits live here so clients cannot raise them.
create or replace function public.consume_credit(p_org uuid, p_feature text) returns integer
language plpgsql security definer set search_path = public as $$
declare lim integer; used integer; pl text;
begin
  if not is_member(p_org) then raise exception 'not a member'; end if;
  perform pg_advisory_xact_lock(hashtext(p_org::text));
  select case when status = 'active' then plan else 'free' end into pl from subscriptions where org_id = p_org;
  lim := case coalesce(pl,'free') when 'pro' then 5000 when 'plus' then 1500 when 'starter' then 500 else 25 end;
  select coalesce(sum(credits),0) into used from usage_events where org_id = p_org and created_at >= date_trunc('month', now() at time zone 'utc') at time zone 'utc';
  if used >= lim then raise exception 'credit limit reached'; end if;
  insert into usage_events (org_id, user_id, feature) values (p_org, auth.uid(), p_feature);
  return lim - used - 1;
end $$;

-- Plan limit on number of AI agents.
create or replace function public.check_agent_limit() returns trigger language plpgsql security definer set search_path = public as $$
declare lim integer; pl text;
begin
  if new.kind <> 'agent' then return new; end if;
  perform pg_advisory_xact_lock(hashtext(new.org_id::text));
  select case when status = 'active' then plan else 'free' end into pl from subscriptions where org_id = new.org_id;
  lim := case coalesce(pl,'free') when 'pro' then 50 when 'plus' then 10 when 'starter' then 3 else 1 end;
  if (select count(*) from records where org_id = new.org_id and kind = 'agent') >= lim then raise exception 'agent limit reached for your plan'; end if;
  return new;
end $$;
create trigger records_agent_limit before insert on public.records for each row execute function public.check_agent_limit();

alter table public.organizations enable row level security;
alter table public.profiles enable row level security;
alter table public.memberships enable row level security;
alter table public.subscriptions enable row level security;
alter table public.payment_events enable row level security;
alter table public.usage_events enable row level security;
alter table public.records enable row level security;
alter table public.notifications enable row level security;
alter table public.api_keys enable row level security;
alter table public.leads enable row level security;

create policy org_read on public.organizations for select using (is_member(id));
create policy org_update on public.organizations for update using (exists (select 1 from public.memberships m where m.org_id = id and m.user_id = auth.uid() and m.role in ('owner','admin')));
create policy profile_self on public.profiles for select using (id = auth.uid());
create policy profile_update on public.profiles for update using (id = auth.uid()) with check (id = auth.uid());
create policy membership_read on public.memberships for select using (user_id = auth.uid() or is_member(org_id));
create policy sub_read on public.subscriptions for select using (is_member(org_id));
create policy usage_read on public.usage_events for select using (is_member(org_id));
create policy records_all on public.records for all using (is_member(org_id)) with check (is_member(org_id));
create policy notif_read on public.notifications for select using (is_member(org_id));
create policy notif_write on public.notifications for insert with check (is_member(org_id));
create policy notif_update on public.notifications for update using (is_member(org_id)) with check (is_member(org_id));
create policy keys_all on public.api_keys for all using (is_member(org_id)) with check (is_member(org_id));
-- leads and payment_events: no policies, so only the service role can touch them.

grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on public.records, public.notifications, public.api_keys to authenticated;
grant select on public.organizations, public.profiles to authenticated;
grant update (name, brand_voice, playbook) on public.organizations to authenticated;
grant update (full_name) on public.profiles to authenticated;
grant select on public.memberships, public.subscriptions, public.usage_events to authenticated;
revoke execute on function public.consume_credit(uuid, text) from public, anon;
grant execute on function public.consume_credit(uuid, text) to authenticated;
