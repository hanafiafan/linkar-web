import { notFound } from "next/navigation";
import { COLLECTION_NAMES, getCollectionItem, type CollectionName } from "@/lib/content";
import { COLLECTION_FIELDS, COLLECTION_LABELS } from "@/lib/collection-fields";
import { listMedia } from "@/lib/media";
import CollectionItemForm from "../../_forms/CollectionItemForm";
import { updateItem } from "../actions";

export default async function EditCollectionItemPage({
  params,
}: {
  params: Promise<{ name: string; id: string }>;
}) {
  const { name, id } = await params;
  if (!(COLLECTION_NAMES as readonly string[]).includes(name)) notFound();
  const collectionName = name as CollectionName;

  let item;
  try {
    item = getCollectionItem(Number(id));
  } catch {
    notFound();
  }

  const boundUpdate = updateItem.bind(null, collectionName, Number(id));

  return (
    <div>
      <h1 className="mb-6 text-xl font-semibold text-gray-900">
        Edit — {COLLECTION_LABELS[collectionName]}
      </h1>
      <CollectionItemForm
        fields={COLLECTION_FIELDS[collectionName]}
        initialData={item as Record<string, unknown>}
        media={listMedia()}
        onSave={boundUpdate}
      />
    </div>
  );
}
