-- ShahrPlus: seller application workflow (safe additive migration)
-- Adds a separate application queue. New applicants remain ordinary members
-- until an administrator explicitly approves them.
-- Adds seller onboarding while preserving existing memberships, payments, and receipt storage.

BEGIN;

-- Ensure every new Auth account receives a basic member profile.
-- Existing profile rows and roles are preserved.
CREATE OR REPLACE FUNCTION public.handle_new_auth_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $func$
DECLARE
  v_full_name text;
BEGIN
  v_full_name := NULLIF(btrim(COALESCE(NEW.raw_user_meta_data ->> 'full_name', '')), '');
  IF v_full_name IS NULL THEN
    v_full_name := COALESCE(NULLIF(split_part(COALESCE(NEW.email, ''), '@', 1), ''), 'کاربر شهرپلاس');
  END IF;
  INSERT INTO public.profiles (id, full_name, role, created_at)
  VALUES (NEW.id, v_full_name, 'member', now())
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$func$;

INSERT INTO public.profiles (id, full_name, role, created_at)
SELECT u.id,
       COALESCE(NULLIF(btrim(u.raw_user_meta_data ->> 'full_name'), ''),
                NULLIF(split_part(COALESCE(u.email, ''), '@', 1), ''),
                'کاربر شهرپلاس'),
       'member', now()
FROM auth.users AS u
LEFT JOIN public.profiles AS p ON p.id = u.id
WHERE p.id IS NULL
ON CONFLICT (id) DO NOTHING;

DROP TRIGGER IF EXISTS on_auth_user_created_create_profile ON auth.users;
CREATE TRIGGER on_auth_user_created_create_profile
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.handle_new_auth_user();

-- Store profile photo path; existing store rows remain unchanged.
ALTER TABLE public.stores
ADD COLUMN IF NOT EXISTS photo_path text;

-- A narrow public view exposes photo paths for approved stores only.
CREATE OR REPLACE VIEW public.public_store_photos
WITH (security_barrier = true)
AS
SELECT id, photo_path
FROM public.stores
WHERE status = 'approved' AND photo_path IS NOT NULL;

GRANT SELECT ON public.public_store_photos TO anon, authenticated;

CREATE TABLE IF NOT EXISTS public.seller_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL UNIQUE REFERENCES public.profiles(id) ON DELETE CASCADE,
  business_name text NOT NULL CHECK (char_length(btrim(business_name)) BETWEEN 2 AND 120),
  category text NOT NULL CHECK (char_length(btrim(category)) BETWEEN 2 AND 80),
  city text NOT NULL DEFAULT 'بشرویه',
  address text NOT NULL CHECK (char_length(btrim(address)) BETWEEN 5 AND 500),
  phone text NOT NULL CHECK (char_length(btrim(phone)) BETWEEN 7 AND 30),
  description text,
  photo_path text,
  status text NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending','approved','rejected')),
  admin_note text,
  created_at timestamptz NOT NULL DEFAULT now(),
  reviewed_at timestamptz,
  reviewed_by uuid REFERENCES public.profiles(id)
);

ALTER TABLE public.seller_applications ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS seller_applications_insert_own ON public.seller_applications;
CREATE POLICY seller_applications_insert_own
ON public.seller_applications
FOR INSERT TO authenticated
WITH CHECK (
  user_id = (SELECT auth.uid())
  AND status = 'pending'
  AND reviewed_at IS NULL
  AND reviewed_by IS NULL
);

DROP POLICY IF EXISTS seller_applications_read_own ON public.seller_applications;
CREATE POLICY seller_applications_read_own
ON public.seller_applications
FOR SELECT TO authenticated
USING (user_id = (SELECT auth.uid()));

DROP POLICY IF EXISTS seller_applications_admin_all ON public.seller_applications;
CREATE POLICY seller_applications_admin_all
ON public.seller_applications
FOR ALL TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

-- Store photos are public for display, but uploads are restricted to a folder
-- named with the authenticated user's UUID. payment-receipts is untouched.
DROP POLICY IF EXISTS store_photos_owner_upload ON storage.objects;
CREATE POLICY store_photos_owner_upload
ON storage.objects
FOR INSERT TO authenticated
WITH CHECK (
  bucket_id = 'store-photos'
  AND (storage.foldername(name))[1] = (SELECT auth.uid())::text
);

DROP POLICY IF EXISTS store_photos_owner_update ON storage.objects;
CREATE POLICY store_photos_owner_update
ON storage.objects
FOR UPDATE TO authenticated
USING (
  bucket_id = 'store-photos'
  AND (storage.foldername(name))[1] = (SELECT auth.uid())::text
)
WITH CHECK (
  bucket_id = 'store-photos'
  AND (storage.foldername(name))[1] = (SELECT auth.uid())::text
);

COMMIT;

-- Verification: should show the table and its policies.
SELECT tablename, policyname, cmd
FROM pg_policies
WHERE schemaname = 'public'
  AND tablename = 'seller_applications'
ORDER BY policyname;
