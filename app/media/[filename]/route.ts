import fs from "node:fs";
import path from "node:path";
import { Readable } from "node:stream";
import { FILENAME_RE, MEDIA_DIR, getMediaByFilename } from "@/lib/media";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ filename: string }> }
) {
  const { filename } = await params;

  // Path-traversal guard — this is a real trust boundary, not decoration.
  if (!FILENAME_RE.test(filename)) {
    return new Response("Not found", { status: 404 });
  }

  const record = getMediaByFilename(filename);
  const filePath = path.join(/* turbopackIgnore: true */ MEDIA_DIR, filename);
  const stat = await fs.promises.stat(filePath).catch(() => null);
  if (!stat) return new Response("Not found", { status: 404 });

  const contentType = record?.mime ?? "application/octet-stream";
  const range = req.headers.get("range");

  if (range) {
    const [startStr, endStr] = range.replace("bytes=", "").split("-");
    const start = Number(startStr) || 0;
    const end = endStr ? Number(endStr) : stat.size - 1;
    const stream = fs.createReadStream(filePath, { start, end });
    return new Response(Readable.toWeb(stream) as ReadableStream, {
      status: 206,
      headers: {
        "Content-Range": `bytes ${start}-${end}/${stat.size}`,
        "Accept-Ranges": "bytes",
        "Content-Length": String(end - start + 1),
        "Content-Type": contentType,
      },
    });
  }

  const stream = fs.createReadStream(filePath);
  return new Response(Readable.toWeb(stream) as ReadableStream, {
    headers: {
      "Content-Type": contentType,
      "Content-Length": String(stat.size),
      // Safe: filenames are random UUIDs, never reused for different content.
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
