-- Matrix Business: initial multi-tenant account foundation
-- Run this migration in the Supabase SQL editor before enabling registration.
-- Never put a Supabase service-role key in the browser.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.businesses (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 2 and 100),
  business_type text not null check (business_type in ('restaurant_cafe','retail_shop','services','other_sme')),
  created_by uuid not null references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.business_memberships (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('owner','manager','staff','accountant')),
  created_at timestamptz not null default now(),
  unique (business_id, user_id)
);

create index if not exists business_memberships_user_idx on public.business_memberships(user_id);
create index if not exists business_memberships_business_idx on public.business_memberships(business_id);

create or replace function public.set_updated_at()
returns trigger language plpgsql set search_path = '' as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at before update on public.profiles
for each row execute function public.set_updated_at();

drop trigger if exists businesses_set_updated_at on public.businesses;
create trigger businesses_set_updated_at before update on public.businesses
for each row execute function public.set_updated_at();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name)
  values (
    new.id,
    coalesce(nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''), '')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created_matrix on auth.users;
create trigger on_auth_user_created_matrix
after insert on auth.users
for each row execute function public.handle_new_user();

-- SECURITY DEFINER helper avoids recursive membership-policy evaluation.
create or replace function public.is_business_member(target_business uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.business_memberships bm
    where bm.business_id = target_business
      and bm.user_id = (select auth.uid())
  );
$$;

revoke all on function public.is_business_member(uuid) from public;
grant execute on function public.is_business_member(uuid) to authenticated;

-- A user can create a business only for their own authenticated account.
-- The business and owner membership are created atomically.
create or replace function public.create_business(
  business_name text,
  business_kind text
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  new_business_id uuid;
  clean_name text;
begin
  if auth.uid() is null then
    raise exception 'Authentication required';
  end if;

  clean_name := trim(coalesce(business_name, ''));
  if char_length(clean_name) < 2 or char_length(clean_name) > 100 then
    raise exception 'Business name must be between 2 and 100 characters';
  end if;

  if business_kind not in ('restaurant_cafe','retail_shop','services','other_sme') then
    raise exception 'Choose a valid business type';
  end if;

  insert into public.businesses (name, business_type, created_by)
  values (clean_name, business_kind, auth.uid())
  returning id into new_business_id;

  insert into public.business_memberships (business_id, user_id, role)
  values (new_business_id, auth.uid(), 'owner');

  return new_business_id;
end;
$$;

revoke all on function public.create_business(text,text) from public;
grant execute on function public.create_business(text,text) to authenticated;

alter table public.profiles enable row level security;
alter table public.businesses enable row level security;
alter table public.business_memberships enable row level security;

drop policy if exists "Users read own profile" on public.profiles;
create policy "Users read own profile" on public.profiles
for select to authenticated using (id = (select auth.uid()));

drop policy if exists "Users update own profile" on public.profiles;
create policy "Users update own profile" on public.profiles
for update to authenticated using (id = (select auth.uid()))
with check (id = (select auth.uid()));

drop policy if exists "Members read their businesses" on public.businesses;
create policy "Members read their businesses" on public.businesses
for select to authenticated using (public.is_business_member(id));

drop policy if exists "Members read memberships in their businesses" on public.business_memberships;
create policy "Members read memberships in their businesses" on public.business_memberships
for select to authenticated using (
  user_id = (select auth.uid()) or public.is_business_member(business_id)
);

-- No browser-side direct insert/delete/update policies are provided.
-- Business creation is performed only by the validated RPC above.

-- Explicit grants: RLS remains the row-level gatekeeper.
revoke all on public.profiles, public.businesses, public.business_memberships from anon;
grant select, update on public.profiles to authenticated;
grant select on public.businesses, public.business_memberships to authenticated;
