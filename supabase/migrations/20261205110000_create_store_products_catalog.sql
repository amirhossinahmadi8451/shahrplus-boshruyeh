-- ShahrPlus product catalog attached to approved business storefronts.
create table public.store_products (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references public.stores(id) on delete cascade,
  owner_id uuid not null references public.profiles(id) on delete cascade,
  name text not null check (char_length(btrim(name)) between 2 and 100),
  description text null check (description is null or char_length(btrim(description)) <= 700),
  category text null check (category is null or char_length(btrim(category)) <= 60),
  price_toman bigint null check (price_toman is null or price_toman >= 0),
  price_label text null check (price_label is null or char_length(btrim(price_label)) <= 80),
  photo_path text null,
  status text not null default 'pending' check (status in ('pending','approved','rejected','archived')),
  is_active boolean not null default true,
  sort_order smallint not null default 0 check (sort_order between 0 and 999),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index store_products_public_idx
  on public.store_products (store_id, sort_order, created_at desc)
  where status = 'approved' and is_active = true;
create index store_products_owner_idx
  on public.store_products (owner_id, created_at desc);

alter table public.store_products enable row level security;

create policy store_products_public_read
on public.store_products
for select
to anon, authenticated
using (
  status = 'approved'
  and is_active = true
  and exists (
    select 1 from public.stores s
    where s.id = store_products.store_id and s.status = 'approved'
  )
);

create policy store_products_owner_read
on public.store_products
for select
to authenticated
using (owner_id = (select auth.uid()));

create policy store_products_admin_all
on public.store_products
for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy store_products_owner_insert
on public.store_products
for insert
to authenticated
with check (
  owner_id = (select auth.uid())
  and status = 'pending'
  and exists (
    select 1 from public.stores s
    where s.id = store_products.store_id
      and s.owner_id = (select auth.uid())
      and s.status = 'approved'
  )
);

create policy store_products_owner_update
on public.store_products
for update
to authenticated
using (
  owner_id = (select auth.uid())
  and exists (
    select 1 from public.stores s
    where s.id = store_products.store_id
      and s.owner_id = (select auth.uid())
      and s.status = 'approved'
  )
)
with check (
  owner_id = (select auth.uid())
  and exists (
    select 1 from public.stores s
    where s.id = store_products.store_id
      and s.owner_id = (select auth.uid())
      and s.status = 'approved'
  )
);

create policy store_products_owner_delete_pending
on public.store_products
for delete
to authenticated
using (
  owner_id = (select auth.uid())
  and status in ('pending','rejected')
);

create or replace function public.guard_store_product_status()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  if new.status is distinct from old.status
     and not (select public.is_admin()) then
    raise exception 'only_admin_can_change_product_status' using errcode = '42501';
  end if;
  if not (select public.is_admin())
     and (
       new.name is distinct from old.name
       or new.description is distinct from old.description
       or new.category is distinct from old.category
       or new.price_toman is distinct from old.price_toman
       or new.price_label is distinct from old.price_label
       or new.photo_path is distinct from old.photo_path
     ) then
    new.status := 'pending';
  end if;
  new.updated_at := now();
  return new;
end;
$$;

create trigger store_products_guard_status
before update on public.store_products
for each row execute function public.guard_store_product_status();

grant select on public.store_products to anon, authenticated;
grant insert, delete on public.store_products to authenticated;
grant update (name, description, category, price_toman, price_label, photo_path, is_active, sort_order, updated_at, status)
  on public.store_products to authenticated;

do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = 'storage' and tablename = 'objects'
      and policyname = 'store_product_photos_public_approved_read'
  ) then
    create policy store_product_photos_public_approved_read
    on storage.objects
    for select
    to anon, authenticated
    using (
      bucket_id = 'store-photos'
      and exists (
        select 1
        from public.store_products p
        join public.stores s on s.id = p.store_id
        where p.photo_path = objects.name
          and p.status = 'approved'
          and p.is_active = true
          and s.status = 'approved'
      )
    );
  end if;
  if not exists (
    select 1 from pg_policies
    where schemaname = 'storage' and tablename = 'objects'
      and policyname = 'store_product_photos_owner_delete'
  ) then
    create policy store_product_photos_owner_delete
    on storage.objects
    for delete
    to authenticated
    using (
      bucket_id = 'store-photos'
      and (storage.foldername(name))[1] = (select auth.uid())::text
      and (storage.foldername(name))[2] = 'products'
    );
  end if;
end
$$;
