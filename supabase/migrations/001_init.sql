create extension if not exists pgcrypto;
create table if not exists public.reports (
 id uuid primary key default gen_random_uuid(), public_payload jsonb not null, created_at timestamptz not null default now()
);
create table if not exists public.leads (
 id uuid primary key default gen_random_uuid(), report_id uuid not null references public.reports(id) on delete cascade,
 email text not null, company text, role text, spend_band text, created_at timestamptz not null default now()
);
create table if not exists public.llm_daily_budget (
 usage_date date primary key, reserved_usd numeric(12,6) not null default 0, updated_at timestamptz not null default now()
);
create or replace function public.reserve_llm_budget(p_day date,p_amount numeric,p_daily_cap numeric)
returns boolean language plpgsql security definer set search_path=public as $$
declare current_amount numeric;
begin
 if p_amount < 0 or p_daily_cap <= 0 then return false; end if;
 insert into public.llm_daily_budget(usage_date,reserved_usd) values(p_day,0) on conflict(usage_date) do nothing;
 select reserved_usd into current_amount from public.llm_daily_budget where usage_date=p_day for update;
 if current_amount+p_amount > least(p_daily_cap,5.00) then return false; end if;
 update public.llm_daily_budget set reserved_usd=reserved_usd+p_amount,updated_at=now() where usage_date=p_day;
 return true;
end; $$;
revoke all on function public.reserve_llm_budget(date,numeric,numeric) from public,anon,authenticated;
grant execute on function public.reserve_llm_budget(date,numeric,numeric) to service_role;
alter table public.reports enable row level security;
alter table public.leads enable row level security;
alter table public.llm_daily_budget enable row level security;
-- No public table policies: only the server's service-role client accesses these tables.
