-- ============================================================
-- QuoteFlow AI — Supabase Schema
-- Run this in: Supabase Dashboard → SQL Editor → New Query
-- ============================================================

-- QUOTES TABLE
create table if not exists public.quotes (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references auth.users(id) on delete cascade,
  quote_number text not null,
  customer_name  text not null,
  customer_email text not null default '',
  customer_phone text not null default '',
  items       jsonb not null default '[]',
  subtotal    numeric(12,2) not null default 0,
  gst         numeric(12,2) not null default 0,
  grand_total numeric(12,2) not null default 0,
  status      text not null default 'Draft' check (status in ('Draft', 'Sent', 'Approved', 'Paid')),
  terms       text,
  validity_days integer check (validity_days is null or validity_days between 1 and 365),
  created_at  timestamptz not null default now(),
  unique (user_id, quote_number)
);

alter table public.quotes enable row level security;

create policy "Users can manage their own quotes"
  on public.quotes
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- CUSTOMERS TABLE
create table if not exists public.customers (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references auth.users(id) on delete cascade,
  name        text not null,
  email       text not null default '',
  phone       text not null default '',
  total_quotes integer not null default 0,
  created_at  timestamptz not null default now(),
  unique (user_id, email)
);

alter table public.customers enable row level security;

create policy "Users can manage their own customers"
  on public.customers
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- SETTINGS TABLE
create table if not exists public.settings (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null unique references auth.users(id) on delete cascade,
  company_name  text not null default '',
  company_email text not null default '',
  company_phone text not null default '',
  gst_number    text not null default '',
  address       text not null default '',
  logo_base64   text not null default '',
  gst_rate      numeric(5,2) not null default 18,
  terms         text not null default '',
  validity_days integer not null default 15 check (validity_days between 1 and 365),
  updated_at    timestamptz not null default now()
);

alter table public.settings enable row level security;

create policy "Users can manage their own settings"
  on public.settings
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- SUBSCRIPTIONS TABLE (Free/Pro plan)
-- Client can only READ own row. Plan changes happen only from the
-- Supabase SQL editor (admin) after UPI payment — no client insert/update.
create table if not exists public.subscriptions (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  plan       text not null default 'free' check (plan in ('free', 'pro')),
  pro_until  timestamptz,
  updated_at timestamptz not null default now()
);

alter table public.subscriptions enable row level security;

create policy "Users can view their own subscription"
  on public.subscriptions
  for select
  using (auth.uid() = user_id);
-- Deliberately no insert/update/delete policies for clients.

-- FREE PLAN LIMIT: 5 quotations per calendar month (Asia/Kolkata).
-- Enforced in the database so it cannot be bypassed from the browser.
create or replace function public.enforce_free_quote_limit()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  is_pro boolean;
  month_count integer;
begin
  select exists (
    select 1 from public.subscriptions
    where user_id = new.user_id
      and plan = 'pro'
      and (pro_until is null or pro_until > now())
  ) into is_pro;

  if is_pro then
    return new;
  end if;

  select count(*) into month_count
  from public.quotes
  where user_id = new.user_id
    and created_at >= (date_trunc('month', now() at time zone 'Asia/Kolkata')
                       at time zone 'Asia/Kolkata');

  if month_count >= 5 then
    raise exception 'FREE_LIMIT_REACHED: Free plan me is mahine ke 5 quotations pure ho gaye hain. Pro plan ke liye WhatsApp karein.'
      using errcode = 'P0001';
  end if;

  return new;
end;
$$;

drop trigger if exists quotes_free_limit on public.quotes;
create trigger quotes_free_limit
  before insert on public.quotes
  for each row execute function public.enforce_free_quote_limit();

-- ============================================================
-- ADMIN PANEL (batch 7)
-- Owner-only RPCs. SECURITY DEFINER so they can read auth.users and
-- write subscriptions (clients have no write policy), but EVERY
-- function first checks the caller's JWT email is the owner.
-- Non-owners get an exception even if they call the RPC directly.
-- ============================================================

create or replace function public.admin_list_users()
returns table (
  email text,
  plan text,
  pro_until timestamptz,
  quotes_this_month bigint,
  created_at timestamptz
)
language plpgsql
security definer
set search_path = public
as $$
begin
  if lower(coalesce(auth.jwt() ->> 'email', '')) <> 'prathameshjagtap07@gmail.com' then
    raise exception 'ADMIN_ONLY: Ye sirf admin ke liye hai.' using errcode = '42501';
  end if;

  return query
  select
    u.email::text,
    case
      when s.plan = 'pro' and (s.pro_until is null or s.pro_until > now())
        then 'pro'
      else 'free'
    end,
    s.pro_until,
    coalesce(q.cnt, 0),
    u.created_at
  from auth.users u
  left join public.subscriptions s on s.user_id = u.id
  left join lateral (
    select count(*) as cnt
    from public.quotes
    where user_id = u.id
      and created_at >= (date_trunc('month', now() at time zone 'Asia/Kolkata')
                         at time zone 'Asia/Kolkata')
  ) q on true
  order by u.created_at desc;
end;
$$;

create or replace function public.admin_activate_pro(p_email text, p_months integer)
returns table (email text, plan text, pro_until timestamptz)
language plpgsql
security definer
set search_path = public
as $$
declare
  target_id uuid;
  target_email text;
begin
  if lower(coalesce(auth.jwt() ->> 'email', '')) <> 'prathameshjagtap07@gmail.com' then
    raise exception 'ADMIN_ONLY: Ye sirf admin ke liye hai.' using errcode = '42501';
  end if;

  if p_months is null or p_months < 1 or p_months > 120 then
    raise exception 'INVALID_MONTHS: Months 1 se 120 ke beech hona chahiye.';
  end if;

  select u.id, u.email into target_id, target_email
  from auth.users u
  where lower(u.email) = lower(trim(p_email));

  if target_id is null then
    raise exception 'USER_NOT_FOUND: Is email se koi user nahi mila: %', p_email;
  end if;

  -- Extend from current pro_until if still active, else from now,
  -- so renewing early never wastes paid days.
  insert into public.subscriptions (user_id, plan, pro_until, updated_at)
  values (target_id, 'pro', now() + make_interval(months => p_months), now())
  on conflict (user_id) do update
    set plan = 'pro',
        pro_until = greatest(
                      coalesce(public.subscriptions.pro_until, now()), now()
                    ) + make_interval(months => p_months),
        updated_at = now();

  return query
  select target_email, s.plan, s.pro_until
  from public.subscriptions s
  where s.user_id = target_id;
end;
$$;

create or replace function public.admin_revoke_pro(p_email text)
returns table (email text, plan text, pro_until timestamptz)
language plpgsql
security definer
set search_path = public
as $$
declare
  target_id uuid;
  target_email text;
begin
  if lower(coalesce(auth.jwt() ->> 'email', '')) <> 'prathameshjagtap07@gmail.com' then
    raise exception 'ADMIN_ONLY: Ye sirf admin ke liye hai.' using errcode = '42501';
  end if;

  select u.id, u.email into target_id, target_email
  from auth.users u
  where lower(u.email) = lower(trim(p_email));

  if target_id is null then
    raise exception 'USER_NOT_FOUND: Is email se koi user nahi mila: %', p_email;
  end if;

  insert into public.subscriptions (user_id, plan, pro_until, updated_at)
  values (target_id, 'free', null, now())
  on conflict (user_id) do update
    set plan = 'free',
        pro_until = null,
        updated_at = now();

  return query
  select target_email, s.plan, s.pro_until
  from public.subscriptions s
  where s.user_id = target_id;
end;
$$;

-- Only signed-in users may even call these; the owner check inside
-- each function is the real gate. Never grant to anon/public.
revoke all on function public.admin_list_users() from public, anon;
revoke all on function public.admin_activate_pro(text, integer) from public, anon;
revoke all on function public.admin_revoke_pro(text) from public, anon;
grant execute on function public.admin_list_users() to authenticated;
grant execute on function public.admin_activate_pro(text, integer) to authenticated;
grant execute on function public.admin_revoke_pro(text) to authenticated;


-- ============================================================
-- BATCH 12: quotation terms & validity (existing databases)
-- Run this once in Supabase SQL Editor BEFORE deploying batch-12.
-- ============================================================
alter table public.settings
  add column if not exists terms text not null default '',
  add column if not exists validity_days integer not null default 15
    check (validity_days between 1 and 365);

alter table public.quotes
  add column if not exists terms text,
  add column if not exists validity_days integer
    check (validity_days is null or validity_days between 1 and 365);
