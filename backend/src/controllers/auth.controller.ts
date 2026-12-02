import type { Request, Response } from "express";
import * as authService from "../services/auth.service";
import { parseOrThrow } from "../utils/validation";
import { authLabels, loginSchema, registerSchema } from "../schemas/auth.schema";
import { userId } from "../middlewares/auth.middleware";

export async function register(req: Request, res: Response) {
  const data = parseOrThrow(registerSchema, req.body, authLabels);
  const result = await authService.register(data.name, data.email, data.password);
  res.status(201).json({ success: true, data: result });
}

export async function login(req: Request, res: Response) {
  const data = parseOrThrow(loginSchema, req.body, authLabels);
  const result = await authService.login(data.email, data.password);
  res.json({ success: true, data: result });
}

export async function me(req: Request, res: Response) {
  res.json({ success: true, data: await authService.getUser(userId(req)) });
}
