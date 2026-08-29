import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { TRADES, EXPERIENCE_BANDS, type TradeKey } from "@/lib/dailyhire";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/worker/onboarding")({
  ssr: false,
  head: () => ({ meta: [{ title: "Become a worker — DailyHire" }] }),
  component: Page,
});

function Page() {
  const nav = useNavigate();
  const [step, setStep] = useState<0 | 1 | 2 | 3>(0);
  const [trades, setTrades] = useState<TradeKey[]>([]);
  const [experience, setExperience] = useState<string>("1-3");
  const [bio, setBio] = useState("");
  const [radius, setRadius] = useState(5);
  const [upi, setUpi] = useState("");
  const [loading, setLoading] = useState(false);

  const toggleTrade = (t: TradeKey) => {
    setTrades((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]));
  };

  const finish = async () => {
    setLoading(true);
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { nav({ to: "/auth" }); return; }
    const { error } = await supabase.from("worker_profiles").upsert({
      user_id: user.id,
      trades,
      experience_band: experience,
      bio: bio || null,
      radius_km: radius,
      upi_id: upi || null,
      verified: true, // MVP auto-verify
      active: true,
    });
    if (error) { toast.error(error.message); setLoading(false); return; }
    // Also mark profile onboarding complete + set active_role worker if not set
    await supabase.from("profiles").update({ onboarding_complete: true, active_role: "worker" }).eq("id", user.id);
    setLoading(false);
    toast.success("You're all set!");
    nav({ to: "/home" });
  };

  return (
    <div className="flex min-h-dvh flex-col px-6 py-8">
      {step > 0 && (
        <button onClick={() => setStep((step - 1) as 0 | 1 | 2 | 3)} className="mb-4 flex h-9 w-9 -ml-2 items-center justify-center rounded-full text-foreground hover:bg-muted" aria-label="Back"><ArrowLeft className="h-5 w-5" /></button>
      )}
      <div className="mb-2 flex gap-1">
        {[0, 1, 2, 3].map((s) => (
          <span key={s} className={`h-1 flex-1 rounded-full ${s <= step ? "bg-primary" : "bg-muted"}`} />
        ))}
      </div>

      {step === 0 && (
        <>
          <h1 className="mt-6 text-2xl font-bold tracking-tight">Start earning with DailyHire</h1>
          <ul className="mt-6 space-y-3 text-sm">
            <li className="rounded-2xl bg-card p-4 shadow-card">🔔 Get job alerts near you</li>
            <li className="rounded-2xl bg-card p-4 shadow-card">✅ Choose jobs that fit your skill</li>
            <li className="rounded-2xl bg-card p-4 shadow-card">💰 Get paid via UPI after each job</li>
          </ul>
          <div className="mt-auto pt-8">
            <Button size="lg" className="w-full" onClick={() => setStep(1)}>Continue</Button>
          </div>
        </>
      )}

      {step === 1 && (
        <>
          <h1 className="mt-6 text-2xl font-bold tracking-tight">What's your trade?</h1>
          <p className="mt-1 text-sm text-muted-foreground">Select all that apply.</p>
          <div className="mt-6 grid grid-cols-2 gap-3">
            {TRADES.map((t) => {
              const active = trades.includes(t.key);
              return (
                <button
                  key={t.key}
                  onClick={() => toggleTrade(t.key)}
                  className={`flex flex-col items-center gap-2 rounded-2xl border-2 p-4 transition ${
                    active ? "border-primary bg-primary-soft" : "border-border bg-card"
                  }`}
                >
                  <span className="text-3xl">{t.icon}</span>
                  <span className="text-sm font-medium">{t.label}</span>
                </button>
              );
            })}
          </div>
          <div className="mt-auto pt-8">
            <Button size="lg" className="w-full" disabled={trades.length === 0} onClick={() => setStep(2)}>Continue</Button>
          </div>
        </>
      )}

      {step === 2 && (
        <>
          <h1 className="mt-6 text-2xl font-bold tracking-tight">Experience & area</h1>
          <div className="mt-6 space-y-5">
            <div className="space-y-1.5">
              <Label>Years of experience</Label>
              <div className="grid grid-cols-5 gap-2">
                {EXPERIENCE_BANDS.map((b) => (
                  <button
                    key={b}
                    onClick={() => setExperience(b)}
                    className={`h-11 rounded-full border text-xs font-medium ${
                      experience === b ? "border-primary bg-primary-soft text-primary" : "border-border"
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Short bio</Label>
              <Textarea value={bio} onChange={(e) => setBio(e.target.value)} maxLength={200} placeholder="Tell employers about your work…" />
              <p className="text-right text-[11px] text-muted-foreground">{bio.length}/200</p>
            </div>
            <div className="space-y-1.5">
              <Label>Working radius: {radius} km</Label>
              <input type="range" min={1} max={25} value={radius} onChange={(e) => setRadius(+e.target.value)} className="w-full accent-[var(--color-primary)]" />
            </div>
          </div>
          <div className="mt-auto pt-8">
            <Button size="lg" className="w-full" onClick={() => setStep(3)}>Continue</Button>
          </div>
        </>
      )}

      {step === 3 && (
        <>
          <h1 className="mt-6 text-2xl font-bold tracking-tight">Get paid via UPI</h1>
          <p className="mt-1 text-sm text-muted-foreground">Add your UPI ID to receive payments (optional for now).</p>
          <div className="mt-6 space-y-4">
            <div className="space-y-1.5">
              <Label>UPI ID</Label>
              <Input value={upi} onChange={(e) => setUpi(e.target.value)} placeholder="yourname@upi" />
            </div>
            <div className="rounded-2xl bg-success/10 p-4 text-sm text-success">
              ✓ You'll be auto-verified for now. Full ID verification launching soon.
            </div>
          </div>
          <div className="mt-auto pt-8">
            <Button size="lg" className="w-full" onClick={finish} disabled={loading}>
              {loading ? "Saving…" : "Finish"}
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
