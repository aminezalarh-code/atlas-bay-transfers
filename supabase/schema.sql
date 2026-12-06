-- Atlas Bay Transfers — attribution & commission reconciliation schema (Supabase / Postgres)
-- Dedicated Supabase project for this client only. Run in the SQL editor.
-- No personal data: no traveler names, emails, phones, IPs or user agents.

-- 1) Referral clicks, written server-side by /go/<routeId>/ (service role key, server only)
create table if not exists public.referral_clicks (
  click_id      text primary key,               -- random 10-char base36, also inside sub_id
  sub_id        text not null,                  -- ab.<lang>.<routeId>.<placement>.<clickId>
  route_id      text not null,
  lang          text not null check (lang in ('en','fr')),
  placement     text not null,
  partner_id    text not null,
  booking_state text not null check (booking_state in ('live','demo')),
  created_at    timestamptz not null default now()
);
create index if not exists referral_clicks_route_idx on public.referral_clicks (route_id, lang, created_at);

-- 2) Partner report lines, imported from the partner's own report (CSV/API) — only what the partner provides
create table if not exists public.partner_bookings (
  id                  bigint generated always as identity primary key,
  partner_id          text not null,
  partner_booking_ref text not null,             -- partner's booking reference
  sub_id              text,                      -- as returned by the partner (may be null if not supported)
  click_id            text references public.referral_clicks(click_id),
  booked_at           timestamptz,
  travel_date         date,
  route_id            text,                      -- parsed from sub_id, or mapped manually
  lang                text,
  status              text not null check (status in ('confirmed','completed','cancelled','refunded','no_show')),
  gross_amount        numeric(10,2),
  currency            text,
  commission_amount   numeric(10,2),
  commission_status   text check (commission_status in ('pending','approved','paid','reversed')),
  report_period       text,                      -- e.g. 2027-03
  report_file         text,                      -- source file name for audit
  imported_at         timestamptz not null default now(),
  unique (partner_id, partner_booking_ref)
);

-- 3) Money view: commission from completed rides by route and language
create or replace view public.commission_by_page with (security_invoker = true) as
select route_id,
       lang,
       count(*) filter (where status = 'completed')                         as completed_rides,
       count(*) filter (where status in ('cancelled','refunded','no_show')) as lost_bookings,
       sum(commission_amount) filter (where status = 'completed' and commission_status in ('approved','paid')) as commission,
       currency
from public.partner_bookings
group by route_id, lang, currency;

-- Row level security: no public access. The site writes with the service role from the server only.
alter table public.referral_clicks  enable row level security;
alter table public.partner_bookings enable row level security;
revoke all on public.referral_clicks, public.partner_bookings, public.commission_by_page from anon, authenticated;
