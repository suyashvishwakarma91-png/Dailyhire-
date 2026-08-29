-- Policies are evaluated as the querying role, so they cannot call helper
-- functions whose EXECUTE was revoked. Inline the same logic instead.

DROP POLICY IF EXISTS profiles_select_contact ON public.profiles;
CREATE POLICY profiles_select_contact ON public.profiles
FOR SELECT TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM public.jobs j
    WHERE (j.employer_id = auth.uid() AND j.assigned_worker_id = profiles.id)
       OR (j.employer_id = profiles.id AND j.assigned_worker_id = auth.uid())
  )
  OR EXISTS (
    SELECT 1 FROM public.applications a
    JOIN public.jobs j ON j.id = a.job_id
    WHERE a.status = 'accepted'
      AND ((j.employer_id = auth.uid() AND a.worker_id = profiles.id)
        OR (j.employer_id = profiles.id AND a.worker_id = auth.uid()))
  )
);

DROP POLICY IF EXISTS app_buckets_read ON storage.objects;
CREATE POLICY app_buckets_read ON storage.objects
FOR SELECT TO authenticated
USING (
  bucket_id = ANY (ARRAY['avatars','job-photos','proof-photos'])
  AND (
    -- own folder
    (storage.foldername(name))[1] = auth.uid()::text
    OR (
      bucket_id = 'job-photos' AND EXISTS (
        SELECT 1 FROM public.jobs j
        WHERE j.employer_id::text = (storage.foldername(objects.name))[1]
          AND (
            j.status = 'open'
            OR j.assigned_worker_id = auth.uid()
            OR EXISTS (SELECT 1 FROM public.applications a WHERE a.job_id = j.id AND a.worker_id = auth.uid())
          )
      )
    )
    OR (
      bucket_id = 'proof-photos' AND EXISTS (
        SELECT 1 FROM public.completion_proofs cp
        JOIN public.jobs j ON j.id = cp.job_id
        WHERE cp.worker_id::text = (storage.foldername(objects.name))[1]
          AND j.employer_id = auth.uid()
      )
    )
    OR (
      bucket_id = 'avatars' AND (
        EXISTS (
          SELECT 1 FROM public.applications a
          JOIN public.jobs j ON j.id = a.job_id
          WHERE (j.employer_id = auth.uid() AND a.worker_id::text = (storage.foldername(objects.name))[1])
             OR (a.worker_id = auth.uid() AND j.employer_id::text = (storage.foldername(objects.name))[1])
        )
        OR EXISTS (
          SELECT 1 FROM public.jobs j
          WHERE (j.employer_id = auth.uid() AND j.assigned_worker_id::text = (storage.foldername(objects.name))[1])
             OR (j.assigned_worker_id = auth.uid() AND j.employer_id::text = (storage.foldername(objects.name))[1])
        )
      )
    )
  )
);