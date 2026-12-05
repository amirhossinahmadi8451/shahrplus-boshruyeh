create or replace function public.review_seller_application(
  p_application_id uuid,
  p_status text
)
returns jsonb
language plpgsql
security invoker
set search_path = ''
as $function$
declare
  v_app public.seller_applications%rowtype;
begin
  if (select auth.uid()) is null or not public.is_admin() then
    raise exception 'admin_only' using errcode = '42501';
  end if;

  if p_status not in ('approved', 'rejected') then
    raise exception 'invalid_review_status' using errcode = '22023';
  end if;

  select *
    into v_app
    from public.seller_applications
   where id = p_application_id
     and status = 'pending'
   for update;

  if not found then
    raise exception 'application_not_pending_or_not_found' using errcode = 'P0002';
  end if;

  if p_status = 'approved' then
    insert into public.stores (
      owner_id, name, category, city, address, phone,
      business_type, whatsapp_phone, instagram_url, description,
      status, photo_path
    )
    values (
      v_app.user_id, v_app.business_name, v_app.category, v_app.city,
      v_app.address, v_app.phone, coalesce(v_app.business_type, 'physical'),
      v_app.whatsapp_phone, v_app.instagram_url, v_app.description,
      'approved', v_app.photo_path
    )
    on conflict (owner_id) do update set
      name = excluded.name,
      category = excluded.category,
      city = excluded.city,
      address = excluded.address,
      phone = excluded.phone,
      business_type = excluded.business_type,
      whatsapp_phone = excluded.whatsapp_phone,
      instagram_url = excluded.instagram_url,
      description = excluded.description,
      status = 'approved',
      photo_path = excluded.photo_path;

    update public.profiles
       set role = 'seller'
     where id = v_app.user_id;

    if not found then
      raise exception 'seller_profile_not_found' using errcode = 'P0002';
    end if;
  end if;

  update public.seller_applications
     set status = p_status,
         reviewed_at = now(),
         reviewed_by = (select auth.uid())
   where id = v_app.id
     and status = 'pending';

  if not found then
    raise exception 'application_review_race' using errcode = '40001';
  end if;

  return jsonb_build_object(
    'application_id', v_app.id,
    'status', p_status,
    'store_published', p_status = 'approved'
  );
end;
$function$;

revoke all on function public.review_seller_application(uuid, text) from public, anon;
grant execute on function public.review_seller_application(uuid, text) to authenticated;
