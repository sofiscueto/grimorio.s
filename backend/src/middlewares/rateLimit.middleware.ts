import type { Request } from "express";
import rateLimit from "express-rate-limit";

/** Login e cadastro: poucas tentativas por IP, contra quem tenta adivinhar senhas (mesmo padrão da Locadora). */
export const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: "Muitas tentativas. Espere alguns minutos e tente de novo." },
});

/** Cada pergunta ao Claude custa tokens: limita por IP para ninguém esgotar a cota. */
export const claudeRateLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: "Muitas perguntas seguidas. Espere um pouco e tente de novo." },
});

const MUITAS = { success: false, message: "Muitas tentativas. Espere alguns minutos e tente de novo." };

/** E-mail do corpo do pedido, normalizado (o mesmo e-mail com outra caixa conta junto). */
const emailDoCorpo = (req: Request) => `email:${String(req.body?.email ?? "").trim().toLowerCase()}`;

/**
 * Login por e-mail: além do limite por IP, no máximo 10 tentativas por conta a cada 15 minutos. Esse não muda
 * trocando de IP, então segura quem tenta adivinhar a senha de uma pessoa a partir de vários endereços.
 */
export const loginEmailRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  keyGenerator: emailDoCorpo,
  standardHeaders: true,
  legacyHeaders: false,
  message: MUITAS,
});

/** "Esqueci minha senha": no máximo 3 e-mails por conta por hora (ninguém enche a caixa de alguém de links). */
export const forgotEmailRateLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 3,
  keyGenerator: emailDoCorpo,
  standardHeaders: true,
  legacyHeaders: false,
  // a mesma resposta de sucesso: estourar o limite também não revela se o e-mail existe
  handler: (_req, res) => res.json({ success: true, data: { ok: true } }),
});

/** Rotas abertas de consulta (nome de usuário livre, link de senha válido): contra varredura. */
export const consultaRateLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 60,
  standardHeaders: true,
  legacyHeaders: false,
  message: MUITAS,
});

/** Pedidos de amizade: contra quem tenta mandar pedido para todo mundo. */
export const amizadeRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  keyGenerator: (req) => `user:${req.user?.sub ?? "?"}`,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: "Muitos pedidos seguidos. Espere um pouco e tente de novo." },
});

/** Busca de @ enquanto digita: generosa, mas contra quem tenta listar todas as contas. */
export const buscaRateLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 90,
  keyGenerator: (req) => `user:${req.user?.sub ?? "?"}`,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: "Muitas buscas seguidas. Espere um pouquinho." },
});

/** Envio de foto: cada envio gasta cota do Cloudinary. */
export const fotoRateLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 20,
  keyGenerator: (req) => `user:${req.user?.sub ?? "?"}`,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: "Muitas fotos enviadas seguidas. Tente de novo mais tarde." },
});

/** Adicionar times: até 10 por dia por conta (cada um vai para a fila de aprovação). */
export const timeRateLimiter = rateLimit({
  windowMs: 24 * 60 * 60 * 1000,
  max: 10,
  keyGenerator: (req) => `user:${req.user?.sub ?? "?"}`,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: "Muitos times adicionados hoje. Tente de novo amanhã." },
});
