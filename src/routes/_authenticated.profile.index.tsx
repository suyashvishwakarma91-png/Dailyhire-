import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Screen } from "@/components/dailyhire/Shell";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/hooks/use-theme";
import { signedAvatarUrl, initialsOf } from "@/lib/avatar";
import { TRADES, type TradeKey } from "@/lib/dailyhire";


export const Route = createFileRoute("/_authenticated/profile/")({
  head: () => ({ meta: [{ title: "Profile — DailyHire" }] }),
  component: Profile,
});

type P = {
  id: string;
  full_name: string | null;
  phone: string | null;
  email: string | null;
  address: string | null;
  house_no: string | null;
  landmark: string | null;
  avatar_url: string | null;
  active_role: "employer" | "worker";
};

type W = {
  trades: string[];
  experience_band: string | null;
  bio: string | null;
  active: boolean;
  working_hours_start: string | null;
  working_hours_end: string | null;
};

function Profile() {
  const nav = useNavigate();
  const [p, setP] = useState<P | null>(null);
  const [w, setW] = useState<W | null>(null);
  const [avatar, setAvatar] = useState<string | null>(null);
  const { theme, toggle } = useTheme();


  const load = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    const { data } = await supabase
      .from("profiles")
      .select("id, full_name, phone, email, address, house_no, landmark, avatar_url, active_role")
      .eq("id", user.id)
      .maybeSingle();
    const prof = data as P | null;
    setP(prof);
    setAvatar(await signedAvatarUrl(prof?.avatar_url));
    if (prof?.active_role === "worker") {
      const { data: wp } = await supabase
        .from("worker_profiles")
        .select("trades, experience_band, bio, active, working_hours_start, working_hours_end")
        .eq("user_id", user.id)
        .maybeSingle();
      setW((wp as W) ?? null);
    }
  };
  useEffect(() => { void load(); }, []);

  const signOut = async () => {
    await supabase.auth.signOut();
    nav({ to: "/auth" });
  };

  if (!p) return <Screen title="Profile" role="employer" showNav><div className="pt-10 text-center text-sm text-muted-foreground">Loading…</div></Screen>;

  const fullAddress = [p.house_no, p.address, p.landmark].filter(Boolean).join(", ");
  const tradeLabels = (w?.trades ?? [])
    .map((t) => TRADES.find((x) => x.key === (t as TradeKey))?.label ?? t)
    .join(", ");

  return (
    <Screen
      role={p.active_role}
      showNav
      title="Profile"
      right={
        <button
          onClick={toggle}
          aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          className="flex h-9 w-9 items-center justify-center rounded-full text-foreground hover:bg-muted"
        >
          {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </button>
      }
    >
      <div className="pt-4 space-y-5 pb-4">

        <div className="flex items-center gap-4 rounded-2xl bg-card p-4 shadow-card">
          {avatar ? (
            <img src={avatar} alt={`${p.full_name || "Your"} profile photo`} className="h-16 w-16 rounded-full object-cover" />
          ) : (
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-soft text-2xl font-bold text-primary">
              {initialsOf(p.full_name)}
            </div>
          )}
          <div className="min-w-0 flex-1">
            <p className="truncate text-lg font-semibold">{p.full_name || "Your name"}</p>
            <p className="mt-0.5 text-xs capitalize text-muted-foreground">{p.active_role} account</p>
          </div>
          <Button size="sm" variant="outline" onClick={() => nav({ to: "/profile/edit" })}>Edit</Button>
        </div>

        <div className="rounded-2xl bg-card shadow-card">
          <Row label="Phone" value={p.phone || "—"} />
          <Row label="Email" value={p.email || "—"} />
          <Row label="Address" value={fullAddress || "—"} />
        </div>

        {p.active_role === "worker" && (
          <div className="rounded-2xl bg-card shadow-card">
            <Row label="Profession" value={tradeLabels || "—"} />
            <Row label="Experience" value={w?.experience_band ? `${w.experience_band} yrs` : "—"} />
            <Row
              label="Availability"
              value={w ? (w.active ? `${w.working_hours_start ?? "09:00"} – ${w.working_hours_end ?? "18:00"}` : "Paused") : "—"}
            />
            {w?.bio && <Row label="About" value={w.bio} />}
          </div>
        )}

        <Button variant="outline" size="lg" className="w-full" onClick={() => nav({ to: "/profile/edit" })}>
          Edit profile
        </Button>

        <Button variant="ghost" size="lg" className="w-full text-destructive hover:text-destructive" onClick={signOut}>
          Sign out
        </Button>
      </div>
    </Screen>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3 last:border-b-0">
      <span className="shrink-0 text-xs text-muted-foreground">{label}</span>
      <span className="max-w-[65%] truncate text-right text-sm">{value}</span>
    </div>
  );
}
