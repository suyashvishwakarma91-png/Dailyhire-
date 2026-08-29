import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Screen, EmptyState, StatusChip } from "@/components/dailyhire/Shell";
import { STATUS_LABEL, statusTone } from "@/lib/dailyhire";

export const Route = createFileRoute("/_authenticated/applications")({
  head: () => ({ meta: [{ title: "My Applications — DailyHire" }] }),
  component: Applications,
});

type Row = { id: string; status: string; created_at: string; job: { id: string; title: string; trade: string; status: string; budget: number | null } | null };

function Applications() {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      const { data } = await supabase
        .from("applications")
        .select("id, status, created_at, job:jobs(id, title, trade, status, budget)")
        .eq("worker_id", user.id)
        .order("created_at", { ascending: false });
      setRows((data as unknown as Row[]) ?? []);
      setLoading(false);
    })();
  }, []);

  return (
    <Screen role="worker" showNav title="My Applications">
      <div className="pt-4">
        {loading ? (
          <div className="space-y-3">{[0, 1, 2].map((i) => <div key={i} className="h-24 animate-pulse rounded-2xl bg-muted" />)}</div>
        ) : rows.length === 0 ? (
          <EmptyState icon="📮" title="No applications yet" subtitle="Apply to jobs from the feed." />
        ) : (
          <ul className="space-y-3">
            {rows.map((r) => r.job && (
              <li key={r.id}>
                <Link to="/jobs/$id" params={{ id: r.job.id }} className="block rounded-2xl bg-card p-4 shadow-card">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-base font-semibold">{r.job.title}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground capitalize">{r.job.trade}</p>
                    </div>
                    <StatusChip status={r.status} tone={statusTone(r.status === "accepted" ? "in_progress" : r.status === "rejected" ? "cancelled" : "open")} />
                  </div>
                  <div className="mt-3 flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Job: {STATUS_LABEL[r.job.status] ?? r.job.status}</span>
                    {r.job.budget != null && <span className="font-semibold text-primary">₹{r.job.budget}</span>}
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
