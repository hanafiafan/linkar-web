import { notFound } from "next/navigation";
import { COLLECTION_NAMES, type CollectionName } from "@/lib/content";
import { COLLECTION_FIELDS, COLLECTION_LABELS } from "@/lib/collection-fields";
import { listMedia } from "@/lib/media";
import CollectionItemForm from "../../_forms/CollectionItemForm";
import { createItem } from "../actions";

export default async function NewCollectionItemPage({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  const { name } = await params;
  if (!(COLLECTION_NAMES as readonly string[]).includes(name)) notFound();
  const collectionName = name as CollectionName;

  const fields = COLLECTION_FIELDS[collectionName];
  const emptyData = Object.fromEntries(
    fields.map((f) => [f.key, f.type === "lines" ? [] : ""])
  );
  const boundCreate = createItem.bind(null, collectionName);

  return (
    <div>
      <h1 className="mb-6 text-xl font-semibold text-gray-900">
        Tambah — {COLLECTION_LABELS[collectionName]}
      </h1>
      <CollectionItemForm
        fields={fields}
        initialData={emptyData}
        media={listMedia()}
        onSave={boundCreate}
        submitLabel="Tambah Item"
        onSuccessRedirect={`/collections/${collectionName}`}
      />
    </div>
  );
}
