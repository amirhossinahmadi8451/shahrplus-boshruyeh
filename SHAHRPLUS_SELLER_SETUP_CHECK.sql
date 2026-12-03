-- ShahrPlus: inspect seller account setup before implementing seller registration
-- READ ONLY: this script does not change tables, policies, users, or files.

-- 1) Profile columns and defaults
SELECT ordinal_position, column_name, data_type, is_nullable, column_default
FROM information_schema.columns
WHERE table_schema = 'public' AND table_name = 'profiles'
ORDER BY ordinal_position;

-- 2) Profile RLS policies
SELECT policyname, permissive, roles, cmd, qual, with_check
FROM pg_policies
WHERE schemaname = 'public' AND tablename = 'profiles'
ORDER BY policyname;

-- 3) Triggers attached to profiles
SELECT trigger_name, event_manipulation, action_timing, action_statement
FROM information_schema.triggers
WHERE event_object_schema = 'public' AND event_object_table = 'profiles'
ORDER BY trigger_name, event_manipulation;

-- 4) Trigger functions that may create or initialize profiles/roles
SELECT n.nspname AS schema_name, p.proname AS function_name,
       pg_get_functiondef(p.oid) AS function_definition
FROM pg_proc p
JOIN pg_namespace n ON n.oid = p.pronamespace
WHERE n.nspname = 'public'
  AND (
    p.proname ILIKE '%profile%'
    OR p.proname ILIKE '%role%'
    OR p.proname ILIKE '%user%'
  )
ORDER BY p.proname;
