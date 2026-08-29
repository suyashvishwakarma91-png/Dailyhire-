import { cn } from "@/lib/utils";
import { Link, useLocation } from "@tanstack/react-router";
import { ArrowLeft, Home, Briefcase, PlusCircle, Bell, User, Search } from "lucide-react";
import type { ReactNode } from "react";

type Role = "employer" | "worker";

export function BottomNav({ role }: { role: Role }) {
  const loc = useLocation();
  const items = role === "employer"
    ? [
        { to: "/home", label: "Home", icon: Home },
        { to: "/my-jobs", label: "My Jobs", icon: Briefcase },
        { to: "/post", label: "Post", icon: PlusCircle, primary: true },
        { to: "/notifications", label: "Alerts", icon: Bell },
        { to: "/profile", label: "Profile", icon: User },
      ]
    : [
        { to: "/home", label: "Feed", icon: Search },
        { to: "/my-jobs", label: "My Jobs", icon: Briefcase },
        { to: "/applications", label: "Applied", icon: Briefcase, primary: true },
        { to: "/notifications", label: "Alerts", icon: Bell },
        { to: "/profile", label: "Profile", icon: User },
      ];

  return (
    <nav className="sticky bottom-0 z-30 border-t border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
      <ul className="mx-auto grid max-w-[480px] grid-cols-5">
        {items.map((it) => {
          const active = loc.pathname === it.to || loc.pathname.startsWith(it.to + "/");
          const Icon = it.icon;
          // Keep Home as the single entry beneath any other tab: push only when
          // leaving Home, replace when switching between non-Home tabs.
          const onHome = loc.pathname === "/home";
          const shouldReplace = !(onHome && it.to !== "/home");
          return (
            <li key={it.to}>
              <Link
                to={it.to}
                replace={shouldReplace}
                className={cn(
                  "flex h-16 flex-col items-center justify-center gap-1 text-[11px] font-medium",
                  active ? "text-primary" : "text-muted-foreground",
                )}
              >
                <div
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-full transition-colors",
                    (it as { primary?: boolean }).primary && "bg-primary text-primary-foreground shadow-card",
                    !((it as { primary?: boolean }).primary) && active && "bg-primary-soft",
                  )}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <span>{it.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function Screen({
  children,
  title,
  right,
  back,
  showNav,
  role,
  className,
}: {
  children: ReactNode;
  title?: string;
  right?: ReactNode;
  back?: () => void;
  showNav?: boolean;
  role?: Role;
  className?: string;
}) {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      {(title || back || right) && (
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-border bg-background/95 px-4 backdrop-blur">
          <div className="flex items-center gap-2">
            {back && (
              <button
                onClick={back}
                className="-ml-2 flex h-9 w-9 items-center justify-center rounded-full text-foreground hover:bg-muted"
                aria-label="Back"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
            )}
            {title && <h1 className="text-base font-semibold">{title}</h1>}
          </div>
          <div>{right}</div>
        </header>
      )}
      <main className={cn("flex-1 px-4 pb-6", className)}>{children}</main>
      {showNav && role && <BottomNav role={role} />}
    </div>
  );
}

export function StatusChip({ status, tone }: { status: string; tone: "warning" | "info" | "success" | "destructive" | "muted" }) {
  const map: Record<string, string> = {
    warning: "bg-warning/20 text-warning-foreground border-warning/40",
    info: "bg-info/15 text-info border-info/30",
    success: "bg-success/15 text-success border-success/30",
    destructive: "bg-destructive/10 text-destructive border-destructive/30",
    muted: "bg-muted text-muted-foreground border-border",
  };
  return (
    <span className={cn("inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium", map[tone])}>
      {status}
    </span>
  );
}

export function EmptyState({ icon = "✨", title, subtitle, action }: { icon?: string; title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card/50 px-6 py-12 text-center">
      <div className="mb-3 text-4xl">{icon}</div>
      <p className="text-sm font-semibold text-foreground">{title}</p>
      {subtitle && <p className="mt-1 max-w-xs text-xs text-muted-foreground">{subtitle}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
