import type { NextFunction, Request, Response } from "express";
import { verifyToken, type JwtPayload } from "../utils/auth";
import { ApiError } from "../utils/ApiError";
import { db } from "../config/database";

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}

/**
 * token_version de cada conta, guardado por 1 minuto: o banco é remoto e cada consulta custa ~200 ms, então
 * não dá para perguntar a cada pedido. Quando a senha é trocada neste servidor, a entrada é apagada na hora
 * (ver esquecerVersao); se houver outro servidor rodando, ele percebe em até 1 minuto.
 */
const VERSOES = new Map<number, { versao: number | null; ate: number }>();
const CACHE_MS = 60_000;

async function versaoDoToken(userId: number): Promise<number | null> {
  const guardada = VERSOES.get(userId);
  if (guardada && guardada.ate > Date.now()) return guardada.versao;
  const row = await db("users").where({ id: userId }).first("token_version");
  const versao = row ? Number(row.token_version) : null;
  VERSOES.set(userId, { versao, ate: Date.now() + CACHE_MS });
  return versao;
}

/** Depois de trocar a senha: a próxima conferência lê o banco de novo. */
export const esquecerVersao = (userId: number) => VERSOES.delete(userId);

/**
 * Exige o token (Authorization: Bearer) enviado pelo servidor do site. Além da assinatura e da validade,
 * confere se a conta ainda existe e se a senha não foi trocada depois que o token foi criado (token_version).
 */
export async function authMiddleware(req: Request, _res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  const token = header?.startsWith("Bearer ") ? header.slice(7) : undefined;
  if (!token) throw ApiError.unauthorized("Faça login para continuar.");
  let payload: JwtPayload;
  try {
    payload = verifyToken(token);
  } catch {
    throw ApiError.unauthorized("Sua sessão expirou. Entre de novo.");
  }
  const versao = await versaoDoToken(payload.sub);
  if (versao === null || versao !== payload.ver) throw ApiError.unauthorized("Sua sessão expirou. Entre de novo.");
  req.user = payload;
  next();
}

/** id do usuário logado (só usar depois do authMiddleware). */
export function userId(req: Request): number {
  if (!req.user) throw ApiError.unauthorized("Faça login para continuar.");
  return req.user.sub;
}
