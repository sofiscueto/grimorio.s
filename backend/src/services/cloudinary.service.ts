import { createHash } from "node:crypto";
import { env } from "../config/env";
import { ApiError } from "../utils/ApiError";

/** As três chaves estão configuradas? */
export const cloudinaryLigado = () => Boolean(env.CLOUDINARY_CLOUD_NAME && env.CLOUDINARY_API_KEY && env.CLOUDINARY_API_SECRET);

/**
 * Assinatura de um envio ao Cloudinary: os parâmetros em ordem alfabética, "chave=valor" unidos por "&",
 * seguidos do segredo, em SHA-1 (https://cloudinary.com/documentation/authentication_signatures).
 */
export function assinar(params: Record<string, string>, segredo: string): string {
  const base = Object.keys(params)
    .sort()
    .map((k) => `${k}=${params[k]}`)
    .join("&");
  return createHash("sha1").update(base + segredo).digest("hex");
}

/** Envia uma imagem ao Cloudinary com os parâmetros dados e devolve o endereço https (com a versão). */
async function enviarImagem(params: Record<string, string>, arquivo: Buffer, mime: string, oQue: string): Promise<string> {
  if (!cloudinaryLigado()) throw new ApiError(503, "O envio de imagens ainda não está ligado. Tente de novo mais tarde.");
  const form = new FormData();
  for (const [k, v] of Object.entries(params)) form.append(k, v);
  form.append("api_key", env.CLOUDINARY_API_KEY!);
  form.append("signature", assinar(params, env.CLOUDINARY_API_SECRET!));
  form.append("file", new Blob([new Uint8Array(arquivo)], { type: mime }), "imagem");

  let res: Response;
  try {
    res = await fetch(`https://api.cloudinary.com/v1_1/${env.CLOUDINARY_CLOUD_NAME}/image/upload`, { method: "POST", body: form, signal: AbortSignal.timeout(30_000) });
  } catch (error) {
    console.error("[cloudinary] sem resposta:", error);
    throw new ApiError(502, `Não deu para enviar ${oQue} agora. Tente de novo em instantes.`);
  }
  const json = (await res.json().catch(() => ({}))) as { secure_url?: string; error?: { message?: string } };
  if (!res.ok || !json.secure_url) {
    console.error(`[cloudinary] ${res.status}:`, json.error?.message);
    throw new ApiError(res.status === 400 ? 400 : 502, res.status === 400 ? "Essa imagem não pôde ser lida. Tente outra." : `Não deu para enviar ${oQue} agora. Tente de novo em instantes.`);
  }
  return json.secure_url;
}

/**
 * Envia a foto de perfil de uma conta. Cada conta tem um arquivo só (grimorio/avatares/conta-<id>), trocado a cada
 * envio. O Cloudinary já guarda recortada em 400x400 (preenchendo o quadrado, centrada no que importa da foto).
 * Devolve o endereço https da foto, com a versão (muda a cada envio, então o navegador não mostra a antiga).
 */
export async function enviarAvatar(userId: number, arquivo: Buffer, mime: string): Promise<string> {
  if (!cloudinaryLigado()) throw new ApiError(503, "O envio de fotos ainda não está ligado. Por enquanto, escolha uma imagem do site.");
  return enviarImagem(
    {
      folder: "grimorio/avatares",
      public_id: `conta-${userId}`,
      overwrite: "true",
      invalidate: "true",
      transformation: "c_fill,g_auto,w_400,h_400,q_auto",
      timestamp: String(Math.floor(Date.now() / 1000)),
    },
    arquivo,
    mime,
    "a foto",
  );
}

/**
 * Brasão de um time adicionado: guardado em PNG (para manter o fundo transparente), inteiro dentro de um
 * quadrado de 400x400 com sobra transparente. `publicId` é o nome do arquivo dentro de grimorio/times.
 */
export const enviarBrasao = (publicId: string, arquivo: Buffer, mime: string) =>
  enviarImagem(
    {
      folder: "grimorio/times",
      public_id: publicId,
      overwrite: "true",
      format: "png",
      transformation: "c_pad,b_transparent,w_400,h_400",
      timestamp: String(Math.floor(Date.now() / 1000)),
    },
    arquivo,
    mime,
    "o brasão",
  );

/** Apaga uma imagem do Cloudinary (o public_id completo, com a pasta). Falha só vai para o log. */
export async function apagarImagem(publicId: string): Promise<void> {
  if (!cloudinaryLigado()) return;
  const params = { public_id: publicId, invalidate: "true", timestamp: String(Math.floor(Date.now() / 1000)) };
  const form = new FormData();
  for (const [k, v] of Object.entries(params)) form.append(k, v);
  form.append("api_key", env.CLOUDINARY_API_KEY!);
  form.append("signature", assinar(params, env.CLOUDINARY_API_SECRET!));
  try {
    const res = await fetch(`https://api.cloudinary.com/v1_1/${env.CLOUDINARY_CLOUD_NAME}/image/destroy`, { method: "POST", body: form, signal: AbortSignal.timeout(15_000) });
    if (!res.ok) console.error(`[cloudinary] apagar ${publicId}: ${res.status}`);
  } catch (error) {
    console.error(`[cloudinary] apagar ${publicId}:`, error);
  }
}
