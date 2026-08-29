import { i as __toESM } from "./_runtime.mjs";
import { n as require_react } from "./_libs/@radix-ui/react-compose-refs+[...].mjs";
import { b as useNavigate, x as useParams } from "./_libs/@tanstack/react-router+[...].mjs";
import { i as require_jsx_runtime } from "./_libs/@radix-ui/react-label+[...].mjs";
import { t as supabase } from "./_ssr/client-CvIAyQwI.mjs";
import { n as Screen, t as EmptyState } from "./_ssr/Shell-BwXCXejY.mjs";
import { i as TRADES } from "./_ssr/dailyhire-FzGKnkRY.mjs";
import { t as Button } from "./_ssr/button-Bq5vK6RO.mjs";
import { n as Label, t as Input } from "./_ssr/label-B7oQAA24.mjs";
import { t as Textarea } from "./_ssr/textarea-kko37XEX.mjs";
import { n as toast } from "./_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_authenticated.jobs._id.edit-CqDmjx9p.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function EditJob() {
	const { id } = useParams({ from: "/_authenticated/jobs/$id/edit" });
	const nav = useNavigate();
	const [ready, setReady] = (0, import_react.useState)(false);
	const [locked, setLocked] = (0, import_react.useState)(null);
	const [trade, setTrade] = (0, import_react.useState)(null);
	const [title, setTitle] = (0, import_react.useState)("");
	const [description, setDescription] = (0, import_react.useState)("");
	const [budget, setBudget] = (0, import_react.useState)("");
	const [address, setAddress] = (0, import_react.useState)("");
	const [asap, setAsap] = (0, import_react.useState)(true);
	const [saving, setSaving] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		(async () => {
			const { data: { user } } = await supabase.auth.getUser();
			if (!user) {
				nav({ to: "/auth" });
				return;
			}
			const { data: job } = await supabase.from("jobs").select("*").eq("id", id).maybeSingle();
			if (!job) {
				setLocked("This job no longer exists.");
				setReady(true);
				return;
			}
			if (job.employer_id !== user.id) {
				setLocked("Only the employer who posted this job can edit it.");
				setReady(true);
				return;
			}
			if (job.status !== "open") {
				setLocked("This job is already in progress and can no longer be edited.");
				setReady(true);
				return;
			}
			const { count } = await supabase.from("applications").select("id", {
				count: "exact",
				head: true
			}).eq("job_id", id);
			if ((count ?? 0) > 0) {
				setLocked("Workers have already applied, so this job can no longer be edited.");
				setReady(true);
				return;
			}
			setTrade(job.trade);
			setTitle(job.title);
			setDescription(job.description?.trim() ?? "");
			setBudget(job.budget != null ? String(job.budget) : "");
			setAddress(job.location_text ?? "");
			setAsap(job.asap);
			setReady(true);
		})();
	}, [id, nav]);
	const save = async () => {
		if (!trade) return toast.error("Pick a trade");
		if (title.trim().length < 3) return toast.error("Give your job a short title");
		setSaving(true);
		const { count } = await supabase.from("applications").select("id", {
			count: "exact",
			head: true
		}).eq("job_id", id);
		if ((count ?? 0) > 0) {
			setSaving(false);
			setLocked("Workers have already applied, so this job can no longer be edited.");
			return;
		}
		const { error } = await supabase.from("jobs").update({
			trade,
			title: title.trim(),
			description: description.trim() || " ",
			budget: budget ? Number(budget) : null,
			location_text: address.trim() || null,
			asap
		}).eq("id", id);
		setSaving(false);
		if (error) return toast.error(error.message);
		toast.success("Job updated");
		nav({
			to: "/jobs/$id",
			params: { id }
		});
	};
	if (!ready) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, {
		title: "Edit job",
		back: () => nav({
			to: "/jobs/$id",
			params: { id }
		}),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "space-y-3 pt-6",
			children: [0, 1].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-24 animate-pulse rounded-2xl bg-muted" }, i))
		})
	});
	if (locked) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, {
		title: "Edit job",
		back: () => nav({
			to: "/jobs/$id",
			params: { id }
		}),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "pt-10",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
				icon: "🔒",
				title: "Editing not available",
				subtitle: locked,
				action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: () => nav({
						to: "/jobs/$id",
						params: { id }
					}),
					children: "Back to job"
				})
			})
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, {
		title: "Edit job",
		back: () => nav({
			to: "/jobs/$id",
			params: { id }
		}),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-5 pt-2 pb-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Trade" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-2 grid grid-cols-3 gap-2",
					children: TRADES.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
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
					className: "grid grid-cols-2 gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Budget (₹)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							inputMode: "numeric",
							value: budget,
							onChange: (e) => setBudget(e.target.value.replace(/\D/g, "")),
							placeholder: "500"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "When?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-1 flex gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setAsap(true),
								className: `flex-1 rounded-full border py-2 text-[11px] font-medium ${asap ? "border-primary bg-primary-soft text-primary" : "border-border"}`,
								children: "ASAP"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setAsap(false),
								className: `flex-1 rounded-full border py-2 text-[11px] font-medium ${!asap ? "border-primary bg-primary-soft text-primary" : "border-border"}`,
								children: "Flexible"
							})]
						})]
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
					onClick: save,
					disabled: saving,
					children: saving ? "Saving…" : "Save changes"
				})
			]
		})
	});
}
//#endregion
export { EditJob as component };
