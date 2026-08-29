import { t as supabase } from "./client-CvIAyQwI.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/avatar-BQ8IKg4V.js
/** avatar_url stores a storage path inside the private `avatars` bucket. */
async function signedAvatarUrl(path) {
	if (!path) return null;
	if (path.startsWith("http")) return path;
	const { data } = await supabase.storage.from("avatars").createSignedUrl(path, 3600);
	return data?.signedUrl ?? null;
}
function initialsOf(name) {
	return (name || "U").trim().slice(0, 1).toUpperCase();
}
//#endregion
export { signedAvatarUrl as n, initialsOf as t };
