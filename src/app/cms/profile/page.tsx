"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { uploadMedia } from "@/lib/upload";
import { mediaUrl } from "@/lib/media";
import { revalidateSite } from "../actions";
import type { Profile } from "@/lib/portfolio";
import ImageInput from "../image-input";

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

export default function ProfileEditor() {
  const supabase = createClient();
  const [form, setForm] = useState<Profile | null>(null);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    supabase
      .from("porto_profile")
      .select("*")
      .eq("id", 1)
      .single()
      .then(({ data }) => setForm(data as Profile));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!form) return <p>Memuat...</p>;

  const set = <K extends keyof Profile>(key: K, value: Profile[K]) =>
    setForm({ ...form, [key]: value });

  const upload = async (key: "avatar_path" | "cv_url", file?: File) => {
    if (!file) return;
    setMsg("Mengupload...");
    try {
      set(key, await uploadMedia(file, "profile"));
      setMsg("Upload selesai. Klik Simpan untuk menerapkan.");
    } catch {
      setMsg("Upload gagal.");
    }
  };

  const setSnap = (i: number, field: "value" | "label", v: string) => {
    const next = [...form.snapshots];
    next[i] = { ...next[i], [field]: v };
    set("snapshots", next);
  };

  const save = async () => {
    setSaving(true);
    setMsg("");
    const { error } = await supabase
      .from("porto_profile")
      .update({ ...form, updated_at: new Date().toISOString() })
      .eq("id", 1);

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
      <h1 className="text-xl font-semibold">Profile</h1>

      <section className="space-y-4 rounded-2xl border border-border bg-card p-5">
        <h2 className="font-semibold">Hero</h2>

        <div className="flex items-center gap-4">
          {form.avatar_path && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={mediaUrl(form.avatar_path)}
              alt=""
              className="size-16 rounded-full object-cover"
            />
          )}
          <div className="space-y-1">
            <span className="text-sm font-medium">Foto profil</span>
            <div>
              <ImageInput
                aspect={1}
                round
                label="Ganti foto"
                onSelect={(file) => upload("avatar_path", file)}
              />
            </div>
          </div>
        </div>

        <Field label="Nama">
          <input
            className={inputCls}
            value={form.full_name ?? ""}
            onChange={(e) => set("full_name", e.target.value)}
          />
        </Field>
        <Field label="Lokasi">
          <input
            className={inputCls}
            value={form.location ?? ""}
            onChange={(e) => set("location", e.target.value)}
          />
        </Field>
        <Field label="Role">
          <input
            className={inputCls}
            value={form.role_label ?? ""}
            onChange={(e) => set("role_label", e.target.value)}
          />
        </Field>
        <Field label="Headline">
          <input
            className={inputCls}
            value={form.headline ?? ""}
            onChange={(e) => set("headline", e.target.value)}
          />
        </Field>
        <Field label="Intro">
          <textarea
            rows={4}
            className={inputCls}
            value={form.intro ?? ""}
            onChange={(e) => set("intro", e.target.value)}
          />
        </Field>
        <Field label="Email">
          <input
            className={inputCls}
            value={form.email ?? ""}
            onChange={(e) => set("email", e.target.value)}
          />
        </Field>
        <Field label="GitHub URL">
          <input
            className={inputCls}
            value={form.github_url ?? ""}
            onChange={(e) => set("github_url", e.target.value)}
          />
        </Field>
        <Field label="LinkedIn URL">
          <input
            className={inputCls}
            value={form.linkedin_url ?? ""}
            onChange={(e) => set("linkedin_url", e.target.value)}
          />
        </Field>

        <Field label={`File CV (sekarang: ${form.cv_url || "-"})`}>
          <input
            type="file"
            accept="application/pdf"
            onChange={(e) => upload("cv_url", e.target.files?.[0])}
            className="text-sm file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-primary file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-primary-foreground"
          />
        </Field>
      </section>

      <section className="space-y-4 rounded-2xl border border-border bg-card p-5">
        <h2 className="font-semibold">About Me</h2>

        <Field label="Judul">
          <input
            className={inputCls}
            value={form.about_title ?? ""}
            onChange={(e) => set("about_title", e.target.value)}
          />
        </Field>
        <Field label="Teks">
          <textarea
            rows={6}
            className={inputCls}
            value={form.about_text ?? ""}
            onChange={(e) => set("about_text", e.target.value)}
          />
        </Field>

        <div className="space-y-2">
          <span className="text-sm font-medium">Developer Snapshot</span>
          {form.snapshots.map((s, i) => (
            <div key={i} className="flex gap-2">
              <input
                className={inputCls}
                placeholder="Nilai (3+)"
                value={s.value}
                onChange={(e) => setSnap(i, "value", e.target.value)}
              />
              <input
                className={inputCls}
                placeholder="Label"
                value={s.label}
                onChange={(e) => setSnap(i, "label", e.target.value)}
              />
              <button
                type="button"
                onClick={() =>
                  set(
                    "snapshots",
                    form.snapshots.filter((_, x) => x !== i),
                  )
                }
                className="rounded-lg border border-border px-3 text-sm hover:bg-muted"
              >
                Hapus
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() =>
              set("snapshots", [...form.snapshots, { value: "", label: "" }])
            }
            className="rounded-lg border border-border px-3 py-1.5 text-sm hover:bg-muted"
          >
            + Tambah
          </button>
        </div>
      </section>

      <div className="flex items-center gap-4">
        <button
          onClick={save}
          disabled={saving}
          className="rounded-lg bg-primary px-5 py-2 text-sm font-medium text-primary-foreground disabled:opacity-50"
        >
          {saving ? "Menyimpan..." : "Simpan"}
        </button>
        {msg && <p className="text-sm text-secondary">{msg}</p>}
      </div>
    </div>
  );
}
