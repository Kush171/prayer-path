-- Already applied to project bepiawtbhzpmdslboduo on 27.11.2026.
-- Kept here for reproducible installation on another project.
alter table public.prayers add column if not exists archived_at timestamptz;

create or replace function public.search_profiles(q text)
returns table(id uuid, first_name text, last_name text, avatar_url text)
language sql stable security definer set search_path = '' as $function$
 select p.id,p.first_name,p.last_name,p.avatar_url
 from public.profiles p
 where auth.uid() is not null and p.id <> auth.uid() and p.discoverable
 and length(trim(q)) between 2 and 80
 and (
   strpos(lower(p.first_name||' '||p.last_name),lower(trim(q))) > 0
   or strpos(lower(p.last_name||' '||p.first_name),lower(trim(q))) > 0
   or strpos(lower(coalesce(p.username,'')),lower(trim(q))) > 0
 )
 order by p.last_name,p.first_name,p.id limit 20;
$function$;
