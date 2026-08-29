import { createFileRoute, useNavigate, useParams } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Screen, StatusChip, EmptyState } from "@/components/dailyhire/Shell";
import { STATUS_LABEL, statusTone, TRADES, PAYMENT_TYPES, type TradeKey } from "@/lib/dailyhire";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import type { Database } from "@/integrations/supabase/types";

export const Route = createFileRoute("/_authenticated/jobs/$id/")({
  head: () => ({ meta: [{ title: "Job details — DailyHire" }] }),
  component: JobDetail,
});

type Job = Database["public"]["Tables"]["jobs"]["Row"];
type JobStatus = Database["public"]["Enums"]["job_status"];

type Application = {
  id: string;
  worker_id: string;
  status: string;
  message: string | null;
  quoted_price: number | null;
  created_at: string;
};

type Contact = {
  id: string;
  full_name: string | null;
  phone: string | null;
  email: string | null;
  address: string | null;
  house_no: string | null;
  landmark: string | null;
};

function ContactCard({ label, contact }: { label: string; contact: Contact }) {
  const addr = [contact.house_no, contact.address, contact.landmark].filter(Boolean).join(", ");
  return (
    <div className="rounded-2xl border border-success/40 bg-success/10 p-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-success">{label} · contact unlocked</p>
      <p className="mt-2 text-base font-semibold">{contact.full_name || "Unnamed user"}</p>
      <dl className="mt-3 space-y-2 text-sm">
        {contact.phone && (
          <div className="flex items-center justify-between gap-3">
            <dt className="text-muted-foreground">Mobile</dt>
            <dd><a className="font-semibold text-primary" href={`tel:${contact.phone}`}>{contact.phone}</a></dd>
          </div>
        )}
        {contact.email && (
          <div className="flex items-center justify-between gap-3">
            <dt className="text-muted-foreground">Email</dt>
            <dd className="truncate font-medium">{contact.email}</dd>
          </div>
        )}
        {addr && (
          <div className="flex items-start justify-between gap-3">
            <dt className="shrink-0 text-muted-foreground">Address</dt>
            <dd className="text-right font-medium">{addr}</dd>
          </div>
        )}
      </dl>
      {contact.phone && (
        <a href={`tel:${contact.phone}`} className="mt-3 block">
          <Button size="lg" className="w-full">Call {contact.full_name?.split(" ")[0] || "now"}</Button>
        </a>
      )}
    </div>
  );
}

function JobDetail() {
  const { id } = useParams({ from: "/_authenticated/jobs/$id/" });
  const nav = useNavigate();
  const [job, setJob] = useState<Job | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [uid, setUid] = useState<string | null>(null);
  const [apps, setApps] = useState<Application[]>([]);
  const [names, setNames] = useState<Record<string, string>>({});
  const [myApp, setMyApp] = useState<Application | null>(null);
  const [contact, setContact] = useState<Contact | null>(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    setUid(user.id);

    const { data: j } = await supabase.from("jobs").select("*").eq("id", id).maybeSingle();
    if (!j) { setNotFound(true); return; }
    const jobRow = j as Job;
    setJob(jobRow);

    const isEmployer = user.id === jobRow.employer_id;

    if (isEmployer) {
      const { data: a } = await supabase
        .from("applications")
        .select("id, worker_id, status, message, quoted_price, created_at")
        .eq("job_id", id)
        .order("created_at");
      const rows = (a as Application[]) ?? [];
      setApps(rows);
      const ids = rows.map((r) => r.worker_id);
      if (ids.length) {
        const { data: pp } = await supabase.rpc("get_public_profiles", { _ids: ids });
        setNames(Object.fromEntries((pp ?? []).map((p) => [p.id, p.full_name ?? "Worker"])));
      }
    } else {
      const { data: mine } = await supabase
        .from("applications")
        .select("id, worker_id, status, message, quoted_price, created_at")
        .eq("job_id", id)
        .eq("worker_id", user.id)
        .maybeSingle();
      setMyApp((mine as Application) ?? null);
    }

    // Contact details — job-scoped: only unlocked once this job's worker is accepted/assigned.
    const { data: c } = await supabase.rpc("get_job_contact", { _job_id: id });
    setContact(((c as Contact[] | null)?.[0]) ?? null);

  }, [id]);

  useEffect(() => { void load(); }, [load]);

  const apply = async () => {
    setBusy(true);
    const { error } = await supabase.rpc("apply_to_job", {
      _job_id: id,
      _message: message.trim() || "I'd like to take this job.",
      _quoted_price: undefined,
    });
    setBusy(false);
    if (error) return toast.error(error.message);
    toast.success("Application sent! The employer has been notified.");
    setMessage("");
    void load();
  };

  const decide = async (appId: string, accept: boolean) => {
    setBusy(true);
    const { error } = await supabase.rpc(accept ? "accept_application" : "reject_application", { _app_id: appId });
    setBusy(false);
    if (error) return toast.error(error.message);
    toast.success(accept ? "Worker hired — contact details unlocked." : "Application rejected.");
    void load();
  };

  const advanceStatus = async (next: JobStatus) => {
    if (!job) return;
    setBusy(true);
    const { error } = await supabase.from("jobs").update({ status: next }).eq("id", job.id);
    setBusy(false);
    if (error) return toast.error(error.message);
    void load();
  };

  const payAndComplete = async () => {
    if (!job || !job.assigned_worker_id) return;
    setBusy(true);
    await supabase.from("payments").insert({
      job_id: job.id,
      payer_id: job.employer_id,
      payee_id: job.assigned_worker_id,
      amount: job.budget ?? 0,
      method: "upi_mock",
      status: "succeeded",
    });
    await supabase.from("jobs").update({ status: "completed" }).eq("id", job.id);
    setBusy(false);
    toast.success("Payment sent!");
    void load();
  };

  if (notFound) {
    return (
      <Screen title="Job" back={() => nav({ to: "/home" })}>
        <div className="pt-10"><EmptyState icon="🔍" title="Job not found" subtitle="It may have been removed." /></div>
      </Screen>
    );
  }
  if (!job) {
    return (
      <Screen title="Job" back={() => nav({ to: "/home" })}>
        <div className="space-y-3 pt-6">{[0, 1].map((i) => <div key={i} className="h-28 animate-pulse rounded-2xl bg-muted" />)}</div>
      </Screen>
    );
  }

  const isEmployer = uid === job.employer_id;
  const isAssignedWorker = uid === job.assigned_worker_id;
  const tradeMeta = TRADES.find((t) => t.key === (job.trade as TradeKey));
  const pending = apps.filter((a) => a.status === "pending");
  const decided = apps.filter((a) => a.status !== "pending");

  return (
    <Screen title="Job details" back={() => history.back()}>
      <div className="space-y-5 pt-2">
        <div className="rounded-2xl bg-card p-5 shadow-card">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs text-muted-foreground">
                {tradeMeta?.icon} {tradeMeta?.label ?? job.trade} ·{" "}
                {PAYMENT_TYPES.find((p) => p.key === job.payment_type)?.label ?? job.payment_type}
              </p>
              <h2 className="mt-1 text-lg font-bold tracking-tight">{job.title}</h2>
            </div>
            <StatusChip status={STATUS_LABEL[job.status] ?? job.status} tone={statusTone(job.status)} />
          </div>
          {job.description && job.description.trim() && (
            <p className="mt-3 text-sm text-muted-foreground">{job.description}</p>
          )}
          <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-sm">
            <span className="text-muted-foreground">{job.location_text || "Location TBD"}</span>
            <span className="font-semibold text-primary">{job.budget != null ? `₹${job.budget}` : "Open"}</span>
          </div>
        </div>

        {isEmployer && job.status === "open" && apps.length === 0 && (
          <Button
            variant="outline"
            size="lg"
            className="w-full"
            onClick={() => nav({ to: "/jobs/$id/edit", params: { id: job.id } })}
          >
            Edit job
          </Button>
        )}
        {isEmployer && job.status === "open" && apps.length > 0 && (
          <p className="rounded-2xl border border-dashed border-border p-3 text-center text-xs text-muted-foreground">
            ✏️ Editing is locked — workers have already applied to this job.
          </p>
        )}

        {contact && <ContactCard label={isEmployer ? "Assigned worker" : "Employer"} contact={contact} />}

        {!contact && (isEmployer ? job.status === "open" : !isAssignedWorker) && (
          <p className="rounded-2xl border border-dashed border-border p-3 text-center text-xs text-muted-foreground">
            🔒 Contact details stay private until an application is accepted.
          </p>
        )}

        {/* ---- Worker side ---- */}
        {!isEmployer && (
          <div className="space-y-3">
            {job.status === "open" && !myApp && (
              <div className="space-y-2 rounded-2xl bg-card p-4 shadow-card">
                <p className="text-sm font-semibold">Apply for this job</p>
                <Textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Add a short message for the employer (optional)"
                />
                <Button size="lg" className="w-full" onClick={apply} disabled={busy}>
                  {busy ? "Sending…" : "Apply"}
                </Button>
              </div>
            )}
            {myApp && (
              <div className="rounded-2xl border border-border bg-card p-4 text-sm">
                Your application:{" "}
                <span className="font-semibold capitalize">
                  {myApp.status === "accepted" ? "Accepted 🎉" : myApp.status}
                </span>
                {myApp.status === "pending" && (
                  <p className="mt-1 text-xs text-muted-foreground">Waiting for the employer to review.</p>
                )}
              </div>
            )}
            {isAssignedWorker && job.status === "assigned" && (
              <Button size="lg" className="w-full" disabled={busy} onClick={() => advanceStatus("in_progress")}>Start work</Button>
            )}
            {isAssignedWorker && job.status === "in_progress" && (
              <Button size="lg" className="w-full" disabled={busy} onClick={() => advanceStatus("awaiting_verification")}>Mark as done</Button>
            )}
          </div>
        )}

        {/* ---- Employer side ---- */}
        {isEmployer && (
          <section>
            <p className="mb-3 rounded-2xl border border-dashed border-border p-3 text-center text-xs text-muted-foreground">
              You posted this job, so you can't apply to it. Applicants show up below.
            </p>
            <h3 className="mb-2 text-sm font-semibold">Applicants ({apps.length})</h3>
            {apps.length === 0 ? (
              <EmptyState icon="⏳" title="No applications yet" subtitle="You'll be notified when workers apply." />
            ) : (
              <ul className="space-y-3">
                {pending.concat(decided).map((a) => (
                  <li key={a.id} className="rounded-2xl bg-card p-4 shadow-card">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-sm font-semibold">{names[a.worker_id] ?? "Worker"}</p>
                        {a.message && <p className="mt-1 text-xs text-muted-foreground">{a.message}</p>}
                        {a.quoted_price != null && <p className="mt-1 text-xs font-semibold text-primary">Quote ₹{a.quoted_price}</p>}
                      </div>
                      <StatusChip
                        status={a.status}
                        tone={a.status === "accepted" ? "success" : a.status === "rejected" ? "destructive" : "warning"}
                      />
                    </div>
                    {a.status === "pending" && job.status === "open" && (
                      <div className="mt-3 flex gap-2">
                        <Button size="sm" className="flex-1" onClick={() => decide(a.id, true)} disabled={busy}>Accept</Button>
                        <Button size="sm" variant="outline" className="flex-1" onClick={() => decide(a.id, false)} disabled={busy}>Reject</Button>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}

        {isEmployer && job.status === "awaiting_verification" && (
          <div className="space-y-3 rounded-2xl border border-warning/40 bg-warning/10 p-4">
            <p className="text-sm font-semibold text-warning-foreground">Worker marked this job done. Verify and pay.</p>
            <Button size="lg" className="w-full" onClick={payAndComplete} disabled={busy}>
              Pay via UPI · ₹{job.budget ?? 0}
            </Button>
          </div>
        )}

        {job.status === "completed" && (
          <div className="rounded-2xl border border-success/40 bg-success/10 p-4 text-sm text-success">
            ✓ Job completed. Payment sent via UPI.
          </div>
        )}
      </div>
    </Screen>
  );
}
