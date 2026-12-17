import type { Request, Response } from "express";
import * as authService from "../services/auth.service";
import { parseOrThrow } from "../utils/validation";
import { authLabels, avatarSiteSchema, mudarSenhaSchema, nomeSchema, buscaSchema, forgotSchema, loginSchema, pararSchema, preferenciasSchema, registerSchema, resetSchema, resetToken, username as usernameRule, usernameSchema } from "../schemas/auth.schema";
import { ApiError } from "../utils/ApiError";
import { pareceImagem } from "../middlewares/upload.middleware";
import { enviarAvatar as enviarAvatarCloudinary } from "../services/cloudinary.service";
import { assinaturaValida } from "../services/email.service";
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

/** Trocar a senha estando logada (pede a atual). Devolve a sessão nova. */
export async function mudarSenha(req: Request, res: Response) {
  const data = parseOrThrow(mudarSenhaSchema, req.body, { ...authLabels, atual: "Senha atual", password: "Senha nova" });
  res.json({ success: true, data: await authService.mudarSenha(userId(req), data.atual, data.password) });
}

export async function setNome(req: Request, res: Response) {
  const data = parseOrThrow(nomeSchema, req.body, authLabels);
  res.json({ success: true, data: await authService.setNome(userId(req), data.name) });
}

export async function me(req: Request, res: Response) {
  res.json({ success: true, data: await authService.getUser(userId(req)) });
}

/** "Esqueci minha senha": sempre a mesma resposta, exista o e-mail ou não. */
export async function forgot(req: Request, res: Response) {
  const data = parseOrThrow(forgotSchema, req.body, authLabels);
  await authService.pedirNovaSenha(data.email);
  res.json({ success: true, data: { ok: true } });
}

/** O link de nova senha ainda vale? */
export async function resetValido(req: Request, res: Response) {
  const parsed = resetToken.safeParse(req.params.token ?? "");
  res.json({ success: true, data: { valido: parsed.success && (await authService.linkDeSenhaValido(parsed.data)) } });
}

/** Troca a senha com o link e já devolve uma sessão nova (as antigas caem). */
export async function reset(req: Request, res: Response) {
  const data = parseOrThrow(resetSchema, req.body, authLabels);
  res.json({ success: true, data: await authService.trocarSenha(data.token, data.password) });
}

/** Foto de perfil: uma imagem do próprio site (galeria) ou nenhuma. */
export async function setAvatarDoSite(req: Request, res: Response) {
  const { imagem } = parseOrThrow(avatarSiteSchema, req.body, { imagem: "Imagem" });
  res.json({ success: true, data: await authService.setAvatar(userId(req), imagem) });
}

/** Foto de perfil enviada pela pessoa: confere que é imagem e manda para o Cloudinary (400x400). */
export async function enviarAvatar(req: Request, res: Response) {
  const arquivo = req.file;
  if (!arquivo) throw ApiError.badRequest("Escolha uma foto para enviar.");
  if (!pareceImagem(arquivo.buffer)) throw ApiError.badRequest("Esse arquivo não é uma imagem. Envie JPG, PNG, WebP, GIF ou HEIC.");
  const url = await enviarAvatarCloudinary(userId(req), arquivo.buffer, arquivo.mimetype);
  res.json({ success: true, data: await authService.setAvatar(userId(req), url) });
}

/** Ligar ou desligar os e-mails de aviso (no perfil). */
export async function setPreferencias(req: Request, res: Response) {
  const { email_avisos } = parseOrThrow(preferenciasSchema, req.body, { email_avisos: "E-mails de aviso" });
  res.json({ success: true, data: await authService.setEmailAvisos(userId(req), email_avisos) });
}

/** "Parar de receber" do e-mail: funciona sem entrar na conta, com o link assinado. */
export async function pararEmails(req: Request, res: Response) {
  const { u, t } = parseOrThrow(pararSchema, req.body, { u: "Conta", t: "Link" });
  if (!assinaturaValida(u, t)) throw ApiError.badRequest("Esse link não é válido. Desligue os avisos em Amigos, depois de entrar.");
  await authService.setEmailAvisos(u, false).catch(() => undefined);
  res.json({ success: true, data: { ok: true } });
}

/** Busca contas pelo começo do @ (para pedir amizade). */
export async function buscar(req: Request, res: Response) {
  const parsed = buscaSchema.safeParse(req.query.q ?? "");
  if (!parsed.success) {
    res.json({ success: true, data: [] });
    return;
  }
  res.json({ success: true, data: await authService.buscarContas(userId(req), parsed.data) });
}
