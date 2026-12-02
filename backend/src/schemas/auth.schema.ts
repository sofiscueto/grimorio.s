import { z } from "zod";

const email = z.string().trim().toLowerCase().email().max(160);

/** Mesmas regras de senha do FAS: 8+ caracteres, maiúscula, minúscula e número ou símbolo. */
export const passwordRule = z
  .string()
  .min(8)
  .max(72)
  .refine((s) => /[A-Z]/.test(s), { message: "precisa de uma letra maiúscula" })
  .refine((s) => /[a-z]/.test(s), { message: "precisa de uma letra minúscula" })
  .refine((s) => /[^A-Za-z]/.test(s), { message: "precisa de um número ou símbolo" });

export const registerSchema = z.object({
  name: z.string().trim().min(1).max(80),
  email,
  password: passwordRule,
});

export const loginSchema = z.object({
  email,
  password: z.string().min(1),
});

export const authLabels = { name: "Nome", email: "E-mail", password: "Senha" };
