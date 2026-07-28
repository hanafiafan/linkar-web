import Link from "next/link";
import { notFound } from "next/navigation";
import { COLLECTION_NAMES, getCollectionWithStatus, type CollectionName } from "@/lib/content";
import { COLLECTION_LABELS, previewOf } from "@/lib/collection-fields";
import StatusBadge from "../../_components/StatusBadge";
import { deleteItem, moveItem, restoreItem } from "./actions";

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  const { name } = await params;
  if (!(COLLECTION_NAMES as readonly string[]).includes(name)) notFound();
  const collectionName = name as CollectionName;

  const items = getCollectionWithStatus(collectionName);
  const moveUp = moveItem.bind(null, collectionName);
  const del = deleteItem.bind(null, collectionName);
  const restore = restoreItem.bind(null, collectionName);

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-xl font-semibold text-gray-900">{COLLECTION_LABELS[collectionName]}</h1>
        <Link
          href={`/collections/${collectionName}/new`}
          className="rounded-md bg-gray-900 px-4 py-2 text-sm font-semibold text-white"
        >
          + Tambah
        </Link>
      </div>

      <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <tbody className="divide-y divide-gray-100">
            {items.map((item, i) => (
              <tr key={item.id}>
                <td className="w-24 px-4 py-3 align-top">
                  <div className="flex gap-1">
                    <form action={moveUp.bind(null, item.id, "up")}>
                      <button
                        type="submit"
                        disabled={i === 0}
                        className="rounded border border-gray-200 px-1.5 py-0.5 text-xs text-gray-500 disabled:opacity-30"
                      >
                        ↑
                      </button>
                    </form>
                    <form action={moveUp.bind(null, item.id, "down")}>
                      <button
                        type="submit"
                        disabled={i === items.length - 1}
                        className="rounded border border-gray-200 px-1.5 py-0.5 text-xs text-gray-500 disabled:opacity-30"
                      >
                        ↓
                      </button>
                    </form>
                  </div>
                </td>
                <td className="px-4 py-3 align-top text-gray-700">{previewOf(collectionName, item.data)}</td>
                <td className="w-40 px-4 py-3 align-top">
                  <StatusBadge status={item.status} />
                </td>
                <td className="w-44 px-4 py-3 align-top text-right">
                  <div className="flex justify-end gap-3">
                    <Link href={`/collections/${collectionName}/${item.id}`} className="text-sm text-gray-600 hover:underline">
                      Edit
                    </Link>
                    {item.status === "pending-removal" ? (
                      <form action={restore.bind(null, item.id)}>
                        <button type="submit" className="text-sm text-gray-600 hover:underline">
                          Batalkan hapus
                        </button>
                      </form>
                    ) : (
                      <form action={del.bind(null, item.id)}>
                        <button type="submit" className="text-sm text-red-600 hover:underline">
                          Hapus
                        </button>
                      </form>
                    )}
                  </div>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-sm text-gray-400">
                  Belum ada item.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
