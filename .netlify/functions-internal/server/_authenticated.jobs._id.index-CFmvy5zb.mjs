import { i as __toESM } from "./_runtime.mjs";
import { n as require_react } from "./_libs/@radix-ui/react-compose-refs+[...].mjs";
import { b as useNavigate, x as useParams } from "./_libs/@tanstack/react-router+[...].mjs";
import { i as require_jsx_runtime } from "./_libs/@radix-ui/react-label+[...].mjs";
import { t as supabase } from "./_ssr/client-CvIAyQwI.mjs";
import { n as Screen, r as StatusChip, t as EmptyState } from "./_ssr/Shell-BwXCXejY.mjs";
import { a as statusTone, i as TRADES, n as PAYMENT_TYPES, r as STATUS_LABEL } from "./_ssr/dailyhire-FzGKnkRY.mjs";
import { t as Button } from "./_ssr/button-Bq5vK6RO.mjs";
import { t as Textarea } from "./_ssr/textarea-kko37XEX.mjs";
import { n as toast } from "./_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_authenticated.jobs._id.index-CFmvy5zb.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ContactCard({ label, contact }) {
	const addr = [
		contact.house_no,
		contact.address,
		contact.landmark
	].filter(Boolean).join(", ");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-2xl border border-success/40 bg-success/10 p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-xs font-semibold uppercase tracking-wide text-success",
				children: [label, " · contact unlocked"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-base font-semibold",
				children: contact.full_name || "Unnamed user"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
				className: "mt-3 space-y-2 text-sm",
				children: [
					contact.phone && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-muted-foreground",
							children: "Mobile"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							className: "font-semibold text-primary",
							href: `tel:${contact.phone}`,
							children: contact.phone
						}) })]
					}),
					contact.email && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-muted-foreground",
							children: "Email"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "truncate font-medium",
							children: contact.email
						})]
					}),
					addr && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "shrink-0 text-muted-foreground",
							children: "Address"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "text-right font-medium",
							children: addr
						})]
					})
				]
			}),
			contact.phone && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: `tel:${contact.phone}`,
				className: "mt-3 block",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					size: "lg",
					className: "w-full",
					children: ["Call ", contact.full_name?.split(" ")[0] || "now"]
				})
			})
		]
	});
}
function JobDetail() {
	const { id } = useParams({ from: "/_authenticated/jobs/$id/" });
	const nav = useNavigate();
	const [job, setJob] = (0, import_react.useState)(null);
	const [notFound, setNotFound] = (0, import_react.useState)(false);
	const [uid, setUid] = (0, import_react.useState)(null);
	const [apps, setApps] = (0, import_react.useState)([]);
	const [names, setNames] = (0, import_react.useState)({});
	const [myApp, setMyApp] = (0, import_react.useState)(null);
	const [contact, setContact] = (0, import_react.useState)(null);
	const [message, setMessage] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const load = (0, import_react.useCallback)(async () => {
		const { data: { user } } = await supabase.auth.getUser();
		if (!user) return;
		setUid(user.id);
		const { data: j } = await supabase.from("jobs").select("*").eq("id", id).maybeSingle();
		if (!j) {
			setNotFound(true);
			return;
		}
		const jobRow = j;
		setJob(jobRow);
		if (user.id === jobRow.employer_id) {
			const { data: a } = await supabase.from("applications").select("id, worker_id, status, message, quoted_price, created_at").eq("job_id", id).order("created_at");
			const rows = a ?? [];
			setApps(rows);
			const ids = rows.map((r) => r.worker_id);
			if (ids.length) {
				const { data: pp } = await supabase.rpc("get_public_profiles", { _ids: ids });
				setNames(Object.fromEntries((pp ?? []).map((p) => [p.id, p.full_name ?? "Worker"])));
			}
		} else {
			const { data: mine } = await supabase.from("applications").select("id, worker_id, status, message, quoted_price, created_at").eq("job_id", id).eq("worker_id", user.id).maybeSingle();
			setMyApp(mine ?? null);
		}
		const { data: c } = await supabase.rpc("get_job_contact", { _job_id: id });
		setContact(c?.[0] ?? null);
	}, [id]);
	(0, import_react.useEffect)(() => {
		load();
	}, [load]);
	const apply = async () => {
		setBusy(true);
		const { error } = await supabase.rpc("apply_to_job", {
			_job_id: id,
			_message: message.trim() || "I'd like to take this job.",
			_quoted_price: void 0
		});
		setBusy(false);
		if (error) return toast.error(error.message);
		toast.success("Application sent! The employer has been notified.");
		setMessage("");
		load();
	};
	const decide = async (appId, accept) => {
		setBusy(true);
		const { error } = await supabase.rpc(accept ? "accept_application" : "reject_application", { _app_id: appId });
		setBusy(false);
		if (error) return toast.error(error.message);
		toast.success(accept ? "Worker hired — contact details unlocked." : "Application rejected.");
		load();
	};
	const advanceStatus = async (next) => {
		if (!job) return;
		setBusy(true);
		const { error } = await supabase.from("jobs").update({ status: next }).eq("id", job.id);
		setBusy(false);
		if (error) return toast.error(error.message);
		load();
	};
	const payAndComplete = async () => {
		if (!job || !job.assigned_worker_id) return;
		setBusy(true);
		await supabase.from("payments").insert({
			job_id: job.id,
			payer_id: job.employer_id,
			payee_id: job.assigned_worker_id,
			amount: job.budget ?? 0,
			method: "upi_mock",
			status: "succeeded"
		});
		await supabase.from("jobs").update({ status: "completed" }).eq("id", job.id);
		setBusy(false);
		toast.success("Payment sent!");
		load();
	};
	if (notFound) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, {
		title: "Job",
		back: () => nav({ to: "/home" }),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "pt-10",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
				icon: "🔍",
				title: "Job not found",
				subtitle: "It may have been removed."
			})
		})
	});
	if (!job) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, {
		title: "Job",
		back: () => nav({ to: "/home" }),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "space-y-3 pt-6",
			children: [0, 1].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-28 animate-pulse rounded-2xl bg-muted" }, i))
		})
	});
	const isEmployer = uid === job.employer_id;
	const isAssignedWorker = uid === job.assigned_worker_id;
	const tradeMeta = TRADES.find((t) => t.key === job.trade);
	const pending = apps.filter((a) => a.status === "pending");
	const decided = apps.filter((a) => a.status !== "pending");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, {
		title: "Job details",
		back: () => history.back(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-5 pt-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl bg-card p-5 shadow-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground",
								children: [
									tradeMeta?.icon,
									" ",
									tradeMeta?.label ?? job.trade,
									" ·",
									" ",
									PAYMENT_TYPES.find((p) => p.key === job.payment_type)?.label ?? job.payment_type
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-1 text-lg font-bold tracking-tight",
								children: job.title
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, {
								status: STATUS_LABEL[job.status] ?? job.status,
								tone: statusTone(job.status)
							})]
						}),
						job.description && job.description.trim() && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm text-muted-foreground",
							children: job.description
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex items-center justify-between border-t border-border pt-3 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted-foreground",
								children: job.location_text || "Location TBD"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-primary",
								children: job.budget != null ? `₹${job.budget}` : "Open"
							})]
						})
					]
				}),
				isEmployer && job.status === "open" && apps.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					size: "lg",
					className: "w-full",
					onClick: () => nav({
						to: "/jobs/$id/edit",
						params: { id: job.id }
					}),
					children: "Edit job"
				}),
				isEmployer && job.status === "open" && apps.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "rounded-2xl border border-dashed border-border p-3 text-center text-xs text-muted-foreground",
					children: "✏️ Editing is locked — workers have already applied to this job."
				}),
				contact && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactCard, {
					label: isEmployer ? "Assigned worker" : "Employer",
					contact
				}),
				!contact && (isEmployer ? job.status === "open" : !isAssignedWorker) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "rounded-2xl border border-dashed border-border p-3 text-center text-xs text-muted-foreground",
					children: "🔒 Contact details stay private until an application is accepted."
				}),
				!isEmployer && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3",
					children: [
						job.status === "open" && !myApp && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 rounded-2xl bg-card p-4 shadow-card",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-semibold",
									children: "Apply for this job"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									rows: 3,
									value: message,
									onChange: (e) => setMessage(e.target.value),
									placeholder: "Add a short message for the employer (optional)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "lg",
									className: "w-full",
									onClick: apply,
									disabled: busy,
									children: busy ? "Sending…" : "Apply"
								})
							]
						}),
						myApp && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-border bg-card p-4 text-sm",
							children: [
								"Your application:",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold capitalize",
									children: myApp.status === "accepted" ? "Accepted 🎉" : myApp.status
								}),
								myApp.status === "pending" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xs text-muted-foreground",
									children: "Waiting for the employer to review."
								})
							]
						}),
						isAssignedWorker && job.status === "assigned" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "lg",
							className: "w-full",
							disabled: busy,
							onClick: () => advanceStatus("in_progress"),
							children: "Start work"
						}),
						isAssignedWorker && job.status === "in_progress" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "lg",
							className: "w-full",
							disabled: busy,
							onClick: () => advanceStatus("awaiting_verification"),
							children: "Mark as done"
						})
					]
				}),
				isEmployer && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-3 rounded-2xl border border-dashed border-border p-3 text-center text-xs text-muted-foreground",
						children: "You posted this job, so you can't apply to it. Applicants show up below."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
						className: "mb-2 text-sm font-semibold",
						children: [
							"Applicants (",
							apps.length,
							")"
						]
					}),
					apps.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
						icon: "⏳",
						title: "No applications yet",
						subtitle: "You'll be notified when workers apply."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-3",
						children: pending.concat(decided).map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "rounded-2xl bg-card p-4 shadow-card",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm font-semibold",
											children: names[a.worker_id] ?? "Worker"
										}),
										a.message && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-xs text-muted-foreground",
											children: a.message
										}),
										a.quoted_price != null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-1 text-xs font-semibold text-primary",
											children: ["Quote ₹", a.quoted_price]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, {
									status: a.status,
									tone: a.status === "accepted" ? "success" : a.status === "rejected" ? "destructive" : "warning"
								})]
							}), a.status === "pending" && job.status === "open" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 flex gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									className: "flex-1",
									onClick: () => decide(a.id, true),
									disabled: busy,
									children: "Accept"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "outline",
									className: "flex-1",
									onClick: () => decide(a.id, false),
									disabled: busy,
									children: "Reject"
								})]
							})]
						}, a.id))
					})
				] }),
				isEmployer && job.status === "awaiting_verification" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3 rounded-2xl border border-warning/40 bg-warning/10 p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-semibold text-warning-foreground",
						children: "Worker marked this job done. Verify and pay."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "lg",
						className: "w-full",
						onClick: payAndComplete,
						disabled: busy,
						children: ["Pay via UPI · ₹", job.budget ?? 0]
					})]
				}),
				job.status === "completed" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "rounded-2xl border border-success/40 bg-success/10 p-4 text-sm text-success",
					children: "✓ Job completed. Payment sent via UPI."
				})
			]
		})
	});
}
//#endregion
export { JobDetail as component };
