import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { b as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as require_jsx_runtime } from "../_libs/@radix-ui/react-label+[...].mjs";
import { t as supabase } from "./client-CvIAyQwI.mjs";
import { t as Button } from "./button-Bq5vK6RO.mjs";
import { n as Label, t as Input } from "./label-B7oQAA24.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/auth.location-DdgO6Qp5.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Page() {
	const nav = useNavigate();
	const [address, setAddress] = (0, import_react.useState)("");
	const [houseNo, setHouseNo] = (0, import_react.useState)("");
	const [landmark, setLandmark] = (0, import_react.useState)("");
	const [label, setLabel] = (0, import_react.useState)("home");
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [locating, setLocating] = (0, import_react.useState)(false);
	const useGps = () => {
		setLocating(true);
		if (!navigator.geolocation) {
			toast.error("Geolocation not supported");
			setLocating(false);
			return;
		}
		navigator.geolocation.getCurrentPosition((pos) => {
			setAddress(`Lat ${pos.coords.latitude.toFixed(4)}, Lng ${pos.coords.longitude.toFixed(4)}`);
			setLocating(false);
			toast.success("Location captured");
		}, () => {
			toast.error("Couldn't get your location. Enter manually.");
			setLocating(false);
		}, { timeout: 8e3 });
	};
	const save = async () => {
		if (!address.trim()) return toast.error("Enter or capture an address");
		setLoading(true);
		const { data: { user } } = await supabase.auth.getUser();
		if (!user) {
			nav({ to: "/auth" });
			return;
		}
		const { error } = await supabase.from("profiles").update({
			address: address.trim(),
			house_no: houseNo || null,
			landmark: landmark || null,
			address_label: label,
			onboarding_complete: true
		}).eq("id", user.id);
		setLoading(false);
		if (error) return toast.error(error.message);
		nav({ to: "/home" });
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-dvh flex-col px-6 py-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-2xl font-bold tracking-tight",
				children: "Set your location"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted-foreground",
				children: "So we can match you with nearby jobs and workers."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 rounded-2xl bg-muted p-4 text-center text-sm text-muted-foreground",
				children: "📍 Map preview"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						size: "lg",
						className: "w-full",
						onClick: useGps,
						disabled: locating,
						children: locating ? "Getting location…" : "Use current location"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Address" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: address,
							onChange: (e) => setAddress(e.target.value),
							placeholder: "Search address"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "House / Flat No." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: houseNo,
								onChange: (e) => setHouseNo(e.target.value),
								placeholder: "A-101"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Landmark" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: landmark,
								onChange: (e) => setLandmark(e.target.value),
								placeholder: "Near…"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex gap-2",
						children: [
							"home",
							"work",
							"other"
						].map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setLabel(l),
							className: `flex-1 rounded-full border py-2 text-sm capitalize ${label === l ? "border-primary bg-primary-soft text-primary" : "border-border"}`,
							children: l
						}, l))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-auto pt-8",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "lg",
					className: "w-full",
					onClick: save,
					disabled: loading,
					children: loading ? "Saving…" : "Save & Continue"
				})
			})
		]
	});
}
//#endregion
export { Page as component };
