-- ShahrPlus security hardening
-- Applied to the live Supabase project on 2026-12-04 and recorded here for reproducibility.

BEGIN;

-- Public views must obey the caller's permissions and underlying RLS policies.
ALTER VIEW public.public_stores SET (security_invoker = true);
ALTER VIEW public.public_store_photos SET (security_invoker = true);
ALTER VIEW public.public_discounts SET (security_invoker = true);

-- Allow anonymous and signed-in visitors to read only approved public listings.
DROP POLICY IF EXISTS public_read_approved_stores ON public.stores;
CREATE POLICY public_read_approved_stores
ON public.stores
FOR SELECT
TO anon, authenticated
USING (status = 'approved');

DROP POLICY IF EXISTS public_read_approved_discounts ON public.discounts;
CREATE POLICY public_read_approved_discounts
ON public.discounts
FOR SELECT
TO anon, authenticated
USING (
  status = 'approved'
  AND EXISTS (
    SELECT 1
    FROM public.stores s
    WHERE s.id = discounts.store_id
      AND s.status = 'approved'
  )
);

-- The anon role gets only the columns required by the public views.
GRANT SELECT (id, name, category, city, address, description, photo_path, status)
ON public.stores TO anon;

GRANT SELECT (id, store_id, title, description, discount_percent, minimum_purchase, valid_from, valid_until, status)
ON public.discounts TO anon;

-- These functions are invoked by database triggers, not by browser/API clients.
REVOKE EXECUTE ON FUNCTION public.handle_new_auth_user() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.rls_auto_enable() FROM PUBLIC, anon, authenticated;

-- Keep future-dated memberships invalid during direct card verification too.
CREATE OR REPLACE FUNCTION public.verify_membership_card(p_token uuid)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path TO ''
AS $function$
DECLARE
  v_role text;
  v_authorized boolean := false;
  v_result jsonb;
BEGIN
  IF (SELECT auth.uid()) IS NULL THEN
    RAISE EXCEPTION 'برای اعتبارسنجی کارت باید وارد حساب فروشگاه شوید';
  END IF;

  SELECT p.role INTO v_role
  FROM public.profiles p
  WHERE p.id = (SELECT auth.uid());

  IF v_role = 'admin' THEN
    v_authorized := true;
  ELSIF v_role = 'seller' THEN
    SELECT EXISTS (
      SELECT 1
      FROM public.stores s
      WHERE s.owner_id = (SELECT auth.uid())
        AND s.status = 'approved'
    ) INTO v_authorized;
  END IF;

  IF NOT v_authorized THEN
    RAISE EXCEPTION 'فقط مدیر یا صاحب فروشگاه تأییدشده می‌تواند کارت را اعتبارسنجی کند';
  END IF;

  SELECT CASE
    WHEN c.card_token IS NULL THEN
      jsonb_build_object('valid', false, 'message', 'کارت معتبر نیست')
    WHEN m.id IS NULL
      OR m.status <> 'active'
      OR m.starts_at > now()
      OR m.ends_at <= now() THEN
      jsonb_build_object(
        'valid', false,
        'message', 'عضویت هنوز شروع نشده، منقضی یا غیرفعال است',
        'card_number', c.card_number
      )
    ELSE
      jsonb_build_object(
        'valid', true,
        'message', 'عضویت معتبر است',
        'card_number', c.card_number,
        'valid_until', m.ends_at
      )
  END
  INTO v_result
  FROM (SELECT p_token AS token) input
  LEFT JOIN public.membership_cards c ON c.card_token = input.token
  LEFT JOIN public.memberships m ON m.id = c.membership_id;

  RETURN COALESCE(
    v_result,
    jsonb_build_object('valid', false, 'message', 'کارت معتبر نیست')
  );
END;
$function$;

COMMIT;
