import type { NextFunction, Request, Response } from "express";
import multer from "multer";
import { ApiError } from "../utils/ApiError";
import { MAX_AVATAR_MB, MAX_UPLOAD_MB } from "./upload.middleware";

const MULTER_MESSAGES: Record<string, string> = {
  LIMIT_FILE_SIZE: `O print é grande demais. O tamanho máximo é ${MAX_UPLOAD_MB} MB por imagem.`,
  LIMIT_FILE_COUNT: "Envie no máximo 4 prints de uma vez.",
  LIMIT_UNEXPECTED_FILE: "Envie no máximo 4 prints de uma vez.",
};

export function notFoundMiddleware(_req: Request, _res: Response, next: NextFunction) {
  next(ApiError.notFound("Rota não encontrada"));
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function errorMiddleware(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  if (err instanceof ApiError) {
    return res
      .status(err.statusCode)
      .json({ success: false, message: err.message, ...(err.errors ? { errors: err.errors } : {}) });
  }

  if (err instanceof multer.MulterError) {
    // a foto de perfil tem limite próprio (2 MB)
    if (err.code === "LIMIT_FILE_SIZE" && err.field === "foto") {
      return res.status(400).json({ success: false, message: `A foto é grande demais. O máximo é ${MAX_AVATAR_MB} MB.` });
    }
    const message = MULTER_MESSAGES[err.code] ?? "Não foi possível processar o arquivo enviado.";
    return res.status(400).json({ success: false, message });
  }

  const parserError = err as { type?: string } | null;
  if (parserError?.type === "entity.parse.failed") {
    return res.status(400).json({ success: false, message: "Os dados enviados estão mal formatados." });
  }
  if (parserError?.type === "entity.too.large") {
    return res.status(413).json({ success: false, message: "Os dados enviados são grandes demais." });
  }

  console.error(err);
  return res.status(500).json({
    success: false,
    message: "Ocorreu um erro inesperado no servidor. Tente novamente em instantes.",
  });
}
