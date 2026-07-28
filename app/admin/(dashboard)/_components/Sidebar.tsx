import Link from "next/link";
import { SECTION_KEYS, COLLECTION_NAMES } from "@/lib/content";
import { SECTION_LABELS } from "@/lib/section-fields";
import { COLLECTION_LABELS } from "@/lib/collection-fields";
import LogoutButton from "./LogoutButton";

export default function Sidebar() {
  const contentSections = SECTION_KEYS.filter((k) => k !== "theme");

  return (
    <aside className="flex w-64 flex-none flex-col border-r border-gray-200 bg-white">
      <div className="border-b border-gray-200 px-5 py-4">
        <Link href="/" className="text-lg font-bold tracking-tight text-gray-900">
          LINKAR CMS
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 text-sm">
        <p className="px-2 text-xs font-semibold uppercase tracking-wide text-gray-400">Sections</p>
        <ul className="mt-2 space-y-0.5">
          {contentSections.map((key) => (
            <li key={key}>
              <Link href={`/sections/${key}`} className="block rounded-md px-2 py-1.5 text-gray-700 hover:bg-gray-100">
                {SECTION_LABELS[key]}
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-6 px-2 text-xs font-semibold uppercase tracking-wide text-gray-400">Collections</p>
        <ul className="mt-2 space-y-0.5">
          {COLLECTION_NAMES.map((name) => (
            <li key={name}>
              <Link href={`/collections/${name}`} className="block rounded-md px-2 py-1.5 text-gray-700 hover:bg-gray-100">
                {COLLECTION_LABELS[name]}
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-6 px-2 text-xs font-semibold uppercase tracking-wide text-gray-400">Lainnya</p>
        <ul className="mt-2 space-y-0.5">
          <li>
            <Link href="/media" className="block rounded-md px-2 py-1.5 text-gray-700 hover:bg-gray-100">
              Media Library
            </Link>
          </li>
          <li>
            <Link href="/sections/theme" className="block rounded-md px-2 py-1.5 text-gray-700 hover:bg-gray-100">
              Typografi & Warna
            </Link>
          </li>
          <li>
            <Link href="/preview" className="block rounded-md px-2 py-1.5 text-gray-700 hover:bg-gray-100">
              Preview Draft
            </Link>
          </li>
        </ul>
      </nav>

      <div className="border-t border-gray-200 p-3">
        <LogoutButton />
      </div>
    </aside>
  );
}
