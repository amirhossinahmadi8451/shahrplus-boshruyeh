-- ShahrPlus: safely initialize profiles for new Supabase Auth users
-- Run once in Supabase SQL Editor.
-- Existing profiles and their roles are preserved.
-- New users always receive role='member'; seller/admin privileges are never
-- accepted from user metadata.

BEGIN;

CREATE OR REPLACE FUNCTION public.handle_new_auth_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_full_name text;
BEGIN
  v_full_name := NULLIF(
    btrim(COALESCE(NEW.raw_user_meta_data ->> 'full_name', '')),
    ''
  );

  IF v_full_name IS NULL THEN
    v_full_name := COALESCE(
      NULLIF(split_part(COALESCE(NEW.email, ''), '@', 1), ''),
      'کاربر شهرپلاس'
    );
  END IF;

  INSERT INTO public.profiles (id, full_name, role, created_at)
  VALUES (NEW.id, v_full_name, 'member', now())
  ON CONFLICT (id) DO NOTHING;

  RETURN NEW;
END;
$$;

-- Backfill only missing profiles. Existing profile rows and roles are untouched.
INSERT INTO public.profiles (id, full_name, role, created_at)
SELECT
  u.id,
  COALESCE(
    NULLIF(btrim(u.raw_user_meta_data ->> 'full_name'), ''),
    NULLIF(split_part(COALESCE(u.email, ''), '@', 1), ''),
    'کاربر شهرپلاس'
  ),
  'member',
  now()
FROM auth.users AS u
LEFT JOIN public.profiles AS p ON p.id = u.id
WHERE p.id IS NULL
ON CONFLICT (id) DO NOTHING;

DROP TRIGGER IF EXISTS on_auth_user_created_create_profile ON auth.users;

CREATE TRIGGER on_auth_user_created_create_profile
AFTER INSERT ON auth.users
FOR EACH ROW
EXECUTE FUNCTION public.handle_new_auth_user();

COMMIT;

-- Verification
SELECT
  (SELECT count(*) FROM auth.users) AS total_users,
  (SELECT count(*) FROM public.profiles) AS total_profiles,
  (
    SELECT count(*)
    FROM auth.users u
    LEFT JOIN public.profiles p ON p.id = u.id
    WHERE p.id IS NULL
  ) AS missing_profiles;
