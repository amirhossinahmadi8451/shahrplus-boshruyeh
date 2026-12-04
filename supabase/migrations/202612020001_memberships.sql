-- ShahrPlus: create six-month memberships only after an admin approves a real payment.
-- REVIEWED DRAFT: this file is stored in GitHub; it has NOT been run against Supabase.
-- Assumptions verified from the current project schema:
--   public.membership_payments(id, user_id, status)
--   public.is_admin() exists and is already used by the payment admin policy.
-- Payment status expected for approval: 'approved'.

begin;

create table if not exists public.memberships (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  payment_id uuid not null unique
    references public.membership_payments(id) on delete restrict,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  status text not null default 'active'
    check (status in ('active', 'revoked')),
  created_at timestamptz not null default now(),
  constraint memberships_valid_period check (ends_at > starts_at)
);

create index if not exists memberships_user_period_idx
  on public.memberships (user_id, ends_at desc);

alter table public.memberships enable row level security;

drop policy if exists memberships_read_own on public.memberships;
create policy memberships_read_own
  on public.memberships
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists memberships_admin_read_all on public.memberships;
create policy memberships_admin_read_all
  on public.memberships
  for select
  to authenticated
  using ((select public.is_admin()));

-- Clients can read only rows allowed by RLS. They cannot create, alter, or delete memberships.
revoke all on table public.memberships from anon, authenticated;
grant select on table public.memberships to authenticated;

create or replace function public.create_membership_after_payment_approval()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_starts_at timestamptz;
begin
  if NEW.status = 'approved'
     and (
       TG_OP = 'INSERT'
       or OLD.status is distinct from NEW.status
     ) then

    -- Renewals begin after the latest still-active membership, otherwise immediately.
    select greatest(now(), coalesce(max(m.ends_at), now()))
      into v_starts_at
    from public.memberships as m
    where m.user_id = NEW.user_id
      and m.status = 'active'
      and m.ends_at > now();

    insert into public.memberships (
      user_id, payment_id, starts_at, ends_at, status
    )
    values (
      NEW.user_id,
      NEW.id,
      v_starts_at,
      v_starts_at + interval '6 months',
      'active'
    )
    on conflict (payment_id) do nothing;
  end if;

  return NEW;
end;
$function$;

revoke all on function public.create_membership_after_payment_approval() from public, anon, authenticated;

drop trigger if exists membership_payment_approval_creates_membership
  on public.membership_payments;

create trigger membership_payment_approval_creates_membership
  after insert or update on public.membership_payments
  for each row
  execute function public.create_membership_after_payment_approval();

commit;

-- After applying this migration, test with a real small test payment:
-- 1) A member submits a pending payment; no membership row should appear.
-- 2) Admin verifies the bank transfer and changes status to 'approved'.
-- 3) Exactly one six-month membership row should be created for that payment.
-- 4) A repeated approval/update must not create a duplicate membership.
-- Never approve a payment based only on an uploaded receipt image.
