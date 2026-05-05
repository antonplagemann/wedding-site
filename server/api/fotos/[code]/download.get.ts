import { Zip, ZipPassThrough } from "fflate";
import { PassThrough } from "node:stream";
import { readdir, readFile, stat } from "node:fs/promises";
import { join } from "node:path";

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig();
  const code = getRouterParam(event, "code");

  if (!code || code !== config.galleryCode) {
    throw createError({
      statusCode: 403,
      message: "Ungültiger Zugriffscode",
    });
  }

  const photosDir = import.meta.dev
    ? join(process.cwd(), "public", code)
    : join(process.cwd(), ".output", "public", code);

  let filenames: string[];
  try {
    filenames = await readdir(photosDir);
  } catch {
    throw createError({ statusCode: 500, message: "Fotos nicht gefunden" });
  }

  const photos = filenames.sort();

  if (photos.length === 0) {
    throw createError({
      statusCode: 404,
      message: "Keine Fotos gefunden",
    });
  }

  // Stat all files to get sizes (cheap inode reads, no file content loaded).
  // This lets us pre-calculate the exact ZIP size so the browser shows progress.
  const fileSizes = await Promise.all(
    photos.map(async (name) => {
      const s = await stat(join(photosDir, name));
      return { name, size: s.size };
    }),
  );

  // fflate ZipPassThrough (store mode) produces a deterministic ZIP layout:
  //   Per file: local header (30 + nameLen) + data (fileSize) + data descriptor (16)
  //   Central directory per file: 46 + nameLen
  //   End of central directory: 22
  const zipSize =
    fileSizes.reduce((acc, { name, size }) => {
      const nameLen = Buffer.byteLength(name);
      return acc + size + 92 + 2 * nameLen;
    }, 0) + 22;

  setResponseHeaders(event, {
    "Content-Type": "application/zip",
    "Content-Disposition": 'attachment; filename="hochzeitsfotos-sd.zip"',
    "Content-Length": String(zipSize),
  });

  // Stream ZIP directly to the response instead of buffering in memory.
  // ZipPassThrough = store without compression since JPGs are already compressed.
  const passthrough = new PassThrough();

  const zip = new Zip((err, chunk, final) => {
    if (err) {
      passthrough.destroy(err instanceof Error ? err : new Error(String(err)));
      return;
    }
    passthrough.write(Buffer.from(chunk));
    if (final) {
      passthrough.end();
    }
  });

  // Process files sequentially in the background — each file is read,
  // pushed into the zip stream, then its buffer can be garbage-collected
  // before the next file is read. Peak memory ≈ size of one photo.
  (async () => {
    for (const filename of photos) {
      const data = await readFile(join(photosDir, filename));
      const file = new ZipPassThrough(filename);
      zip.add(file);
      file.push(new Uint8Array(data), true);
    }
    zip.end();
  })().catch((error) =>
    passthrough.destroy(
      error instanceof Error ? error : new Error(String(error)),
    ),
  );

  return sendStream(event, passthrough);
});
