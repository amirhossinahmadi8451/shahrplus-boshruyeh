-- Moderated local classifieds for ShahrPlus
create table public.marketplace_ads (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  title text not null check (char_length(btrim(title)) between 5 and 90),
  description text not null check (char_length(btrim(description)) between 15 and 1200),
  category text not null check (char_length(btrim(category)) between 2 and 60),
  ad_type text not null check (ad_type in ('sell','service','wanted','rent')),
  price_toman bigint null check (price_toman is null or price_toman >= 0),
  city text not null default 'بشرویه' check (char_length(btrim(city)) between 2 and 60),
  contact_phone text not null check (char_length(regexp_replace(contact_phone, '[^0-9+]', '', 'g')) between 10 and 15),
  whatsapp_phone text null check (whatsapp_phone is null or char_length(regexp_replace(whatsapp_phone, '[^0-9+]', '', 'g')) between 10 and 15),
  status text not null default 'pending' check (status in ('pending','approved','rejected','archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  expires_at timestamptz not null default (now() + interval '30 days')
);

create index marketplace_ads_public_idx
  on public.marketplace_ads (created_at desc)
  where status = 'approved';

create index marketplace_ads_owner_idx
  on public.marketplace_ads (owner_id, created_at desc);

alter table public.marketplace_ads enable row level security;

create policy marketplace_ads_public_read
on public.marketplace_ads
for select
to anon, authenticated
using (status = 'approved' and expires_at > now());

create policy marketplace_ads_owner_read
on public.marketplace_ads
for select
to authenticated
using (owner_id = (select auth.uid()));

create policy marketplace_ads_admin_all
on public.marketplace_ads
for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy marketplace_ads_owner_insert
on public.marketplace_ads
for insert
to authenticated
with check (
  owner_id = (select auth.uid())
  and status = 'pending'
  and expires_at > now()
);

create policy marketplace_ads_owner_update_pending
on public.marketplace_ads
for update
to authenticated
using (owner_id = (select auth.uid()) and status = 'pending')
with check (owner_id = (select auth.uid()) and status = 'pending');

create policy marketplace_ads_owner_delete_pending
on public.marketplace_ads
for delete
to authenticated
using (owner_id = (select auth.uid()) and status = 'pending');

grant select (
  id, title, description, category, ad_type, price_toman, city,
  contact_phone, whatsapp_phone, status, created_at, expires_at
) on public.marketplace_ads to anon;

grant select, insert, update, delete on public.marketplace_ads to authenticated;
