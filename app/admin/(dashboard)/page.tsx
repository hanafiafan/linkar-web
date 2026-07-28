import Link from "next/link";
import {
  COLLECTION_NAMES,
  SECTION_KEYS,
  getCollectionWithStatus,
  getSectionStatus,
  hasUnpublishedChanges,
} from "@/lib/content";
import { COLLECTION_LABELS } from "@/lib/collection-fields";
import { SECTION_LABELS } from "@/lib/section-fields";
import StatusBadge from "./_components/StatusBadge";
import { publishSite } from "./actions";

export default async function DashboardPage() {
  const dirty = hasUnpublishedChanges();

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-xl font-semibold text-gray-900">Ringkasan Konten</h1>
        <div className="flex items-center gap-3">
          <Link href="/preview" className="rounded-md border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700">
            Preview Draft
          </Link>
          <form action={publishSite}>
            <button
              type="submit"
              disabled={!dirty}
              className="rounded-md bg-brand-red px-4 py-2 text-sm font-semibold text-white disabled:opacity-40"
            >
              Publish Site
            </button>
          </form>
        </div>
      </div>

      {!dirty && (
        <p className="mb-6 rounded-md bg-green-50 px-4 py-2 text-sm text-green-700">
          Semua konten sudah published dan up to date.
        </p>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        <section>
          <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-gray-400">Sections</h2>
          <div className="divide-y divide-gray-100 rounded-lg border border-gray-200 bg-white">
            {SECTION_KEYS.map((key) => (
              <Link key={key} href={`/sections/${key}`} className="flex items-center justify-between px-4 py-3 hover:bg-gray-50">
                <span className="text-sm text-gray-700">{SECTION_LABELS[key]}</span>
                <StatusBadge status={getSectionStatus(key)} />
              </Link>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-gray-400">Collections</h2>
          <div className="divide-y divide-gray-100 rounded-lg border border-gray-200 bg-white">
            {COLLECTION_NAMES.map((name) => {
              const items = getCollectionWithStatus(name);
              const changed = items.filter((i) => i.status !== "published").length;
              return (
                <Link key={name} href={`/collections/${name}`} className="flex items-center justify-between px-4 py-3 hover:bg-gray-50">
                  <span className="text-sm text-gray-700">{COLLECTION_LABELS[name]}</span>
                  <span className="text-xs text-gray-400">
                    {items.length} item{changed > 0 ? ` · ${changed} belum published` : ""}
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
