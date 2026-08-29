import { createFileRoute, useNavigate, useMatches, Outlet } from "@tanstack/react-router";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export const Route = createFileRoute("/auth")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Sign in — DailyHire" },
      { name: "description", content: "Log in or register as a Worker or an Employer on DailyHire." },
    ],
  }),
  component: AuthPage,
});

type Screen = "choose" | "login" | "register";
type Role = "employer" | "worker";

function AuthPage() {
  const matches = useMatches();
  const nav = useNavigate();
  const [screen, setScreen] = useState<Screen>("choose");
  const [role, setRole] = useState<Role | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // Nested /auth/* screens (complete-profile, location, callback) render here.
  if (matches[matches.length - 1]?.routeId !== "/auth") return <Outlet />;

  const login = async () => {
    if (!email || password.length < 6) {
      toast.error("Enter a valid email and a 6+ character password.");
      return;
    }
    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      const { data: profile } = await supabase
        .from("profiles")
        .select("active_role, onboarding_complete")
        .eq("id", data.user.id)
        .maybeSingle();
      toast.success("Welcome back!");
      if (!profile?.onboarding_complete) {
        nav({ to: profile?.active_role === "worker" ? "/worker/onboarding" : "/auth/complete-profile" });
      } else {
        nav({ to: "/home" });
      }
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const register = async () => {
    if (!role) return;
    if (!email || password.length < 6) {
      toast.error("Enter a valid email and a 6+ character password.");
      return;
    }
    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: `${window.location.origin}/auth/callback`, data: { role } },
      });
      if (error) throw error;
      const uid = data.user?.id;
      if (uid) {
        await supabase.from("user_roles").insert({ user_id: uid, role }).select().maybeSingle();
        await supabase.from("profiles").update({ active_role: role }).eq("id", uid);
      }
      toast.success("Account created!");
      nav({ to: "/auth/complete-profile" });
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-dvh flex-col justify-center px-6 py-10">
      <div className="mx-auto w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center gap-2">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground text-xl font-bold">DH</div>
          <h1 className="text-2xl font-bold tracking-tight">Welcome to DailyHire</h1>
          <p className="text-sm text-muted-foreground">Skilled help, right on time</p>
        </div>

        {screen === "choose" && (
          <div className="space-y-3">
            <Button size="lg" className="w-full" onClick={() => setScreen("login")}>
              Login
            </Button>
            <Button variant="outline" size="lg" className="w-full" onClick={() => setScreen("register")}>
              Register
            </Button>
          </div>
        )}

        {screen === "login" && (
          <div className="space-y-4">
            <EmailPassword
              email={email}
              password={password}
              setEmail={setEmail}
              setPassword={setPassword}
              autoComplete="current-password"
              onEnter={login}
            />
            <Button size="lg" className="w-full" onClick={login} disabled={loading}>
              {loading ? "Please wait…" : "Login"}
            </Button>
            <p className="text-center text-sm text-muted-foreground">
              Don't have an account?{" "}
              <button onClick={() => setScreen("register")} className="text-primary font-medium">
                Register
              </button>
            </p>
          </div>
        )}

        {screen === "register" && (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Choose your role</Label>
              <p className="text-xs text-muted-foreground">This is permanent — one role per account.</p>
              {([
                { key: "worker", icon: "👷", title: "I am a Worker", sub: "Find jobs near me" },
                { key: "employer", icon: "🧰", title: "I am an Employer", sub: "Hire skilled workers" },
              ] as const).map((c) => (
                <button
                  key={c.key}
                  onClick={() => setRole(c.key)}
                  className={`flex w-full items-center gap-3 rounded-2xl border-2 p-4 text-left transition ${
                    role === c.key ? "border-primary bg-primary-soft" : "border-border bg-card"
                  }`}
                >
                  <span className="text-3xl">{c.icon}</span>
                  <span>
                    <span className="block font-semibold">{c.title}</span>
                    <span className="block text-xs text-muted-foreground">{c.sub}</span>
                  </span>
                </button>
              ))}
            </div>

            <EmailPassword
              email={email}
              password={password}
              setEmail={setEmail}
              setPassword={setPassword}
              autoComplete="new-password"
              onEnter={register}
            />
            <Button size="lg" className="w-full" onClick={register} disabled={loading || !role}>
              {loading ? "Please wait…" : "Create account"}
            </Button>
            <p className="text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <button onClick={() => setScreen("login")} className="text-primary font-medium">
                Login
              </button>
            </p>
            <p className="text-center text-xs text-muted-foreground">
              By continuing, you agree to our Terms & Privacy Policy.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function EmailPassword({
  email,
  password,
  setEmail,
  setPassword,
  autoComplete,
  onEnter,
}: {
  email: string;
  password: string;
  setEmail: (v: string) => void;
  setPassword: (v: string) => void;
  autoComplete: string;
  onEnter: () => void;
}) {
  return (
    <>
      <div className="space-y-1.5">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          type="password"
          autoComplete={autoComplete}
          placeholder="At least 6 characters"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && onEnter()}
        />
      </div>
    </>
  );
}
