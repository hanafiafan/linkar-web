"use client";

import { useRef, useState, useTransition } from "react";
import type { MediaRow } from "@/lib/media";
import { uploadMedia } from "../media/actions";

function isVideo(url: string) {
  return /\.(mp4|webm|mov)$/i.test(url);
}

export default function MediaPickerField({
  value,
  onChange,
  media,
}: {
  value: string;
  onChange: (url: string) => void;
  media: MediaRow[];
}) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    const formData = new FormData();
    formData.set("file", file);
    startTransition(async () => {
      const result = await uploadMedia(formData);
      if ("error" in result) {
        setError(result.error);
      } else {
        onChange(result.url);
      }
      if (fileRef.current) fileRef.current.value = "";
    });
  }

  return (
    <div className="mt-1 space-y-2">
      <div className="flex items-center gap-3">
        <div className="flex h-16 w-16 flex-none items-center justify-center overflow-hidden rounded-md border border-gray-200 bg-gray-50">
          {value ? (
            isVideo(value) ? (
              // eslint-disable-next-line jsx-a11y/media-has-caption
              <video src={value} className="h-full w-full object-cover" muted />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={value} alt="" className="h-full w-full object-cover" />
            )
          ) : (
            <span className="text-xs text-gray-400">kosong</span>
          )}
        </div>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="/img/... atau /media/..."
          className="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
        />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <input ref={fileRef} type="file" accept="image/*,video/*" onChange={handleFile} className="text-xs" />
        {pending && <span className="text-xs text-gray-500">Mengunggah…</span>}
        {error && <span className="text-xs text-red-600">{error}</span>}
      </div>

      {media.length > 0 && (
        <select
          value=""
          onChange={(e) => e.target.value && onChange(e.target.value)}
          className="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-600"
        >
          <option value="">Pilih dari Media Library…</option>
          {media.map((m) => (
            <option key={m.id} value={`/media/${m.filename}`}>
              {m.original_name} ({m.kind})
            </option>
          ))}
        </select>
      )}
    </div>
  );
}
