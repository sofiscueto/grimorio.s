import type { Request, Response } from "express";
import * as timeService from "../services/time.service";
import { ehAdmin, getUser } from "../services/auth.service";
import { esporteSchema, novoTimeSchema, timeLabels } from "../schemas/time.schema";
import { parseOrThrow } from "../utils/validation";
import { parseId } from "../utils/params";
import { ApiError } from "../utils/ApiError";
import { userId } from "../middlewares/auth.middleware";
import { pareceImagem, temTransparencia } from "../middlewares/upload.middleware";

/** Só as contas de ADMIN_USERNAMES aprovam e recusam times. */
async function exigirAdmin(req: Request) {
  const user = await getUser(userId(req));
  if (!ehAdmin(user.username)) throw new ApiError(403, "Só quem cuida do site pode aprovar times.");
}

export async function listar(req: Request, res: Response) {
  const { esporte } = parseOrThrow(esporteSchema, req.query, timeLabels);
  res.json({ success: true, data: await timeService.listar(userId(req), esporte) });
}

export async function buscar(req: Request, res: Response) {
  const user = await getUser(userId(req));
  res.json({ success: true, data: await timeService.buscar(user.id, parseId(req.params.id), ehAdmin(user.username)) });
}

export async function adicionar(req: Request, res: Response) {
  const dados = parseOrThrow(novoTimeSchema, req.body, timeLabels);
  const arquivo = req.file;
  if (!arquivo) throw ApiError.badRequest("Escolha a imagem do brasão.", { brasao: "Brasão: escolha a imagem" });
  if (!pareceImagem(arquivo.buffer)) throw ApiError.badRequest("Esse arquivo não é uma imagem. Envie um PNG ou WebP sem fundo.");
  if (!temTransparencia(arquivo.buffer))
    throw ApiError.badRequest("A imagem do brasão precisa estar sem fundo (PNG ou WebP com fundo transparente).", { brasao: "Brasão: precisa estar sem fundo" });
  const time = await timeService.adicionar(userId(req), dados, { buffer: arquivo.buffer, mime: arquivo.mimetype });
  res.status(201).json({ success: true, data: time });
}

export async function pendentes(req: Request, res: Response) {
  await exigirAdmin(req);
  res.json({ success: true, data: await timeService.pendentes(userId(req)) });
}

export async function aprovar(req: Request, res: Response) {
  await exigirAdmin(req);
  await timeService.aprovar(parseId(req.params.id));
  res.status(204).send();
}

export async function remover(req: Request, res: Response) {
  await exigirAdmin(req);
  await timeService.remover(parseId(req.params.id));
  res.status(204).send();
}
