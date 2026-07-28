import { getDb } from "./db";

export const SECTION_KEYS = [
  "navbar",
  "hero",
  "about",
  "commitment",
  "experience",
  "landscape_cta",
  "footer",
  "theme",
] as const;
export type SectionKey = (typeof SECTION_KEYS)[number];

export const COLLECTION_NAMES = [
  "partners",
  "lines",
  "stats_angka",
  "stats_pasar",
  "komitmen",
  "stories",
  "gallery",
  "footer_columns",
] as const;
export type CollectionName = (typeof COLLECTION_NAMES)[number];

export type Status =
  | "draft"
  | "published"
  | "unpublished-changes"
  | "pending-removal";

function statusOf(
  draftJson: string,
  publishedJson: string | null,
  deleted = false
): Status {
  if (deleted) return "pending-removal";
  if (publishedJson === null) return "draft";
  return publishedJson === draftJson ? "published" : "unpublished-changes";
}

type SectionRow = { draft_json: string; published_json: string | null };

export function getSection<T = Record<string, unknown>>(
  key: SectionKey,
  draft: boolean
): T {
  const row = getDb()
    .prepare("SELECT draft_json, published_json FROM sections WHERE key = ?")
    .get(key) as SectionRow | undefined;
  if (!row) throw new Error(`Unknown section: ${key}`);
  return JSON.parse(draft ? row.draft_json : row.published_json ?? row.draft_json);
}

export function getSectionStatus(key: SectionKey): Status {
  const row = getDb()
    .prepare("SELECT draft_json, published_json FROM sections WHERE key = ?")
    .get(key) as SectionRow;
  return statusOf(row.draft_json, row.published_json);
}

export function saveSectionDraft(key: SectionKey, data: unknown) {
  getDb()
    .prepare("UPDATE sections SET draft_json = ?, updated_at = ? WHERE key = ?")
    .run(JSON.stringify(data), new Date().toISOString(), key);
}

type ItemRow = {
  id: number;
  draft_json: string;
  published_json: string | null;
  deleted_draft: number;
};

export function getCollection<T = Record<string, unknown>>(
  name: CollectionName,
  draft: boolean
): Array<T & { id: number }> {
  const rows = getDb()
    .prepare(
      "SELECT id, draft_json, published_json, deleted_draft FROM collection_items WHERE collection = ? ORDER BY sort_order"
    )
    .all(name) as ItemRow[];
  return rows
    .filter((r) => (draft ? !r.deleted_draft : r.published_json !== null))
    .map((r) => ({
      id: r.id,
      ...JSON.parse(draft ? r.draft_json : (r.published_json as string)),
    })) as Array<T & { id: number }>;
}

export function getCollectionWithStatus<T = Record<string, unknown>>(
  name: CollectionName
): Array<{ id: number; data: T; status: Status }> {
  const rows = getDb()
    .prepare(
      "SELECT id, draft_json, published_json, deleted_draft FROM collection_items WHERE collection = ? ORDER BY sort_order"
    )
    .all(name) as ItemRow[];
  return rows.map((r) => ({
    id: r.id,
    data: JSON.parse(r.draft_json),
    status: statusOf(r.draft_json, r.published_json, !!r.deleted_draft),
  }));
}

export function getCollectionItem<T = Record<string, unknown>>(
  id: number
): T & { id: number } {
  const row = getDb()
    .prepare("SELECT id, draft_json FROM collection_items WHERE id = ?")
    .get(id) as { id: number; draft_json: string } | undefined;
  if (!row) throw new Error(`Unknown collection item: ${id}`);
  return { id: row.id, ...JSON.parse(row.draft_json) };
}

export function createCollectionItem(name: CollectionName, data: unknown) {
  const db = getDb();
  const maxOrder = (
    db
      .prepare(
        "SELECT MAX(sort_order) as m FROM collection_items WHERE collection = ?"
      )
      .get(name) as { m: number | null }
  ).m;
  const now = new Date().toISOString();
  db.prepare(
    `INSERT INTO collection_items (collection, sort_order, draft_json, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?)`
  ).run(name, (maxOrder ?? -1) + 1, JSON.stringify(data), now, now);
}

export function updateCollectionItemDraft(id: number, data: unknown) {
  getDb()
    .prepare("UPDATE collection_items SET draft_json = ?, updated_at = ? WHERE id = ?")
    .run(JSON.stringify(data), new Date().toISOString(), id);
}

// Never-published items are hard-deleted immediately; published ones are
// flagged so the removal only takes effect on the next publish (mirrors
// how edits work — nothing live changes until Publish is pressed).
export function deleteCollectionItemDraft(id: number) {
  const db = getDb();
  const row = db
    .prepare("SELECT published_json FROM collection_items WHERE id = ?")
    .get(id) as { published_json: string | null } | undefined;
  if (!row) return;
  if (row.published_json === null) {
    db.prepare("DELETE FROM collection_items WHERE id = ?").run(id);
  } else {
    db.prepare("UPDATE collection_items SET deleted_draft = 1 WHERE id = ?").run(id);
  }
}

export function restoreCollectionItemDraft(id: number) {
  getDb()
    .prepare("UPDATE collection_items SET deleted_draft = 0 WHERE id = ?")
    .run(id);
}

export function moveCollectionItem(
  name: CollectionName,
  id: number,
  direction: "up" | "down"
) {
  const db = getDb();
  const items = db
    .prepare(
      "SELECT id, sort_order FROM collection_items WHERE collection = ? ORDER BY sort_order"
    )
    .all(name) as { id: number; sort_order: number }[];
  const idx = items.findIndex((i) => i.id === id);
  const swapWith = direction === "up" ? idx - 1 : idx + 1;
  if (idx === -1 || swapWith < 0 || swapWith >= items.length) return;
  const a = items[idx];
  const b = items[swapWith];
  db.transaction(() => {
    db.prepare("UPDATE collection_items SET sort_order = ? WHERE id = ?").run(
      b.sort_order,
      a.id
    );
    db.prepare("UPDATE collection_items SET sort_order = ? WHERE id = ?").run(
      a.sort_order,
      b.id
    );
  })();
}

export function publishAll() {
  const db = getDb();
  const now = new Date().toISOString();
  db.transaction(() => {
    db.prepare("UPDATE sections SET published_json = draft_json, published_at = ?").run(
      now
    );
    db.prepare("DELETE FROM collection_items WHERE deleted_draft = 1").run();
    db.prepare(
      "UPDATE collection_items SET published_json = draft_json, published_at = ?"
    ).run(now);
  })();
}

export function hasUnpublishedChanges(): boolean {
  const db = getDb();
  const sectionDiff = db
    .prepare(
      "SELECT COUNT(*) as c FROM sections WHERE published_json IS NULL OR published_json != draft_json"
    )
    .get() as { c: number };
  const itemDiff = db
    .prepare(
      "SELECT COUNT(*) as c FROM collection_items WHERE published_json IS NULL OR published_json != draft_json OR deleted_draft = 1"
    )
    .get() as { c: number };
  return sectionDiff.c > 0 || itemDiff.c > 0;
}
