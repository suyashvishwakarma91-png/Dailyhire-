import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { b as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as require_jsx_runtime } from "../_libs/@radix-ui/react-label+[...].mjs";
import { t as supabase } from "./client-CvIAyQwI.mjs";
import { l as ArrowLeft } from "../_libs/lucide-react.mjs";
import { i as TRADES, t as EXPERIENCE_BANDS } from "./dailyhire-FzGKnkRY.mjs";
import { t as Button } from "./button-Bq5vK6RO.mjs";
import { n as Label, t as Input } from "./label-B7oQAA24.mjs";
import { t as Textarea } from "./textarea-kko37XEX.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/worker.onboarding-Dhm7nmDV.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Page() {
	const nav = useNavigate();
	const [step, setStep] = (0, import_react.useState)(0);
	const [trades, setTrades] = (0, import_react.useState)([]);
	const [experience, setExperience] = (0, import_react.useState)("1-3");
	const [bio, setBio] = (0, import_react.useState)("");
	const [radius, setRadius] = (0, import_react.useState)(5);
	const [upi, setUpi] = (0, import_react.useState)("");
	const [loading, setLoading] = (0, import_react.useState)(false);
	const toggleTrade = (t) => {
		setTrades((prev) => prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]);
	};
	const finish = async () => {
		setLoading(true);
		const { data: { user } } = await supabase.auth.getUser();
		if (!user) {
			nav({ to: "/auth" });
			return;
		}
		const { error } = await supabase.from("worker_profiles").upsert({
			user_id: user.id,
			trades,
			experience_band: experience,
			bio: bio || null,
			radius_km: radius,
			upi_id: upi || null,
			verified: true,
			active: true
		});
		if (error) {
			toast.error(error.message);
			setLoading(false);
			return;
		}
		await supabase.from("profiles").update({
			onboarding_complete: true,
			active_role: "worker"
		}).eq("id", user.id);
		setLoading(false);
		toast.success("You're all set!");
		nav({ to: "/home" });
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-dvh flex-col px-6 py-8",
		children: [
			step > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				onClick: () => setStep(step - 1),
				className: "mb-4 flex h-9 w-9 -ml-2 items-center justify-center rounded-full text-foreground hover:bg-muted",
				"aria-label": "Back",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-5 w-5" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-2 flex gap-1",
				children: [
					0,
					1,
					2,
					3
				].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `h-1 flex-1 rounded-full ${s <= step ? "bg-primary" : "bg-muted"}` }, s))
			}),
			step === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-6 text-2xl font-bold tracking-tight",
					children: "Start earning with DailyHire"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-6 space-y-3 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							className: "rounded-2xl bg-card p-4 shadow-card",
							children: "🔔 Get job alerts near you"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							className: "rounded-2xl bg-card p-4 shadow-card",
							children: "✅ Choose jobs that fit your skill"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							className: "rounded-2xl bg-card p-4 shadow-card",
							children: "💰 Get paid via UPI after each job"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-auto pt-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "lg",
						className: "w-full",
						onClick: () => setStep(1),
						children: "Continue"
					})
				})
			] }),
			step === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-6 text-2xl font-bold tracking-tight",
					children: "What's your trade?"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: "Select all that apply."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6 grid grid-cols-2 gap-3",
					children: TRADES.map((t) => {
						const active = trades.includes(t.key);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => toggleTrade(t.key),
							className: `flex flex-col items-center gap-2 rounded-2xl border-2 p-4 transition ${active ? "border-primary bg-primary-soft" : "border-border bg-card"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-3xl",
								children: t.icon
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm font-medium",
								children: t.label
							})]
						}, t.key);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-auto pt-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "lg",
						className: "w-full",
						disabled: trades.length === 0,
						onClick: () => setStep(2),
						children: "Continue"
					})
				})
			] }),
			step === 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-6 text-2xl font-bold tracking-tight",
					children: "Experience & area"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 space-y-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Years of experience" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-5 gap-2",
								children: EXPERIENCE_BANDS.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => setExperience(b),
									className: `h-11 rounded-full border text-xs font-medium ${experience === b ? "border-primary bg-primary-soft text-primary" : "border-border"}`,
									children: b
								}, b))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Short bio" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									value: bio,
									onChange: (e) => setBio(e.target.value),
									maxLength: 200,
									placeholder: "Tell employers about your work…"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-right text-[11px] text-muted-foreground",
									children: [bio.length, "/200"]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, { children: [
								"Working radius: ",
								radius,
								" km"
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "range",
								min: 1,
								max: 25,
								value: radius,
								onChange: (e) => setRadius(+e.target.value),
								className: "w-full accent-[var(--color-primary)]"
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-auto pt-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "lg",
						className: "w-full",
						onClick: () => setStep(3),
						children: "Continue"
					})
				})
			] }),
			step === 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-6 text-2xl font-bold tracking-tight",
					children: "Get paid via UPI"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: "Add your UPI ID to receive payments (optional for now)."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "UPI ID" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: upi,
							onChange: (e) => setUpi(e.target.value),
							placeholder: "yourname@upi"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-2xl bg-success/10 p-4 text-sm text-success",
						children: "✓ You'll be auto-verified for now. Full ID verification launching soon."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-auto pt-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "lg",
						className: "w-full",
						onClick: finish,
						disabled: loading,
						children: loading ? "Saving…" : "Finish"
					})
				})
			] })
		]
	});
}
//#endregion
export { Page as component };
