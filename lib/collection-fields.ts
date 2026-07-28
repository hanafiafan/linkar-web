import type { CollectionName } from "./content";

// Collection items are homogeneous rows (2-4 simple fields each) — one
// small field-config map drives a single generic list/edit UI instead of
// 7 near-identical hand-written CRUD page pairs. Sections (which have very
// different bespoke layouts) still get their own hand-written forms.
export type FieldType = "text" | "textarea" | "image" | "lines";

export type FieldDef = { key: string; label: string; type: FieldType };

export const COLLECTION_LABELS: Record<CollectionName, string> = {
  partners: "Partner / Logo Cloud",
  lines: "Tiga Lini Usaha",
  stats_angka: "Linkar dalam Angka",
  stats_pasar: "Statistik Pasar",
  komitmen: "Komitmen Kami",
  stories: "Cerita Komunitas",
  gallery: "Galeri Aktivasi",
  footer_columns: "Kolom Footer",
};

export const COLLECTION_FIELDS: Record<CollectionName, FieldDef[]> = {
  partners: [
    { key: "name", label: "Nama Partner", type: "text" },
    { key: "src", label: "Logo", type: "image" },
  ],
  lines: [
    { key: "title", label: "Judul", type: "text" },
    { key: "who", label: "Entitas", type: "text" },
    { key: "body", label: "Deskripsi", type: "textarea" },
  ],
  stats_angka: [
    { key: "v", label: "Angka", type: "text" },
    { key: "l", label: "Label", type: "text" },
  ],
  stats_pasar: [
    { key: "v", label: "Angka", type: "text" },
    { key: "l", label: "Label", type: "text" },
    { key: "s", label: "Sublabel", type: "text" },
  ],
  komitmen: [
    { key: "title", label: "Judul", type: "text" },
    { key: "body", label: "Deskripsi", type: "textarea" },
  ],
  stories: [
    { key: "text", label: "Cerita", type: "textarea" },
    { key: "img", label: "Foto", type: "image" },
  ],
  gallery: [{ key: "src", label: "Foto", type: "image" }],
  footer_columns: [
    { key: "h", label: "Judul Kolom", type: "text" },
    { key: "links", label: "Daftar Link (satu per baris)", type: "lines" },
  ],
};

// A short preview string for the list table (first text-ish field).
export function previewOf(name: CollectionName, data: Record<string, unknown>): string {
  const fields = COLLECTION_FIELDS[name];
  const firstText = fields.find((f) => f.type === "text" || f.type === "textarea");
  if (firstText) {
    const value = String(data[firstText.key] ?? "");
    return value.length > 60 ? value.slice(0, 60) + "…" : value;
  }
  return `#${Object.values(data)[0] ?? ""}`;
}
