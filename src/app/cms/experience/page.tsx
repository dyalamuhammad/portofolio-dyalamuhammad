"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { revalidateSite } from "../actions";

type Row = {
  id: number;
  company: string;
  role: string;
  is_published: boolean;
  sort_order: number;
};

export default function ExperienceList() {
  const supabase = createClient();
  const router = useRouter();
  const [items, setItems] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");

  const load = async () => {
    const { data } = await supabase
      .from("porto_experience")
      .select("id,company,role,is_published,sort_order")
      .order("sort_order");
    setItems((data ?? []) as Row[]);
    setLoading(false);
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const run = async (fn: () => Promise<unknown>) => {
    setMsg("Menyimpan...");
    try {
      await fn();
      await revalidateSite();
      await load();
      setMsg("Tersimpan.");
    } catch (e) {
      setMsg("Gagal: " + (e instanceof Error ? e.message : "error"));
    }
  };

  const add = async () => {
    // item baru di urutan paling atas (terbaru)
    const sort_order = items.length
      ? Math.min(...items.map((i) => i.sort_order)) - 1
      : 1;
    const { data, error } = await supabase
      .from("porto_experience")
      .insert({
        company: "Perusahaan baru",
        role: "Role",
        is_published: false,
        sort_order,
      })
      .select("id")
      .single();
    if (error) return setMsg("Gagal: " + error.message);
    router.push(`/cms/experience/${data.id}`);
  };

  const move = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= items.length) return;
    const next = [...items];
    [next[index], next[target]] = [next[target], next[index]];
    run(async () => {
      const results = await Promise.all(
        next.map((it, i) =>
          supabase
            .from("porto_experience")
            .update({ sort_order: i + 1 })
            .eq("id", it.id),
        ),
      );
      const failed = results.find((r) => r.error);
      if (failed?.error) throw failed.error;
    });
  };

  const togglePublish = (item: Row) =>
    run(async () => {
      const { error } = await supabase
        .from("porto_experience")
        .update({ is_published: !item.is_published })
        .eq("id", item.id);
      if (error) throw error;
    });

  const remove = (item: Row) => {
    if (!confirm(`Hapus ${item.company}?`)) return;
    run(async () => {
      const { error } = await supabase
        .from("porto_experience")
        .delete()
        .eq("id", item.id);
      if (error) throw error;
    });
  };

  if (loading) return <p>Memuat...</p>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-xl font-semibold">Experience</h1>
        <div className="flex items-center gap-4">
          {msg && <p className="text-sm text-secondary">{msg}</p>}
          <button
            onClick={add}
            className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
          >
            + Tambah
          </button>
        </div>
      </div>

      <section className="space-y-2">
        {items.map((item, i) => (
          <div
            key={item.id}
            className="flex flex-wrap items-center gap-3 rounded-xl border border-border bg-card p-3"
          >
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium">{item.role}</p>
              <p className="truncate text-xs text-secondary">{item.company}</p>
            </div>

            <button
              onClick={() => togglePublish(item)}
              className={`rounded-full px-3 py-1 text-xs font-medium ${
                item.is_published
                  ? "bg-green-500/15 text-green-600"
                  : "bg-muted text-secondary"
              }`}
            >
              {item.is_published ? "Published" : "Draft"}
            </button>

            <Link
              href={`/cms/experience/${item.id}`}
              className="rounded-lg border border-border px-3 py-1.5 text-sm hover:bg-muted"
            >
              Edit
            </Link>
            <button
              onClick={() => move(i, -1)}
              disabled={i === 0}
              className="rounded-lg border border-border px-2.5 py-1.5 text-sm hover:bg-muted disabled:opacity-30"
              aria-label="Naik"
            >
              ↑
            </button>
            <button
              onClick={() => move(i, 1)}
              disabled={i === items.length - 1}
              className="rounded-lg border border-border px-2.5 py-1.5 text-sm hover:bg-muted disabled:opacity-30"
              aria-label="Turun"
            >
              ↓
            </button>
            <button
              onClick={() => remove(item)}
              className="rounded-lg border border-border px-3 py-1.5 text-sm text-red-500 hover:bg-muted"
            >
              Hapus
            </button>
          </div>
        ))}
      </section>
    </div>
  );
}
