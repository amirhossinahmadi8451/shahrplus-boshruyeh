-- Two-step cashier transaction flow. Amounts are stored in Toman.
alter table public.discount_redemptions
  add column if not exists purchase_amount_toman bigint,
  add column if not exists discount_amount_toman bigint,
  add column if not exists final_amount_toman bigint,
  add column if not exists seller_id uuid references auth.users(id),
  add column if not exists request_id uuid;

create unique index if not exists discount_redemptions_request_id_uidx
  on public.discount_redemptions(request_id)
  where request_id is not null;

CREATE OR REPLACE FUNCTION public.confirm_membership_discount(p_token uuid, p_purchase_amount_toman bigint, p_request_id uuid)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'pg_catalog', 'public'
AS $function$
declare
  v_actor uuid := auth.uid();
  v_store_id uuid;
  v_user_id uuid;
  v_membership_id uuid;
  v_card_number text;
  v_member_name text;
  v_discount_id uuid;
  v_discount_percent numeric;
  v_minimum_purchase numeric;
  v_discount_amount bigint;
  v_final_amount bigint;
  v_existing public.discount_redemptions%rowtype;
  v_day_start timestamptz;
  v_day_end timestamptz;
begin
  if v_actor is null then raise exception 'authentication_required' using errcode='42501'; end if;
  if p_purchase_amount_toman is null or p_purchase_amount_toman<=0 then
    raise exception 'purchase_amount_must_be_positive' using errcode='22023';
  end if;
  if p_request_id is null then raise exception 'request_id_required' using errcode='22023'; end if;
  if not exists (select 1 from public.profiles p where p.id=v_actor and p.role='seller') then
    raise exception 'seller_access_required' using errcode='42501';
  end if;
  select s.id into v_store_id from public.stores s
   where s.owner_id=v_actor and s.status='approved'
   order by s.created_at desc limit 1;
  if v_store_id is null then raise exception 'approved_store_not_found' using errcode='42501'; end if;

  select * into v_existing from public.discount_redemptions r where r.request_id=p_request_id;
  if found then
    if v_existing.store_id<>v_store_id or v_existing.seller_id<>v_actor then
      raise exception 'request_id_conflict' using errcode='42501';
    end if;
    return jsonb_build_object('success',true,'duplicate_request',true,
      'purchase_amount_toman',v_existing.purchase_amount_toman,
      'discount_amount_toman',v_existing.discount_amount_toman,
      'final_amount_toman',v_existing.final_amount_toman,
      'discount_percent',v_existing.discount_percent);
  end if;

  select mc.user_id,mc.membership_id,mc.card_number,
         coalesce(nullif(btrim(p.full_name),''),'عضو شهرپلاس')
    into v_user_id,v_membership_id,v_card_number,v_member_name
    from public.membership_cards mc
    join public.memberships m on m.id=mc.membership_id
    left join public.profiles p on p.id=mc.user_id
   where mc.card_token=p_token and m.user_id=mc.user_id
     and m.status='active' and m.starts_at<=now() and m.ends_at>now()
   limit 1;
  if v_user_id is null then raise exception 'membership_invalid_or_expired' using errcode='22023'; end if;

  select d.id,d.discount_percent,d.minimum_purchase
    into v_discount_id,v_discount_percent,v_minimum_purchase
    from public.discounts d
   where d.store_id=v_store_id and d.status='approved'
     and (d.valid_from is null or d.valid_from <= (now() at time zone 'Asia/Tehran')::date)
     and (d.valid_until is null or d.valid_until >= (now() at time zone 'Asia/Tehran')::date)
   order by d.created_at desc limit 1;
  if v_discount_id is null then raise exception 'no_active_discount' using errcode='22023'; end if;
  if p_purchase_amount_toman < coalesce(v_minimum_purchase,0) then
    raise exception 'minimum_purchase_not_met' using errcode='22023';
  end if;

  perform pg_advisory_xact_lock(hashtextextended(v_store_id::text||':'||v_user_id::text||':'||
    (now() at time zone 'Asia/Tehran')::date::text,0));
  v_day_start := ((now() at time zone 'Asia/Tehran')::date::timestamp at time zone 'Asia/Tehran');
  v_day_end := v_day_start + interval '1 day';
  if exists (select 1 from public.discount_redemptions r
      where r.store_id=v_store_id and r.user_id=v_user_id
        and r.redeemed_at>=v_day_start and r.redeemed_at<v_day_end) then
    raise exception 'already_redeemed_today' using errcode='23505';
  end if;

  v_discount_amount := round(p_purchase_amount_toman*v_discount_percent/100.0)::bigint;
  v_final_amount := p_purchase_amount_toman-v_discount_amount;
  insert into public.discount_redemptions
    (store_id,discount_id,membership_id,user_id,card_number,discount_percent,
     purchase_amount_toman,discount_amount_toman,final_amount_toman,seller_id,request_id)
  values
    (v_store_id,v_discount_id,v_membership_id,v_user_id,v_card_number,v_discount_percent,
     p_purchase_amount_toman,v_discount_amount,v_final_amount,v_actor,p_request_id);

  return jsonb_build_object('success',true,'duplicate_request',false,'member_name',v_member_name,
    'discount_percent',v_discount_percent,'purchase_amount_toman',p_purchase_amount_toman,
    'discount_amount_toman',v_discount_amount,'final_amount_toman',v_final_amount,
    'message','تخفیف با موفقیت ثبت شد.');
end;
$function$


CREATE OR REPLACE FUNCTION public.preview_membership_discount(p_token uuid)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'pg_catalog', 'public'
AS $function$
declare
  v_actor uuid := auth.uid();
  v_store_id uuid;
  v_user_id uuid;
  v_membership_id uuid;
  v_card_number text;
  v_member_name text;
  v_discount_id uuid;
  v_discount_percent numeric;
  v_minimum_purchase numeric;
  v_day_start timestamptz;
  v_day_end timestamptz;
begin
  if v_actor is null then raise exception 'authentication_required' using errcode='42501'; end if;
  if not exists (select 1 from public.profiles p where p.id=v_actor and p.role='seller') then
    raise exception 'seller_access_required' using errcode='42501';
  end if;
  select s.id into v_store_id from public.stores s
   where s.owner_id=v_actor and s.status='approved'
   order by s.created_at desc limit 1;
  if v_store_id is null then raise exception 'approved_store_not_found' using errcode='42501'; end if;

  select mc.user_id, mc.membership_id, mc.card_number,
         coalesce(nullif(btrim(p.full_name),''),'عضو شهرپلاس')
    into v_user_id,v_membership_id,v_card_number,v_member_name
    from public.membership_cards mc
    join public.memberships m on m.id=mc.membership_id
    left join public.profiles p on p.id=mc.user_id
   where mc.card_token=p_token and m.user_id=mc.user_id
     and m.status='active' and m.starts_at<=now() and m.ends_at>now()
   limit 1;
  if v_user_id is null then
    return jsonb_build_object('valid',false,'discount_available',false,'message','کارت یا عضویت معتبر نیست یا منقضی شده است.');
  end if;

  select d.id,d.discount_percent,d.minimum_purchase
    into v_discount_id,v_discount_percent,v_minimum_purchase
    from public.discounts d
   where d.store_id=v_store_id and d.status='approved'
     and (d.valid_from is null or d.valid_from <= (now() at time zone 'Asia/Tehran')::date)
     and (d.valid_until is null or d.valid_until >= (now() at time zone 'Asia/Tehran')::date)
   order by d.created_at desc limit 1;
  if v_discount_id is null then
    return jsonb_build_object('valid',true,'discount_available',false,'member_name',v_member_name,
      'message','عضویت معتبر است؛ اما این فروشگاه تخفیف فعال ندارد.');
  end if;

  v_day_start := ((now() at time zone 'Asia/Tehran')::date::timestamp at time zone 'Asia/Tehran');
  v_day_end := v_day_start + interval '1 day';
  return jsonb_build_object(
    'valid',true,'discount_available',true,'already_redeemed',exists(
      select 1 from public.discount_redemptions r
       where r.store_id=v_store_id and r.user_id=v_user_id
         and r.redeemed_at>=v_day_start and r.redeemed_at<v_day_end
    ),
    'member_name',v_member_name,'discount_id',v_discount_id,
    'discount_percent',v_discount_percent,'minimum_purchase_toman',coalesce(v_minimum_purchase,0),
    'message','عضویت معتبر است؛ مبلغ خرید را وارد کنید.'
  );
end;
$function$


revoke all on function public.preview_membership_discount(uuid) from public, anon;
revoke all on function public.confirm_membership_discount(uuid,bigint,uuid) from public, anon;
grant execute on function public.preview_membership_discount(uuid) to authenticated;
grant execute on function public.confirm_membership_discount(uuid,bigint,uuid) to authenticated;
