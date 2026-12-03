-- ShahrPlus: read-only security and schema audit
-- Safe to run in Supabase SQL Editor. This script does NOT modify data or schema.

-- 1) Columns of the tables currently used by the application
select
  table_name,
  ordinal_position,
  column_name,
  data_type,
  is_nullable,
  column_default
from information_schema.columns
where table_schema = 'public'
  and table_name in (
    'profiles',
    'stores',
    'discounts',
    'public_stores',
    'public_discounts',
    'memberships',
    'membership_payments'
  )
order by table_name, ordinal_position;

-- 2) RLS status of the application tables
select
  n.nspname as schema_name,
  c.relname as table_name,
  c.relrowsecurity as rls_enabled,
  c.relforcerowsecurity as rls_forced
from pg_class c
join pg_namespace n on n.oid = c.relnamespace
where n.nspname = 'public'
  and c.relkind in ('r', 'p', 'v', 'm')
  and c.relname in (
    'profiles',
    'stores',
    'discounts',
    'public_stores',
    'public_discounts',
    'memberships',
    'membership_payments'
  )
order by c.relname;

-- 3) RLS policies for public tables and the private receipt bucket
select
  schemaname,
  tablename,
  policyname,
  permissive,
  roles,
  cmd,
  qual,
  with_check
from pg_policies
where (schemaname = 'public'
       and tablename in (
         'profiles',
         'stores',
         'discounts',
         'memberships',
         'membership_payments'
       ))
   or (schemaname = 'storage' and tablename = 'objects')
order by schemaname, tablename, policyname;

-- 4) Constraints and unique keys on membership/payment tables
select
  tc.table_name,
  tc.constraint_name,
  tc.constraint_type,
  kcu.column_name,
  ccu.table_name as foreign_table_name,
  ccu.column_name as foreign_column_name,
  cc.check_clause
from information_schema.table_constraints tc
left join information_schema.key_column_usage kcu
  on tc.constraint_name = kcu.constraint_name
  and tc.constraint_schema = kcu.constraint_schema
left join information_schema.constraint_column_usage ccu
  on tc.constraint_name = ccu.constraint_name
  and tc.constraint_schema = ccu.constraint_schema
left join information_schema.check_constraints cc
  on tc.constraint_name = cc.constraint_name
  and tc.constraint_schema = cc.constraint_schema
where tc.table_schema = 'public'
  and tc.table_name in ('memberships', 'membership_payments')
order by tc.table_name, tc.constraint_type, tc.constraint_name;

-- 5) Triggers attached to membership_payments
select
  trigger_name,
  event_manipulation,
  action_timing,
  action_orientation,
  action_statement
from information_schema.triggers
where event_object_schema = 'public'
  and event_object_table = 'membership_payments'
order by trigger_name, event_manipulation;

-- 6) Definitions of relevant security/approval functions
select
  n.nspname as schema_name,
  p.proname as function_name,
  pg_get_functiondef(p.oid) as function_definition
from pg_proc p
join pg_namespace n on n.oid = p.pronamespace
where n.nspname = 'public'
  and p.proname in (
    'is_admin',
    'prevent_role_change',
    'create_membership_after_payment_approval'
  )
order by p.proname;

-- 7) Storage policies are shown above; list only the receipt bucket's objects
-- (metadata only; no file names or file contents are exposed)
select
  id,
  name,
  public,
  file_size_limit,
  allowed_mime_types
from storage.buckets
where id = 'payment-receipts';
