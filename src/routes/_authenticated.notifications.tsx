import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Screen, EmptyState } from "@/components/dailyhire/Shell";

export const Route = createFileRoute("/_authenticated/notifications")({
  head: () => ({ meta: [{ title: "Notifications — DailyHire" }] }),
  component: Notifications,
});

type N = { id: string; title: string; body: string | null; created_at: string; read: boolean };

function Notifications() {
  const [role, setRole] = useState<"employer" | "worker">("employer");
  const [rows, setRows] = useState<N[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      const { data: p } = await supabase.from("profiles").select("active_role").eq("id", user.id).maybeSingle();
      setRole(((p?.active_role ?? "employer") as "employer" | "worker"));
      const { data } = await supabase
        .from("notifications")
        .select("id, title, body, created_at, read")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(50);
      setRows((data as N[]) ?? []);
      setLoading(false);
    })();
  }, []);

  return (
    <Screen role={role} showNav title="Notifications">
      <div className="pt-4">
        {loading ? (
          <div className="space-y-3">{[0, 1, 2].map((i) => <div key={i} className="h-16 animate-pulse rounded-2xl bg-muted" />)}</div>
        ) : rows.length === 0 ? (
          <EmptyState icon="🔔" title="You're all caught up" subtitle="Job updates and messages will appear here." />
        ) : (
          <ul className="space-y-2">
            {rows.map((n) => (
              <li key={n.id} className={`rounded-2xl border p-4 ${n.read ? "border-border bg-card" : "border-primary/30 bg-primary-soft"}`}>
                <p className="text-sm font-semibold">{n.title}</p>
                {n.body && <p className="mt-1 text-xs text-muted-foreground">{n.body}</p>}
                <p className="mt-2 text-[10px] text-muted-foreground">{new Date(n.created_at).toLocaleString()}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Screen>
  );
}
