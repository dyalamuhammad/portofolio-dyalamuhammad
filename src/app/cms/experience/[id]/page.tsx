"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { uploadMedia } from "@/lib/upload";
import { mediaUrl } from "@/lib/media";
import { revalidateSite } from "../../actions";

type Form = {
  company: string;
  role: string;
  type: string;
  initials: string;
  icon_path: string;
  location: string;
  start_label: string;
  end_label: string;
  highlight: string;
  bullet_points: string; // satu per baris
  is_published: boolean;
};

const inputCls =
  "w-full rounded-lg border border-border bg-background px-3 py-2 text-sm";
const fileCls =
  "text-sm file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-primary file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-primary-foreground";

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

export default function ExperienceEditor() {
  const supabase = createClient();
  const { id } = useParams<{ id: string }>();
  const [form, setForm] = useState<Form | null>(null);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    supabase
      .from("porto_experience")
      .select("*")
      .eq("id", id)
      .single()
      .then(({ data }) => {
        if (!data) return;
        setForm({
          company: data.company ?? "",
          role: data.role ?? "",
          type: data.type ?? "",
          initials: data.initials ?? "",
          icon_path: data.icon_path ?? "",
          location: data.location ?? "",
          start_label: data.start_label ?? "",
          end_label: data.end_label ?? "",
          highlight: data.highlight ?? "",
          bullet_points: (data.bullet_points ?? []).join("\n"),
          is_published: data.is_published,
        });
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!form) return <p>Memuat...</p>;

  const set = <K extends keyof Form>(key: K, value: Form[K]) =>
    setForm({ ...form, [key]: value });

  const uploadIcon = async (file?: File) => {
    if (!file) return;
    setMsg("Mengupload...");
    try {
      set("icon_path", await uploadMedia(file, "company"));
      setMsg("Upload selesai. Klik Simpan untuk menerapkan.");
    } catch {
      setMsg("Upload gagal.");
    }
  };

  const save = async () => {
    setSaving(true);
    setMsg("");
    const { error } = await supabase
      .from("porto_experience")
      .update({
        company: form.company,
        role: form.role,
        type: form.type || null,
        initials: form.initials || null,
        icon_path: form.icon_path || null,
        location: form.location,
        start_label: form.start_label,
        end_label: form.end_label,
        highlight: form.highlight || null,
        bullet_points: form.bullet_points
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
        is_published: form.is_published,
      })
      .eq("id", id);

    if (error) {
      setMsg("Gagal menyimpan: " + error.message);
    } else {
      await revalidateSite();
      setMsg("Tersimpan.");
    }
    setSaving(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            href="/cms/experience"
            className="rounded-lg border border-border px-3 py-1.5 text-sm hover:bg-muted"
          >
            ← Kembali
          </Link>
          <h1 className="text-xl font-semibold">Edit Experience</h1>
        </div>
        {msg && <p className="text-sm text-secondary">{msg}</p>}
      </div>

      <section className="space-y-4 rounded-2xl border border-border bg-card p-5">
        <div className="flex items-center gap-4">
          {form.icon_path ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={mediaUrl(form.icon_path)}
              alt=""
              className="size-14 rounded-xl border border-border object-contain p-1"
            />
          ) : (
            <div className="size-14 rounded-xl bg-muted" />
          )}
          <Field label="Logo perusahaan">
            <input
              type="file"
              accept="image/svg+xml,image/png,image/webp,image/jpeg"
              onChange={(e) => uploadIcon(e.target.files?.[0])}
              className={fileCls}
            />
          </Field>
        </div>

        <Field label="Perusahaan">
          <input
            className={inputCls}
            value={form.company}
            onChange={(e) => set("company", e.target.value)}
          />
        </Field>
        <Field label="Role">
          <input
            className={inputCls}
            value={form.role}
            onChange={(e) => set("role", e.target.value)}
          />
        </Field>
        <Field label="Tipe (Full-time, Freelance, dll.)">
          <input
            className={inputCls}
            value={form.type}
            onChange={(e) => set("type", e.target.value)}
          />
        </Field>
        <Field label="Inisial (tampil jika tidak ada logo)">
          <input
            className={inputCls}
            value={form.initials}
            onChange={(e) => set("initials", e.target.value)}
          />
        </Field>
        <Field label="Lokasi">
          <input
            className={inputCls}
            value={form.location}
            onChange={(e) => set("location", e.target.value)}
          />
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Mulai (mis. Mar, 2026)">
            <input
              className={inputCls}
              value={form.start_label}
              onChange={(e) => set("start_label", e.target.value)}
            />
          </Field>
          <Field label="Selesai (mis. Sep, 2026 / Present)">
            <input
              className={inputCls}
              value={form.end_label}
              onChange={(e) => set("end_label", e.target.value)}
            />
          </Field>
        </div>

        <Field label="Key impact (opsional)">
          <textarea
            rows={2}
            className={inputCls}
            value={form.highlight}
            onChange={(e) => set("highlight", e.target.value)}
          />
        </Field>
        <Field label="Poin pekerjaan (satu per baris)">
          <textarea
            rows={6}
            className={inputCls}
            value={form.bullet_points}
            onChange={(e) => set("bullet_points", e.target.value)}
          />
        </Field>

        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={form.is_published}
            onChange={(e) => set("is_published", e.target.checked)}
          />
          Tampilkan di website (published)
        </label>

        <button
          onClick={save}
          disabled={saving}
          className="rounded-lg bg-primary px-5 py-2 text-sm font-medium text-primary-foreground disabled:opacity-50"
        >
          {saving ? "Menyimpan..." : "Simpan"}
        </button>
      </section>
    </div>
  );
}
