-- ShahrPlus: seller application workflow (safe additive migration)
-- Adds a separate application queue. New applicants remain ordinary members
-- until an administrator explicitly approves them.
-- Does not modify existing stores, memberships, payments, or receipt storage.

BEGIN;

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
WITH CHECK (user_id = (SELECT auth.uid()));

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
