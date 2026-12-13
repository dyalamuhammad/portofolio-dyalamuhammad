import { createClient } from "./supabase/client";

export async function uploadMedia(file: File, folder: string) {
  const ext = file.name.split(".").pop();
  const path = `${folder}/${Date.now()}.${ext}`;
  const { error } = await createClient()
    .storage.from("porto-media")
    .upload(path, file);
  if (error) throw error;
  return path;
}
