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
