"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { uploadMedia } from "@/lib/upload";
import { mediaUrl } from "@/lib/media";
import { revalidateSite } from "../../actions";
import ImageInput, { CropModal } from "../../image-input";
import { SEGMENTS } from "@/lib/segments";

type Img = { id: number; image_path: string; sort_order: number };

type Form = {
  title: string;
  subtitle: string;
  category: string;
  description: string;
  technologies: string; // dipisah koma
  features: string; // satu per baris
  live_url: string;
  github_url: string;
  is_published: boolean;
  segment: string;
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

export default function ProjectEditor() {
  const supabase = createClient();
  const { id } = useParams<{ id: string }>();
  const [form, setForm] = useState<Form | null>(null);
  const [images, setImages] = useState<Img[]>([]);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  const loadImages = async () => {
    const { data } = await supabase
      .from("porto_project_images")
      .select("*")
      .eq("project_id", id)
      .order("sort_order");
    setImages((data ?? []) as Img[]);
  };

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from("porto_projects")
        .select("*")
        .eq("id", id)
        .single();
      if (data) {
        setForm({
          title: data.title ?? "",
          subtitle: data.subtitle ?? "",
          category: data.category ?? "",
          description: data.description ?? "",
          technologies: (data.technologies ?? []).join(", "),
          features: (data.features ?? []).join("\n"),
          live_url: data.live_url ?? "",
          github_url: data.github_url ?? "",
          is_published: data.is_published,
          segment: data.segment ?? "digital",
        });
      }
      await loadImages();
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [selected, setSelected] = useState<number[]>([]);

  const [editing, setEditing] = useState<{ img: Img; src: string } | null>(
    null,
  );

  if (!form) return <p>Memuat...</p>;

  const set = <K extends keyof Form>(key: K, value: Form[K]) =>
    setForm({ ...form, [key]: value });

  const save = async () => {
    setSaving(true);
    setMsg("");
    const { error } = await supabase
      .from("porto_projects")
      .update({
        title: form.title,
        subtitle: form.subtitle,
        category: form.category,
        description: form.description,
        technologies: form.technologies
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        features: form.features
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
        live_url: form.live_url,
        github_url: form.github_url,
        is_published: form.is_published,
        segment: form.segment,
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

  const runImage = async (fn: () => Promise<unknown>) => {
    setMsg("Memproses gambar...");
    try {
      await fn();
      await revalidateSite();
      await loadImages();
      setMsg("Gambar tersimpan.");
    } catch (e) {
      setMsg("Gagal: " + (e instanceof Error ? e.message : "error"));
    }
  };

  const addImage = (file: File) =>
    runImage(async () => {
      const image_path = await uploadMedia(file, "projects");
      const sort_order = images.length
        ? Math.max(...images.map((i) => i.sort_order)) + 1
        : 0;
      const { error } = await supabase
        .from("porto_project_images")
        .insert({ project_id: Number(id), image_path, sort_order });
      if (error) throw error;
    });

  const moveImage = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= images.length) return;
    const next = [...images];
    [next[index], next[target]] = [next[target], next[index]];
    runImage(async () => {
      const results = await Promise.all(
        next.map((it, i) =>
          supabase
            .from("porto_project_images")
            .update({ sort_order: i })
            .eq("id", it.id),
        ),
      );
      const failed = results.find((r) => r.error);
      if (failed?.error) throw failed.error;
    });
  };

  const removeImage = (img: Img) => {
    if (!confirm("Hapus gambar ini?")) return;
    runImage(async () => {
      const { error } = await supabase
        .from("porto_project_images")
        .delete()
        .eq("id", img.id);
      if (error) throw error;
      // file di Storage ikut dihapus (gambar lokal /images/... dilewati)
      if (
        !img.image_path.startsWith("/") &&
        !img.image_path.startsWith("http")
      ) {
        await supabase.storage.from("porto-media").remove([img.image_path]);
      }
    });
  };

  const addMany = (files: FileList | null) => {
    if (!files?.length) return;
    runImage(async () => {
      const start = images.length
        ? Math.max(...images.map((i) => i.sort_order)) + 1
        : 0;

      const paths: string[] = [];
      for (const file of Array.from(files)) {
        paths.push(await uploadMedia(file, "projects"));
      }

      const { error } = await supabase.from("porto_project_images").insert(
        paths.map((image_path, k) => ({
          project_id: Number(id),
          image_path,
          sort_order: start + k,
        })),
      );
      if (error) throw error;
    });
  };

  const toggleSelect = (imgId: number) =>
    setSelected((s) =>
      s.includes(imgId) ? s.filter((x) => x !== imgId) : [...s, imgId],
    );

  const toggleAll = () =>
    setSelected(
      selected.length === images.length ? [] : images.map((i) => i.id),
    );

  const removeSelected = () => {
    if (!selected.length) return;
    if (!confirm(`Hapus ${selected.length} gambar?`)) return;

    const paths = images
      .filter((i) => selected.includes(i.id))
      .map((i) => i.image_path)
      .filter((p) => !p.startsWith("/") && !p.startsWith("http"));

    runImage(async () => {
      const { error } = await supabase
        .from("porto_project_images")
        .delete()
        .in("id", selected);
      if (error) throw error;
      if (paths.length)
        await supabase.storage.from("porto-media").remove(paths);
      setSelected([]);
    });
  };

  const startEdit = async (img: Img) => {
    setMsg("Memuat gambar...");
    try {
      const res = await fetch(mediaUrl(img.image_path), { cache: "no-store" });
      if (!res.ok) throw new Error();
      const src = URL.createObjectURL(await res.blob());
      setEditing({ img, src });
      setMsg("");
    } catch {
      setMsg("Gagal memuat gambar.");
    }
  };

  const closeEdit = () => {
    if (editing) URL.revokeObjectURL(editing.src);
    setEditing(null);
  };

  const applyEdit = (file: File) => {
    if (!editing) return;
    const { img } = editing;
    closeEdit();
    runImage(async () => {
      const image_path = await uploadMedia(file, "projects");
      const { error } = await supabase
        .from("porto_project_images")
        .update({ image_path })
        .eq("id", img.id);
      if (error) throw error;
      // hapus file lama di Storage (gambar lokal /images/... dilewati)
      if (
        !img.image_path.startsWith("/") &&
        !img.image_path.startsWith("http")
      ) {
        await supabase.storage.from("porto-media").remove([img.image_path]);
      }
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            href="/cms/projects"
            className="rounded-lg border border-border px-3 py-1.5 text-sm hover:bg-muted"
          >
            ← Kembali
          </Link>
          <h1 className="text-xl font-semibold">Edit Project</h1>
        </div>
        {msg && <p className="text-sm text-secondary">{msg}</p>}
      </div>

      <section className="space-y-4 rounded-2xl border border-border bg-card p-5">
        <h2 className="font-semibold">Info</h2>

        <Field label="Judul">
          <input
            className={inputCls}
            value={form.title}
            onChange={(e) => set("title", e.target.value)}
          />
        </Field>
        <Field label="Subtitle">
          <input
            className={inputCls}
            value={form.subtitle}
            onChange={(e) => set("subtitle", e.target.value)}
          />
        </Field>
        <Field label="Grup di website">
          <select
            className={inputCls}
            value={form.segment}
            onChange={(e) => set("segment", e.target.value)}
          >
            {SEGMENTS.map((s) => (
              <option key={s.key} value={s.key}>
                {s.title}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Kategori">
          <input
            className={inputCls}
            value={form.category}
            onChange={(e) => set("category", e.target.value)}
          />
        </Field>
        <Field label="Deskripsi">
          <textarea
            rows={4}
            className={inputCls}
            value={form.description}
            onChange={(e) => set("description", e.target.value)}
          />
        </Field>
        <Field label="Tech stack (pisahkan dengan koma)">
          <input
            className={inputCls}
            value={form.technologies}
            onChange={(e) => set("technologies", e.target.value)}
          />
        </Field>
        <Field label="Key features (satu per baris)">
          <textarea
            rows={5}
            className={inputCls}
            value={form.features}
            onChange={(e) => set("features", e.target.value)}
          />
        </Field>
        <Field label="Live URL">
          <input
            className={inputCls}
            value={form.live_url}
            onChange={(e) => set("live_url", e.target.value)}
          />
        </Field>
        <Field label="GitHub URL">
          <input
            className={inputCls}
            value={form.github_url}
            onChange={(e) => set("github_url", e.target.value)}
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

      <section className="space-y-4 rounded-2xl border border-border bg-card p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-semibold">Gambar</h2>
          <div className="flex flex-wrap items-center gap-2">
            {images.length > 0 && (
              <button
                type="button"
                onClick={toggleAll}
                className="rounded-lg border border-border px-3 py-1.5 text-sm hover:bg-muted"
              >
                {selected.length === images.length
                  ? "Batal pilih"
                  : "Pilih semua"}
              </button>
            )}
            {selected.length > 0 && (
              <button
                type="button"
                onClick={removeSelected}
                className="rounded-lg border border-border px-3 py-1.5 text-sm text-red-500 hover:bg-muted"
              >
                Hapus terpilih ({selected.length})
              </button>
            )}
            <label className="cursor-pointer rounded-lg border border-border px-3 py-1.5 text-sm hover:bg-muted">
              Upload banyak
              <input
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={(e) => {
                  addMany(e.target.files);
                  e.target.value = "";
                }}
              />
            </label>
            <ImageInput choosable label="+ Tambah gambar" onSelect={addImage} />
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {images.map((img, i) => (
            <div
              key={img.id}
              className="space-y-2 rounded-xl border border-border p-2"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={mediaUrl(img.image_path)}
                alt=""
                className="aspect-video w-full rounded-lg bg-muted object-contain"
              />
              <div className="flex items-center gap-2">
                <label className="flex items-center gap-2 text-xs text-secondary">
                  <input
                    type="checkbox"
                    checked={selected.includes(img.id)}
                    onChange={() => toggleSelect(img.id)}
                  />
                  #{i + 1}
                </label>
                <div className="ml-auto flex gap-2">
                  <button
                    onClick={() => startEdit(img)}
                    className="rounded-lg border border-border px-3 py-1 text-sm hover:bg-muted"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => moveImage(i, -1)}
                    disabled={i === 0}
                    className="rounded-lg border border-border px-2.5 py-1 text-sm hover:bg-muted disabled:opacity-30"
                  >
                    ↑
                  </button>
                  <button
                    onClick={() => moveImage(i, 1)}
                    disabled={i === images.length - 1}
                    className="rounded-lg border border-border px-2.5 py-1 text-sm hover:bg-muted disabled:opacity-30"
                  >
                    ↓
                  </button>
                  <button
                    onClick={() => removeImage(img)}
                    className="rounded-lg border border-border px-3 py-1 text-sm text-red-500 hover:bg-muted"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      {editing && (
        <CropModal
          src={editing.src}
          fileName={editing.img.image_path.split("/").pop() ?? "image"}
          choosable
          startNatural
          onCancel={closeEdit}
          onApply={applyEdit}
        />
      )}
    </div>
  );
}
