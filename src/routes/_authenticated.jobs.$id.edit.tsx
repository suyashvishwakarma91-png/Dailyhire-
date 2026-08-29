import { createFileRoute, useNavigate, useParams } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Screen, EmptyState } from "@/components/dailyhire/Shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { TRADES, type TradeKey } from "@/lib/dailyhire";

export const Route = createFileRoute("/_authenticated/jobs/$id/edit")({
  head: () => ({
    meta: [
      { title: "Edit job — DailyHire" },
      { name: "description", content: "Update your posted job before workers start applying." },
    ],
  }),
  component: EditJob,
});

function EditJob() {
  const { id } = useParams({ from: "/_authenticated/jobs/$id/edit" });
  const nav = useNavigate();
  const [ready, setReady] = useState(false);
  const [locked, setLocked] = useState<string | null>(null);
  const [trade, setTrade] = useState<TradeKey | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [budget, setBudget] = useState("");
  const [address, setAddress] = useState("");
  const [asap, setAsap] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    void (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { nav({ to: "/auth" }); return; }
      const { data: job } = await supabase.from("jobs").select("*").eq("id", id).maybeSingle();
      if (!job) { setLocked("This job no longer exists."); setReady(true); return; }
      if (job.employer_id !== user.id) { setLocked("Only the employer who posted this job can edit it."); setReady(true); return; }
      if (job.status !== "open") { setLocked("This job is already in progress and can no longer be edited."); setReady(true); return; }
      const { count } = await supabase
        .from("applications")
        .select("id", { count: "exact", head: true })
        .eq("job_id", id);
      if ((count ?? 0) > 0) {
        setLocked("Workers have already applied, so this job can no longer be edited.");
        setReady(true);
        return;
      }
      setTrade(job.trade as TradeKey);
      setTitle(job.title);
      setDescription(job.description?.trim() ?? "");
      setBudget(job.budget != null ? String(job.budget) : "");
      setAddress(job.location_text ?? "");
      setAsap(job.asap);
      setReady(true);
    })();
  }, [id, nav]);

  const save = async () => {
    if (!trade) return toast.error("Pick a trade");
    if (title.trim().length < 3) return toast.error("Give your job a short title");
    setSaving(true);
    // Re-check applications right before saving so a late applicant can't be undercut.
    const { count } = await supabase
      .from("applications")
      .select("id", { count: "exact", head: true })
      .eq("job_id", id);
    if ((count ?? 0) > 0) {
      setSaving(false);
      setLocked("Workers have already applied, so this job can no longer be edited.");
      return;
    }
    const { error } = await supabase
      .from("jobs")
      .update({
        trade,
        title: title.trim(),
        description: description.trim() || " ",
        budget: budget ? Number(budget) : null,
        location_text: address.trim() || null,
        asap,
      })
      .eq("id", id);
    setSaving(false);
    if (error) return toast.error(error.message);
    toast.success("Job updated");
    nav({ to: "/jobs/$id", params: { id } });
  };

  if (!ready) {
    return (
      <Screen title="Edit job" back={() => nav({ to: "/jobs/$id", params: { id } })}>
        <div className="space-y-3 pt-6">{[0, 1].map((i) => <div key={i} className="h-24 animate-pulse rounded-2xl bg-muted" />)}</div>
      </Screen>
    );
  }

  if (locked) {
    return (
      <Screen title="Edit job" back={() => nav({ to: "/jobs/$id", params: { id } })}>
        <div className="pt-10">
          <EmptyState
            icon="🔒"
            title="Editing not available"
            subtitle={locked}
            action={<Button onClick={() => nav({ to: "/jobs/$id", params: { id } })}>Back to job</Button>}
          />
        </div>
      </Screen>
    );
  }

  return (
    <Screen title="Edit job" back={() => nav({ to: "/jobs/$id", params: { id } })}>
      <div className="space-y-5 pt-2 pb-4">
        <div>
          <Label>Trade</Label>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {TRADES.map((t) => (
              <button
                key={t.key}
                type="button"
                onClick={() => setTrade(t.key)}
                className={`flex flex-col items-center gap-1 rounded-2xl border-2 p-3 text-xs font-medium transition ${
                  trade === t.key ? "border-primary bg-primary-soft" : "border-border bg-card"
                }`}
              >
                <span className="text-2xl">{t.icon}</span>
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <Label>Job title</Label>
          <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g., Fix bathroom leak" />
        </div>

        <div className="space-y-1.5">
          <Label>Description</Label>
          <Textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={4} placeholder="Describe the work in detail" />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label>Budget (₹)</Label>
            <Input inputMode="numeric" value={budget} onChange={(e) => setBudget(e.target.value.replace(/\D/g, ""))} placeholder="500" />
          </div>
          <div className="space-y-1.5">
            <Label>When?</Label>
            <div className="mt-1 flex gap-1">
              <button
                type="button"
                onClick={() => setAsap(true)}
                className={`flex-1 rounded-full border py-2 text-[11px] font-medium ${asap ? "border-primary bg-primary-soft text-primary" : "border-border"}`}
              >
                ASAP
              </button>
              <button
                type="button"
                onClick={() => setAsap(false)}
                className={`flex-1 rounded-full border py-2 text-[11px] font-medium ${!asap ? "border-primary bg-primary-soft text-primary" : "border-border"}`}
              >
                Flexible
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-1.5">
          <Label>Address</Label>
          <Input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Where should they come?" />
        </div>

        <Button size="lg" className="w-full" onClick={save} disabled={saving}>
          {saving ? "Saving…" : "Save changes"}
        </Button>
      </div>
    </Screen>
  );
}
