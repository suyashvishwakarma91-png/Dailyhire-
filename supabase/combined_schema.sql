-- DailyHire standalone Supabase schema
-- Run this once in the SQL Editor of a fresh Supabase project.
-- This script requires Supabase's built-in auth and storage schemas.

-- Extensions used by the schema
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Enums
CREATE TYPE public.app_role AS ENUM ('employer', 'worker', 'admin');
CREATE TYPE public.trade_kind AS ENUM ('electrician', 'plumber', 'carpenter', 'painter', 'mason', 'welder', 'other');
CREATE TYPE public.job_status AS ENUM ('open', 'assigned', 'in_progress', 'awaiting_verification', 'completed', 'cancelled', 'disputed');
CREATE TYPE public.application_status AS ENUM ('pending', 'accepted', 'rejected', 'withdrawn');
CREATE TYPE public.payment_status AS ENUM ('pending', 'succeeded', 'failed');
CREATE TYPE public.review_direction AS ENUM ('employer_to_worker', 'worker_to_employer');

-- Updated-at helper
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- Profiles
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  avatar_url TEXT,
  phone TEXT,
  email TEXT,
  active_role public.app_role NOT NULL DEFAULT 'employer',
  address TEXT,
  house_no TEXT,
  landmark TEXT,
  address_label TEXT DEFAULT 'home',
  latitude DOUBLE PRECISION,
  longitude DOUBLE PRECISION,
  onboarding_complete BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.profiles TO authenticated;
GRANT ALL ON public.profiles TO service_role;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY profiles_insert_self ON public.profiles FOR INSERT TO authenticated WITH CHECK (auth.uid() = id);
CREATE POLICY profiles_update_self ON public.profiles FOR UPDATE TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id);
CREATE POLICY profiles_select_self ON public.profiles FOR SELECT TO authenticated USING (auth.uid() = id);
CREATE TRIGGER trg_profiles_updated BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- User roles
CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);
GRANT SELECT, INSERT, DELETE ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
CREATE POLICY user_roles_select_self ON public.user_roles FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY user_roles_insert_self ON public.user_roles FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY user_roles_delete_self ON public.user_roles FOR DELETE TO authenticated USING (auth.uid() = user_id);

CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role public.app_role)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role);
$$;

-- Worker profiles
CREATE TABLE public.worker_profiles (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  trades public.trade_kind[] NOT NULL DEFAULT '{}',
  experience_band TEXT,
  bio TEXT,
  radius_km INT NOT NULL DEFAULT 5,
  upi_id TEXT,
  verified BOOLEAN NOT NULL DEFAULT true,
  active BOOLEAN NOT NULL DEFAULT true,
  working_hours_start TEXT,
  working_hours_end TEXT,
  working_days TEXT[] DEFAULT ARRAY['mon','tue','wed','thu','fri','sat'],
  total_jobs INT NOT NULL DEFAULT 0,
  avg_rating NUMERIC(3,2) NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.worker_profiles TO authenticated;
GRANT ALL ON public.worker_profiles TO service_role;
ALTER TABLE public.worker_profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY worker_profiles_select_all_auth ON public.worker_profiles FOR SELECT TO authenticated USING (true);
CREATE POLICY worker_profiles_insert_self ON public.worker_profiles FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY worker_profiles_update_self ON public.worker_profiles FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE TRIGGER trg_worker_profiles_updated BEFORE UPDATE ON public.worker_profiles FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Jobs
CREATE TABLE public.jobs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  employer_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  trade public.trade_kind NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  photos TEXT[] NOT NULL DEFAULT '{}',
  budget NUMERIC(10,2),
  open_price BOOLEAN NOT NULL DEFAULT false,
  location_text TEXT,
  latitude DOUBLE PRECISION,
  longitude DOUBLE PRECISION,
  preferred_at TIMESTAMPTZ,
  asap BOOLEAN NOT NULL DEFAULT true,
  status public.job_status NOT NULL DEFAULT 'open',
  assigned_worker_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  started_at TIMESTAMPTZ,
  completed_at TIMESTAMPTZ,
  payment_type TEXT NOT NULL DEFAULT 'fixed',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT jobs_payment_type_check CHECK (payment_type IN ('hourly','daily','fixed'))
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.jobs TO authenticated;
GRANT ALL ON public.jobs TO service_role;
ALTER TABLE public.jobs ENABLE ROW LEVEL SECURITY;
CREATE POLICY jobs_employer_all ON public.jobs FOR ALL TO authenticated USING (auth.uid() = employer_id) WITH CHECK (auth.uid() = employer_id);
CREATE POLICY jobs_worker_read ON public.jobs FOR SELECT TO authenticated USING (status = 'open' OR assigned_worker_id = auth.uid());
CREATE POLICY jobs_worker_update_assigned ON public.jobs FOR UPDATE TO authenticated USING (assigned_worker_id = auth.uid()) WITH CHECK (assigned_worker_id = auth.uid());
CREATE TRIGGER trg_jobs_updated BEFORE UPDATE ON public.jobs FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE INDEX idx_jobs_status ON public.jobs(status);
CREATE INDEX idx_jobs_trade ON public.jobs(trade);
CREATE INDEX idx_jobs_employer ON public.jobs(employer_id);
CREATE INDEX idx_jobs_assigned ON public.jobs(assigned_worker_id);

-- Applications
CREATE TABLE public.applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id UUID NOT NULL REFERENCES public.jobs(id) ON DELETE CASCADE,
  worker_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  quoted_price NUMERIC(10,2),
  message TEXT,
  status public.application_status NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (job_id, worker_id)
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.applications TO authenticated;
GRANT ALL ON public.applications TO service_role;
ALTER TABLE public.applications ENABLE ROW LEVEL SECURITY;
CREATE POLICY applications_worker_own ON public.applications FOR ALL TO authenticated USING (auth.uid() = worker_id) WITH CHECK (auth.uid() = worker_id);
CREATE POLICY applications_employer_for_job ON public.applications FOR SELECT TO authenticated USING (EXISTS (SELECT 1 FROM public.jobs j WHERE j.id = applications.job_id AND j.employer_id = auth.uid()));
CREATE POLICY applications_employer_update ON public.applications FOR UPDATE TO authenticated USING (EXISTS (SELECT 1 FROM public.jobs j WHERE j.id = applications.job_id AND j.employer_id = auth.uid())) WITH CHECK (EXISTS (SELECT 1 FROM public.jobs j WHERE j.id = applications.job_id AND j.employer_id = auth.uid()));
CREATE TRIGGER trg_apps_updated BEFORE UPDATE ON public.applications FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Completion proofs
CREATE TABLE public.completion_proofs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id UUID NOT NULL REFERENCES public.jobs(id) ON DELETE CASCADE,
  worker_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  photos TEXT[] NOT NULL DEFAULT '{}',
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, DELETE ON public.completion_proofs TO authenticated;
GRANT ALL ON public.completion_proofs TO service_role;
ALTER TABLE public.completion_proofs ENABLE ROW LEVEL SECURITY;
CREATE POLICY proofs_worker_manage ON public.completion_proofs FOR ALL TO authenticated USING (auth.uid() = worker_id) WITH CHECK (auth.uid() = worker_id);
CREATE POLICY proofs_employer_read ON public.completion_proofs FOR SELECT TO authenticated USING (EXISTS (SELECT 1 FROM public.jobs j WHERE j.id = completion_proofs.job_id AND j.employer_id = auth.uid()));

-- Payments
CREATE TABLE public.payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id UUID NOT NULL REFERENCES public.jobs(id) ON DELETE CASCADE,
  payer_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  payee_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  amount NUMERIC(10,2) NOT NULL,
  method TEXT NOT NULL DEFAULT 'upi',
  status public.payment_status NOT NULL DEFAULT 'pending',
  txn_ref TEXT,
  paid_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.payments TO authenticated;
GRANT ALL ON public.payments TO service_role;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
CREATE POLICY payments_parties_read ON public.payments FOR SELECT TO authenticated USING (auth.uid() = payer_id OR auth.uid() = payee_id);
CREATE POLICY payments_payer_write ON public.payments FOR INSERT TO authenticated WITH CHECK (auth.uid() = payer_id);
CREATE POLICY payments_payer_update ON public.payments FOR UPDATE TO authenticated USING (auth.uid() = payer_id) WITH CHECK (auth.uid() = payer_id);

-- Reviews
CREATE TABLE public.reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id UUID NOT NULL REFERENCES public.jobs(id) ON DELETE CASCADE,
  from_user UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  to_user UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  direction public.review_direction NOT NULL,
  rating INT NOT NULL CHECK (rating BETWEEN 1 AND 5),
  tags TEXT[] NOT NULL DEFAULT '{}',
  comment TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (job_id, from_user)
);
GRANT SELECT, INSERT ON public.reviews TO authenticated;
GRANT ALL ON public.reviews TO service_role;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
CREATE POLICY reviews_read_all_auth ON public.reviews FOR SELECT TO authenticated USING (true);
CREATE POLICY reviews_insert_self ON public.reviews FOR INSERT TO authenticated WITH CHECK (auth.uid() = from_user);

-- Notifications
CREATE TABLE public.notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  kind TEXT NOT NULL,
  title TEXT NOT NULL,
  body TEXT,
  link TEXT,
  read BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.notifications TO authenticated;
GRANT ALL ON public.notifications TO service_role;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
CREATE POLICY notifications_owner_all ON public.notifications FOR ALL TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- Automatically create a profile when a user signs up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, phone, full_name)
  VALUES (NEW.id, NEW.email, NEW.phone, COALESCE(NEW.raw_user_meta_data->>'full_name', ''))
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Realtime
ALTER PUBLICATION supabase_realtime ADD TABLE public.jobs;
ALTER PUBLICATION supabase_realtime ADD TABLE public.applications;
ALTER PUBLICATION supabase_realtime ADD TABLE public.notifications;

-- Private storage buckets used by the app
INSERT INTO storage.buckets (id, name, public)
VALUES
  ('avatars', 'avatars', false),
  ('job-photos', 'job-photos', false),
  ('proof-photos', 'proof-photos', false)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY app_buckets_insert_own ON storage.objects FOR INSERT TO authenticated
WITH CHECK (bucket_id IN ('avatars','job-photos','proof-photos') AND (storage.foldername(name))[1] = auth.uid()::text);
CREATE POLICY app_buckets_update_own ON storage.objects FOR UPDATE TO authenticated
USING (bucket_id IN ('avatars','job-photos','proof-photos') AND (storage.foldername(name))[1] = auth.uid()::text);
CREATE POLICY app_buckets_delete_own ON storage.objects FOR DELETE TO authenticated
USING (bucket_id IN ('avatars','job-photos','proof-photos') AND (storage.foldername(name))[1] = auth.uid()::text);

-- Contact profile visibility. Sensitive profile fields remain hidden unless users
-- are connected by an accepted application or an assigned job.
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

-- Storage read access follows job/application relationships.
CREATE POLICY app_buckets_read ON storage.objects
FOR SELECT TO authenticated
USING (
  bucket_id = ANY (ARRAY['avatars','job-photos','proof-photos'])
  AND (
    (storage.foldername(name))[1] = auth.uid()::text
    OR (
      bucket_id = 'job-photos' AND EXISTS (
        SELECT 1 FROM public.jobs j
        WHERE j.employer_id::text = (storage.foldername(objects.name))[1]
          AND (j.status = 'open' OR j.assigned_worker_id = auth.uid()
            OR EXISTS (SELECT 1 FROM public.applications a WHERE a.job_id = j.id AND a.worker_id = auth.uid()))
      )
    )
    OR (
      bucket_id = 'proof-photos' AND EXISTS (
        SELECT 1 FROM public.completion_proofs cp
        JOIN public.jobs j ON j.id = cp.job_id
        WHERE cp.worker_id::text = (storage.foldername(objects.name))[1] AND j.employer_id = auth.uid()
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

-- RPC: submit an application and notify the employer
CREATE OR REPLACE FUNCTION public.apply_to_job(_job_id uuid, _message text DEFAULT NULL, _quoted_price numeric DEFAULT NULL)
RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE j public.jobs; new_id uuid; wname text;
BEGIN
  IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Not authenticated'; END IF;
  SELECT * INTO j FROM public.jobs WHERE id = _job_id;
  IF j.id IS NULL THEN RAISE EXCEPTION 'Job not found'; END IF;
  IF j.status <> 'open' THEN RAISE EXCEPTION 'This job is no longer open'; END IF;
  IF j.employer_id = auth.uid() THEN RAISE EXCEPTION 'You cannot apply to your own job'; END IF;
  IF EXISTS (SELECT 1 FROM public.applications WHERE job_id = _job_id AND worker_id = auth.uid()) THEN RAISE EXCEPTION 'You have already applied to this job'; END IF;
  INSERT INTO public.applications (job_id, worker_id, message, quoted_price, status)
  VALUES (_job_id, auth.uid(), _message, _quoted_price, 'pending') RETURNING id INTO new_id;
  SELECT full_name INTO wname FROM public.profiles WHERE id = auth.uid();
  INSERT INTO public.notifications (user_id, kind, title, body, link)
  VALUES (j.employer_id, 'new_application', 'New application', COALESCE(wname, 'A worker') || ' applied for "' || j.title || '".', '/jobs/' || j.id);
  RETURN new_id;
END; $$;
REVOKE ALL ON FUNCTION public.apply_to_job(uuid, text, numeric) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.apply_to_job(uuid, text, numeric) TO authenticated;

-- RPC: accept or reject applications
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
  UPDATE public.applications SET status = 'rejected', updated_at = now() WHERE job_id = a.job_id AND id <> _app_id AND status = 'pending';
  UPDATE public.jobs SET status = 'assigned', assigned_worker_id = a.worker_id, updated_at = now() WHERE id = j.id;
  SELECT full_name INTO wname FROM public.profiles WHERE id = a.worker_id;
  SELECT full_name INTO ename FROM public.profiles WHERE id = j.employer_id;
  INSERT INTO public.notifications (user_id, kind, title, body, link) VALUES
    (a.worker_id, 'application_accepted', 'You got the job!', COALESCE(ename, 'The employer') || ' accepted your application for "' || j.title || '". Contact details are now visible.', '/jobs/' || j.id),
    (j.employer_id, 'worker_assigned', 'Worker assigned', COALESCE(wname, 'A worker') || ' is assigned to "' || j.title || '". Contact details are now visible.', '/jobs/' || j.id);
  INSERT INTO public.notifications (user_id, kind, title, body, link)
  SELECT a2.worker_id, 'application_rejected', 'Application not selected', 'Another worker was selected for "' || j.title || '".', '/applications'
  FROM public.applications a2 WHERE a2.job_id = j.id AND a2.id <> _app_id AND a2.status = 'rejected';
END; $$;
REVOKE ALL ON FUNCTION public.accept_application(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.accept_application(uuid) TO authenticated;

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
  VALUES (a.worker_id, 'application_rejected', 'Application not selected', 'Your application for "' || j.title || '" was not selected.', '/applications');
END; $$;
REVOKE ALL ON FUNCTION public.reject_application(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.reject_application(uuid) TO authenticated;

-- RPCs for safe public/contact profile reads
CREATE OR REPLACE FUNCTION public.get_public_profiles(_ids uuid[])
RETURNS TABLE (id uuid, full_name text, avatar_url text)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT p.id, p.full_name, p.avatar_url FROM public.profiles p
  WHERE auth.uid() IS NOT NULL AND p.id = ANY(_ids);
$$;
REVOKE ALL ON FUNCTION public.get_public_profiles(uuid[]) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_public_profiles(uuid[]) TO authenticated;

CREATE OR REPLACE FUNCTION public.get_job_contact(_job_id uuid)
RETURNS TABLE(id uuid, full_name text, phone text, email text, address text, house_no text, landmark text)
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path TO 'public' AS $$
DECLARE _viewer uuid := auth.uid(); j public.jobs; _target uuid;
BEGIN
  IF _viewer IS NULL THEN RETURN; END IF;
  SELECT * INTO j FROM public.jobs WHERE public.jobs.id = _job_id;
  IF j.id IS NULL OR j.assigned_worker_id IS NULL THEN RETURN; END IF;
  IF NOT EXISTS (SELECT 1 FROM public.applications a WHERE a.job_id = j.id AND a.worker_id = j.assigned_worker_id AND a.status = 'accepted') THEN RETURN; END IF;
  IF _viewer = j.employer_id THEN _target := j.assigned_worker_id;
  ELSIF _viewer = j.assigned_worker_id THEN _target := j.employer_id;
  ELSE RETURN; END IF;
  RETURN QUERY SELECT p.id, p.full_name, p.phone, p.email, p.address, p.house_no, p.landmark FROM public.profiles p WHERE p.id = _target;
END; $$;
REVOKE ALL ON FUNCTION public.get_job_contact(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_job_contact(uuid) TO authenticated;

-- Helper functions are intentionally not callable by client roles.
REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.update_updated_at_column() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC, anon, authenticated;
