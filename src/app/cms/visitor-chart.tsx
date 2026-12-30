"use client";

import { useState } from "react";

const format = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});

export default function VisitorChart({
  data,
}: {
  data: { day: string; total: number }[];
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const max = Math.max(1, ...data.map((d) => d.total));
  const active = data[selected ?? data.length - 1];

  return (
    <section className="rounded-2xl border border-border bg-card p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-semibold">Pengunjung per hari</h2>
        {active && (
          <p className="text-sm text-secondary">
            {format.format(new Date(active.day))}: {active.total} pengunjung
          </p>
        )}
      </div>

      <div className="mt-4 flex h-40 items-stretch gap-px sm:gap-1">
        {data.map((d, i) => (
          <button
            key={d.day}
            type="button"
            onClick={() => setSelected(i)}
            onMouseEnter={() => setSelected(i)}
            aria-label={`${format.format(new Date(d.day))}: ${d.total} pengunjung`}
            className="group flex min-w-0 flex-1 items-end"
          >
            <span
              className="w-full rounded-t bg-primary opacity-60 group-hover:opacity-100"
              style={{ height: `${Math.max(2, (d.total / max) * 100)}%` }}
            />
          </button>
        ))}
      </div>
    </section>
  );
}
