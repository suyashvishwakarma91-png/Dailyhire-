import { i as __toESM, n as __exportAll } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as useRouter, _ as createFileRoute, g as lazyRouteComponent, h as Outlet, l as Scripts, p as createRouter, u as HeadContent, v as createRootRouteWithContext, y as Link, z as redirect } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as require_jsx_runtime } from "../_libs/@radix-ui/react-label+[...].mjs";
import { t as supabase } from "./client-CvIAyQwI.mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { t as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-CvGcFsyk.js
var router_CvGcFsyk_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-F3uGCABk.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const message = error instanceof Response ? `Response ${error.status}${error.url ? ` at ${error.url}` : ""}` : error instanceof Error ? error.message : String(error);
	window.__lovableReportRuntimeError?.({
		message,
		stack: error instanceof Error ? error.stack : void 0,
		filename: window.location.pathname
	});
}
var Toaster$1 = ({ ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-6xl font-bold tracking-tight",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-muted-foreground",
					children: "This page doesn't exist."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					className: "mt-6 inline-flex h-11 items-center justify-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground",
					children: "Go home"
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold",
					children: "Something went wrong"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Try again or head home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex h-11 items-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex h-11 items-center rounded-full border px-5 text-sm font-medium",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$19 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover"
			},
			{
				name: "theme-color",
				content: "#1a2fa0"
			},
			{
				name: "mobile-web-app-capable",
				content: "yes"
			},
			{
				name: "apple-mobile-web-app-capable",
				content: "yes"
			},
			{
				name: "apple-mobile-web-app-status-bar-style",
				content: "black-translucent"
			},
			{
				name: "apple-mobile-web-app-title",
				content: "DailyHire"
			},
			{ title: "DailyHire — Skilled help, right on time" },
			{
				name: "description",
				content: "Post a job or find work near you. Electricians, plumbers, carpenters, painters, masons and welders — verified, rated, paid via UPI."
			},
			{
				property: "og:title",
				content: "DailyHire — Skilled help, right on time"
			},
			{
				property: "og:description",
				content: "Post a job or find work near you. Verified skilled workers, rated by real employers."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				type: "image/png",
				href: "/favicon.png"
			},
			{
				rel: "apple-touch-icon",
				href: "/apple-touch-icon.png",
				sizes: "180x180"
			},
			{
				rel: "manifest",
				href: "/manifest.webmanifest"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", { dangerouslySetInnerHTML: { __html: "try{var t=localStorage.getItem('dailyhire-theme');if(t==='dark'){document.documentElement.classList.add('dark');document.documentElement.style.colorScheme='dark';}}catch(e){}" } }),
			children,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$19.useRouteContext();
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		const preventPinchZoom = (event) => {
			if (event.touches.length > 1) event.preventDefault();
		};
		document.addEventListener("touchmove", preventPinchZoom, { passive: false });
		return () => document.removeEventListener("touchmove", preventPinchZoom);
	}, []);
	(0, import_react.useEffect)(() => {
		const { data: sub } = supabase.auth.onAuthStateChange((event) => {
			if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
			router.invalidate();
			if (event !== "SIGNED_OUT") queryClient.invalidateQueries();
		});
		return () => sub.subscription.unsubscribe();
	}, [router, queryClient]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(QueryClientProvider, {
		client: queryClient,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			id: "app-frame",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, {
			position: "top-center",
			richColors: true
		})]
	});
}
var $$splitComponentImporter$18 = () => import("./routes-DD7EB924.mjs");
var Route$18 = createFileRoute("/")({
	ssr: false,
	component: lazyRouteComponent($$splitComponentImporter$18, "component")
});
var $$splitComponentImporter$17 = () => import("../_authenticated-BsiboBRC.mjs");
var Route$17 = createFileRoute("/_authenticated")({
	ssr: false,
	beforeLoad: async () => {
		const { data, error } = await supabase.auth.getUser();
		if (error || !data.user) throw redirect({ to: "/auth" });
		return { user: data.user };
	},
	component: lazyRouteComponent($$splitComponentImporter$17, "component")
});
var $$splitComponentImporter$16 = () => import("./auth-Cty9sVAr.mjs");
var Route$16 = createFileRoute("/auth")({
	ssr: false,
	head: () => ({ meta: [{ title: "Sign in — DailyHire" }, {
		name: "description",
		content: "Log in or register as a Worker or an Employer on DailyHire."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$16, "component")
});
var $$splitComponentImporter$15 = () => import("./onboarding-DplPHssJ.mjs");
var Route$15 = createFileRoute("/onboarding")({
	ssr: false,
	head: () => ({ meta: [{ title: "Welcome to DailyHire" }, {
		name: "description",
		content: "Post jobs or find work — see how DailyHire helps in 3 steps."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$15, "component")
});
var $$splitComponentImporter$14 = () => import("../_authenticated.applications-B0ezjNZf.mjs");
var Route$14 = createFileRoute("/_authenticated/applications")({
	head: () => ({ meta: [{ title: "My Applications — DailyHire" }] }),
	component: lazyRouteComponent($$splitComponentImporter$14, "component")
});
var $$splitComponentImporter$13 = () => import("../_authenticated.home-dKWzUluV.mjs");
var Route$13 = createFileRoute("/_authenticated/home")({
	head: () => ({ meta: [{ title: "Home — DailyHire" }] }),
	component: lazyRouteComponent($$splitComponentImporter$13, "component")
});
var $$splitComponentImporter$12 = () => import("../_authenticated.my-jobs-D1-NxaEM.mjs");
var Route$12 = createFileRoute("/_authenticated/my-jobs")({
	head: () => ({ meta: [{ title: "My Jobs — DailyHire" }] }),
	component: lazyRouteComponent($$splitComponentImporter$12, "component")
});
var $$splitComponentImporter$11 = () => import("../_authenticated.notifications-CHI6H9BQ.mjs");
var Route$11 = createFileRoute("/_authenticated/notifications")({
	head: () => ({ meta: [{ title: "Notifications — DailyHire" }] }),
	component: lazyRouteComponent($$splitComponentImporter$11, "component")
});
var $$splitComponentImporter$10 = () => import("../_authenticated.post-BG1VcyQ2.mjs");
var Route$10 = createFileRoute("/_authenticated/post")({
	head: () => ({ meta: [{ title: "Post a job — DailyHire" }] }),
	component: lazyRouteComponent($$splitComponentImporter$10, "component")
});
var $$splitComponentImporter$9 = () => import("../_authenticated.profile-Dsnt2dGX.mjs");
var Route$9 = createFileRoute("/_authenticated/profile")({ component: lazyRouteComponent($$splitComponentImporter$9, "component") });
var $$splitComponentImporter$8 = () => import("./auth.callback-Cx4vmMYv.mjs");
var Route$8 = createFileRoute("/auth/callback")({
	ssr: false,
	head: () => ({ meta: [{ title: "Verifying your email — DailyHire" }] }),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./auth.complete-profile-CFfs9dFY.mjs");
var Route$7 = createFileRoute("/auth/complete-profile")({
	ssr: false,
	head: () => ({ meta: [{ title: "Complete your profile — DailyHire" }] }),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./auth.location-DdgO6Qp5.mjs");
var Route$6 = createFileRoute("/auth/location")({
	ssr: false,
	head: () => ({ meta: [{ title: "Set your location — DailyHire" }] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./worker.onboarding-Dhm7nmDV.mjs");
var Route$5 = createFileRoute("/worker/onboarding")({
	ssr: false,
	head: () => ({ meta: [{ title: "Become a worker — DailyHire" }] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("../_authenticated.jobs._id-fsxn4-Oy.mjs");
var Route$4 = createFileRoute("/_authenticated/jobs/$id")({ component: lazyRouteComponent($$splitComponentImporter$4, "component") });
var $$splitComponentImporter$3 = () => import("../_authenticated.profile.index-DVlf0NZx.mjs");
var Route$3 = createFileRoute("/_authenticated/profile/")({
	head: () => ({ meta: [{ title: "Profile — DailyHire" }] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("../_authenticated.profile.edit-AvbOcrf2.mjs");
var Route$2 = createFileRoute("/_authenticated/profile/edit")({
	head: () => ({ meta: [{ title: "Edit profile — DailyHire" }, {
		name: "description",
		content: "Update your DailyHire photo, contact details and work information."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("../_authenticated.jobs._id.index-CFmvy5zb.mjs");
var Route$1 = createFileRoute("/_authenticated/jobs/$id/")({
	head: () => ({ meta: [{ title: "Job details — DailyHire" }] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("../_authenticated.jobs._id.edit-CqDmjx9p.mjs");
var Route = createFileRoute("/_authenticated/jobs/$id/edit")({
	head: () => ({ meta: [{ title: "Edit job — DailyHire" }, {
		name: "description",
		content: "Update your posted job before workers start applying."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var IndexRoute = Route$18.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$19
});
var AuthenticatedRoute = Route$17.update({
	id: "/_authenticated",
	getParentRoute: () => Route$19
});
var AuthRoute = Route$16.update({
	id: "/auth",
	path: "/auth",
	getParentRoute: () => Route$19
});
var OnboardingRoute = Route$15.update({
	id: "/onboarding",
	path: "/onboarding",
	getParentRoute: () => Route$19
});
var AuthenticatedApplicationsRoute = Route$14.update({
	id: "/applications",
	path: "/applications",
	getParentRoute: () => AuthenticatedRoute
});
var AuthenticatedHomeRoute = Route$13.update({
	id: "/home",
	path: "/home",
	getParentRoute: () => AuthenticatedRoute
});
var AuthenticatedMyJobsRoute = Route$12.update({
	id: "/my-jobs",
	path: "/my-jobs",
	getParentRoute: () => AuthenticatedRoute
});
var AuthenticatedNotificationsRoute = Route$11.update({
	id: "/notifications",
	path: "/notifications",
	getParentRoute: () => AuthenticatedRoute
});
var AuthenticatedPostRoute = Route$10.update({
	id: "/post",
	path: "/post",
	getParentRoute: () => AuthenticatedRoute
});
var AuthenticatedProfileRoute = Route$9.update({
	id: "/profile",
	path: "/profile",
	getParentRoute: () => AuthenticatedRoute
});
var AuthCallbackRoute = Route$8.update({
	id: "/callback",
	path: "/callback",
	getParentRoute: () => AuthRoute
});
var AuthCompleteProfileRoute = Route$7.update({
	id: "/complete-profile",
	path: "/complete-profile",
	getParentRoute: () => AuthRoute
});
var AuthLocationRoute = Route$6.update({
	id: "/location",
	path: "/location",
	getParentRoute: () => AuthRoute
});
var WorkerOnboardingRoute = Route$5.update({
	id: "/worker/onboarding",
	path: "/worker/onboarding",
	getParentRoute: () => Route$19
});
var AuthenticatedJobsIdRoute = Route$4.update({
	id: "/jobs/$id",
	path: "/jobs/$id",
	getParentRoute: () => AuthenticatedRoute
});
var AuthenticatedProfileIndexRoute = Route$3.update({
	id: "/",
	path: "/",
	getParentRoute: () => AuthenticatedProfileRoute
});
var AuthenticatedProfileEditRoute = Route$2.update({
	id: "/edit",
	path: "/edit",
	getParentRoute: () => AuthenticatedProfileRoute
});
var AuthenticatedJobsIdIndexRoute = Route$1.update({
	id: "/",
	path: "/",
	getParentRoute: () => AuthenticatedJobsIdRoute
});
var AuthenticatedJobsIdEditRoute = Route.update({
	id: "/edit",
	path: "/edit",
	getParentRoute: () => AuthenticatedJobsIdRoute
});
var AuthenticatedProfileRouteChildren = {
	AuthenticatedProfileEditRoute,
	AuthenticatedProfileIndexRoute
};
var AuthenticatedProfileRouteWithChildren = AuthenticatedProfileRoute._addFileChildren(AuthenticatedProfileRouteChildren);
var AuthenticatedJobsIdRouteChildren = {
	AuthenticatedJobsIdEditRoute,
	AuthenticatedJobsIdIndexRoute
};
var AuthenticatedRouteChildren = {
	AuthenticatedApplicationsRoute,
	AuthenticatedHomeRoute,
	AuthenticatedMyJobsRoute,
	AuthenticatedNotificationsRoute,
	AuthenticatedPostRoute,
	AuthenticatedProfileRoute: AuthenticatedProfileRouteWithChildren,
	AuthenticatedJobsIdRoute: AuthenticatedJobsIdRoute._addFileChildren(AuthenticatedJobsIdRouteChildren)
};
var AuthenticatedRouteWithChildren = AuthenticatedRoute._addFileChildren(AuthenticatedRouteChildren);
var AuthRouteChildren = {
	AuthCallbackRoute,
	AuthCompleteProfileRoute,
	AuthLocationRoute
};
var rootRouteChildren = {
	IndexRoute,
	AuthenticatedRoute: AuthenticatedRouteWithChildren,
	AuthRoute: AuthRoute._addFileChildren(AuthRouteChildren),
	OnboardingRoute,
	WorkerOnboardingRoute
};
var routeTree = Route$19._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter, router_CvGcFsyk_exports as t };
