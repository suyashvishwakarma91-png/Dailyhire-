CREATE OR REPLACE FUNCTION public.get_job_contact(_job_id uuid)
RETURNS TABLE(id uuid, full_name text, phone text, email text, address text, house_no text, landmark text)
LANGUAGE plpgsql
STABLE SECURITY DEFINER
SET search_path TO 'public'
AS $$
DECLARE _viewer uuid := auth.uid(); j public.jobs; _target uuid;
BEGIN
  IF _viewer IS NULL THEN RETURN; END IF;
  SELECT * INTO j FROM public.jobs WHERE public.jobs.id = _job_id;
  IF j.id IS NULL OR j.assigned_worker_id IS NULL THEN RETURN; END IF;

  IF NOT EXISTS (
    SELECT 1 FROM public.applications a
    WHERE a.job_id = j.id AND a.worker_id = j.assigned_worker_id AND a.status = 'accepted'
  ) THEN
    RETURN;
  END IF;

  IF _viewer = j.employer_id THEN
    _target := j.assigned_worker_id;
  ELSIF _viewer = j.assigned_worker_id THEN
    _target := j.employer_id;
  ELSE
    RETURN;
  END IF;

  RETURN QUERY
  SELECT p.id, p.full_name, p.phone, p.email, p.address, p.house_no, p.landmark
  FROM public.profiles p WHERE p.id = _target;
END; $$;

REVOKE ALL ON FUNCTION public.get_job_contact(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_job_contact(uuid) TO authenticated;