import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { b as useNavigate, h as Outlet, m as useMatches } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as require_jsx_runtime } from "../_libs/@radix-ui/react-label+[...].mjs";
import { t as supabase } from "./client-CvIAyQwI.mjs";
import { t as Button } from "./button-Bq5vK6RO.mjs";
import { n as Label, t as Input } from "./label-B7oQAA24.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/auth-Cty9sVAr.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AuthPage() {
	const matches = useMatches();
	const nav = useNavigate();
	const [screen, setScreen] = (0, import_react.useState)("choose");
	const [role, setRole] = (0, import_react.useState)(null);
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [loading, setLoading] = (0, import_react.useState)(false);
	if (matches[matches.length - 1]?.routeId !== "/auth") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {});
	const login = async () => {
		if (!email || password.length < 6) {
			toast.error("Enter a valid email and a 6+ character password.");
			return;
		}
		setLoading(true);
		try {
			const { data, error } = await supabase.auth.signInWithPassword({
				email,
				password
			});
			if (error) throw error;
			const { data: profile } = await supabase.from("profiles").select("active_role, onboarding_complete").eq("id", data.user.id).maybeSingle();
			toast.success("Welcome back!");
			if (!profile?.onboarding_complete) nav({ to: profile?.active_role === "worker" ? "/worker/onboarding" : "/auth/complete-profile" });
			else nav({ to: "/home" });
		} catch (e) {
			toast.error(e instanceof Error ? e.message : "Something went wrong");
		} finally {
			setLoading(false);
		}
	};
	const register = async () => {
		if (!role) return;
		if (!email || password.length < 6) {
			toast.error("Enter a valid email and a 6+ character password.");
			return;
		}
		setLoading(true);
		try {
			const { data, error } = await supabase.auth.signUp({
				email,
				password,
				options: {
					emailRedirectTo: `${window.location.origin}/auth/callback`,
					data: { role }
				}
			});
			if (error) throw error;
			const uid = data.user?.id;
			if (uid) {
				await supabase.from("user_roles").insert({
					user_id: uid,
					role
				}).select().maybeSingle();
				await supabase.from("profiles").update({ active_role: role }).eq("id", uid);
			}
			toast.success("Account created!");
			nav({ to: "/auth/complete-profile" });
		} catch (e) {
			toast.error(e instanceof Error ? e.message : "Something went wrong");
		} finally {
			setLoading(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-dvh flex-col justify-center px-6 py-10",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto w-full max-w-sm",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-8 flex flex-col items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground text-xl font-bold",
							children: "DH"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-2xl font-bold tracking-tight",
							children: "Welcome to DailyHire"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: "Skilled help, right on time"
						})
					]
				}),
				screen === "choose" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "lg",
						className: "w-full",
						onClick: () => setScreen("login"),
						children: "Login"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						size: "lg",
						className: "w-full",
						onClick: () => setScreen("register"),
						children: "Register"
					})]
				}),
				screen === "login" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmailPassword, {
							email,
							password,
							setEmail,
							setPassword,
							autoComplete: "current-password",
							onEnter: login
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "lg",
							className: "w-full",
							onClick: login,
							disabled: loading,
							children: loading ? "Please wait…" : "Login"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-center text-sm text-muted-foreground",
							children: [
								"Don't have an account?",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => setScreen("register"),
									className: "text-primary font-medium",
									children: "Register"
								})
							]
						})
					]
				}),
				screen === "register" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Choose your role" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: "This is permanent — one role per account."
								}),
								[{
									key: "worker",
									icon: "👷",
									title: "I am a Worker",
									sub: "Find jobs near me"
								}, {
									key: "employer",
									icon: "🧰",
									title: "I am an Employer",
									sub: "Hire skilled workers"
								}].map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => setRole(c.key),
									className: `flex w-full items-center gap-3 rounded-2xl border-2 p-4 text-left transition ${role === c.key ? "border-primary bg-primary-soft" : "border-border bg-card"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-3xl",
										children: c.icon
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block font-semibold",
										children: c.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-xs text-muted-foreground",
										children: c.sub
									})] })]
								}, c.key))
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmailPassword, {
							email,
							password,
							setEmail,
							setPassword,
							autoComplete: "new-password",
							onEnter: register
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "lg",
							className: "w-full",
							onClick: register,
							disabled: loading || !role,
							children: loading ? "Please wait…" : "Create account"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-center text-sm text-muted-foreground",
							children: [
								"Already have an account?",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => setScreen("login"),
									className: "text-primary font-medium",
									children: "Login"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-center text-xs text-muted-foreground",
							children: "By continuing, you agree to our Terms & Privacy Policy."
						})
					]
				})
			]
		})
	});
}
function EmailPassword({ email, password, setEmail, setPassword, autoComplete, onEnter }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-1.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
			htmlFor: "email",
			children: "Email"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
			id: "email",
			type: "email",
			autoComplete: "email",
			placeholder: "you@example.com",
			value: email,
			onChange: (e) => setEmail(e.target.value)
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-1.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
			htmlFor: "password",
			children: "Password"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
			id: "password",
			type: "password",
			autoComplete,
			placeholder: "At least 6 characters",
			value: password,
			onChange: (e) => setPassword(e.target.value),
			onKeyDown: (e) => e.key === "Enter" && onEnter()
		})]
	})] });
}
//#endregion
export { AuthPage as component };
