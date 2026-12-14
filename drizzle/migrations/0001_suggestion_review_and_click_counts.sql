alter table public.tool_suggestions
  add column url_key text generated always as (lower(regexp_replace(regexp_replace(url, '^https?://(www\.)?', '', 'i'), '/+$', ''))) stored,
  add column category text check (category in ('writing','image','video','education','productivity','coding')),
  add column pricing text check (pricing in ('free','freemium','paid')),
  add column description_en text check (char_length(description_en) <= 400),
  add column description_ar text check (char_length(description_ar) <= 400),
  add column description_fr text check (char_length(description_fr) <= 400),
  add column best_for_en text check (char_length(best_for_en) <= 200),
  add column best_for_ar text check (char_length(best_for_ar) <= 200),
  add column best_for_fr text check (char_length(best_for_fr) <= 200),
  add column reviewed_at timestamptz;
create unique index tool_suggestions_url_key_idx on public.tool_suggestions (url_key);

drop policy "Admins read suggestions" on public.tool_suggestions;
create policy "Public reads approved suggestions" on public.tool_suggestions for select to anon using (status = 'approved' and description_en is not null);
create policy "Admins read all, others approved" on public.tool_suggestions for select to authenticated using ((status = 'approved' and description_en is not null) or (select public.has_role((select auth.uid()), 'admin')));
grant select on public.tool_suggestions to anon;

create table public.tool_clicks (
  tool_slug text not null check (tool_slug ~ '^[a-z0-9-]{1,80}$'),
  day date not null default current_date,
  clicks integer not null default 0,
  primary key (tool_slug, day)
);
grant select on public.tool_clicks to authenticated;
grant all on public.tool_clicks to service_role;
alter table public.tool_clicks enable row level security;
create policy "Admins read clicks" on public.tool_clicks for select to authenticated using ((select public.has_role((select auth.uid()), 'admin')));

create or replace function public.record_tool_click(_slug text)
returns void language plpgsql security definer set search_path = public
as $$
begin
  if _slug !~ '^[a-z0-9-]{1,80}$' then return; end if;
  insert into public.tool_clicks (tool_slug, day, clicks) values (_slug, current_date, 1)
  on conflict (tool_slug, day) do update set clicks = public.tool_clicks.clicks + 1;
end $$;
revoke execute on function public.record_tool_click(text) from public;
grant execute on function public.record_tool_click(text) to anon, authenticated, service_role;