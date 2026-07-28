import { listMedia } from "@/lib/media";
import { deleteMediaAction, uploadMediaForm } from "./actions";

function formatSize(bytes: number) {
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default async function MediaLibraryPage() {
  const media = listMedia();

  return (
    <div>
      <h1 className="mb-6 text-xl font-semibold text-gray-900">Media Library</h1>

      <form action={uploadMediaForm} className="mb-8 flex items-center gap-3 rounded-lg border border-dashed border-gray-300 bg-white p-4">
        <input type="file" name="file" accept="image/*,video/*" required className="text-sm" />
        <button type="submit" className="rounded-md bg-gray-900 px-4 py-2 text-sm font-semibold text-white">
          Unggah
        </button>
        <span className="text-xs text-gray-400">Foto atau video, maks 200MB.</span>
      </form>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {media.map((m) => (
          <div key={m.id} className="overflow-hidden rounded-lg border border-gray-200 bg-white">
            <div className="flex aspect-square items-center justify-center bg-gray-50">
              {m.kind === "video" ? (
                // eslint-disable-next-line jsx-a11y/media-has-caption
                <video src={`/media/${m.filename}`} className="h-full w-full object-cover" muted />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={`/media/${m.filename}`} alt={m.original_name} className="h-full w-full object-cover" />
              )}
            </div>
            <div className="p-2">
              <p className="truncate text-xs font-medium text-gray-700" title={m.original_name}>
                {m.original_name}
              </p>
              <p className="text-xs text-gray-400">
                {m.kind} · {formatSize(m.size_bytes)}
              </p>
              <form action={deleteMediaAction.bind(null, m.id)} className="mt-1">
                <button type="submit" className="text-xs text-red-600 hover:underline">
                  Hapus
                </button>
              </form>
            </div>
          </div>
        ))}
        {media.length === 0 && (
          <p className="col-span-full py-8 text-center text-sm text-gray-400">Belum ada media diunggah.</p>
        )}
      </div>
    </div>
  );
}
