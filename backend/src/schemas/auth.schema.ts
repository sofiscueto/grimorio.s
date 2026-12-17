import { z } from "zod";

const email = z.string().trim().toLowerCase().email().max(160);

/** Mesmas regras de senha do FAS: 8+ caracteres, maiúscula, minúscula e número ou símbolo. */
export const passwordRule = z
  .string()
  .min(8)
  .max(72)
  .refine((s) => /[A-Z]/.test(s), { message: "precisa de uma letra maiúscula" })
  .refine((s) => /[a-z]/.test(s), { message: "precisa de uma letra minúscula" })
  .refine((s) => /[^A-Za-z]/.test(s), { message: "precisa de um número ou símbolo" })
  // o bcrypt só olha os primeiros 72 bytes: com acentos e emojis, 72 caracteres podem passar disso
  .refine((s) => Buffer.byteLength(s, "utf8") <= 72, { message: "está comprida demais" });

/**
 * Nome de usuário: 3 a 20 caracteres, só letras minúsculas sem acento, números, ponto e sublinhado,
 * começando por letra ou número. O "@" do começo e as maiúsculas são ignorados.
 */
export const username = z
  .string()
  .trim()
  .toLowerCase()
  .transform((s) => s.replace(/^@/, ""))
  .pipe(
    z
      .string()
      .min(3, "precisa ter pelo menos 3 caracteres")
      .max(20, "pode ter no máximo 20 caracteres")
      .regex(/^[a-z0-9][a-z0-9._]*$/, "use só letras sem acento, números, ponto e sublinhado, começando por letra ou número")
  );

export const usernameSchema = z.object({ username });

export const registerSchema = z.object({
  name: z.string().trim().min(1).max(80),
  username,
  email,
  password: passwordRule,
});

export const loginSchema = z.object({
  email,
  password: z.string().min(1),
});

export const forgotSchema = z.object({ email });

/** O token do link do e-mail: 32 bytes em base64url = 43 caracteres. */
export const resetToken = z.string().trim().regex(/^[A-Za-z0-9_-]{43}$/, "link inválido");

export const resetSchema = z.object({ token: resetToken, password: passwordRule });

/** Trocar a senha estando logada: a atual (só confere, por isso sem a regra) e a nova. */
export const mudarSenhaSchema = z.object({ atual: z.string().min(1).max(200), password: passwordRule });

export const nomeSchema = z.object({ name: z.string().trim().min(1).max(80) });

/** Foto do site: só caminhos de imagem dentro de /images (ou null para tirar a foto). */
export const avatarSiteSchema = z.object({
  imagem: z
    .string()
    .trim()
    .regex(/^\/images\/(?!.*\.\.)[a-z0-9][a-z0-9/_.-]{0,250}\.(webp|png|jpg|jpeg)$/, "escolha uma imagem da galeria")
    .nullable(),
});

export const preferenciasSchema = z.object({ email_avisos: z.boolean() });

export const pararSchema = z.object({ u: z.coerce.number().int().positive(), t: z.string().trim().min(10).max(64) });

/** O que a pessoa digitou na busca de @: sem o @, minúsculo, 2 a 20 caracteres válidos. */
export const buscaSchema = z
  .string()
  .trim()
  .toLowerCase()
  .transform((s) => s.replace(/^@/, ""))
  .pipe(z.string().min(2).max(20).regex(/^[a-z0-9._]+$/));

export const authLabels = { name: "Nome", username: "Nome de usuário", email: "E-mail", password: "Senha", token: "Link" };
