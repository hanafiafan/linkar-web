"use client";

import { useState, useTransition } from "react";
import type { FieldDef } from "@/lib/collection-fields";
import type { MediaRow } from "@/lib/media";
import MediaPickerField from "../../_components/MediaPickerField";

type Data = Record<string, unknown>;

export default function CollectionItemForm({
  fields,
  initialData,
  media,
  onSave,
  submitLabel = "Simpan",
  onSuccessRedirect,
}: {
  fields: FieldDef[];
  initialData: Data;
  media: MediaRow[];
  onSave: (data: Data) => Promise<void>;
  submitLabel?: string;
  // Hard navigation after save — see createItem in ../[name]/actions.ts
  // for why this can't just be a redirect() inside the Server Action.
  onSuccessRedirect?: string;
}) {
  const [data, setData] = useState<Data>(initialData);
  const [pending, startTransition] = useTransition();
  const [saved, setSaved] = useState(false);

  function set(key: string, value: unknown) {
    setSaved(false);
    setData((d) => ({ ...d, [key]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    startTransition(async () => {
      await onSave(data);
      if (onSuccessRedirect) {
        window.location.href = onSuccessRedirect;
        return;
      }
      setSaved(true);
    });
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
      {fields.map((f) => (
        <div key={f.key}>
          <label className="block text-sm font-medium text-gray-700">{f.label}</label>
          {f.type === "text" && (
            <input
              type="text"
              value={String(data[f.key] ?? "")}
              onChange={(e) => set(f.key, e.target.value)}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
            />
          )}
          {f.type === "textarea" && (
            <textarea
              value={String(data[f.key] ?? "")}
              onChange={(e) => set(f.key, e.target.value)}
              rows={4}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
            />
          )}
          {f.type === "lines" && (
            <textarea
              value={((data[f.key] as string[]) ?? []).join("\n")}
              onChange={(e) => set(f.key, e.target.value.split("\n"))}
              rows={4}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
            />
          )}
          {f.type === "image" && (
            <MediaPickerField
              value={String(data[f.key] ?? "")}
              onChange={(url) => set(f.key, url)}
              media={media}
            />
          )}
        </div>
      ))}

      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={pending}
          className="rounded-md bg-gray-900 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
        >
          {pending ? "Menyimpan…" : submitLabel}
        </button>
        {saved && !pending && <span className="text-sm text-green-600">Tersimpan.</span>}
      </div>
    </form>
  );
}
