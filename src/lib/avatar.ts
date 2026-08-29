import { supabase } from "@/integrations/supabase/client";

/** avatar_url stores a storage path inside the private `avatars` bucket. */
export async function signedAvatarUrl(path: string | null | undefined): Promise<string | null> {
  if (!path) return null;
  if (path.startsWith("http")) return path;
  const { data } = await supabase.storage.from("avatars").createSignedUrl(path, 60 * 60);
  return data?.signedUrl ?? null;
}

export function initialsOf(name: string | null | undefined) {
  return (name || "U").trim().slice(0, 1).toUpperCase();
}
