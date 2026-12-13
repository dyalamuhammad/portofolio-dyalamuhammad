"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function revalidateSite() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user?.email !== process.env.NEXT_PUBLIC_ADMIN_EMAIL) return;
  revalidatePath("/", "layout");
}
