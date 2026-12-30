import Link from "next/link";
import { getAnalytics, type Row } from "@/lib/analytics";
import VisitorChart from "../visitor-chart";

const CLICKS = [
  ["cv", "Download CV"],
  ["live_demo", "Live Demo"],
  ["project_github", "GitHub project"],
  ["github", "Profil GitHub"],
  ["linkedin", "LinkedIn"],
  ["email", "Email"],
  ["gallery", "Buka gambar"],
];

const regions = new Intl.DisplayNames(["id"], { type: "region" });
const countryName = (code: string) =>
  /^[A-Z]{2}$/.test(code) ? (regions.of(code) ?? code) : "Tidak diketahui";

function Breakdown({ title, rows }: { title: string; rows: Row[] }) {
  const max = Math.max(1, ...rows.map((r) => r.total));

  return (
    <section className="rounded-2xl border border-border bg-card p-5">
      <h2 className="font-semibold">{title}</h2>
      {!rows.length && (
        <p className="mt-3 text-sm text-secondary">Belum ada data.</p>
      )}
      <ul className="mt-3 space-y-3">
        {rows.map((row) => (
          <li key={row.name}>
            <div className="flex justify-between gap-3 text-sm">
              <span className="truncate">{row.name}</span>
              <span className="text-secondary">{row.total}</span>
            </div>
            <div className="mt-1 h-1.5 rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-primary"
                style={{ width: `${(row.total / max) * 100}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default async function AnalyticsPage({
  searchParams,
}: {
  searchParams: Promise<{ days?: string }>;
}) {
  const param = Number((await searchParams).days);
  const days = [7, 30, 90].includes(param) ? param : 30;
  const data = await getAnalytics(days);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold">Analytics</h1>
        <div className="flex gap-2">
          {[7, 30, 90].map((d) => (
            <Link
              key={d}
              href={`/cms/analytics?days=${d}`}
              className={`rounded-lg border border-border px-3 py-1.5 text-sm ${
                d === days
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-muted"
              }`}
            >
              {d} hari
            </Link>
          ))}
        </div>
      </div>

      {!data ? (
        <p className="text-sm text-secondary">Gagal memuat analytics.</p>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
            {[
              ["Pengunjung unik", data.visitors],
              ["Kunjungan", data.views],
              ["Klik CV", data.clicks.cv ?? 0],
            ].map(([label, value]) => (
              <div
                key={label}
                className="rounded-2xl border border-border bg-card p-5"
              >
                <p className="text-sm text-secondary">{label}</p>
                <p className="mt-2 text-3xl font-semibold">{value}</p>
              </div>
            ))}
          </div>

          <VisitorChart key={days} data={data.daily} />

          <div className="grid gap-4 lg:grid-cols-2">
            <Breakdown
              title="Klik"
              rows={CLICKS.map(([key, name]) => ({
                name,
                total: data.clicks[key] ?? 0,
              }))}
            />
            <Breakdown title="Top Projects" rows={data.projects} />
            <Breakdown title="Sumber traffic" rows={data.sources} />
            <Breakdown title="Perangkat" rows={data.devices} />
            <Breakdown
              title="Negara"
              rows={data.countries.map((c) => ({
                ...c,
                name: countryName(c.name),
              }))}
            />
          </div>
        </>
      )}
    </div>
  );
}
