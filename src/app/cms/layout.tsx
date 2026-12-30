import { createClient } from "@/lib/supabase/server";
import { mediaUrl } from "@/lib/media";
import CmsShell from "./cms-shell";

export default async function CmsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("porto_profile")
    .select("full_name, role_label, avatar_path")
    .eq("id", 1)
    .single();

  return (
    <CmsShell
      name={data?.full_name ?? "Admin"}
      role={data?.role_label ?? ""}
      avatar={mediaUrl(data?.avatar_path)}
    >
      {children}
    </CmsShell>
  );
}
