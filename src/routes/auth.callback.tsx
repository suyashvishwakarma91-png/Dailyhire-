import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { EmailOtpType } from "@supabase/supabase-js";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export const Route = createFileRoute("/auth/callback")({
  ssr: false,
  head: () => ({ meta: [{ title: "Verifying your email — DailyHire" }] }),
  component: Page,
});

function Page() {
  const nav = useNavigate();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const finish = async () => {
      const { data } = await supabase.auth.getUser();
      const user = data.user;
      if (!user) {
        if (!cancelled) setError("We could not confirm this link. It may have expired.");
        return;
      }
      const { data: profile } = await supabase
        .from("profiles")
        .select("active_role, onboarding_complete")
        .eq("id", user.id)
        .maybeSingle();
      if (cancelled) return;
      toast.success("Email verified!");
      if (!profile?.onboarding_complete) {
        nav({ to: profile?.active_role === "worker" ? "/worker/onboarding" : "/auth/complete-profile" });
      } else {
        nav({ to: "/home" });
      }
    };

    const run = async () => {
      const url = new URL(window.location.href);
      const params = url.searchParams;
      const hash = new URLSearchParams(url.hash.replace(/^#/, ""));

      const errDesc = params.get("error_description") ?? hash.get("error_description");
      if (errDesc) {
        setError(errDesc);
        return;
      }

      // 1) PKCE / code exchange links
      const code = params.get("code");
      // 2) Token-hash (OTP) verification links
      const tokenHash = params.get("token_hash") ?? params.get("token");
      const type = (params.get("type") ?? "signup") as EmailOtpType;
      // 3) Implicit links that deliver tokens in the URL fragment
      const accessToken = hash.get("access_token");
      const refreshToken = hash.get("refresh_token");

      try {
        if (code) {
          const { error } = await supabase.auth.exchangeCodeForSession(code);
          if (error) throw error;
        } else if (accessToken && refreshToken) {
          const { error } = await supabase.auth.setSession({
            access_token: accessToken,
            refresh_token: refreshToken,
          });
          if (error) throw error;
        } else if (tokenHash) {
          const { error } = await supabase.auth.verifyOtp({ token_hash: tokenHash, type });
          if (error) throw error;
        }
        await finish();
      } catch (e: unknown) {
        if (!cancelled) setError(e instanceof Error ? e.message : "Verification failed.");
      }
    };

    void run();
    return () => {
      cancelled = true;
    };
  }, [nav]);

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-4 px-6 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground text-xl font-bold">
        DH
      </div>
      {error ? (
        <>
          <h1 className="text-lg font-semibold">Verification link didn't work</h1>
          <p className="text-sm text-muted-foreground">{error}</p>
          <Button onClick={() => nav({ to: "/auth" })}>Back to login</Button>
        </>
      ) : (
        <p className="text-sm text-muted-foreground">Verifying your email…</p>
      )}
    </div>
  );
}