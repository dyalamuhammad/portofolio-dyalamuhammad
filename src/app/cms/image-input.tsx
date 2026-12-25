"use client";

import { useEffect, useRef, useState } from "react";
import Cropper, { type Area } from "react-easy-crop";

const PRESETS = [
  { label: "16:9", value: 16 / 9 },
  { label: "9:16 Mobile", value: 9 / 16 },
  { label: "4:3", value: 4 / 3 },
  { label: "1:1", value: 1 },
];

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

export function CropModal({
  src,
  fileName,
  aspect = 1,
  round = false,
  choosable = false,
  startNatural = false,
  onCancel,
  onApply,
}: {
  src: string;
  fileName: string;
  aspect?: number;
  round?: boolean;
  choosable?: boolean;
  startNatural?: boolean;
  onCancel: () => void;
  onApply: (file: File) => void;
}) {
  const [natural, setNatural] = useState<number | null>(null);
  const [ratio, setRatio] = useState(aspect);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [area, setArea] = useState<Area | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.onload = () => {
      const n = img.naturalWidth / img.naturalHeight;
      setNatural(n);
      setRatio(startNatural ? n : choosable ? 16 / 9 : aspect);
    };
    img.src = src;
  }, [src, startNatural, choosable, aspect]);

  const apply = async () => {
    if (!area) return;
    setBusy(true);
    try {
      onApply(await cropToFile(src, area, fileName));
    } finally {
      setBusy(false);
    }
  };

  const options = [...PRESETS, { label: "Asli", value: natural ?? 1 }];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div className="w-full max-w-md space-y-4 rounded-2xl bg-card p-5">
        <h3 className="font-semibold">Atur gambar</h3>

        {natural === null ? (
          <p className="py-20 text-center text-sm text-secondary">Memuat...</p>
        ) : (
          <>
            {choosable && (
              <div className="flex flex-wrap gap-2">
                {options.map((o) => (
                  <button
                    key={o.label}
                    type="button"
                    onClick={() => {
                      setRatio(o.value);
                      setZoom(1);
                      setCrop({ x: 0, y: 0 });
                    }}
                    className={`rounded-full border px-3 py-1 text-xs font-medium ${
                      Math.abs(ratio - o.value) < 0.001
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border hover:bg-muted"
                    }`}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            )}

            <div className="relative h-80 overflow-hidden rounded-xl bg-black">
              <Cropper
                image={src}
                crop={crop}
                zoom={zoom}
                aspect={ratio}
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
          </>
        )}

        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-border px-4 py-2 text-sm hover:bg-muted"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={apply}
            disabled={busy || natural === null}
            className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-50"
          >
            {busy ? "Memproses..." : "Terapkan"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ImageInput({
  onSelect,
  aspect = 1,
  round = false,
  choosable = false,
  label = "Pilih foto",
}: {
  onSelect: (file: File) => void;
  aspect?: number;
  round?: boolean;
  choosable?: boolean;
  label?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [picked, setPicked] = useState<{ src: string; name: string } | null>(
    null,
  );

  const close = () => {
    if (picked) URL.revokeObjectURL(picked.src);
    setPicked(null);
    if (inputRef.current) inputRef.current.value = "";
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
          setPicked({ src: URL.createObjectURL(file), name: file.name });
        }}
      />
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="rounded-lg border border-border px-3 py-1.5 text-sm hover:bg-muted"
      >
        {label}
      </button>

      {picked && (
        <CropModal
          src={picked.src}
          fileName={picked.name}
          aspect={aspect}
          round={round}
          choosable={choosable}
          onCancel={close}
          onApply={(file) => {
            onSelect(file);
            close();
          }}
        />
      )}
    </>
  );
}
