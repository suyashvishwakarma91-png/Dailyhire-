//#region node_modules/.nitro/vite/services/ssr/assets/dailyhire-FzGKnkRY.js
var TRADES = [
	{
		key: "electrician",
		label: "Electrician",
		icon: "⚡"
	},
	{
		key: "plumber",
		label: "Plumber",
		icon: "🔧"
	},
	{
		key: "carpenter",
		label: "Carpenter",
		icon: "🪚"
	},
	{
		key: "painter",
		label: "Painter",
		icon: "🎨"
	},
	{
		key: "mason",
		label: "Mason",
		icon: "🧱"
	},
	{
		key: "welder",
		label: "Welder",
		icon: "🔩"
	}
];
var EXPERIENCE_BANDS = [
	"0-1",
	"1-3",
	"3-5",
	"5-10",
	"10+"
];
var PAYMENT_TYPES = [
	{
		key: "hourly",
		label: "Hourly"
	},
	{
		key: "daily",
		label: "Daily (8 Hours)"
	},
	{
		key: "fixed",
		label: "Fixed Project"
	}
];
var STATUS_LABEL = {
	open: "Open",
	assigned: "Assigned",
	in_progress: "In Progress",
	awaiting_verification: "Awaiting Verification",
	completed: "Completed",
	cancelled: "Cancelled",
	disputed: "Disputed"
};
function statusTone(status) {
	switch (status) {
		case "open":
		case "assigned":
		case "awaiting_verification": return "warning";
		case "in_progress": return "info";
		case "completed": return "success";
		case "cancelled":
		case "disputed": return "destructive";
		default: return "muted";
	}
}
//#endregion
export { statusTone as a, TRADES as i, PAYMENT_TYPES as n, STATUS_LABEL as r, EXPERIENCE_BANDS as t };
