import fs from "node:fs";
import path from "node:path";
import { getDb } from "./db";

export const MEDIA_DIR =
  process.env.MEDIA_DIR ||
  path.join(/* turbopackIgnore: true */ process.cwd(), "data", "media");
export const MAX_UPLOAD_BYTES = 200 * 1024 * 1024; // 200MB — generous for video, still a real cap

export const FILENAME_RE = /^[a-zA-Z0-9_-]+\.[a-z0-9]+$/;

// Allow-list is the real trust boundary here (arbitrary upload = arbitrary
// file serving back out under this domain).
const ALLOWED_MIME: Record<string, "image" | "video" | "other"> = {
  "image/jpeg": "image",
  "image/png": "image",
  "image/webp": "image",
  "image/gif": "image",
  "image/svg+xml": "image",
  "video/mp4": "video",
  "video/webm": "video",
  "video/quicktime": "video",
};

export function kindFromMime(mime: string): "image" | "video" | "other" | null {
  return ALLOWED_MIME[mime] ?? null;
}

export function ensureMediaDir() {
  fs.mkdirSync(MEDIA_DIR, { recursive: true });
}

export type MediaRow = {
  id: number;
  filename: string;
  original_name: string;
  mime: string;
  kind: string;
  size_bytes: number;
  alt: string | null;
  created_at: string;
};

export function listMedia(): MediaRow[] {
  return getDb()
    .prepare("SELECT * FROM media ORDER BY created_at DESC")
    .all() as MediaRow[];
}

export function getMediaByFilename(filename: string): MediaRow | undefined {
  return getDb()
    .prepare("SELECT * FROM media WHERE filename = ?")
    .get(filename) as MediaRow | undefined;
}

export function insertMedia(row: Omit<MediaRow, "id">) {
  getDb()
    .prepare(
      `INSERT INTO media (filename, original_name, mime, kind, size_bytes, alt, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      row.filename,
      row.original_name,
      row.mime,
      row.kind,
      row.size_bytes,
      row.alt,
      row.created_at
    );
}

export function deleteMedia(id: number) {
  const db = getDb();
  const row = db.prepare("SELECT filename FROM media WHERE id = ?").get(id) as
    | { filename: string }
    | undefined;
  if (!row) return;
  db.prepare("DELETE FROM media WHERE id = ?").run(id);
  fs.rm(path.join(/* turbopackIgnore: true */ MEDIA_DIR, row.filename), { force: true }, () => {});
}
