-- Run once in the SQL editor of a new LuneDex Supabase project.
create extension if not exists pgcrypto with schema extensions;
create schema if not exists lunedex;
revoke all on schema lunedex from public, anon, authenticated;
create table if not exists lunedex.players (
  handle text primary key, pass_hash text not null,
  save jsonb, revision bigint not null default 0,
  failures integer not null default 0, retry_at timestamptz
);
create table if not exists lunedex.sessions (
  digest bytea primary key, handle text not null references lunedex.players on delete cascade,
  expires timestamptz not null default now()+interval '30 days'
);
revoke all on all tables in schema lunedex from public, anon, authenticated;
alter table lunedex.players enable row level security;
alter table lunedex.sessions enable row level security;

create or replace function public.lunedex_sync(op text, payload jsonb)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  h text := lower(trim(payload->>'user'));
  p text := payload->>'password';
  t text := payload->>'token';
  r lunedex.players;
  v bigint;
begin
  if op in ('signup','signin') then
    if h is null or h !~ '^[a-z0-9_]{3,24}$' or p is null or octet_length(p) not between 8 and 72 then
      return '{"error":"Use 3–24 letters, numbers or underscores and an 8–72 byte password."}';
    end if;
    if op='signup' then
      insert into lunedex.players(handle,pass_hash)
        values(h,extensions.crypt(p,extensions.gen_salt('bf',10))) on conflict do nothing;
      if not found then return '{"error":"Username taken. Choose another or sign in."}'; end if;
    else
      select * into r from lunedex.players where handle=h for update;
      if r.retry_at>now() then return '{"error":"Please wait a minute before trying again."}'; end if;
      if r.handle is null or extensions.crypt(p,r.pass_hash) is distinct from r.pass_hash then
        update lunedex.players set failures=(failures+1)%6,
          retry_at=case when failures>=5 then now()+interval '1 minute' end where handle=h;
        return '{"error":"Check your username and password."}';
      end if;
      update lunedex.players set failures=0,retry_at=null where handle=h;
    end if;
    delete from lunedex.sessions where expires<=now();
    t:=encode(extensions.gen_random_bytes(32),'hex');
    insert into lunedex.sessions(digest,handle) values(extensions.digest(t,'sha256'),h);
    return jsonb_build_object('user',h,'token',t);
  end if;
  select handle into h from lunedex.sessions where digest=extensions.digest(t,'sha256') and expires>now();
  if h is null then return '{"error":"Sign in again.","status":401}'; end if;
  if op='logout' then
    delete from lunedex.sessions where digest=extensions.digest(t,'sha256');
    return '{}';
  elsif op='read' then
    return (select jsonb_build_object('rev',revision,'data',save) from lunedex.players where handle=h);
  elsif op='write' then
    if jsonb_typeof(payload->'data') is distinct from 'object' or octet_length((payload->'data')::text)>2097152 then
      return '{"error":"Save too large. Export a local backup.","status":413}';
    end if;
    update lunedex.players set save=payload->'data',revision=revision+1
      where handle=h and revision=(payload->>'rev')::bigint returning revision into v;
    if not found then return '{"error":"Save changed.","status":409}'; end if;
    return jsonb_build_object('rev',v);
  end if;
  return '{"error":"Unknown action."}';
end $$;
revoke execute on function public.lunedex_sync(text,jsonb) from public, authenticated;
grant execute on function public.lunedex_sync(text,jsonb) to anon;
notify pgrst, 'reload schema';
