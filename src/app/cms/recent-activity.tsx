import { createClient } from "@/lib/supabase/server";

const ACTIONS: Record<string, string> = {
  create: "ditambahkan",
  update: "diperbarui",
  delete: "dihapus",
  publish: "dipublikasikan",
  unpublish: "dijadikan draft",
};

const ENTITIES: Record<string, string> = {
  profile: "Profile",
  tech_stack: "Tech Stack",
  projects: "Project",
  experience: "Experience",
  education: "Education",
};

const dateFormat = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Jakarta",
});

export default async function RecentActivity() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("porto_activity")
    .select("id, entity, action, label, created_at")
    .order("created_at", { ascending: false })
    .limit(8);

  return (
    <section className="rounded-2xl border border-border bg-card p-5">
      <h2 className="font-semibold">Recent Activity</h2>

      {error ? (
        <p className="mt-3 text-sm text-secondary">Gagal memuat aktivitas.</p>
      ) : !data.length ? (
        <p className="mt-3 text-sm text-secondary">Belum ada aktivitas.</p>
      ) : (
        <ul className="mt-2 divide-y divide-border">
          {data.map((item) => (
            <li
              key={item.id}
              className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
            >
              <p className="min-w-0 text-sm">
                <span className="font-medium">{item.label}</span>{" "}
                <span className="text-secondary">
                  {ACTIONS[item.action] ?? item.action} ·{" "}
                  {ENTITIES[item.entity] ?? item.entity}
                </span>
              </p>
              <time
                dateTime={item.created_at}
                className="shrink-0 text-xs text-secondary"
              >
                {dateFormat.format(new Date(item.created_at))} WIB
              </time>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
