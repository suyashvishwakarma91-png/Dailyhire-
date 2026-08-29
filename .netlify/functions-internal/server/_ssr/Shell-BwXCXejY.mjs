import { d as useLocation, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as require_jsx_runtime } from "../_libs/@radix-ui/react-label+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { a as House, c as Bell, l as ArrowLeft, o as CirclePlus, r as Search, s as Briefcase, t as User } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Shell-BwXCXejY.js
var import_jsx_runtime = require_jsx_runtime();
function BottomNav({ role }) {
	const loc = useLocation();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
		className: "sticky bottom-0 z-30 border-t border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mx-auto grid max-w-[480px] grid-cols-5",
			children: (role === "employer" ? [
				{
					to: "/home",
					label: "Home",
					icon: House
				},
				{
					to: "/my-jobs",
					label: "My Jobs",
					icon: Briefcase
				},
				{
					to: "/post",
					label: "Post",
					icon: CirclePlus,
					primary: true
				},
				{
					to: "/notifications",
					label: "Alerts",
					icon: Bell
				},
				{
					to: "/profile",
					label: "Profile",
					icon: User
				}
			] : [
				{
					to: "/home",
					label: "Feed",
					icon: Search
				},
				{
					to: "/my-jobs",
					label: "My Jobs",
					icon: Briefcase
				},
				{
					to: "/applications",
					label: "Applied",
					icon: Briefcase,
					primary: true
				},
				{
					to: "/notifications",
					label: "Alerts",
					icon: Bell
				},
				{
					to: "/profile",
					label: "Profile",
					icon: User
				}
			]).map((it) => {
				const active = loc.pathname === it.to || loc.pathname.startsWith(it.to + "/");
				const Icon = it.icon;
				const shouldReplace = !(loc.pathname === "/home" && it.to !== "/home");
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: it.to,
					replace: shouldReplace,
					className: cn("flex h-16 flex-col items-center justify-center gap-1 text-[11px] font-medium", active ? "text-primary" : "text-muted-foreground"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: cn("flex h-10 w-10 items-center justify-center rounded-full transition-colors", it.primary && "bg-primary text-primary-foreground shadow-card", !it.primary && active && "bg-primary-soft"),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: it.label })]
				}) }, it.to);
			})
		})
	});
}
function Screen({ children, title, right, back, showNav, role, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-dvh flex-col bg-background",
		children: [
			(title || back || right) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "sticky top-0 z-20 flex h-14 items-center justify-between border-b border-border bg-background/95 px-4 backdrop-blur",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [back && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: back,
						className: "-ml-2 flex h-9 w-9 items-center justify-center rounded-full text-foreground hover:bg-muted",
						"aria-label": "Back",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-5 w-5" })
					}), title && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-base font-semibold",
						children: title
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: right })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: cn("flex-1 px-4 pb-6", className),
				children
			}),
			showNav && role && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BottomNav, { role })
		]
	});
}
function StatusChip({ status, tone }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium", {
			warning: "bg-warning/20 text-warning-foreground border-warning/40",
			info: "bg-info/15 text-info border-info/30",
			success: "bg-success/15 text-success border-success/30",
			destructive: "bg-destructive/10 text-destructive border-destructive/30",
			muted: "bg-muted text-muted-foreground border-border"
		}[tone]),
		children: status
	});
}
function EmptyState({ icon = "✨", title, subtitle, action }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card/50 px-6 py-12 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-3 text-4xl",
				children: icon
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-semibold text-foreground",
				children: title
			}),
			subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 max-w-xs text-xs text-muted-foreground",
				children: subtitle
			}),
			action && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4",
				children: action
			})
		]
	});
}
//#endregion
export { Screen as n, StatusChip as r, EmptyState as t };
