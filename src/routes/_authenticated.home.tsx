import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Screen, EmptyState, StatusChip } from "@/components/dailyhire/Shell";
import { STATUS_LABEL, statusTone, TRADES, type TradeKey } from "@/lib/dailyhire";
import { Button } from "@/components/ui/button";
import { signedAvatarUrl, initialsOf } from "@/lib/avatar";

export const Route = createFileRoute("/_authenticated/home")({
  head: () => ({ meta: [{ title: "Home — DailyHire" }] }),
  component: Home,
});

type Profile = { id: string; full_name: string | null; active_role: "employer" | "worker" | "admin"; address: string | null; avatar_url: string | null };
type Job = { id: string; title: string; trade: string; status: string; budget: number | null; location_text: string | null };

function Home() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [avatar, setAvatar] = useState<string | null>(null);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      const { data: p } = await supabase
        .from("profiles")
        .select("id, full_name, active_role, address, avatar_url")
        .eq("id", user.id)
        .maybeSingle();
      setProfile(p as Profile | null);
      setAvatar(await signedAvatarUrl((p as Profile | null)?.avatar_url));


      if (p?.active_role === "employer") {
        const { data } = await supabase
          .from("jobs")
          .select("id, title, trade, status, budget, location_text")
          .eq("employer_id", user.id)
          .order("created_at", { ascending: false })
          .limit(10);
        setJobs((data as Job[]) ?? []);
      } else {
        const { data } = await supabase
          .from("jobs")
          .select("id, title, trade, status, budget, location_text")
          .eq("status", "open")
          .neq("employer_id", user.id)
          .order("created_at", { ascending: false })
          .limit(20);
        setJobs((data as Job[]) ?? []);
      }
      setLoading(false);
    })();
  }, []);

  const role: "employer" | "worker" = profile?.active_role === "worker" ? "worker" : "employer";
  const isEmployer = role === "employer";

  return (
    <Screen
      role={role}
      showNav
      title={isEmployer ? "Home" : "Jobs near you"}
      right={
        <Link to="/profile" className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-muted text-sm font-semibold">
          {avatar ? (
            <img src={avatar} alt={`${profile?.full_name || "Your"} profile photo`} className="h-full w-full object-cover" />
          ) : (
            initialsOf(profile?.full_name)
          )}
        </Link>
      }
    >
      <div className="pt-4">
        <p className="text-sm text-muted-foreground">Hi {profile?.full_name?.split(" ")[0] || "there"} 👋</p>
        <h2 className="mt-1 text-xl font-bold tracking-tight">
          {isEmployer ? "Need something done today?" : "Pick a job you'd like to do"}
        </h2>
      </div>

      {isEmployer && (
        <div className="mt-5">
          <Link to="/post">
            <div className="flex items-center justify-between rounded-2xl bg-primary p-5 text-primary-foreground shadow-elevated">
              <div>
                <p className="text-sm opacity-90">Post a new job</p>
                <p className="mt-1 text-lg font-bold">Get help in minutes</p>
              </div>
              <span className="text-3xl">+</span>
            </div>
          </Link>
          <div className="mt-5 grid grid-cols-4 gap-2">
            {TRADES.slice(0, 4).map((t) => (
              <Link key={t.key} to="/post" className="flex flex-col items-center gap-1 rounded-2xl bg-card p-3 shadow-card">
                <span className="text-2xl">{t.icon}</span>
                <span className="text-[10px] font-medium">{t.label}</span>
              </Link>
            ))}
          </div>
        </div>
      )}

      <section className="mt-6">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-semibold">{isEmployer ? "Your recent jobs" : "Available jobs"}</h3>
          <Link to="/my-jobs" className="text-xs font-medium text-primary">See all</Link>
        </div>
        {loading ? (
          <div className="space-y-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-24 animate-pulse rounded-2xl bg-muted" />
            ))}
          </div>
        ) : jobs.length === 0 ? (
          <EmptyState
            icon={isEmployer ? "📝" : "🔎"}
            title={isEmployer ? "No jobs yet" : "No open jobs right now"}
            subtitle={isEmployer ? "Post your first job to get started." : "Check back soon — new jobs come up all day."}
            action={isEmployer ? <Link to="/post"><Button>Post a Job</Button></Link> : undefined}
          />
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
                        {j.location_text ? ` · ${j.location_text.slice(0, 30)}` : ""}
                      </p>
                    </div>
                    <StatusChip status={STATUS_LABEL[j.status] ?? j.status} tone={statusTone(j.status)} />
                  </div>
                  {j.budget != null && (
                    <p className="mt-3 text-sm font-semibold text-primary">₹{j.budget}</p>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </Screen>
  );
}
