import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export const Route = createFileRoute("/auth/complete-profile")({
  ssr: false,
  head: () => ({ meta: [{ title: "Complete your profile — DailyHire" }] }),
  component: Page,
});

function Page() {
  const nav = useNavigate();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [uid, setUid] = useState<string | null>(null);
  const [role, setRole] = useState<"employer" | "worker">("employer");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    supabase.auth.getUser().then(async ({ data }) => {
      if (!data.user) { nav({ to: "/auth" }); return; }
      setUid(data.user.id);
      const { data: p } = await supabase.from("profiles").select("active_role").eq("id", data.user.id).maybeSingle();
      if (p?.active_role === "worker" || p?.active_role === "employer") setRole(p.active_role);
    });
  }, [nav]);

  const submit = async () => {
    if (name.trim().length < 2) return toast.error("Enter your full name");
    if (!uid) return;
    setLoading(true);
    const { error } = await supabase.from("profiles").upsert({
      id: uid,
      full_name: name.trim(),
      phone: phone || null,
    });
    setLoading(false);
    if (error) return toast.error(error.message);
    nav({ to: role === "worker" ? "/worker/onboarding" : "/auth/location" });
  };

  return (
    <div className="flex min-h-dvh flex-col px-6 py-8">
      <h1 className="text-2xl font-bold tracking-tight">Complete your profile</h1>
      <p className="mt-1 text-sm text-muted-foreground">Just a couple details to get you started.</p>

      <div className="mt-8 space-y-5">
        <div className="flex justify-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-muted text-3xl">👤</div>
        </div>
        <div className="space-y-1.5">
          <Label>Full name</Label>
          <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
        </div>
        <div className="space-y-1.5">
          <Label>Phone (optional)</Label>
          <Input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 98xxxxxxxx" />
        </div>
      </div>

      <div className="mt-auto pt-8">
        <Button size="lg" className="w-full" onClick={submit} disabled={loading || name.trim().length < 2}>
          {loading ? "Saving…" : "Continue"}
        </Button>
      </div>
    </div>
  );
}
