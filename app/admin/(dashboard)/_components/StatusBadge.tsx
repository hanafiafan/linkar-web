import type { Status } from "@/lib/content";

const STYLES: Record<Status, string> = {
  draft: "bg-gray-100 text-gray-600",
  published: "bg-green-100 text-green-700",
  "unpublished-changes": "bg-amber-100 text-amber-700",
  "pending-removal": "bg-red-100 text-red-700",
};

const LABELS: Record<Status, string> = {
  draft: "Draft",
  published: "Published",
  "unpublished-changes": "Ada perubahan",
  "pending-removal": "Akan dihapus",
};

export default function StatusBadge({ status }: { status: Status }) {
  return (
    <span className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium ${STYLES[status]}`}>
      {LABELS[status]}
    </span>
  );
}
