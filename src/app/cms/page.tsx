import Link from "next/link";
import { Briefcase, Code2, FolderOpen, GraduationCap } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import RecentActivity from "./recent-activity";

export default async function CmsHome() {
  const supabase = await createClient();
  const countOnly = { count: "exact", head: true } as const;

  const [projects, experience, tech, education] = await Promise.all([
    supabase.from("porto_projects").select("is_published"),
    supabase.from("porto_experience").select("is_published"),
    supabase.from("porto_tech_stack").select("*", countOnly),
    supabase.from("porto_education").select("*", countOnly),
  ]);

  const publishInfo = (rows: { is_published: boolean }[] | null) => {
    if (!rows) return "Gagal memuat";
    const published = rows.filter((r) => r.is_published).length;
    return `${published} published · ${rows.length - published} draft`;
  };

  const stats = [
    {
      href: "/cms/projects",
      label: "Projects",
      icon: FolderOpen,
      value: projects.data?.length,
      info: publishInfo(projects.data),
    },
    {
      href: "/cms/experience",
      label: "Experience",
      icon: Briefcase,
      value: experience.data?.length,
      info: publishInfo(experience.data),
    },
    {
      href: "/cms/tech-stack",
      label: "Tech Stack",
      icon: Code2,
      value: tech.count,
      info: "Teknologi di About Me",
    },
    {
      href: "/cms/education",
      label: "Education",
      icon: GraduationCap,
      value: education.count,
      info: "Riwayat pendidikan",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="mt-1 text-sm text-secondary">
          Ringkasan konten portfolio.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ href, label, icon: Icon, value, info }) => (
          <Link
            key={href}
            href={href}
            className="rounded-2xl border border-border bg-card p-5 hover:bg-muted"
          >
            <div className="flex items-center justify-between text-secondary">
              <span className="text-sm">{label}</span>
              <Icon className="size-4" />
            </div>
            <p className="mt-3 text-3xl font-semibold">{value ?? "–"}</p>
            <p className="mt-1 text-xs text-secondary">{info}</p>
          </Link>
        ))}
      </div>
      <RecentActivity />
    </div>
  );
}
