import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";
import { SECTION_SEED, COLLECTION_SEED } from "./seed-data";

const DATABASE_PATH =
  process.env.DATABASE_PATH ||
  path.join(/* turbopackIgnore: true */ process.cwd(), "data", "linkar.db");

function seed(db: Database.Database) {
  const now = new Date().toISOString();
  const insertSection = db.prepare(
    `INSERT INTO sections (key, draft_json, published_json, updated_at, published_at)
     VALUES (?, ?, ?, ?, ?)`
  );
  const insertItem = db.prepare(
    `INSERT INTO collection_items
       (collection, sort_order, draft_json, published_json, created_at, updated_at, published_at)
     VALUES (?, ?, ?, ?, ?, ?, ?)`
  );

  db.transaction(() => {
    for (const [key, data] of Object.entries(SECTION_SEED)) {
      const json = JSON.stringify(data);
      insertSection.run(key, json, json, now, now);
    }
    for (const [collection, items] of Object.entries(COLLECTION_SEED)) {
      items.forEach((item, i) => {
        const json = JSON.stringify(item);
        insertItem.run(collection, i, json, json, now, now, now);
      });
    }
  })();
}

function open(): Database.Database {
  const isNew = !fs.existsSync(DATABASE_PATH);
  fs.mkdirSync(path.dirname(DATABASE_PATH), { recursive: true });

  const db = new Database(DATABASE_PATH);
  db.pragma("journal_mode = WAL");

  db.exec(`
    CREATE TABLE IF NOT EXISTS sections (
      key             TEXT PRIMARY KEY,
      draft_json      TEXT NOT NULL,
      published_json  TEXT,
      updated_at      TEXT NOT NULL,
      published_at    TEXT
    );

    CREATE TABLE IF NOT EXISTS collection_items (
      id             INTEGER PRIMARY KEY AUTOINCREMENT,
      collection     TEXT NOT NULL,
      sort_order     INTEGER NOT NULL DEFAULT 0,
      draft_json     TEXT NOT NULL,
      published_json TEXT,
      deleted_draft  INTEGER NOT NULL DEFAULT 0,
      created_at     TEXT NOT NULL,
      updated_at     TEXT NOT NULL,
      published_at   TEXT
    );
    CREATE INDEX IF NOT EXISTS idx_collection_items_col
      ON collection_items(collection, sort_order);

    CREATE TABLE IF NOT EXISTS media (
      id            INTEGER PRIMARY KEY AUTOINCREMENT,
      filename      TEXT NOT NULL UNIQUE,
      original_name TEXT NOT NULL,
      mime          TEXT NOT NULL,
      kind          TEXT NOT NULL CHECK (kind IN ('image','video','other')),
      size_bytes    INTEGER NOT NULL,
      alt           TEXT,
      created_at    TEXT NOT NULL
    );
  `);

  if (isNew) seed(db);
  return db;
}

let instance: Database.Database | null = null;

export function getDb(): Database.Database {
  if (!instance) instance = open();
  return instance;
}
