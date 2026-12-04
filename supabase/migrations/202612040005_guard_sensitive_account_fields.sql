create or replace function public.guard_sensitive_account_fields()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  if tg_table_name = 'profiles' then
    if new.role is distinct from old.role
       and not public.is_admin() then
      raise exception 'profile_role_change_forbidden'
        using errcode = '42501';
    end if;
  elsif tg_table_name = 'stores' then
    if (new.status is distinct from old.status
        or new.owner_id is distinct from old.owner_id)
       and not public.is_admin() then
      raise exception 'store_approval_or_owner_change_forbidden'
        using errcode = '42501';
    end if;
  end if;
  return new;
end;
$$;

revoke all on function public.guard_sensitive_account_fields() from public, anon, authenticated;

drop trigger if exists profiles_guard_sensitive_fields on public.profiles;
create trigger profiles_guard_sensitive_fields
before update on public.profiles
for each row execute function public.guard_sensitive_account_fields();

drop trigger if exists stores_guard_sensitive_fields on public.stores;
create trigger stores_guard_sensitive_fields
before update on public.stores
for each row execute function public.guard_sensitive_account_fields();