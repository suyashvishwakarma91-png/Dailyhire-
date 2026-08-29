-- 1. Contact visibility helper
CREATE OR REPLACE FUNCTION public.can_view_contact(_viewer uuid, _target uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT _viewer IS NOT NULL AND (
    EXISTS (
      SELECT 1 FROM public.jobs j
      WHERE (j.employer_id = _viewer AND j.assigned_worker_id = _target)
         OR (j.employer_id = _target AND j.assigned_worker_id = _viewer)
    )
    OR EXISTS (
      SELECT 1 FROM public.applications a
      JOIN public.jobs j ON j.id = a.job_id
      WHERE a.status = 'accepted'
        AND ((j.employer_id = _viewer AND a.worker_id = _target)
          OR (j.employer_id = _target AND a.worker_id = _viewer))
    )
  );
$$;
REVOKE ALL ON FUNCTION public.can_view_contact(uuid, uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.can_view_contact(uuid, uuid) TO authenticated;

-- 2. Lock down profile contact data
DROP POLICY IF EXISTS profiles_select_all_auth ON public.profiles;
CREATE POLICY profiles_select_self ON public.profiles FOR SELECT TO authenticated USING (auth.uid() = id);
CREATE POLICY profiles_select_contact ON public.profiles FOR SELECT TO authenticated USING (public.can_view_contact(auth.uid(), id));

-- 3. Non-sensitive public profile view (name + avatar only)
CREATE OR REPLACE VIEW public.public_profiles WITH (security_invoker = off) AS
  SELECT id, full_name, avatar_url FROM public.profiles;
REVOKE ALL ON public.public_profiles FROM PUBLIC, anon;
GRANT SELECT ON public.public_profiles TO authenticated;

-- 4. Apply to a job (notifies employer)
CREATE OR REPLACE FUNCTION public.apply_to_job(_job_id uuid, _message text DEFAULT NULL, _quoted_price numeric DEFAULT NULL)
RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE j public.jobs; new_id uuid; wname text;
BEGIN
  IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Not authenticated'; END IF;
  SELECT * INTO j FROM public.jobs WHERE id = _job_id;
  IF j.id IS NULL THEN RAISE EXCEPTION 'Job not found'; END IF;
  IF j.status <> 'open' THEN RAISE EXCEPTION 'This job is no longer open'; END IF;
  IF j.employer_id = auth.uid() THEN RAISE EXCEPTION 'You cannot apply to your own job'; END IF;
  IF EXISTS (SELECT 1 FROM public.applications WHERE job_id = _job_id AND worker_id = auth.uid()) THEN
    RAISE EXCEPTION 'You have already applied to this job';
  END IF;

  INSERT INTO public.applications (job_id, worker_id, message, quoted_price, status)
  VALUES (_job_id, auth.uid(), _message, _quoted_price, 'pending')
  RETURNING id INTO new_id;

  SELECT full_name INTO wname FROM public.profiles WHERE id = auth.uid();
  INSERT INTO public.notifications (user_id, kind, title, body, link)
  VALUES (j.employer_id, 'new_application', 'New application',
          COALESCE(wname, 'A worker') || ' applied for "' || j.title || '".', '/jobs/' || j.id);
  RETURN new_id;
END; $$;
REVOKE ALL ON FUNCTION public.apply_to_job(uuid, text, numeric) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.apply_to_job(uuid, text, numeric) TO authenticated;

-- 5. Accept an application (assigns job, rejects others, notifies both)
CREATE OR REPLACE FUNCTION public.accept_application(_app_id uuid)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE a public.applications; j public.jobs; wname text; ename text;
BEGIN
  SELECT * INTO a FROM public.applications WHERE id = _app_id;
  IF a.id IS NULL THEN RAISE EXCEPTION 'Application not found'; END IF;
  SELECT * INTO j FROM public.jobs WHERE id = a.job_id;
  IF j.employer_id IS DISTINCT FROM auth.uid() THEN RAISE EXCEPTION 'Not authorized'; END IF;
  IF j.status NOT IN ('open') THEN RAISE EXCEPTION 'This job already has an assigned worker'; END IF;

  UPDATE public.applications SET status = 'accepted', updated_at = now() WHERE id = _app_id;
  UPDATE public.applications SET status = 'rejected', updated_at = now()
    WHERE job_id = a.job_id AND id <> _app_id AND status = 'pending';
  UPDATE public.jobs SET status = 'assigned', assigned_worker_id = a.worker_id, updated_at = now() WHERE id = j.id;

  SELECT full_name INTO wname FROM public.profiles WHERE id = a.worker_id;
  SELECT full_name INTO ename FROM public.profiles WHERE id = j.employer_id;

  INSERT INTO public.notifications (user_id, kind, title, body, link) VALUES
    (a.worker_id, 'application_accepted', 'You got the job!',
     COALESCE(ename, 'The employer') || ' accepted your application for "' || j.title || '". Contact details are now visible.', '/jobs/' || j.id),
    (j.employer_id, 'worker_assigned', 'Worker assigned',
     COALESCE(wname, 'A worker') || ' is assigned to "' || j.title || '". Contact details are now visible.', '/jobs/' || j.id);

  INSERT INTO public.notifications (user_id, kind, title, body, link)
  SELECT a2.worker_id, 'application_rejected', 'Application not selected',
         'Another worker was selected for "' || j.title || '".', '/applications'
  FROM public.applications a2
  WHERE a2.job_id = j.id AND a2.id <> _app_id AND a2.status = 'rejected';
END; $$;
REVOKE ALL ON FUNCTION public.accept_application(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.accept_application(uuid) TO authenticated;

-- 6. Reject an application (notifies worker)
CREATE OR REPLACE FUNCTION public.reject_application(_app_id uuid)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE a public.applications; j public.jobs;
BEGIN
  SELECT * INTO a FROM public.applications WHERE id = _app_id;
  IF a.id IS NULL THEN RAISE EXCEPTION 'Application not found'; END IF;
  SELECT * INTO j FROM public.jobs WHERE id = a.job_id;
  IF j.employer_id IS DISTINCT FROM auth.uid() THEN RAISE EXCEPTION 'Not authorized'; END IF;

  UPDATE public.applications SET status = 'rejected', updated_at = now() WHERE id = _app_id;
  INSERT INTO public.notifications (user_id, kind, title, body, link)
  VALUES (a.worker_id, 'application_rejected', 'Application not selected',
          'Your application for "' || j.title || '" was not selected.', '/applications');
END; $$;
REVOKE ALL ON FUNCTION public.reject_application(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.reject_application(uuid) TO authenticated;