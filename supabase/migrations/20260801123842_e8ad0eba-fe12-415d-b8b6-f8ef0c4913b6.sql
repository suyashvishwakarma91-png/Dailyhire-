-- Helper: can the current user read a given storage object?
CREATE OR REPLACE FUNCTION public.can_read_storage_object(_bucket text, _name text)
RETURNS boolean
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path TO 'public'
AS $$
DECLARE
  _viewer uuid := auth.uid();
  _owner uuid;
BEGIN
  IF _viewer IS NULL THEN RETURN false; END IF;

  BEGIN
    _owner := ((storage.foldername(_name))[1])::uuid;
  EXCEPTION WHEN others THEN
    _owner := NULL;
  END;

  IF _owner IS NOT NULL AND _owner = _viewer THEN RETURN true; END IF;

  IF _bucket = 'job-photos' THEN
    RETURN EXISTS (
      SELECT 1 FROM public.jobs j
      WHERE j.employer_id = _owner
        AND (
          j.status = 'open'
          OR j.assigned_worker_id = _viewer
          OR EXISTS (SELECT 1 FROM public.applications a WHERE a.job_id = j.id AND a.worker_id = _viewer)
        )
    );
  ELSIF _bucket = 'proof-photos' THEN
    RETURN EXISTS (
      SELECT 1 FROM public.completion_proofs cp
      JOIN public.jobs j ON j.id = cp.job_id
      WHERE cp.worker_id = _owner AND j.employer_id = _viewer
    );
  ELSIF _bucket = 'avatars' THEN
    RETURN EXISTS (
      SELECT 1 FROM public.applications a
      JOIN public.jobs j ON j.id = a.job_id
      WHERE (j.employer_id = _viewer AND a.worker_id = _owner)
         OR (a.worker_id = _viewer AND j.employer_id = _owner)
    ) OR EXISTS (
      SELECT 1 FROM public.jobs j
      WHERE (j.employer_id = _viewer AND j.assigned_worker_id = _owner)
         OR (j.assigned_worker_id = _viewer AND j.employer_id = _owner)
    );
  END IF;

  RETURN false;
END;
$$;

REVOKE ALL ON FUNCTION public.can_read_storage_object(text, text) FROM PUBLIC, anon, authenticated;

DROP POLICY IF EXISTS app_buckets_read ON storage.objects;
CREATE POLICY app_buckets_read ON storage.objects
FOR SELECT TO authenticated
USING (
  bucket_id = ANY (ARRAY['avatars','job-photos','proof-photos'])
  AND public.can_read_storage_object(bucket_id, name)
);

-- Internal policy-only helpers must not be directly callable by signed-in users
REVOKE ALL ON FUNCTION public.can_view_contact(uuid, uuid) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC, anon, authenticated;