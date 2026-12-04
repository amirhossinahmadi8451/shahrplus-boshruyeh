create or replace function public.redeem_membership_discount(p_token uuid)
returns jsonb
language plpgsql
security definer
set search_path to ''
as $function$
declare
  v_user_id uuid := (select auth.uid());
  v_store_id uuid;
  v_membership_id uuid;
  v_card_number text;
  v_ends_at timestamptz;
  v_discount_id uuid;
  v_discount_title text;
  v_discount_percent numeric;
  v_redemption_id uuid;
  v_day_start timestamptz;
begin
  if v_user_id is null then
    raise exception 'برای استفاده از صندوق باید وارد حساب فروشگاه شوید';
  end if;

  select s.id into v_store_id
  from public.stores s
  where s.owner_id = v_user_id
    and s.status = 'approved'
  order by s.created_at desc
  limit 1;

  if v_store_id is null then
    raise exception 'برای این حساب فروشگاه تأییدشده‌ای وجود ندارد';
  end if;

  select c.membership_id, c.card_number, m.ends_at
    into v_membership_id, v_card_number, v_ends_at
  from public.membership_cards c
  join public.memberships m on m.id = c.membership_id
  where c.card_token = p_token
    and m.status = 'active'
    and m.starts_at <= now()
    and m.ends_at > now()
  limit 1;

  if v_membership_id is null then
    return jsonb_build_object(
      'valid', false,
      'discount_available', false,
      'message', 'کارت نامعتبر است یا عضویت فعال نیست'
    );
  end if;

  select d.id, d.title, d.discount_percent
    into v_discount_id, v_discount_title, v_discount_percent
  from public.discounts d
  where d.store_id = v_store_id
    and d.status = 'approved'
    and (d.valid_from is null or d.valid_from <= current_date)
    and (d.valid_until is null or d.valid_until >= current_date)
  order by d.discount_percent desc, d.created_at desc
  limit 1;

  if v_discount_id is null then
    return jsonb_build_object(
      'valid', true,
      'discount_available', false,
      'message', 'عضویت معتبر است؛ هنوز تخفیف فعالی برای این فروشگاه ثبت نشده',
      'card_number', v_card_number,
      'valid_until', v_ends_at
    );
  end if;

  -- Use Iran local calendar days and serialize concurrent scans for this member/store/day.
  v_day_start := date_trunc('day', now() at time zone 'Asia/Tehran') at time zone 'Asia/Tehran';
  perform pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended(
      v_store_id::text || ':' || v_membership_id::text || ':' ||
      (now() at time zone 'Asia/Tehran')::date::text,
      0
    )
  );

  if exists (
    select 1
    from public.discount_redemptions r
    where r.store_id = v_store_id
      and r.membership_id = v_membership_id
      and r.redeemed_at >= v_day_start
      and r.redeemed_at < v_day_start + interval '1 day'
  ) then
    return jsonb_build_object(
      'valid', true,
      'discount_available', false,
      'already_redeemed', true,
      'card_number', v_card_number,
      'discount_title', v_discount_title,
      'discount_percent', v_discount_percent,
      'valid_until', v_ends_at,
      'message', 'این عضو امروز از تخفیف این فروشگاه استفاده کرده است'
    );
  end if;

  insert into public.discount_redemptions (
    store_id, discount_id, membership_id, user_id,
    card_number, discount_percent
  )
  values (
    v_store_id, v_discount_id, v_membership_id, v_user_id,
    v_card_number, v_discount_percent
  )
  returning id into v_redemption_id;

  return jsonb_build_object(
    'valid', true,
    'discount_available', true,
    'redeemed', true,
    'redemption_id', v_redemption_id,
    'card_number', v_card_number,
    'discount_title', v_discount_title,
    'discount_percent', v_discount_percent,
    'valid_until', v_ends_at,
    'message', 'عضویت معتبر است؛ تخفیف ثبت شد'
  );
end;
$function$;
