
-- Read: any authenticated user can read files in these three buckets
CREATE POLICY "app_buckets_read" ON storage.objects FOR SELECT TO authenticated
USING (bucket_id IN ('avatars','job-photos','proof-photos'));

-- Write: user can only write into a folder that starts with their auth uid
CREATE POLICY "app_buckets_insert_own" ON storage.objects FOR INSERT TO authenticated
WITH CHECK (
  bucket_id IN ('avatars','job-photos','proof-photos')
  AND (storage.foldername(name))[1] = auth.uid()::text
);
CREATE POLICY "app_buckets_update_own" ON storage.objects FOR UPDATE TO authenticated
USING (
  bucket_id IN ('avatars','job-photos','proof-photos')
  AND (storage.foldername(name))[1] = auth.uid()::text
);
CREATE POLICY "app_buckets_delete_own" ON storage.objects FOR DELETE TO authenticated
USING (
  bucket_id IN ('avatars','job-photos','proof-photos')
  AND (storage.foldername(name))[1] = auth.uid()::text
);
