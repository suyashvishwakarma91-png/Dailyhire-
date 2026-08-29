import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export const Route = createFileRoute("/auth/location")({
  ssr: false,
  head: () => ({ meta: [{ title: "Set your location — DailyHire" }] }),
  component: Page,
});

function Page() {
  const nav = useNavigate();
  const [address, setAddress] = useState("");
  const [houseNo, setHouseNo] = useState("");
  const [landmark, setLandmark] = useState("");
  const [label, setLabel] = useState("home");
  const [loading, setLoading] = useState(false);
  const [locating, setLocating] = useState(false);

  const useGps = () => {
    setLocating(true);
    if (!navigator.geolocation) {
      toast.error("Geolocation not supported");
      setLocating(false);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setAddress(`Lat ${pos.coords.latitude.toFixed(4)}, Lng ${pos.coords.longitude.toFixed(4)}`);
        setLocating(false);
        toast.success("Location captured");
      },
      () => {
        toast.error("Couldn't get your location. Enter manually.");
        setLocating(false);
      },
      { timeout: 8000 },
    );
  };

  const save = async () => {
    if (!address.trim()) return toast.error("Enter or capture an address");
    setLoading(true);
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { nav({ to: "/auth" }); return; }
    const { error } = await supabase.from("profiles").update({
      address: address.trim(),
      house_no: houseNo || null,
      landmark: landmark || null,
      address_label: label,
      onboarding_complete: true,
    }).eq("id", user.id);
    setLoading(false);
    if (error) return toast.error(error.message);
    nav({ to: "/home" });
  };

  return (
    <div className="flex min-h-dvh flex-col px-6 py-8">
      <h1 className="text-2xl font-bold tracking-tight">Set your location</h1>
      <p className="mt-1 text-sm text-muted-foreground">So we can match you with nearby jobs and workers.</p>

      <div className="mt-6 rounded-2xl bg-muted p-4 text-center text-sm text-muted-foreground">
        📍 Map preview
      </div>

      <div className="mt-6 space-y-4">
        <Button variant="outline" size="lg" className="w-full" onClick={useGps} disabled={locating}>
          {locating ? "Getting location…" : "Use current location"}
        </Button>
        <div className="space-y-1.5">
          <Label>Address</Label>
          <Input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Search address" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label>House / Flat No.</Label>
            <Input value={houseNo} onChange={(e) => setHouseNo(e.target.value)} placeholder="A-101" />
          </div>
          <div className="space-y-1.5">
            <Label>Landmark</Label>
            <Input value={landmark} onChange={(e) => setLandmark(e.target.value)} placeholder="Near…" />
          </div>
        </div>
        <div className="flex gap-2">
          {["home", "work", "other"].map((l) => (
            <button
              key={l}
              onClick={() => setLabel(l)}
              className={`flex-1 rounded-full border py-2 text-sm capitalize ${
                label === l ? "border-primary bg-primary-soft text-primary" : "border-border"
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-auto pt-8">
        <Button size="lg" className="w-full" onClick={save} disabled={loading}>
          {loading ? "Saving…" : "Save & Continue"}
        </Button>
      </div>
    </div>
  );
}
