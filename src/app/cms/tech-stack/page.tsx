"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { uploadMedia } from "@/lib/upload";
import { mediaUrl } from "@/lib/media";
import { revalidateSite } from "../actions";

type Tech = {
  id: number;
  name: string;
  icon_path: string | null;
  sort_order: number;
};

const inputCls =
  "w-full rounded-lg border border-border bg-background px-3 py-2 text-sm";
const fileCls =
  "text-sm file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-primary file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-primary-foreground";

export default function TechStackEditor() {
  const supabase = createClient();
  const [items, setItems] = useState<Tech[]>([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");
  const [newName, setNewName] = useState("");
  const [newFile, setNewFile] = useState<File | null>(null);
  const [fileKey, setFileKey] = useState(0);

  const load = async () => {
    const { data } = await supabase
      .from("porto_tech_stack")
      .select("*")
      .order("sort_order");
    setItems((data ?? []) as Tech[]);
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

  const add = () =>
    run(async () => {
      if (!newName.trim()) throw new Error("Nama wajib diisi");
      const icon_path = newFile ? await uploadMedia(newFile, "tech") : null;
      const sort_order = items.length
        ? Math.max(...items.map((i) => i.sort_order)) + 1
        : 1;
      const { error } = await supabase
        .from("porto_tech_stack")
        .insert({ name: newName.trim(), icon_path, sort_order });
      if (error) throw error;
      setNewName("");
      setNewFile(null);
      setFileKey((k) => k + 1);
    });

  const rename = (item: Tech, name: string) => {
    if (!name.trim() || name === item.name) return;
    run(async () => {
      const { error } = await supabase
        .from("porto_tech_stack")
        .update({ name: name.trim() })
        .eq("id", item.id);
      if (error) throw error;
    });
  };

  const changeIcon = (item: Tech, file?: File) => {
    if (!file) return;
    run(async () => {
      const icon_path = await uploadMedia(file, "tech");
      const { error } = await supabase
        .from("porto_tech_stack")
        .update({ icon_path })
        .eq("id", item.id);
      if (error) throw error;
    });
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
            .from("porto_tech_stack")
            .update({ sort_order: i + 1 })
            .eq("id", it.id),
        ),
      );
      const failed = results.find((r) => r.error);
      if (failed?.error) throw failed.error;
    });
  };

  const remove = (item: Tech) => {
    if (!confirm(`Hapus ${item.name}?`)) return;
    run(async () => {
      const { error } = await supabase
        .from("porto_tech_stack")
        .delete()
        .eq("id", item.id);
      if (error) throw error;
    });
  };

  if (loading) return <p>Memuat...</p>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Tech Stack</h1>
        {msg && <p className="text-sm text-secondary">{msg}</p>}
      </div>

      <section className="space-y-3 rounded-2xl border border-border bg-card p-5">
        <h2 className="font-semibold">Tambah baru</h2>
        <input
          className={inputCls}
          placeholder="Nama (mis. Docker)"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
        />
        <input
          key={fileKey}
          type="file"
          accept="image/svg+xml,image/png,image/webp,image/jpeg"
          onChange={(e) => setNewFile(e.target.files?.[0] ?? null)}
          className={fileCls}
        />
        <div>
          <button
            onClick={add}
            className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
          >
            Tambah
          </button>
        </div>
      </section>

      <section className="space-y-2">
        {items.map((item, i) => (
          <div
            key={item.id}
            className="flex flex-wrap items-center gap-3 rounded-xl border border-border bg-card p-3"
          >
            {item.icon_path ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={mediaUrl(item.icon_path)}
                alt=""
                className="size-9 object-contain"
              />
            ) : (
              <div className="size-9 rounded bg-muted" />
            )}

            <input
              className={`${inputCls} min-w-0 flex-1`}
              defaultValue={item.name}
              onBlur={(e) => rename(item, e.target.value)}
            />

            <label className="cursor-pointer rounded-lg border border-border px-3 py-1.5 text-sm hover:bg-muted">
              Ganti ikon
              <input
                type="file"
                accept="image/svg+xml,image/png,image/webp,image/jpeg"
                className="hidden"
                onChange={(e) => changeIcon(item, e.target.files?.[0])}
              />
            </label>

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
