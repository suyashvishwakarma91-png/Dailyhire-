import { i as __toESM } from "./_runtime.mjs";
import { n as require_react } from "./_libs/@radix-ui/react-compose-refs+[...].mjs";
import { i as require_jsx_runtime } from "./_libs/@radix-ui/react-label+[...].mjs";
import { t as supabase } from "./_ssr/client-CvIAyQwI.mjs";
import { n as Screen, t as EmptyState } from "./_ssr/Shell-BwXCXejY.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_authenticated.notifications-CHI6H9BQ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Notifications() {
	const [role, setRole] = (0, import_react.useState)("employer");
	const [rows, setRows] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	(0, import_react.useEffect)(() => {
		(async () => {
			const { data: { user } } = await supabase.auth.getUser();
			if (!user) return;
			const { data: p } = await supabase.from("profiles").select("active_role").eq("id", user.id).maybeSingle();
			setRole(p?.active_role ?? "employer");
			const { data } = await supabase.from("notifications").select("id, title, body, created_at, read").eq("user_id", user.id).order("created_at", { ascending: false }).limit(50);
			setRows(data ?? []);
			setLoading(false);
		})();
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, {
		role,
		showNav: true,
		title: "Notifications",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "pt-4",
			children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-3",
				children: [
					0,
					1,
					2
				].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-16 animate-pulse rounded-2xl bg-muted" }, i))
			}) : rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
				icon: "🔔",
				title: "You're all caught up",
				subtitle: "Job updates and messages will appear here."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "space-y-2",
				children: rows.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: `rounded-2xl border p-4 ${n.read ? "border-border bg-card" : "border-primary/30 bg-primary-soft"}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-semibold",
							children: n.title
						}),
						n.body && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-muted-foreground",
							children: n.body
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-[10px] text-muted-foreground",
							children: new Date(n.created_at).toLocaleString()
						})
					]
				}, n.id))
			})
		})
	});
}
//#endregion
export { Notifications as component };
