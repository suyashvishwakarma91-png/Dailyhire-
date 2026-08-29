import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Screen, EmptyState, StatusChip } from "@/components/dailyhire/Shell";
import { STATUS_LABEL, statusTone, TRADES, type TradeKey } from "@/lib/dailyhire";

export const Route = createFileRoute("/_authenticated/my-jobs")({
  head: () => ({ meta: [{ title: "My Jobs — DailyHire" }] }),
  component: MyJobs,
});

type Job = { id: string; title: string; trade: string; status: string; budget: number | null; location_text: string | null };

function MyJobs() {
  const [role, setRole] = useState<"employer" | "worker">("employer");
  const [jobs, setJobs] = useState<Job[]>([]);
  const [pendingCounts, setPendingCounts] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      const { data: p } = await supabase.from("profiles").select("active_role").eq("id", user.id).maybeSingle();
      const r: "employer" | "worker" = p?.active_role === "worker" ? "worker" : "employer";
      setRole(r);
      const query = r === "employer"
        ? supabase.from("jobs").select("id, title, trade, status, budget, location_text").eq("employer_id", user.id)
        : supabase.from("jobs").select("id, title, trade, status, budget, location_text").eq("assigned_worker_id", user.id);
      const { data } = await query.order("created_at", { ascending: false });
      const rows = (data as Job[]) ?? [];
      setJobs(rows);
      if (r === "employer" && rows.length) {
        const { data: apps } = await supabase
          .from("applications")
          .select("job_id")
          .eq("status", "pending")
          .in("job_id", rows.map((j) => j.id));
        const counts: Record<string, number> = {};
        for (const a of apps ?? []) counts[a.job_id] = (counts[a.job_id] ?? 0) + 1;
        setPendingCounts(counts);
      }
      setLoading(false);
    })();
  }, []);

  return (
    <Screen role={role} showNav title="My Jobs">
      <div className="pt-4">
        {loading ? (
          <div className="space-y-3">
            {[0, 1, 2].map((i) => <div key={i} className="h-24 animate-pulse rounded-2xl bg-muted" />)}
          </div>
        ) : jobs.length === 0 ? (
          <EmptyState icon="📭" title="Nothing here yet" subtitle={role === "employer" ? "Jobs you post will appear here." : "Jobs you're working on will appear here."} />
        ) : (
          <ul className="space-y-3">
            {jobs.map((j) => (
              <li key={j.id}>
                <Link to="/jobs/$id" params={{ id: j.id }} className="block rounded-2xl bg-card p-4 shadow-card">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-base font-semibold">{j.title}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {TRADES.find((t) => t.key === (j.trade as TradeKey))?.icon} {j.trade}
                      </p>
                    </div>
                    <StatusChip status={STATUS_LABEL[j.status] ?? j.status} tone={statusTone(j.status)} />
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    {j.budget != null ? <p className="text-sm font-semibold text-primary">₹{j.budget}</p> : <span />}
                    {role === "employer" && (pendingCounts[j.id] ?? 0) > 0 && (
                      <span className="rounded-full bg-primary-soft px-2.5 py-1 text-[11px] font-semibold text-primary">
                        {pendingCounts[j.id]} new applicant{pendingCounts[j.id] > 1 ? "s" : ""}
                      </span>
                    )}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Screen>
  );
}
