import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Screen } from "@/components/dailyhire/Shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { TRADES, PAYMENT_TYPES, type TradeKey, type PaymentTypeKey } from "@/lib/dailyhire";

export const Route = createFileRoute("/_authenticated/post")({
  head: () => ({ meta: [{ title: "Post a job — DailyHire" }] }),
  component: Post,
});

function Post() {
  const nav = useNavigate();
  const [trade, setTrade] = useState<TradeKey | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [budget, setBudget] = useState("");
  const [address, setAddress] = useState("");
  const [paymentType, setPaymentType] = useState<PaymentTypeKey>("fixed");
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!trade) return toast.error("Pick a trade");
    if (title.trim().length < 3) return toast.error("Give your job a short title");
    setLoading(true);
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { nav({ to: "/auth" }); return; }
    const { data, error } = await supabase
      .from("jobs")
      .insert({
        employer_id: user.id,
        trade,
        title: title.trim(),
        description: description.trim() || " ",
        budget: budget ? Number(budget) : null,
        location_text: address.trim() || null,
        payment_type: paymentType,
        status: "open",
      })
      .select("id")
      .single();
    setLoading(false);
    if (error) return toast.error(error.message);
    toast.success("Job posted!");
    nav({ to: "/jobs/$id", params: { id: data.id } });
  };

  return (
    <Screen title="Post a Job" back={() => nav({ to: "/home" })}>
      <div className="space-y-5 pt-2">
        <div>
          <Label>Trade</Label>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {TRADES.map((t) => (
              <button
                key={t.key}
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

        <div className="space-y-1.5">
          <Label>Budget (₹)</Label>
          <Input inputMode="numeric" value={budget} onChange={(e) => setBudget(e.target.value.replace(/\D/g, ""))} placeholder="500" />
        </div>

        <div className="space-y-1.5">
          <Label>Payment Type</Label>
          <div className="mt-1 flex gap-1">
            {PAYMENT_TYPES.map((pt) => (
              <button
                key={pt.key}
                onClick={() => setPaymentType(pt.key)}
                className={`flex-1 rounded-full border py-2 text-[11px] font-medium ${
                  paymentType === pt.key ? "border-primary bg-primary-soft text-primary" : "border-border"
                }`}
              >
                {pt.label}
              </button>
            ))}
          </div>
        </div>


        <div className="space-y-1.5">
          <Label>Address</Label>
          <Input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Where should they come?" />
        </div>

        <Button size="lg" className="w-full" onClick={submit} disabled={loading}>
          {loading ? "Posting…" : "Post Job"}
        </Button>
      </div>
    </Screen>
  );
}
