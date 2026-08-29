import { i as __toESM } from "./_runtime.mjs";
import { n as require_react } from "./_libs/@radix-ui/react-compose-refs+[...].mjs";
import { b as useNavigate } from "./_libs/@tanstack/react-router+[...].mjs";
import { i as require_jsx_runtime } from "./_libs/@radix-ui/react-label+[...].mjs";
import { t as supabase } from "./_ssr/client-CvIAyQwI.mjs";
import { i as Moon, n as Sun } from "./_libs/lucide-react.mjs";
import { n as Screen } from "./_ssr/Shell-BwXCXejY.mjs";
import { i as TRADES } from "./_ssr/dailyhire-FzGKnkRY.mjs";
import { t as Button } from "./_ssr/button-Bq5vK6RO.mjs";
import { n as signedAvatarUrl, t as initialsOf } from "./_ssr/avatar-BQ8IKg4V.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_authenticated.profile.index-DVlf0NZx.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var KEY = "dailyhire-theme";
function apply(theme) {
	const root = document.documentElement;
	root.classList.toggle("dark", theme === "dark");
	root.style.colorScheme = theme;
}
function useTheme() {
	const [theme, setTheme] = (0, import_react.useState)("light");
	(0, import_react.useEffect)(() => {
		const stored = localStorage.getItem(KEY);
		const initial = stored === "dark" || stored === "light" ? stored : "light";
		setTheme(initial);
		apply(initial);
	}, []);
	const toggle = () => {
		setTheme((prev) => {
			const next = prev === "dark" ? "light" : "dark";
			localStorage.setItem(KEY, next);
			apply(next);
			return next;
		});
	};
	return {
		theme,
		toggle
	};
}
function Profile() {
	const nav = useNavigate();
	const [p, setP] = (0, import_react.useState)(null);
	const [w, setW] = (0, import_react.useState)(null);
	const [avatar, setAvatar] = (0, import_react.useState)(null);
	const { theme, toggle } = useTheme();
	const load = async () => {
		const { data: { user } } = await supabase.auth.getUser();
		if (!user) return;
		const { data } = await supabase.from("profiles").select("id, full_name, phone, email, address, house_no, landmark, avatar_url, active_role").eq("id", user.id).maybeSingle();
		const prof = data;
		setP(prof);
		setAvatar(await signedAvatarUrl(prof?.avatar_url));
		if (prof?.active_role === "worker") {
			const { data: wp } = await supabase.from("worker_profiles").select("trades, experience_band, bio, active, working_hours_start, working_hours_end").eq("user_id", user.id).maybeSingle();
			setW(wp ?? null);
		}
	};
	(0, import_react.useEffect)(() => {
		load();
	}, []);
	const signOut = async () => {
		await supabase.auth.signOut();
		nav({ to: "/auth" });
	};
	if (!p) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, {
		title: "Profile",
		role: "employer",
		showNav: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "pt-10 text-center text-sm text-muted-foreground",
			children: "Loading…"
		})
	});
	const fullAddress = [
		p.house_no,
		p.address,
		p.landmark
	].filter(Boolean).join(", ");
	const tradeLabels = (w?.trades ?? []).map((t) => TRADES.find((x) => x.key === t)?.label ?? t).join(", ");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, {
		role: p.active_role,
		showNav: true,
		title: "Profile",
		right: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			onClick: toggle,
			"aria-label": theme === "dark" ? "Switch to light mode" : "Switch to dark mode",
			className: "flex h-9 w-9 items-center justify-center rounded-full text-foreground hover:bg-muted",
			children: theme === "dark" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "h-5 w-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "h-5 w-5" })
		}),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "pt-4 space-y-5 pb-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-4 rounded-2xl bg-card p-4 shadow-card",
					children: [
						avatar ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: avatar,
							alt: `${p.full_name || "Your"} profile photo`,
							className: "h-16 w-16 rounded-full object-cover"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex h-16 w-16 items-center justify-center rounded-full bg-primary-soft text-2xl font-bold text-primary",
							children: initialsOf(p.full_name)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate text-lg font-semibold",
								children: p.full_name || "Your name"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-0.5 text-xs capitalize text-muted-foreground",
								children: [p.active_role, " account"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							variant: "outline",
							onClick: () => nav({ to: "/profile/edit" }),
							children: "Edit"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl bg-card shadow-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Phone",
							value: p.phone || "—"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Email",
							value: p.email || "—"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Address",
							value: fullAddress || "—"
						})
					]
				}),
				p.active_role === "worker" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl bg-card shadow-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Profession",
							value: tradeLabels || "—"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Experience",
							value: w?.experience_band ? `${w.experience_band} yrs` : "—"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Availability",
							value: w ? w.active ? `${w.working_hours_start ?? "09:00"} – ${w.working_hours_end ?? "18:00"}` : "Paused" : "—"
						}),
						w?.bio && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "About",
							value: w.bio
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					size: "lg",
					className: "w-full",
					onClick: () => nav({ to: "/profile/edit" }),
					children: "Edit profile"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					size: "lg",
					className: "w-full text-destructive hover:text-destructive",
					onClick: signOut,
					children: "Sign out"
				})
			]
		})
	});
}
function Row({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-between gap-3 border-b border-border px-4 py-3 last:border-b-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "shrink-0 text-xs text-muted-foreground",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "max-w-[65%] truncate text-right text-sm",
			children: value
		})]
	});
}
//#endregion
export { Profile as component };
