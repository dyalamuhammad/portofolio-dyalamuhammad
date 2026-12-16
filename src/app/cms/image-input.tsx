"use client";

import { useRef, useState } from "react";
import Cropper, { type Area } from "react-easy-crop";

async function cropToFile(src: string, area: Area, name: string) {
  const img = new Image();
  img.src = src;
  await new Promise((ok, fail) => {
    img.onload = ok;
    img.onerror = fail;
  });

  const scale = Math.min(1, 1200 / Math.max(area.width, area.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(area.width * scale);
  canvas.height = Math.round(area.height * scale);

  canvas
    .getContext("2d")!
    .drawImage(
      img,
      area.x,
      area.y,
      area.width,
      area.height,
      0,
      0,
      canvas.width,
      canvas.height,
    );

  const blob = await new Promise<Blob>((ok, fail) =>
    canvas.toBlob((b) => (b ? ok(b) : fail()), "image/jpeg", 0.9),
  );
  return new File([blob], name.replace(/\.[^.]+$/, "") + ".jpg", {
    type: "image/jpeg",
  });
}

export default function ImageInput({
  onSelect,
  aspect = 1,
  round = false,
  label = "Pilih foto",
}: {
  onSelect: (file: File) => void;
  aspect?: number;
  round?: boolean;
  label?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [fileName, setFileName] = useState("image");
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [area, setArea] = useState<Area | null>(null);
  const [busy, setBusy] = useState(false);

  const close = () => {
    if (src) URL.revokeObjectURL(src);
    setSrc(null);
    setZoom(1);
    setCrop({ x: 0, y: 0 });
    if (inputRef.current) inputRef.current.value = "";
  };

  const apply = async () => {
    if (!src || !area) return;
    setBusy(true);
    try {
      onSelect(await cropToFile(src, area, fileName));
      close();
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          setFileName(file.name);
          setSrc(URL.createObjectURL(file));
        }}
      />
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="rounded-lg border border-border px-3 py-1.5 text-sm hover:bg-muted"
      >
        {label}
      </button>

      {src && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md space-y-4 rounded-2xl bg-card p-5">
            <h3 className="font-semibold">Atur gambar</h3>

            <div className="relative h-72 overflow-hidden rounded-xl bg-black">
              <Cropper
                image={src}
                crop={crop}
                zoom={zoom}
                aspect={aspect}
                cropShape={round ? "round" : "rect"}
                onCropChange={setCrop}
                onZoomChange={setZoom}
                onCropComplete={(_, px) => setArea(px)}
              />
            </div>

            <input
              type="range"
              min={1}
              max={3}
              step={0.05}
              value={zoom}
              onChange={(e) => setZoom(Number(e.target.value))}
              className="w-full"
            />

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={close}
                className="rounded-lg border border-border px-4 py-2 text-sm hover:bg-muted"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={apply}
                disabled={busy}
                className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-50"
              >
                {busy ? "Memproses..." : "Terapkan"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
