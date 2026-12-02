import multer from "multer";

export const MAX_UPLOAD_MB = 5;

/** Prints do mapa ficam só em memória: vão direto para o Claude e não são guardados. */
export const chartImagesUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_UPLOAD_MB * 1024 * 1024, files: 4 },
}).array("images", 4);
