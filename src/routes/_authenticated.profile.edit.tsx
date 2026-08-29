import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Screen } from "@/components/dailyhire/Shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { TRADES, EXPERIENCE_BANDS, type TradeKey } from "@/lib/dailyhire";
import { signedAvatarUrl, initialsOf } from "@/lib/avatar";

export const Route = createFileRoute("/_authenticated/profile/edit")({
  head: () => ({
    meta: [
      { title: "Edit profile — DailyHire" },
      { name: "description", content: "Update your DailyHire photo, contact details and work information." },
    ],
  }),
  component: EditProfile,
});

const DAYS = [
  { key: "mon", label: "M" },
  { key: "tue", label: "T" },
  { key: "wed", label: "W" },
  { key: "thu", label: "T" },
  { key: "fri", label: "F" },
  { key: "sat", label: "S" },
  { key: "sun", label: "S" },
];

function EditProfile() {
  const nav = useNavigate();
  const fileRef = useRef<HTMLInputElement>(null);

  const [ready, setReady] = useState(false);
  const [uid, setUid] = useState<string | null>(null);
  const [role, setRole] = useState<"employer" | "worker">("employer");

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [houseNo, setHouseNo] = useState("");
  const [address, setAddress] = useState("");
  const [landmark, setLandmark] = useState("");
  const [avatarPath, setAvatarPath] = useState<string | null>(null);
  const [avatarSrc, setAvatarSrc] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  const [trades, setTrades] = useState<TradeKey[]>([]);
  const [experience, setExperience] = useState("1-3");
  const [bio, setBio] = useState("");
  const [radius, setRadius] = useState(5);
  const [upi, setUpi] = useState("");
  const [active, setActive] = useState(true);
  const [start, setStart] = useState("09:00");
  const [end, setEnd] = useState("18:00");
  const [days, setDays] = useState<string[]>(["mon", "tue", "wed", "thu", "fri", "sat"]);

  const [saving, setSaving] = useState(false);

  useEffect(() => {
    void (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { nav({ to: "/auth" }); return; }
      setUid(user.id);
      const { data: p } = await supabase
        .from("profiles")
        .select("full_name, phone, email, address, house_no, landmark, avatar_url, active_role")
        .eq("id", user.id)
        .maybeSingle();
      if (p) {
        setFullName(p.full_name ?? "");
        setPhone(p.phone ?? "");
        setEmail(p.email ?? user.email ?? "");
        setAddress(p.address ?? "");
        setHouseNo(p.house_no ?? "");
        setLandmark(p.landmark ?? "");
        setAvatarPath(p.avatar_url ?? null);
        setRole((p.active_role as "employer" | "worker") ?? "employer");
        setAvatarSrc(await signedAvatarUrl(p.avatar_url));
      }
      if (p?.active_role === "worker") {
        const { data: w } = await supabase
          .from("worker_profiles")
          .select("trades, experience_band, bio, radius_km, upi_id, active, working_hours_start, working_hours_end, working_days")
          .eq("user_id", user.id)
          .maybeSingle();
        if (w) {
          setTrades((w.trades as TradeKey[]) ?? []);
          setExperience(w.experience_band ?? "1-3");
          setBio(w.bio ?? "");
          setRadius(w.radius_km ?? 5);
          setUpi(w.upi_id ?? "");
          setActive(w.active);
          setStart(w.working_hours_start ?? "09:00");
          setEnd(w.working_hours_end ?? "18:00");
          if (w.working_days?.length) setDays(w.working_days);
        }
      }
      setReady(true);
    })();
  }, [nav]);

  const pickPhoto = async (file: File) => {
    if (!uid) return;
    if (file.size > 5 * 1024 * 1024) return toast.error("Please choose an image under 5 MB");
    setUploading(true);
    const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
    const path = `${uid}/avatar-${Date.now()}.${ext}`;
    const { error } = await supabase.storage.from("avatars").upload(path, file, { upsert: true });
    if (error) { setUploading(false); return toast.error(error.message); }
    const { error: upErr } = await supabase.from("profiles").update({ avatar_url: path }).eq("id", uid);
    setUploading(false);
    if (upErr) return toast.error(upErr.message);
    setAvatarPath(path);
    setAvatarSrc(await signedAvatarUrl(path));
    toast.success("Photo updated");
  };

  const save = async () => {
    if (!uid) return;
    if (fullName.trim().length < 2) return toast.error("Please enter your full name");
    if (phone.trim().length < 8) return toast.error("Please enter a valid mobile number");
    setSaving(true);
    const { error } = await supabase
      .from("profiles")
      .update({
        full_name: fullName.trim(),
        phone: phone.trim(),
        email: email.trim() || null,
        address: address.trim() || null,
        house_no: houseNo.trim() || null,
        landmark: landmark.trim() || null,
        avatar_url: avatarPath,
      })
      .eq("id", uid);
    if (error) { setSaving(false); return toast.error(error.message); }

    if (role === "worker") {
      if (trades.length === 0) { setSaving(false); return toast.error("Pick at least one profession"); }
      const { error: wErr } = await supabase.from("worker_profiles").upsert({
        user_id: uid,
        trades,
        experience_band: experience,
        bio: bio.trim() || null,
        radius_km: radius,
        upi_id: upi.trim() || null,
        active,
        working_hours_start: start,
        working_hours_end: end,
        working_days: days,
      });
      if (wErr) { setSaving(false); return toast.error(wErr.message); }
    }
    setSaving(false);
    toast.success("Profile updated");
    nav({ to: "/profile" });
  };

  if (!ready) {
    return (
      <Screen title="Edit profile" back={() => nav({ to: "/profile" })}>
        <div className="space-y-3 pt-6">{[0, 1, 2].map((i) => <div key={i} className="h-20 animate-pulse rounded-2xl bg-muted" />)}</div>
      </Screen>
    );
  }

  return (
    <Screen title="Edit profile" back={() => nav({ to: "/profile" })}>
      <div className="space-y-6 pt-4 pb-4">
        <div className="flex flex-col items-center gap-3">
          <div className="relative">
            {avatarSrc ? (
              <img src={avatarSrc} alt="Your profile photo" className="h-24 w-24 rounded-full object-cover" />
            ) : (
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary-soft text-3xl font-bold text-primary">
                {initialsOf(fullName)}
              </div>
            )}
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => { const f = e.target.files?.[0]; if (f) void pickPhoto(f); e.target.value = ""; }}
          />
          <Button variant="outline" size="sm" onClick={() => fileRef.current?.click()} disabled={uploading}>
            {uploading ? "Uploading…" : avatarSrc ? "Change photo" : "Upload photo"}
          </Button>
        </div>

        <section className="space-y-4">
          <h2 className="text-sm font-semibold">Basic details</h2>
          <div className="space-y-1.5">
            <Label>Full name</Label>
            <Input value={fullName} maxLength={80} onChange={(e) => setFullName(e.target.value)} placeholder="Your name" />
          </div>
          <div className="space-y-1.5">
            <Label>Mobile number</Label>
            <Input inputMode="tel" value={phone} maxLength={15} onChange={(e) => setPhone(e.target.value)} placeholder="+91 98765 43210" />
          </div>
          <div className="space-y-1.5">
            <Label>Email</Label>
            <Input type="email" value={email} maxLength={120} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-sm font-semibold">{role === "employer" ? "Work address" : "Your address"}</h2>
          <div className="space-y-1.5">
            <Label>House / flat no.</Label>
            <Input value={houseNo} maxLength={60} onChange={(e) => setHouseNo(e.target.value)} placeholder="A-201" />
          </div>
          <div className="space-y-1.5">
            <Label>Address</Label>
            <Textarea rows={2} value={address} maxLength={200} onChange={(e) => setAddress(e.target.value)} placeholder="Street, area, city" />
          </div>
          <div className="space-y-1.5">
            <Label>Landmark</Label>
            <Input value={landmark} maxLength={80} onChange={(e) => setLandmark(e.target.value)} placeholder="Near metro station" />
          </div>
        </section>

        {role === "worker" && (
          <section className="space-y-5">
            <h2 className="text-sm font-semibold">Professional details</h2>

            <div className="space-y-2">
              <Label>Profession & skills</Label>
              <div className="grid grid-cols-3 gap-2">
                {TRADES.map((t) => {
                  const on = trades.includes(t.key);
                  return (
                    <button
                      key={t.key}
                      type="button"
                      onClick={() => setTrades((p) => (on ? p.filter((x) => x !== t.key) : [...p, t.key]))}
                      className={`flex flex-col items-center gap-1 rounded-2xl border-2 p-3 text-xs font-medium transition ${
                        on ? "border-primary bg-primary-soft" : "border-border bg-card"
                      }`}
                    >
                      <span className="text-2xl">{t.icon}</span>
                      {t.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <Label>Experience</Label>
              <div className="grid grid-cols-5 gap-2">
                {EXPERIENCE_BANDS.map((b) => (
                  <button
                    key={b}
                    type="button"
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
              <Label>About you (optional)</Label>
              <Textarea rows={3} value={bio} maxLength={200} onChange={(e) => setBio(e.target.value)} placeholder="Tell employers about your work…" />
              <p className="text-right text-[11px] text-muted-foreground">{bio.length}/200</p>
            </div>

            <div className="space-y-3 rounded-2xl bg-card p-4 shadow-card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold">Available for work</p>
                  <p className="text-xs text-muted-foreground">Turn off to pause job alerts</p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={active}
                  aria-label="Available for work"
                  onClick={() => setActive((v) => !v)}
                  className={`h-7 w-12 rounded-full transition ${active ? "bg-primary" : "bg-muted"}`}
                >
                  <span className={`block h-6 w-6 translate-x-0.5 rounded-full bg-card transition ${active ? "translate-x-[22px]" : ""}`} />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label>From</Label>
                  <Input type="time" value={start} onChange={(e) => setStart(e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <Label>To</Label>
                  <Input type="time" value={end} onChange={(e) => setEnd(e.target.value)} />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label>Working days</Label>
                <div className="flex gap-1.5">
                  {DAYS.map((d) => {
                    const on = days.includes(d.key);
                    return (
                      <button
                        key={d.key}
                        type="button"
                        aria-label={d.key}
                        onClick={() => setDays((p) => (on ? p.filter((x) => x !== d.key) : [...p, d.key]))}
                        className={`h-9 flex-1 rounded-full border text-xs font-medium ${
                          on ? "border-primary bg-primary-soft text-primary" : "border-border"
                        }`}
                      >
                        {d.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label>Working radius: {radius} km</Label>
              <input type="range" min={1} max={25} value={radius} onChange={(e) => setRadius(+e.target.value)} className="w-full accent-[var(--color-primary)]" />
            </div>

            <div className="space-y-1.5">
              <Label>UPI ID</Label>
              <Input value={upi} maxLength={60} onChange={(e) => setUpi(e.target.value)} placeholder="yourname@upi" />
            </div>
          </section>
        )}

        <Button size="lg" className="w-full" onClick={save} disabled={saving}>
          {saving ? "Saving…" : "Save changes"}
        </Button>
      </div>
    </Screen>
  );
}
