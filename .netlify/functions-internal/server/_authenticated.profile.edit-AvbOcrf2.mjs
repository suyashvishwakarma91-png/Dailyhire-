import { i as __toESM } from "./_runtime.mjs";
import { n as require_react } from "./_libs/@radix-ui/react-compose-refs+[...].mjs";
import { b as useNavigate } from "./_libs/@tanstack/react-router+[...].mjs";
import { i as require_jsx_runtime } from "./_libs/@radix-ui/react-label+[...].mjs";
import { t as supabase } from "./_ssr/client-CvIAyQwI.mjs";
import { n as Screen } from "./_ssr/Shell-BwXCXejY.mjs";
import { i as TRADES, t as EXPERIENCE_BANDS } from "./_ssr/dailyhire-FzGKnkRY.mjs";
import { t as Button } from "./_ssr/button-Bq5vK6RO.mjs";
import { n as signedAvatarUrl, t as initialsOf } from "./_ssr/avatar-BQ8IKg4V.mjs";
import { n as Label, t as Input } from "./_ssr/label-B7oQAA24.mjs";
import { t as Textarea } from "./_ssr/textarea-kko37XEX.mjs";
import { n as toast } from "./_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_authenticated.profile.edit-AvbOcrf2.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var DAYS = [
	{
		key: "mon",
		label: "M"
	},
	{
		key: "tue",
		label: "T"
	},
	{
		key: "wed",
		label: "W"
	},
	{
		key: "thu",
		label: "T"
	},
	{
		key: "fri",
		label: "F"
	},
	{
		key: "sat",
		label: "S"
	},
	{
		key: "sun",
		label: "S"
	}
];
function EditProfile() {
	const nav = useNavigate();
	const fileRef = (0, import_react.useRef)(null);
	const [ready, setReady] = (0, import_react.useState)(false);
	const [uid, setUid] = (0, import_react.useState)(null);
	const [role, setRole] = (0, import_react.useState)("employer");
	const [fullName, setFullName] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [houseNo, setHouseNo] = (0, import_react.useState)("");
	const [address, setAddress] = (0, import_react.useState)("");
	const [landmark, setLandmark] = (0, import_react.useState)("");
	const [avatarPath, setAvatarPath] = (0, import_react.useState)(null);
	const [avatarSrc, setAvatarSrc] = (0, import_react.useState)(null);
	const [uploading, setUploading] = (0, import_react.useState)(false);
	const [trades, setTrades] = (0, import_react.useState)([]);
	const [experience, setExperience] = (0, import_react.useState)("1-3");
	const [bio, setBio] = (0, import_react.useState)("");
	const [radius, setRadius] = (0, import_react.useState)(5);
	const [upi, setUpi] = (0, import_react.useState)("");
	const [active, setActive] = (0, import_react.useState)(true);
	const [start, setStart] = (0, import_react.useState)("09:00");
	const [end, setEnd] = (0, import_react.useState)("18:00");
	const [days, setDays] = (0, import_react.useState)([
		"mon",
		"tue",
		"wed",
		"thu",
		"fri",
		"sat"
	]);
	const [saving, setSaving] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		(async () => {
			const { data: { user } } = await supabase.auth.getUser();
			if (!user) {
				nav({ to: "/auth" });
				return;
			}
			setUid(user.id);
			const { data: p } = await supabase.from("profiles").select("full_name, phone, email, address, house_no, landmark, avatar_url, active_role").eq("id", user.id).maybeSingle();
			if (p) {
				setFullName(p.full_name ?? "");
				setPhone(p.phone ?? "");
				setEmail(p.email ?? user.email ?? "");
				setAddress(p.address ?? "");
				setHouseNo(p.house_no ?? "");
				setLandmark(p.landmark ?? "");
				setAvatarPath(p.avatar_url ?? null);
				setRole(p.active_role ?? "employer");
				setAvatarSrc(await signedAvatarUrl(p.avatar_url));
			}
			if (p?.active_role === "worker") {
				const { data: w } = await supabase.from("worker_profiles").select("trades, experience_band, bio, radius_km, upi_id, active, working_hours_start, working_hours_end, working_days").eq("user_id", user.id).maybeSingle();
				if (w) {
					setTrades(w.trades ?? []);
					setExperience(w.experience_band ?? "1-3");
					setBio(w.bio ?? "");
					setRadius(w.radius_km ?? 5);
					setUpi(w.upi_id ?? "");
					setActive(w.active);
					setStart(w.working_hours_start ?? "09:00");
					setEnd(w.working_hours_end ?? "18:00");
					if (w.working_days?.length) setDays(w.working_days);
				}
			}
			setReady(true);
		})();
	}, [nav]);
	const pickPhoto = async (file) => {
		if (!uid) return;
		if (file.size > 5242880) return toast.error("Please choose an image under 5 MB");
		setUploading(true);
		const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
		const path = `${uid}/avatar-${Date.now()}.${ext}`;
		const { error } = await supabase.storage.from("avatars").upload(path, file, { upsert: true });
		if (error) {
			setUploading(false);
			return toast.error(error.message);
		}
		const { error: upErr } = await supabase.from("profiles").update({ avatar_url: path }).eq("id", uid);
		setUploading(false);
		if (upErr) return toast.error(upErr.message);
		setAvatarPath(path);
		setAvatarSrc(await signedAvatarUrl(path));
		toast.success("Photo updated");
	};
	const save = async () => {
		if (!uid) return;
		if (fullName.trim().length < 2) return toast.error("Please enter your full name");
		if (phone.trim().length < 8) return toast.error("Please enter a valid mobile number");
		setSaving(true);
		const { error } = await supabase.from("profiles").update({
			full_name: fullName.trim(),
			phone: phone.trim(),
			email: email.trim() || null,
			address: address.trim() || null,
			house_no: houseNo.trim() || null,
			landmark: landmark.trim() || null,
			avatar_url: avatarPath
		}).eq("id", uid);
		if (error) {
			setSaving(false);
			return toast.error(error.message);
		}
		if (role === "worker") {
			if (trades.length === 0) {
				setSaving(false);
				return toast.error("Pick at least one profession");
			}
			const { error: wErr } = await supabase.from("worker_profiles").upsert({
				user_id: uid,
				trades,
				experience_band: experience,
				bio: bio.trim() || null,
				radius_km: radius,
				upi_id: upi.trim() || null,
				active,
				working_hours_start: start,
				working_hours_end: end,
				working_days: days
			});
			if (wErr) {
				setSaving(false);
				return toast.error(wErr.message);
			}
		}
		setSaving(false);
		toast.success("Profile updated");
		nav({ to: "/profile" });
	};
	if (!ready) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, {
		title: "Edit profile",
		back: () => nav({ to: "/profile" }),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "space-y-3 pt-6",
			children: [
				0,
				1,
				2
			].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-20 animate-pulse rounded-2xl bg-muted" }, i))
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, {
		title: "Edit profile",
		back: () => nav({ to: "/profile" }),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-6 pt-4 pb-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col items-center gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "relative",
							children: avatarSrc ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: avatarSrc,
								alt: "Your profile photo",
								className: "h-24 w-24 rounded-full object-cover"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex h-24 w-24 items-center justify-center rounded-full bg-primary-soft text-3xl font-bold text-primary",
								children: initialsOf(fullName)
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							ref: fileRef,
							type: "file",
							accept: "image/*",
							className: "hidden",
							onChange: (e) => {
								const f = e.target.files?.[0];
								if (f) pickPhoto(f);
								e.target.value = "";
							}
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							size: "sm",
							onClick: () => fileRef.current?.click(),
							disabled: uploading,
							children: uploading ? "Uploading…" : avatarSrc ? "Change photo" : "Upload photo"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm font-semibold",
							children: "Basic details"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Full name" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: fullName,
								maxLength: 80,
								onChange: (e) => setFullName(e.target.value),
								placeholder: "Your name"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Mobile number" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								inputMode: "tel",
								value: phone,
								maxLength: 15,
								onChange: (e) => setPhone(e.target.value),
								placeholder: "+91 98765 43210"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Email" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								type: "email",
								value: email,
								maxLength: 120,
								onChange: (e) => setEmail(e.target.value),
								placeholder: "you@example.com"
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm font-semibold",
							children: role === "employer" ? "Work address" : "Your address"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "House / flat no." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: houseNo,
								maxLength: 60,
								onChange: (e) => setHouseNo(e.target.value),
								placeholder: "A-201"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Address" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
								rows: 2,
								value: address,
								maxLength: 200,
								onChange: (e) => setAddress(e.target.value),
								placeholder: "Street, area, city"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Landmark" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: landmark,
								maxLength: 80,
								onChange: (e) => setLandmark(e.target.value),
								placeholder: "Near metro station"
							})]
						})
					]
				}),
				role === "worker" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "space-y-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm font-semibold",
							children: "Professional details"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Profession & skills" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-3 gap-2",
								children: TRADES.map((t) => {
									const on = trades.includes(t.key);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setTrades((p) => on ? p.filter((x) => x !== t.key) : [...p, t.key]),
										className: `flex flex-col items-center gap-1 rounded-2xl border-2 p-3 text-xs font-medium transition ${on ? "border-primary bg-primary-soft" : "border-border bg-card"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-2xl",
											children: t.icon
										}), t.label]
									}, t.key);
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Experience" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-5 gap-2",
								children: EXPERIENCE_BANDS.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setExperience(b),
									className: `h-11 rounded-full border text-xs font-medium ${experience === b ? "border-primary bg-primary-soft text-primary" : "border-border"}`,
									children: b
								}, b))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "About you (optional)" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									rows: 3,
									value: bio,
									maxLength: 200,
									onChange: (e) => setBio(e.target.value),
									placeholder: "Tell employers about your work…"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-right text-[11px] text-muted-foreground",
									children: [bio.length, "/200"]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3 rounded-2xl bg-card p-4 shadow-card",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-semibold",
										children: "Available for work"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: "Turn off to pause job alerts"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										role: "switch",
										"aria-checked": active,
										"aria-label": "Available for work",
										onClick: () => setActive((v) => !v),
										className: `h-7 w-12 rounded-full transition ${active ? "bg-primary" : "bg-muted"}`,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `block h-6 w-6 translate-x-0.5 rounded-full bg-card transition ${active ? "translate-x-[22px]" : ""}` })
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "From" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											type: "time",
											value: start,
											onChange: (e) => setStart(e.target.value)
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "To" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											type: "time",
											value: end,
											onChange: (e) => setEnd(e.target.value)
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Working days" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex gap-1.5",
										children: DAYS.map((d) => {
											const on = days.includes(d.key);
											return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"aria-label": d.key,
												onClick: () => setDays((p) => on ? p.filter((x) => x !== d.key) : [...p, d.key]),
												className: `h-9 flex-1 rounded-full border text-xs font-medium ${on ? "border-primary bg-primary-soft text-primary" : "border-border"}`,
												children: d.label
											}, d.key);
										})
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, { children: [
								"Working radius: ",
								radius,
								" km"
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "range",
								min: 1,
								max: 25,
								value: radius,
								onChange: (e) => setRadius(+e.target.value),
								className: "w-full accent-[var(--color-primary)]"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "UPI ID" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: upi,
								maxLength: 60,
								onChange: (e) => setUpi(e.target.value),
								placeholder: "yourname@upi"
							})]
						})
					]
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
export { EditProfile as component };
