import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/onboarding")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Welcome to DailyHire" },
      { name: "description", content: "Post jobs or find work — see how DailyHire helps in 3 steps." },
    ],
  }),
  component: Onboarding,
});

const SLIDES = [
  {
    icon: "📝",
    title: "Post your job in seconds",
    body: "Tell us what you need done and where. Nearby workers see it instantly.",
  },
  {
    icon: "🔨",
    title: "Skilled workers respond",
    body: "Verified electricians, plumbers, carpenters and more, all rated by real employers.",
  },
  {
    icon: "🤝",
    title: "Get it done, pay via UPI",
    body: "Verify the work, pay through UPI, and rate each other. Simple and secure.",
  },
];

function Onboarding() {
  const [i, setI] = useState(0);
  const nav = useNavigate();
  const last = i === SLIDES.length - 1;
  const done = () => {
    localStorage.setItem("dh_seen_onboarding", "1");
    nav({ to: "/auth" });
  };

  const s = SLIDES[i];

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <div className="flex items-center justify-between px-5 pt-4">
        <div className="text-sm font-semibold tracking-tight">DailyHire</div>
        {!last && (
          <button onClick={done} className="text-sm font-medium text-muted-foreground">
            Skip
          </button>
        )}
      </div>

      <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
        <div className="mb-8 flex h-40 w-40 items-center justify-center rounded-[2rem] bg-primary-soft text-6xl">
          {s.icon}
        </div>
        <h2 className="text-2xl font-bold tracking-tight">{s.title}</h2>
        <p className="mt-3 max-w-sm text-sm text-muted-foreground">{s.body}</p>
      </div>

      <div className="flex flex-col gap-6 px-6 pb-10">
        <div className="flex justify-center gap-2">
          {SLIDES.map((_, idx) => (
            <span
              key={idx}
              className={`h-2 rounded-full transition-all ${idx === i ? "w-6 bg-primary" : "w-2 bg-muted"}`}
            />
          ))}
        </div>
        <div className="flex gap-3">
          {i > 0 && (
            <Button variant="outline" size="lg" className="flex-1" onClick={() => setI(i - 1)}>
              Back
            </Button>
          )}
          <Button size="lg" className="flex-1" onClick={() => (last ? done() : setI(i + 1))}>
            {last ? "Get Started" : "Next"}
          </Button>
        </div>
      </div>
    </div>
  );
}
