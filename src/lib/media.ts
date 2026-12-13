export function mediaUrl(path?: string | null) {
  if (!path) return "";
  if (path.startsWith("/") || path.startsWith("http")) return path;
  return `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/porto-media/${path}`;
}
