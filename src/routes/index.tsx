import { createFileRoute, redirect } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { useEffect } from "react";

export const Route = createFileRoute("/")({
  ssr: false,
  component: Splash,
});

function Splash() {
  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        // First-time or logged out
        const seen = localStorage.getItem("dh_seen_onboarding");
        window.location.replace(seen ? "/auth" : "/onboarding");
        return;
      }
      // Check profile completeness
      const { data: profile } = await supabase
        .from("profiles")
        .select("onboarding_complete")
        .eq("id", user.id)
        .maybeSingle();
      if (!profile?.onboarding_complete) {
        window.location.replace("/auth/complete-profile");
      } else {
        window.location.replace("/home");
      }
    })();
  }, []);

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-gradient-to-b from-primary-soft to-background">
      <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-primary text-primary-foreground text-3xl font-bold shadow-elevated">
        DH
      </div>
      <div className="text-center">
        <p className="text-2xl font-bold tracking-tight">DailyHire</p>
        <p className="mt-1 text-sm text-muted-foreground">Skilled help, right on time</p>
      </div>
      <div className="mt-4 h-6 w-6 animate-spin rounded-full border-2 border-primary/30 border-t-primary" />
    </div>
  );
}
