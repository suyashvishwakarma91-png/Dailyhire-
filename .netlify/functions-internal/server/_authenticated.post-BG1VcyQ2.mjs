import { i as __toESM } from "./_runtime.mjs";
import { n as require_react } from "./_libs/@radix-ui/react-compose-refs+[...].mjs";
import { b as useNavigate } from "./_libs/@tanstack/react-router+[...].mjs";
import { i as require_jsx_runtime } from "./_libs/@radix-ui/react-label+[...].mjs";
import { t as supabase } from "./_ssr/client-CvIAyQwI.mjs";
import { n as Screen } from "./_ssr/Shell-BwXCXejY.mjs";
import { i as TRADES, n as PAYMENT_TYPES } from "./_ssr/dailyhire-FzGKnkRY.mjs";
import { t as Button } from "./_ssr/button-Bq5vK6RO.mjs";
import { n as Label, t as Input } from "./_ssr/label-B7oQAA24.mjs";
import { t as Textarea } from "./_ssr/textarea-kko37XEX.mjs";
import { n as toast } from "./_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_authenticated.post-BG1VcyQ2.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Post() {
	const nav = useNavigate();
	const [trade, setTrade] = (0, import_react.useState)(null);
	const [title, setTitle] = (0, import_react.useState)("");
	const [description, setDescription] = (0, import_react.useState)("");
	const [budget, setBudget] = (0, import_react.useState)("");
	const [address, setAddress] = (0, import_react.useState)("");
	const [paymentType, setPaymentType] = (0, import_react.useState)("fixed");
	const [loading, setLoading] = (0, import_react.useState)(false);
	const submit = async () => {
		if (!trade) return toast.error("Pick a trade");
		if (title.trim().length < 3) return toast.error("Give your job a short title");
		setLoading(true);
		const { data: { user } } = await supabase.auth.getUser();
		if (!user) {
			nav({ to: "/auth" });
			return;
		}
		const { data, error } = await supabase.from("jobs").insert({
			employer_id: user.id,
			trade,
			title: title.trim(),
			description: description.trim() || " ",
			budget: budget ? Number(budget) : null,
			location_text: address.trim() || null,
			payment_type: paymentType,
			status: "open"
		}).select("id").single();
		setLoading(false);
		if (error) return toast.error(error.message);
		toast.success("Job posted!");
		nav({
			to: "/jobs/$id",
			params: { id: data.id }
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, {
		title: "Post a Job",
		back: () => nav({ to: "/home" }),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-5 pt-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Trade" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-2 grid grid-cols-3 gap-2",
					children: TRADES.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setTrade(t.key),
						className: `flex flex-col items-center gap-1 rounded-2xl border-2 p-3 text-xs font-medium transition ${trade === t.key ? "border-primary bg-primary-soft" : "border-border bg-card"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-2xl",
							children: t.icon
						}), t.label]
					}, t.key))
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Job title" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						value: title,
						onChange: (e) => setTitle(e.target.value),
						placeholder: "e.g., Fix bathroom leak"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Description" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
						value: description,
						onChange: (e) => setDescription(e.target.value),
						rows: 4,
						placeholder: "Describe the work in detail"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Budget (₹)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						inputMode: "numeric",
						value: budget,
						onChange: (e) => setBudget(e.target.value.replace(/\D/g, "")),
						placeholder: "500"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Payment Type" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-1 flex gap-1",
						children: PAYMENT_TYPES.map((pt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setPaymentType(pt.key),
							className: `flex-1 rounded-full border py-2 text-[11px] font-medium ${paymentType === pt.key ? "border-primary bg-primary-soft text-primary" : "border-border"}`,
							children: pt.label
						}, pt.key))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Address" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						value: address,
						onChange: (e) => setAddress(e.target.value),
						placeholder: "Where should they come?"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "lg",
					className: "w-full",
					onClick: submit,
					disabled: loading,
					children: loading ? "Posting…" : "Post Job"
				})
			]
		})
	});
}
//#endregion
export { Post as component };
