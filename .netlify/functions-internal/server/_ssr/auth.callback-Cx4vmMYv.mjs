import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { b as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as require_jsx_runtime } from "../_libs/@radix-ui/react-label+[...].mjs";
import { t as supabase } from "./client-CvIAyQwI.mjs";
import { t as Button } from "./button-Bq5vK6RO.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/auth.callback-Cx4vmMYv.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Page() {
	const nav = useNavigate();
	const [error, setError] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		let cancelled = false;
		const finish = async () => {
			const { data } = await supabase.auth.getUser();
			const user = data.user;
			if (!user) {
				if (!cancelled) setError("We could not confirm this link. It may have expired.");
				return;
			}
			const { data: profile } = await supabase.from("profiles").select("active_role, onboarding_complete").eq("id", user.id).maybeSingle();
			if (cancelled) return;
			toast.success("Email verified!");
			if (!profile?.onboarding_complete) nav({ to: profile?.active_role === "worker" ? "/worker/onboarding" : "/auth/complete-profile" });
			else nav({ to: "/home" });
		};
		const run = async () => {
			const url = new URL(window.location.href);
			const params = url.searchParams;
			const hash = new URLSearchParams(url.hash.replace(/^#/, ""));
			const errDesc = params.get("error_description") ?? hash.get("error_description");
			if (errDesc) {
				setError(errDesc);
				return;
			}
			const code = params.get("code");
			const tokenHash = params.get("token_hash") ?? params.get("token");
			const type = params.get("type") ?? "signup";
			const accessToken = hash.get("access_token");
			const refreshToken = hash.get("refresh_token");
			try {
				if (code) {
					const { error } = await supabase.auth.exchangeCodeForSession(code);
					if (error) throw error;
				} else if (accessToken && refreshToken) {
					const { error } = await supabase.auth.setSession({
						access_token: accessToken,
						refresh_token: refreshToken
					});
					if (error) throw error;
				} else if (tokenHash) {
					const { error } = await supabase.auth.verifyOtp({
						token_hash: tokenHash,
						type
					});
					if (error) throw error;
				}
				await finish();
			} catch (e) {
				if (!cancelled) setError(e instanceof Error ? e.message : "Verification failed.");
			}
		};
		run();
		return () => {
			cancelled = true;
		};
	}, [nav]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-dvh flex-col items-center justify-center gap-4 px-6 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground text-xl font-bold",
			children: "DH"
		}), error ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Verification link didn't work"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground",
				children: error
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				onClick: () => nav({ to: "/auth" }),
				children: "Back to login"
			})
		] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted-foreground",
			children: "Verifying your email…"
		})]
	});
}
//#endregion
export { Page as component };
