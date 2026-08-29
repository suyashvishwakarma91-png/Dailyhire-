export const TRADES = [
  { key: "electrician", label: "Electrician", icon: "⚡" },
  { key: "plumber", label: "Plumber", icon: "🔧" },
  { key: "carpenter", label: "Carpenter", icon: "🪚" },
  { key: "painter", label: "Painter", icon: "🎨" },
  { key: "mason", label: "Mason", icon: "🧱" },
  { key: "welder", label: "Welder", icon: "🔩" },
] as const;

export type TradeKey = (typeof TRADES)[number]["key"];

export const EXPERIENCE_BANDS = ["0-1", "1-3", "3-5", "5-10", "10+"] as const;

export const PAYMENT_TYPES = [
  { key: "hourly", label: "Hourly" },
  { key: "daily", label: "Daily (8 Hours)" },
  { key: "fixed", label: "Fixed Project" },
] as const;

export type PaymentTypeKey = (typeof PAYMENT_TYPES)[number]["key"];

export const STATUS_LABEL: Record<string, string> = {
  open: "Open",
  assigned: "Assigned",
  in_progress: "In Progress",
  awaiting_verification: "Awaiting Verification",
  completed: "Completed",
  cancelled: "Cancelled",
  disputed: "Disputed",
};

export function statusTone(status: string): "warning" | "info" | "success" | "destructive" | "muted" {
  switch (status) {
    case "open":
    case "assigned":
    case "awaiting_verification":
      return "warning";
    case "in_progress":
      return "info";
    case "completed":
      return "success";
    case "cancelled":
    case "disputed":
      return "destructive";
    default:
      return "muted";
  }
}
