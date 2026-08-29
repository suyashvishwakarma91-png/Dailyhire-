import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { i as require_jsx_runtime } from "../_libs/@radix-ui/react-label+[...].mjs";
import { t as supabase } from "./client-CvIAyQwI.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DD7EB924.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Splash() {
	(0, import_react.useEffect)(() => {
		(async () => {
			const { data: { user } } = await supabase.auth.getUser();
			if (!user) {
				const seen = localStorage.getItem("dh_seen_onboarding");
				window.location.replace(seen ? "/auth" : "/onboarding");
				return;
			}
			const { data: profile } = await supabase.from("profiles").select("onboarding_complete").eq("id", user.id).maybeSingle();
			if (!profile?.onboarding_complete) window.location.replace("/auth/complete-profile");
			else window.location.replace("/home");
		})();
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-dvh flex-col items-center justify-center gap-4 bg-gradient-to-b from-primary-soft to-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex h-20 w-20 items-center justify-center rounded-3xl bg-primary text-primary-foreground text-3xl font-bold shadow-elevated",
				children: "DH"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-2xl font-bold tracking-tight",
					children: "DailyHire"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: "Skilled help, right on time"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-4 h-6 w-6 animate-spin rounded-full border-2 border-primary/30 border-t-primary" })
		]
	});
}
//#endregion
export { Splash as component };
