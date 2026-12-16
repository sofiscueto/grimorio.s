import multer from "multer";
import { ApiError } from "../utils/ApiError";

export const MAX_UPLOAD_MB = 5;

/** Prints do mapa ficam só em memória: vão direto para o Claude e não são guardados. */
export const chartImagesUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_UPLOAD_MB * 1024 * 1024, files: 4 },
}).array("images", 4);

export const MAX_AVATAR_MB = 2;
const TIPOS_FOTO = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/heic", "image/heif"];

/** Foto de perfil: uma imagem só, até 2 MB, em memória (vai direto para o Cloudinary). SVG fica de fora. */
export const avatarUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_AVATAR_MB * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, cb) => {
    if (TIPOS_FOTO.includes(file.mimetype)) cb(null, true);
    else cb(ApiError.badRequest("Envie uma imagem (JPG, PNG, WebP, GIF ou HEIC)."));
  },
}).single("foto");

/** Confere pelos primeiros bytes que o arquivo é mesmo uma imagem (o tipo informado pelo navegador pode mentir). */
export function pareceImagem(b: Buffer): boolean {
  if (b.length < 12) return false;
  const jpg = b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff;
  const png = b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
  const gif = b.subarray(0, 4).toString("ascii") === "GIF8";
  const webp = b.subarray(0, 4).toString("ascii") === "RIFF" && b.subarray(8, 12).toString("ascii") === "WEBP";
  const heic = b.subarray(4, 8).toString("ascii") === "ftyp" && /^(heic|heix|hevc|mif1|msf1|heim|heis)$/.test(b.subarray(8, 12).toString("ascii"));
  return jpg || png || gif || webp || heic;
}
