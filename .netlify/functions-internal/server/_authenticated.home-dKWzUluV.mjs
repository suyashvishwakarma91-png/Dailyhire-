import { i as __toESM } from "./_runtime.mjs";
import { n as require_react } from "./_libs/@radix-ui/react-compose-refs+[...].mjs";
import { y as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { i as require_jsx_runtime } from "./_libs/@radix-ui/react-label+[...].mjs";
import { t as supabase } from "./_ssr/client-CvIAyQwI.mjs";
import { n as Screen, r as StatusChip, t as EmptyState } from "./_ssr/Shell-BwXCXejY.mjs";
import { a as statusTone, i as TRADES, r as STATUS_LABEL } from "./_ssr/dailyhire-FzGKnkRY.mjs";
import { t as Button } from "./_ssr/button-Bq5vK6RO.mjs";
import { n as signedAvatarUrl, t as initialsOf } from "./_ssr/avatar-BQ8IKg4V.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_authenticated.home-dKWzUluV.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Home() {
	const [profile, setProfile] = (0, import_react.useState)(null);
	const [avatar, setAvatar] = (0, import_react.useState)(null);
	const [jobs, setJobs] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	(0, import_react.useEffect)(() => {
		(async () => {
			const { data: { user } } = await supabase.auth.getUser();
			if (!user) return;
			const { data: p } = await supabase.from("profiles").select("id, full_name, active_role, address, avatar_url").eq("id", user.id).maybeSingle();
			setProfile(p);
			setAvatar(await signedAvatarUrl(p?.avatar_url));
			if (p?.active_role === "employer") {
				const { data } = await supabase.from("jobs").select("id, title, trade, status, budget, location_text").eq("employer_id", user.id).order("created_at", { ascending: false }).limit(10);
				setJobs(data ?? []);
			} else {
				const { data } = await supabase.from("jobs").select("id, title, trade, status, budget, location_text").eq("status", "open").neq("employer_id", user.id).order("created_at", { ascending: false }).limit(20);
				setJobs(data ?? []);
			}
			setLoading(false);
		})();
	}, []);
	const role = profile?.active_role === "worker" ? "worker" : "employer";
	const isEmployer = role === "employer";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Screen, {
		role,
		showNav: true,
		title: isEmployer ? "Home" : "Jobs near you",
		right: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/profile",
			className: "flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-muted text-sm font-semibold",
			children: avatar ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: avatar,
				alt: `${profile?.full_name || "Your"} profile photo`,
				className: "h-full w-full object-cover"
			}) : initialsOf(profile?.full_name)
		}),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pt-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted-foreground",
					children: [
						"Hi ",
						profile?.full_name?.split(" ")[0] || "there",
						" 👋"
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-1 text-xl font-bold tracking-tight",
					children: isEmployer ? "Need something done today?" : "Pick a job you'd like to do"
				})]
			}),
			isEmployer && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/post",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between rounded-2xl bg-primary p-5 text-primary-foreground shadow-elevated",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm opacity-90",
							children: "Post a new job"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-lg font-bold",
							children: "Get help in minutes"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-3xl",
							children: "+"
						})]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-5 grid grid-cols-4 gap-2",
					children: TRADES.slice(0, 4).map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/post",
						className: "flex flex-col items-center gap-1 rounded-2xl bg-card p-3 shadow-card",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-2xl",
							children: t.icon
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[10px] font-medium",
							children: t.label
						})]
					}, t.key))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-3 flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-sm font-semibold",
						children: isEmployer ? "Your recent jobs" : "Available jobs"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/my-jobs",
						className: "text-xs font-medium text-primary",
						children: "See all"
					})]
				}), loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-3",
					children: [
						0,
						1,
						2
					].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-24 animate-pulse rounded-2xl bg-muted" }, i))
				}) : jobs.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					icon: isEmployer ? "📝" : "🔎",
					title: isEmployer ? "No jobs yet" : "No open jobs right now",
					subtitle: isEmployer ? "Post your first job to get started." : "Check back soon — new jobs come up all day.",
					action: isEmployer ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/post",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, { children: "Post a Job" })
					}) : void 0
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "space-y-3",
					children: jobs.map((j) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/jobs/$id",
						params: { id: j.id },
						className: "block rounded-2xl bg-card p-4 shadow-card",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-base font-semibold",
								children: j.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-0.5 text-xs text-muted-foreground",
								children: [
									TRADES.find((t) => t.key === j.trade)?.icon,
									" ",
									j.trade,
									j.location_text ? ` · ${j.location_text.slice(0, 30)}` : ""
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, {
								status: STATUS_LABEL[j.status] ?? j.status,
								tone: statusTone(j.status)
							})]
						}), j.budget != null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3 text-sm font-semibold text-primary",
							children: ["₹", j.budget]
						})]
					}) }, j.id))
				})]
			})
		]
	});
}
//#endregion
export { Home as component };
