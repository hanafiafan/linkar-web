import type { SectionKey } from "./content";
import type { FieldDef } from "./collection-fields";

export const SECTION_LABELS: Record<SectionKey, string> = {
  navbar: "Navbar",
  hero: "Hero",
  about: "Tentang Kami",
  commitment: "Komitmen Kami",
  experience: "Pengalaman Pengguna",
  landscape_cta: "CTA Penutup",
  footer: "Footer",
  theme: "Typografi & Warna",
};

// `theme` isn't listed here — its shape (nested colors + font select) gets
// its own small ThemeForm instead of the generic field renderer.
export const SECTION_FIELDS: Partial<Record<SectionKey, FieldDef[]>> = {
  navbar: [
    { key: "logoText", label: "Teks Logo", type: "text" },
    { key: "ctaLabel", label: "Label Tombol CTA", type: "text" },
    { key: "ctaHref", label: "Link Tombol CTA", type: "text" },
  ],
  hero: [
    { key: "headlineLine1", label: "Judul — baris 1", type: "text" },
    { key: "headlineLine2", label: "Judul — baris 2", type: "text" },
    { key: "imageSrc", label: "Gambar Dashboard", type: "image" },
    { key: "imageAlt", label: "Alt Text Gambar", type: "text" },
  ],
  about: [
    { key: "eyebrow", label: "Eyebrow", type: "text" },
    { key: "headingPrefix", label: "Judul (bagian awal)", type: "text" },
    { key: "headingHighlight", label: "Judul (kata disorot merah)", type: "text" },
    { key: "bodyText", label: "Paragraf", type: "textarea" },
    { key: "linesHeading", label: "Judul: Tiga Lini Usaha", type: "text" },
    { key: "angkaHeading", label: "Judul: Linkar dalam Angka", type: "text" },
    { key: "kenapaEyebrow", label: "Eyebrow: Kenapa Sekarang", type: "text" },
    { key: "kenapaHeading", label: "Judul: Kenapa Sekarang", type: "text" },
  ],
  commitment: [
    { key: "heading", label: "Judul", type: "text" },
    { key: "imageSrc", label: "Foto", type: "image" },
    { key: "imageCaption", label: "Caption Foto", type: "text" },
  ],
  experience: [
    { key: "eyebrow", label: "Eyebrow", type: "text" },
    { key: "headingLine1", label: "Judul — baris 1", type: "text" },
    { key: "headingLine2", label: "Judul — baris 2", type: "text" },
    { key: "bodyText", label: "Paragraf", type: "textarea" },
    { key: "ctaLabel", label: "Label Tombol CTA", type: "text" },
    { key: "galleryHeading", label: "Judul Galeri", type: "text" },
    { key: "gallerySubcopy", label: "Subjudul Galeri", type: "textarea" },
  ],
  landscape_cta: [
    { key: "imageSrc", label: "Gambar Lanskap", type: "image" },
    { key: "heading", label: "Judul", type: "text" },
    { key: "bodyText", label: "Paragraf", type: "textarea" },
    { key: "ctaLabel", label: "Label Tombol CTA", type: "text" },
    { key: "ctaHref", label: "Link CTA (mis. mailto:...)", type: "text" },
  ],
  footer: [
    { key: "taglineText", label: "Tagline", type: "text" },
    { key: "descriptionText", label: "Deskripsi", type: "textarea" },
    { key: "sloganText", label: "Slogan", type: "text" },
    { key: "copyrightText", label: "Teks Copyright", type: "text" },
    { key: "rightsText", label: "Teks Rights", type: "text" },
  ],
};
