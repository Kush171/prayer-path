-- Run once in Supabase SQL Editor after the existing 0.5.0 migrations.
BEGIN;
CREATE TABLE IF NOT EXISTS public.pp_connections (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), requester uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
 recipient uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
 status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','accepted')),
 created_at timestamptz NOT NULL DEFAULT now(), CHECK(requester <> recipient)
);
CREATE UNIQUE INDEX IF NOT EXISTS pp_connections_pair ON public.pp_connections(LEAST(requester,recipient),GREATEST(requester,recipient));
CREATE TABLE IF NOT EXISTS public.pp_share_rules (
 owner uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
 friend uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
 prayer_id uuid NULL REFERENCES public.prayers(id) ON DELETE CASCADE,
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 created_at timestamptz NOT NULL DEFAULT now(), CHECK(owner <> friend)
);
CREATE UNIQUE INDEX IF NOT EXISTS pp_shares_all ON public.pp_share_rules(owner,friend) WHERE prayer_id IS NULL;
CREATE UNIQUE INDEX IF NOT EXISTS pp_shares_one ON public.pp_share_rules(owner,friend,prayer_id) WHERE prayer_id IS NOT NULL;
ALTER TABLE public.pp_connections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pp_share_rules ENABLE ROW LEVEL SECURITY;
-- No direct client grants: all access is mediated by the functions below.
REVOKE ALL ON public.pp_connections, public.pp_share_rules FROM anon, authenticated;
-- Repair signup profile creation when the previous trigger is present; safe to run again.
CREATE OR REPLACE FUNCTION public.handle_new_user() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
 INSERT INTO public.profiles(id,first_name,last_name) VALUES(NEW.id,coalesce(NEW.raw_user_meta_data->>'first_name',''),coalesce(NEW.raw_user_meta_data->>'last_name','')) ON CONFLICT(id) DO NOTHING;
 INSERT INTO public.user_settings(user_id) VALUES(NEW.id) ON CONFLICT(user_id) DO NOTHING;
 RETURN NEW;
END $$;
CREATE OR REPLACE FUNCTION public.pp_network()
RETURNS TABLE(id uuid, requester uuid, recipient uuid, status text, first_name text, last_name text, avatar_url text)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
 SELECT c.id,c.requester,c.recipient,c.status,p.first_name::text,p.last_name::text,p.avatar_url::text
 FROM public.pp_connections c JOIN public.profiles p ON p.id=CASE WHEN c.requester=auth.uid() THEN c.recipient ELSE c.requester END
 WHERE auth.uid() IS NOT NULL AND (c.requester=auth.uid() OR c.recipient=auth.uid()) ORDER BY c.created_at DESC
$$;
CREATE OR REPLACE FUNCTION public.pp_request(other uuid) RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
 IF auth.uid() IS NULL OR other IS NULL OR other=auth.uid() OR NOT EXISTS(SELECT 1 FROM public.profiles p WHERE p.id=other AND p.discoverable) THEN RAISE EXCEPTION 'Пользователь недоступен'; END IF;
 INSERT INTO public.pp_connections(requester,recipient) VALUES(auth.uid(),other) ON CONFLICT DO NOTHING;
END $$;
CREATE OR REPLACE FUNCTION public.pp_respond(connection uuid, accept boolean) RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
 IF accept THEN
  UPDATE public.pp_connections SET status='accepted' WHERE id=connection AND recipient=auth.uid() AND status='pending';
 ELSE
  DELETE FROM public.pp_connections WHERE id=connection AND (recipient=auth.uid() OR requester=auth.uid());
 END IF;
 IF NOT FOUND THEN RAISE EXCEPTION 'Заявка не найдена'; END IF;
END $$;
CREATE OR REPLACE FUNCTION public.pp_remove(connection uuid) RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
 IF NOT EXISTS(SELECT 1 FROM public.pp_connections WHERE id=connection AND (requester=auth.uid() OR recipient=auth.uid())) THEN RAISE EXCEPTION 'Связь не найдена'; END IF;
 DELETE FROM public.pp_share_rules s WHERE EXISTS(SELECT 1 FROM public.pp_connections c WHERE c.id=connection AND ((s.owner=c.requester AND s.friend=c.recipient) OR (s.owner=c.recipient AND s.friend=c.requester)));
 DELETE FROM public.pp_connections WHERE id=connection;
END $$;
CREATE OR REPLACE FUNCTION public.pp_share(other uuid, prayer uuid, enabled boolean) RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
 IF auth.uid() IS NULL OR NOT EXISTS(SELECT 1 FROM public.pp_connections c WHERE c.status='accepted' AND ((c.requester=auth.uid() AND c.recipient=other) OR (c.recipient=auth.uid() AND c.requester=other))) THEN RAISE EXCEPTION 'Дружба не подтверждена'; END IF;
 IF prayer IS NOT NULL AND NOT EXISTS(SELECT 1 FROM public.prayers p WHERE p.id=prayer AND p.user_id=auth.uid() AND p.deleted_at IS NULL) THEN RAISE EXCEPTION 'Молитва не найдена'; END IF;
 IF enabled THEN
  INSERT INTO public.pp_share_rules(owner,friend,prayer_id) VALUES(auth.uid(),other,prayer) ON CONFLICT DO NOTHING;
 ELSE
  DELETE FROM public.pp_share_rules s WHERE s.owner=auth.uid() AND s.friend=other AND s.prayer_id IS NOT DISTINCT FROM prayer;
 END IF;
END $$;
CREATE OR REPLACE FUNCTION public.pp_my_shares()
RETURNS TABLE(friend uuid, prayer_id uuid) LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
 SELECT s.friend,s.prayer_id FROM public.pp_share_rules s WHERE s.owner=auth.uid()
$$;
CREATE OR REPLACE FUNCTION public.pp_friend_prayers()
RETURNS TABLE(owner_id uuid, owner_name text, id uuid, title text, description text, category text, bible_verse text, is_urgent boolean, status text, answer_text text, created_at timestamptz)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
 SELECT p.user_id,pr.first_name||' '||pr.last_name,p.id,p.title::text,p.description::text,p.category::text,p.bible_verse::text,p.is_urgent,p.status::text,p.answer_text::text,p.created_at
 FROM public.prayers p JOIN public.profiles pr ON pr.id=p.user_id
 WHERE auth.uid() IS NOT NULL AND p.deleted_at IS NULL AND EXISTS(
 SELECT 1 FROM public.pp_connections c WHERE c.status='accepted' AND ((c.requester=p.user_id AND c.recipient=auth.uid()) OR (c.recipient=p.user_id AND c.requester=auth.uid())))
 AND EXISTS(SELECT 1 FROM public.pp_share_rules s WHERE s.owner=p.user_id AND s.friend=auth.uid() AND (s.prayer_id IS NULL OR s.prayer_id=p.id))
 ORDER BY p.created_at DESC LIMIT 200
$$;
REVOKE ALL ON FUNCTION public.pp_network(),public.pp_request(uuid),public.pp_respond(uuid,boolean),public.pp_remove(uuid),public.pp_share(uuid,uuid,boolean),public.pp_my_shares(),public.pp_friend_prayers() FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.pp_network(),public.pp_request(uuid),public.pp_respond(uuid,boolean),public.pp_remove(uuid),public.pp_share(uuid,uuid,boolean),public.pp_my_shares(),public.pp_friend_prayers() TO authenticated;
REVOKE EXECUTE ON FUNCTION public.rls_auto_enable() FROM PUBLIC, anon, authenticated;
COMMIT;
