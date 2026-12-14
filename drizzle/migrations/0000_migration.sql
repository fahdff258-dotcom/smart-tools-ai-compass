create type public.app_role as enum ('admin', 'user');
create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role app_role not null,
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create policy "Users read own roles" on public.user_roles for select to authenticated using (user_id = (select auth.uid()));

create or replace function public.has_role(_user_id uuid, _role app_role)
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.user_roles where user_id = _user_id and role = _role) $$;
revoke execute on function public.has_role(uuid, public.app_role) from public, anon;
grant execute on function public.has_role(uuid, public.app_role) to authenticated, service_role;

-- The site owner's account becomes admin when it signs up (email must be confirmed to sign in).
create or replace function public.grant_owner_admin()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  if lower(new.email) = 'fahdff258@gmail.com' then
    insert into public.user_roles (user_id, role) values (new.id, 'admin') on conflict do nothing;
  end if;
  return new;
end $$;
revoke execute on function public.grant_owner_admin() from public, anon, authenticated;
create trigger on_auth_user_created_grant_owner_admin after insert on auth.users for each row execute function public.grant_owner_admin();

create table public.tool_suggestions (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 120),
  url text not null check (char_length(url) between 8 and 500 and url ~* '^https?://'),
  lang text not null default 'en' check (lang in ('ar','en','fr')),
  status text not null default 'new' check (status in ('new','approved','rejected')),
  created_at timestamptz not null default now()
);
create index tool_suggestions_created_at_idx on public.tool_suggestions (created_at desc);
grant insert on public.tool_suggestions to anon, authenticated;
grant select, update, delete on public.tool_suggestions to authenticated;
grant all on public.tool_suggestions to service_role;
alter table public.tool_suggestions enable row level security;
create policy "Anyone can suggest a tool" on public.tool_suggestions for insert to anon with check (status = 'new');
create policy "Signed-in can suggest, admins anything" on public.tool_suggestions for insert to authenticated with check (status = 'new' or (select public.has_role((select auth.uid()), 'admin')));
create policy "Admins read suggestions" on public.tool_suggestions for select to authenticated using ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admins update suggestions" on public.tool_suggestions for update to authenticated using ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admins delete suggestions" on public.tool_suggestions for delete to authenticated using ((select public.has_role((select auth.uid()), 'admin')));