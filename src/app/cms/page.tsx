import Link from "next/link";
import { Briefcase, Download, FolderOpen, Users } from "lucide-react";
import { getAnalytics } from "@/lib/analytics";
import VisitorChart from "./visitor-chart";
import { createClient } from "@/lib/supabase/server";
import RecentActivity from "./recent-activity";

export default async function CmsHome() {
  const supabase = await createClient();
  const [projects, experience, analytics] = await Promise.all([
    supabase.from("porto_projects").select("is_published"),
    supabase.from("porto_experience").select("is_published"),
    getAnalytics(30),
  ]);

  const publishInfo = (rows: { is_published: boolean }[] | null) => {
    if (!rows) return "Gagal memuat";
    const published = rows.filter((r) => r.is_published).length;
    return `${published} published · ${rows.length - published} draft`;
  };

  const stats = [
    {
      href: "/cms/analytics",
      label: "Pengunjung",
      icon: Users,
      value: analytics?.visitors,
      info: "30 hari terakhir",
    },
    {
      href: "/cms/analytics",
      label: "Klik CV",
      icon: Download,
      value: analytics ? (analytics.clicks.cv ?? 0) : null,
      info: "30 hari terakhir",
    },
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
      {analytics && <VisitorChart data={analytics.daily} />}
      <RecentActivity />
    </div>
  );
}
