"use client";

import { useState, useTransition } from "react";

type ThemeData = {
  colors: {
    brandRed: string;
    brandOrange: string;
    brandCream: string;
    brandOlive: string;
    brandDark: string;
    brandGray: string;
    divider: string;
  };
  fontKey: string;
};

const COLOR_LABELS: Record<keyof ThemeData["colors"], string> = {
  brandRed: "Brand Red",
  brandOrange: "Brand Orange",
  brandCream: "Brand Cream",
  brandOlive: "Brand Olive",
  brandDark: "Brand Dark",
  brandGray: "Brand Gray",
  divider: "Divider",
};

const FONTS = [
  { key: "montserrat", label: "Montserrat" },
  { key: "inter", label: "Inter" },
  { key: "jakarta", label: "Plus Jakarta Sans" },
];

export default function ThemeForm({
  initialData,
  onSave,
}: {
  initialData: ThemeData;
  onSave: (data: ThemeData) => Promise<void>;
}) {
  const [data, setData] = useState(initialData);
  const [pending, startTransition] = useTransition();
  const [saved, setSaved] = useState(false);

  function setColor(key: keyof ThemeData["colors"], value: string) {
    setSaved(false);
    setData((d) => ({ ...d, colors: { ...d.colors, [key]: value } }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    startTransition(async () => {
      await onSave(data);
      setSaved(true);
    });
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
      <div>
        <p className="text-sm font-medium text-gray-700">Warna Brand</p>
        <p className="text-xs text-gray-400">
          Diterapkan di seluruh landing page begitu di-publish — tanpa perlu build ulang.
        </p>
        <div className="mt-3 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {(Object.keys(data.colors) as (keyof ThemeData["colors"])[]).map((key) => (
            <div key={key} className="flex items-center gap-2">
              <input
                type="color"
                value={data.colors[key]}
                onChange={(e) => setColor(key, e.target.value)}
                className="h-9 w-9 flex-none cursor-pointer rounded border border-gray-300"
              />
              <div className="text-xs">
                <div className="font-medium text-gray-700">{COLOR_LABELS[key]}</div>
                <div className="text-gray-400">{data.colors[key]}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Font</label>
        <select
          value={data.fontKey}
          onChange={(e) => {
            setSaved(false);
            setData((d) => ({ ...d, fontKey: e.target.value }));
          }}
          className="mt-1 block w-full max-w-xs rounded-md border border-gray-300 px-3 py-2 text-sm"
        >
          {FONTS.map((f) => (
            <option key={f.key} value={f.key}>
              {f.label}
            </option>
          ))}
        </select>
        <p className="mt-1 text-xs text-gray-400">
          Pilihan font terbatas pada 3 font ini karena dimuat saat build. Menambah font baru perlu perubahan kode kecil.
        </p>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={pending}
          className="rounded-md bg-gray-900 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
        >
          {pending ? "Menyimpan…" : "Simpan Draft"}
        </button>
        {saved && !pending && <span className="text-sm text-green-600">Draft tersimpan.</span>}
      </div>
    </form>
  );
}
