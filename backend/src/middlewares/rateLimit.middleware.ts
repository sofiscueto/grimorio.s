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
