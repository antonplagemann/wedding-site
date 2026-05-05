import { readdir } from "node:fs/promises";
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

  return {
    photos,
    hdDownloadUrl: config.galleryHdDownloadUrl,
    zipPassword: config.galleryZipPassword,
  };
});
