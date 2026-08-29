import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { b as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as require_jsx_runtime } from "../_libs/@radix-ui/react-label+[...].mjs";
import { t as Button } from "./button-Bq5vK6RO.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/onboarding-DplPHssJ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SLIDES = [
	{
		icon: "📝",
		title: "Post your job in seconds",
		body: "Tell us what you need done and where. Nearby workers see it instantly."
	},
	{
		icon: "🔨",
		title: "Skilled workers respond",
		body: "Verified electricians, plumbers, carpenters and more, all rated by real employers."
	},
	{
		icon: "🤝",
		title: "Get it done, pay via UPI",
		body: "Verify the work, pay through UPI, and rate each other. Simple and secure."
	}
];
function Onboarding() {
	const [i, setI] = (0, import_react.useState)(0);
	const nav = useNavigate();
	const last = i === SLIDES.length - 1;
	const done = () => {
		localStorage.setItem("dh_seen_onboarding", "1");
		nav({ to: "/auth" });
	};
	const s = SLIDES[i];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-dvh flex-col bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between px-5 pt-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-sm font-semibold tracking-tight",
					children: "DailyHire"
				}), !last && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: done,
					className: "text-sm font-medium text-muted-foreground",
					children: "Skip"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-1 flex-col items-center justify-center px-8 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mb-8 flex h-40 w-40 items-center justify-center rounded-[2rem] bg-primary-soft text-6xl",
						children: s.icon
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-2xl font-bold tracking-tight",
						children: s.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-sm text-sm text-muted-foreground",
						children: s.body
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-6 px-6 pb-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex justify-center gap-2",
					children: SLIDES.map((_, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `h-2 rounded-full transition-all ${idx === i ? "w-6 bg-primary" : "w-2 bg-muted"}` }, idx))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-3",
					children: [i > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						size: "lg",
						className: "flex-1",
						onClick: () => setI(i - 1),
						children: "Back"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "lg",
						className: "flex-1",
						onClick: () => last ? done() : setI(i + 1),
						children: last ? "Get Started" : "Next"
					})]
				})]
			})
		]
	});
}
//#endregion
export { Onboarding as component };
