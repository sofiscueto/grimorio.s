import type { Request, Response } from "express";
import * as authService from "../services/auth.service";
import { parseOrThrow } from "../utils/validation";
import { authLabels, loginSchema, registerSchema, username as usernameRule, usernameSchema } from "../schemas/auth.schema";
import { userId } from "../middlewares/auth.middleware";

export async function register(req: Request, res: Response) {
  const data = parseOrThrow(registerSchema, req.body, authLabels);
  const result = await authService.register(data.name, data.username, data.email, data.password);
  res.status(201).json({ success: true, data: result });
}

export async function login(req: Request, res: Response) {
  const data = parseOrThrow(loginSchema, req.body, authLabels);
  const result = await authService.login(data.email, data.password);
  res.json({ success: true, data: result });
}

/** O nome de usuário está livre? (para o cadastro avisar enquanto a pessoa digita) */
export async function usernameDisponivel(req: Request, res: Response) {
  const parsed = usernameRule.safeParse(req.params.username ?? "");
  if (!parsed.success) {
    res.json({ success: true, data: { disponivel: false, motivo: parsed.error.issues[0]?.message ?? "nome inválido" } });
    return;
  }
  res.json({ success: true, data: { disponivel: await authService.usernameLivre(parsed.data), motivo: null } });
}

export async function setUsername(req: Request, res: Response) {
  const data = parseOrThrow(usernameSchema, req.body, authLabels);
  res.json({ success: true, data: await authService.setUsername(userId(req), data.username) });
}

export async function me(req: Request, res: Response) {
  res.json({ success: true, data: await authService.getUser(userId(req)) });
}
