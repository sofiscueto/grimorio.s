import type { NextFunction, Request, Response } from "express";
import { verifyToken, type JwtPayload } from "../utils/auth";
import { ApiError } from "../utils/ApiError";

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}

/** Exige o token (Authorization: Bearer) enviado pelo servidor do site. */
export function authMiddleware(req: Request, _res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  const token = header?.startsWith("Bearer ") ? header.slice(7) : undefined;
  if (!token) throw ApiError.unauthorized("Faça login para continuar.");
  try {
    req.user = verifyToken(token);
    next();
  } catch {
    throw ApiError.unauthorized("Sua sessão expirou. Entre de novo.");
  }
}

/** id do usuário logado (só usar depois do authMiddleware). */
export function userId(req: Request): number {
  if (!req.user) throw ApiError.unauthorized("Faça login para continuar.");
  return req.user.sub;
}
