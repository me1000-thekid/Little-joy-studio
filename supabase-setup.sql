-- Little Joy Studio: private cloud gift storage
-- Run this whole file in Supabase Dashboard -> SQL Editor -> New query.

create table if not exists public.user_gifts (
  user_id uuid not null references auth.users(id) on delete cascade,
  gift_id text not null,
  title text not null default 'A little gift',
  gift_data jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, gift_id)
);

alter table public.user_gifts enable row level security;

drop policy if exists "Users can read their own gifts" on public.user_gifts;
create policy "Users can read their own gifts"
  on public.user_gifts for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Users can add their own gifts" on public.user_gifts;
create policy "Users can add their own gifts"
  on public.user_gifts for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can update their own gifts" on public.user_gifts;
create policy "Users can update their own gifts"
  on public.user_gifts for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can delete their own gifts" on public.user_gifts;
create policy "Users can delete their own gifts"
  on public.user_gifts for delete
  to authenticated
  using ((select auth.uid()) = user_id);

grant select, insert, update, delete on public.user_gifts to authenticated;

-- Accounts that have opted into MFA must use an aal2 session to access their gifts.
-- Accounts without a verified MFA factor can continue using aal1.
drop policy if exists "MFA assurance for opted-in users" on public.user_gifts;
create policy "MFA assurance for opted-in users"
  on public.user_gifts
  as restrictive
  for all
  to authenticated
  using (
    array[(select auth.jwt()->>'aal')] <@ (
      select case
        when count(id) > 0 then array['aal2']
        else array['aal1', 'aal2']
      end
      from auth.mfa_factors
      where (select auth.uid()) = user_id
        and status = 'verified'
    )
  )
  with check (
    array[(select auth.jwt()->>'aal')] <@ (
      select case
        when count(id) > 0 then array['aal2']
        else array['aal1', 'aal2']
      end
      from auth.mfa_factors
      where (select auth.uid()) = user_id
        and status = 'verified'
    )
  );
