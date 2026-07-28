"use server";

import path from "node:path";
import crypto from "node:crypto";
import fs from "node:fs/promises";
import { verifyAdminSession } from "@/lib/dal";
import { revalidatePath } from "next/cache";
import {
  MAX_UPLOAD_BYTES,
  MEDIA_DIR,
  deleteMedia,
  ensureMediaDir,
  insertMedia,
  kindFromMime,
} from "@/lib/media";

export async function uploadMedia(formData: FormData): Promise<{ url: string } | { error: string }> {
  await verifyAdminSession();

  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return { error: "Pilih file terlebih dahulu." };
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    return { error: "File terlalu besar (maks 200MB)." };
  }
  const kind = kindFromMime(file.type);
  if (!kind) {
    return { error: `Tipe file tidak didukung: ${file.type}` };
  }

  const ext = (file.name.split(".").pop() || "bin").toLowerCase().replace(/[^a-z0-9]/g, "");
  const filename = `${crypto.randomUUID()}.${ext}`;

  ensureMediaDir();
  await fs.writeFile(
    path.join(/* turbopackIgnore: true */ MEDIA_DIR, filename),
    Buffer.from(await file.arrayBuffer())
  );

  insertMedia({
    filename,
    original_name: file.name,
    mime: file.type,
    kind,
    size_bytes: file.size,
    alt: null,
    created_at: new Date().toISOString(),
  });

  revalidatePath("/admin/media");
  return { url: `/media/${filename}` };
}

// Plain-<form> variant for the media library's direct upload box, where the
// resulting URL isn't needed by the caller (unlike MediaPickerField, which
// calls uploadMedia() directly to get the URL back).
export async function uploadMediaForm(formData: FormData): Promise<void> {
  await uploadMedia(formData);
}

export async function deleteMediaAction(id: number) {
  await verifyAdminSession();
  deleteMedia(id);
  revalidatePath("/admin/media");
}
