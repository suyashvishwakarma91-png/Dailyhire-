import { i as __toESM } from "./_runtime.mjs";
import { n as require_react } from "./_libs/@radix-ui/react-compose-refs+[...].mjs";
import { y as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { i as require_jsx_runtime } from "./_libs/@radix-ui/react-label+[...].mjs";
import { t as supabase } from "./_ssr/client-CvIAyQwI.mjs";
import { n as Screen, r as StatusChip, t as EmptyState } from "./_ssr/Shell-BwXCXejY.mjs";
import { a as statusTone, i as TRADES, r as STATUS_LABEL } from "./_ssr/dailyhire-FzGKnkRY.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_authenticated.my-jobs-D1-NxaEM.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function MyJobs() {
	const [role, setRole] = (0, import_react.useState)("employer");
	const [jobs, setJobs] = (0, import_react.useState)([]);
	const [pendingCounts, setPendingCounts] = (0, import_react.useState)({});
	const [loading, setLoading] = (0, import_react.useState)(true);
	(0, import_react.useEffect)(() => {
		(async () => {
			const { data: { user } } = await supabase.auth.getUser();
			if (!user) return;
			const { data: p } = await supabase.from("profiles").select("active_role").eq("id", user.id).maybeSingle();
			const r = p?.active_role === "worker" ? "worker" : "employer";
			setRole(r);
			const { data } = await (r === "employer" ? supabase.from("jobs").select("id, title, trade, status, budget, location_text").eq("employer_id", user.id) : supabase.from("jobs").select("id, title, trade, status, budget, location_text").eq("assigned_worker_id", user.id)).order("created_at", { ascending: false });
			const rows = data ?? [];
			setJobs(rows);
			if (r === "employer" && rows.length) {
				const { data: apps } = await supabase.from("applications").select("job_id").eq("status", "pending").in("job_id", rows.map((j) => j.id));
				const counts = {};
				for (const a of apps ?? []) counts[a.job_id] = (counts[a.job_id] ?? 0) + 1;
				setPendingCounts(counts);
			}
			setLoading(false);
		})();
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, {
		role,
		showNav: true,
		title: "My Jobs",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "pt-4",
			children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-3",
				children: [
					0,
					1,
					2
				].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-24 animate-pulse rounded-2xl bg-muted" }, i))
			}) : jobs.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
				icon: "📭",
				title: "Nothing here yet",
				subtitle: role === "employer" ? "Jobs you post will appear here." : "Jobs you're working on will appear here."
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
								j.trade
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, {
							status: STATUS_LABEL[j.status] ?? j.status,
							tone: statusTone(j.status)
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex items-center justify-between",
						children: [j.budget != null ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm font-semibold text-primary",
							children: ["₹", j.budget]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), role === "employer" && (pendingCounts[j.id] ?? 0) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "rounded-full bg-primary-soft px-2.5 py-1 text-[11px] font-semibold text-primary",
							children: [
								pendingCounts[j.id],
								" new applicant",
								pendingCounts[j.id] > 1 ? "s" : ""
							]
						})]
					})]
				}) }, j.id))
			})
		})
	});
}
//#endregion
export { MyJobs as component };
