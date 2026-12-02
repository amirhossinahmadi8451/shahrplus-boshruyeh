-- ShahrPlus: read-only Supabase schema and RLS inspection
-- Safe to run in Supabase SQL Editor. This script does NOT modify data or schema.

-- 1) Relevant tables and columns
select
  table_schema,
  table_name,
  ordinal_position,
  column_name,
  data_type,
  is_nullable,
  column_default
from information_schema.columns
where table_schema = 'public'
  and table_name in (
    'profiles', 'stores', 'discounts',
    'public_stores', 'public_discounts',
    'memberships', 'membership_orders', 'payment_submissions'
  )
order by table_name, ordinal_position;

-- 2) Row Level Security enabled/forced status
select
  n.nspname as schema_name,
  c.relname as table_name,
  c.relrowsecurity as rls_enabled,
  c.relforcerowsecurity as rls_forced
from pg_class c
join pg_namespace n on n.oid = c.relnamespace
where n.nspname = 'public'
  and c.relkind in ('r', 'p')
  and c.relname in (
    'profiles', 'stores', 'discounts',
    'memberships', 'membership_orders', 'payment_submissions'
  )
order by c.relname;

-- 3) Existing RLS policies on relevant tables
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
where schemaname = 'public'
  and tablename in (
    'profiles', 'stores', 'discounts',
    'memberships', 'membership_orders', 'payment_submissions'
  )
order by tablename, policyname;

-- 4) Primary keys, foreign keys, unique and check constraints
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
  and tc.table_name in (
    'profiles', 'stores', 'discounts',
    'memberships', 'membership_orders', 'payment_submissions'
  )
order by tc.table_name, tc.constraint_type, tc.constraint_name;
