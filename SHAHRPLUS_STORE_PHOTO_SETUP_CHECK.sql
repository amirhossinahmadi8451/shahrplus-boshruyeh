-- ShahrPlus: read-only inspection before adding store-owner registration and store photos
-- This script only reads schema, policies, and bucket metadata. It makes NO changes.

-- 1) Current stores table columns
select ordinal_position, column_name, data_type, is_nullable, column_default
from information_schema.columns
where table_schema = 'public' and table_name = 'stores'
order by ordinal_position;

-- 2) Current public_stores view columns
select ordinal_position, column_name, data_type
from information_schema.columns
where table_schema = 'public' and table_name = 'public_stores'
order by ordinal_position;

-- 3) Existing policies on stores
select policyname, permissive, roles, cmd, qual, with_check
from pg_policies
where schemaname = 'public' and tablename = 'stores'
order by policyname;

-- 4) Existing storage buckets
select id, name, public, file_size_limit, allowed_mime_types
from storage.buckets
order by name;

-- 5) Existing Storage policies
select policyname, roles, cmd, qual, with_check
from pg_policies
where schemaname = 'storage' and tablename = 'objects'
order by policyname;
