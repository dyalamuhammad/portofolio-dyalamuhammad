"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { revalidateSite } from "../actions";

type Edu = {
  id: number;
  date_label: string | null;
  title: string;
  subtitle: string | null;
  location: string | null;
  gpa: string | null;
  thesis: string | null;
  sort_order: number;
};

const inputCls =
  "w-full rounded-lg border border-border bg-background px-3 py-2 text-sm";

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-1">
      <span className="text-sm font-medium">{label}</span>
      {children}
    </label>
  );
}

export default function EducationEditor() {
  const supabase = createClient();
  const [items, setItems] = useState<Edu[]>([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");

  const load = async () => {
    const { data } = await supabase
      .from("porto_education")
      .select("*")
      .order("sort_order");
    setItems((data ?? []) as Edu[]);
    setLoading(false);
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const patch = (id: number, key: keyof Edu, value: string) =>
    setItems(items.map((it) => (it.id === id ? { ...it, [key]: value } : it)));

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

  const save = (item: Edu) =>
    run(async () => {
      const { error } = await supabase
        .from("porto_education")
        .update({
          date_label: item.date_label,
          title: item.title,
          subtitle: item.subtitle,
          location: item.location,
          gpa: item.gpa || null,
          thesis: item.thesis || null,
        })
        .eq("id", item.id);
      if (error) throw error;
    });

  const add = () =>
    run(async () => {
      const sort_order = items.length
        ? Math.max(...items.map((i) => i.sort_order)) + 1
        : 1;
      const { error } = await supabase
        .from("porto_education")
        .insert({ title: "Pendidikan baru", sort_order });
      if (error) throw error;
    });

  const remove = (item: Edu) => {
    if (!confirm(`Hapus ${item.title}?`)) return;
    run(async () => {
      const { error } = await supabase
        .from("porto_education")
        .delete()
        .eq("id", item.id);
      if (error) throw error;
    });
  };

  if (loading) return <p>Memuat...</p>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-xl font-semibold">Education</h1>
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

      {items.map((item) => (
        <section
          key={item.id}
          className="space-y-4 rounded-2xl border border-border bg-card p-5"
        >
          <Field label="Judul / Gelar">
            <input
              className={inputCls}
              value={item.title}
              onChange={(e) => patch(item.id, "title", e.target.value)}
            />
          </Field>
          <Field label="Institusi">
            <input
              className={inputCls}
              value={item.subtitle ?? ""}
              onChange={(e) => patch(item.id, "subtitle", e.target.value)}
            />
          </Field>
          <Field label="Lokasi">
            <input
              className={inputCls}
              value={item.location ?? ""}
              onChange={(e) => patch(item.id, "location", e.target.value)}
            />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Periode (mis. Aug 2021 – Jun 2025)">
              <input
                className={inputCls}
                value={item.date_label ?? ""}
                onChange={(e) => patch(item.id, "date_label", e.target.value)}
              />
            </Field>
            <Field label="GPA (opsional)">
              <input
                className={inputCls}
                value={item.gpa ?? ""}
                onChange={(e) => patch(item.id, "gpa", e.target.value)}
              />
            </Field>
          </div>
          <Field label="Skripsi / Final thesis (opsional)">
            <textarea
              rows={3}
              className={inputCls}
              value={item.thesis ?? ""}
              onChange={(e) => patch(item.id, "thesis", e.target.value)}
            />
          </Field>

          <div className="flex gap-3">
            <button
              onClick={() => save(item)}
              className="rounded-lg bg-primary px-5 py-2 text-sm font-medium text-primary-foreground"
            >
              Simpan
            </button>
            <button
              onClick={() => remove(item)}
              className="rounded-lg border border-border px-4 py-2 text-sm text-red-500 hover:bg-muted"
            >
              Hapus
            </button>
          </div>
        </section>
      ))}
    </div>
  );
}
