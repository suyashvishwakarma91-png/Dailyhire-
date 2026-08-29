ALTER TABLE public.jobs ADD COLUMN IF NOT EXISTS payment_type text NOT NULL DEFAULT 'fixed';
ALTER TABLE public.jobs DROP CONSTRAINT IF EXISTS jobs_payment_type_check;
ALTER TABLE public.jobs ADD CONSTRAINT jobs_payment_type_check CHECK (payment_type IN ('hourly','daily','fixed'));