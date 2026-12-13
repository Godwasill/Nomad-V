begin;
create table if not exists public.nomad_state (
  user_id uuid primary key references auth.users(id) on delete cascade,
  revision bigint not null default 1 check (revision > 0),
  payload jsonb not null check (jsonb_typeof(payload) = 'object' and payload @> '{"version":1}'::jsonb)
);
alter table public.nomad_state enable row level security;
revoke all on public.nomad_state from public, anon, authenticated;
grant select, insert, update on public.nomad_state to authenticated;
drop policy if exists nomad_read_own on public.nomad_state;
create policy nomad_read_own on public.nomad_state for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists nomad_insert_own on public.nomad_state;
create policy nomad_insert_own on public.nomad_state for insert to authenticated with check ((select auth.uid()) = user_id);
drop policy if exists nomad_update_own on public.nomad_state;
create policy nomad_update_own on public.nomad_state for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
commit;
