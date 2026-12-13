import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
);

export type Profile = {
  full_name: string;
  location: string;
  role_label: string;
  headline: string;
  intro: string;
  avatar_path: string;
  cv_url: string;
  email: string;
  github_url: string;
  linkedin_url: string;
  about_title: string;
  about_text: string;
  snapshots: { value: string; label: string }[];
};

export type TechItem = { id: number; name: string; icon_path: string };

export type Project = {
  id: number;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  technologies: string[];
  features: string[];
  live_url: string;
  github_url: string;
  images: string[];
};

export async function getProfile() {
  const { data } = await supabase
    .from("porto_profile")
    .select("*")
    .eq("id", 1)
    .single();
  return data as Profile | null;
}

export async function getTechStack() {
  const { data } = await supabase
    .from("porto_tech_stack")
    .select("*")
    .order("sort_order");
  return (data ?? []) as TechItem[];
}

export async function getProjects() {
  const { data } = await supabase
    .from("porto_projects")
    .select("*, porto_project_images(image_path, sort_order)")
    .eq("is_published", true)
    .order("sort_order");

  return (data ?? []).map((p) => ({
    ...p,
    images: (p.porto_project_images ?? [])
      .sort(
        (a: { sort_order: number }, b: { sort_order: number }) =>
          a.sort_order - b.sort_order,
      )
      .map((i: { image_path: string }) => i.image_path),
  })) as Project[];
}
