import { i as __toESM } from "./_runtime.mjs";
import { n as require_react } from "./_libs/@radix-ui/react-compose-refs+[...].mjs";
import { y as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { i as require_jsx_runtime } from "./_libs/@radix-ui/react-label+[...].mjs";
import { t as supabase } from "./_ssr/client-CvIAyQwI.mjs";
import { n as Screen, r as StatusChip, t as EmptyState } from "./_ssr/Shell-BwXCXejY.mjs";
import { a as statusTone, r as STATUS_LABEL } from "./_ssr/dailyhire-FzGKnkRY.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_authenticated.applications-B0ezjNZf.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Applications() {
	const [rows, setRows] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	(0, import_react.useEffect)(() => {
		(async () => {
			const { data: { user } } = await supabase.auth.getUser();
			if (!user) return;
			const { data } = await supabase.from("applications").select("id, status, created_at, job:jobs(id, title, trade, status, budget)").eq("worker_id", user.id).order("created_at", { ascending: false });
			setRows(data ?? []);
			setLoading(false);
		})();
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, {
		role: "worker",
		showNav: true,
		title: "My Applications",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "pt-4",
			children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-3",
				children: [
					0,
					1,
					2
				].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-24 animate-pulse rounded-2xl bg-muted" }, i))
			}) : rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
				icon: "📮",
				title: "No applications yet",
				subtitle: "Apply to jobs from the feed."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "space-y-3",
				children: rows.map((r) => r.job && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/jobs/$id",
					params: { id: r.job.id },
					className: "block rounded-2xl bg-card p-4 shadow-card",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-base font-semibold",
							children: r.job.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-0.5 text-xs text-muted-foreground capitalize",
							children: r.job.trade
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, {
							status: r.status,
							tone: statusTone(r.status === "accepted" ? "in_progress" : r.status === "rejected" ? "cancelled" : "open")
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex items-center justify-between text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-muted-foreground",
							children: ["Job: ", STATUS_LABEL[r.job.status] ?? r.job.status]
						}), r.job.budget != null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-semibold text-primary",
							children: ["₹", r.job.budget]
						})]
					})]
				}) }, r.id))
			})
		})
	});
}
//#endregion
export { Applications as component };
