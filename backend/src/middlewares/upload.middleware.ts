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

/** Brasão de time: PNG ou WebP (os formatos que guardam fundo transparente), até 2 MB, em memória. */
export const brasaoUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_AVATAR_MB * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, cb) => {
    if (["image/png", "image/webp"].includes(file.mimetype)) cb(null, true);
    else cb(ApiError.badRequest("O brasão precisa ser uma imagem PNG ou WebP sem fundo."));
  },
}).single("brasao");

/**
 * O arquivo é um PNG ou WebP com canal de transparência? (só lendo o cabeçalho; não confere se o fundo foi mesmo
 * tirado: isso o site confere no navegador, olhando os cantos da imagem.)
 * PNG: tipo de cor 4 ou 6 (com alfa) ou um bloco tRNS antes dos dados. WebP: VP8X com a marca de alfa, ou VP8L com alfa.
 */
export function temTransparencia(b: Buffer): boolean {
  const png = b.length > 33 && b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
  if (png) {
    if (b[25] === 4 || b[25] === 6) return true;
    const idat = b.indexOf("IDAT");
    const trns = b.indexOf("tRNS");
    return trns > 0 && (idat < 0 || trns < idat);
  }
  const webp = b.length > 30 && b.subarray(0, 4).toString("ascii") === "RIFF" && b.subarray(8, 12).toString("ascii") === "WEBP";
  if (webp) {
    const tipo = b.subarray(12, 16).toString("ascii");
    if (tipo === "VP8X") return (b[20] & 0x10) !== 0;
    if (tipo === "VP8L") return ((b.readUInt32LE(21) >> 28) & 1) === 1;
  }
  return false;
}
