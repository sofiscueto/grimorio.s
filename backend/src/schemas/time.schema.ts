import { z } from "zod";

export const ESPORTES = ["futebol", "basquete"] as const;
export type Esporte = (typeof ESPORTES)[number];

const textoOpcional = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((v) => v || null);

/** Time novo (vem num formulário com o arquivo do brasão, então tudo chega como texto). */
export const novoTimeSchema = z.object({
  esporte: z.enum(ESPORTES),
  nome: z.string().trim().min(2).max(60),
  sigla: textoOpcional(4).transform((v) => v?.toUpperCase() ?? null),
  cidade: textoOpcional(60),
  cor: z.string().trim().regex(/^#[0-9a-fA-F]{6}$/, "escolha uma cor").transform((v) => v.toLowerCase()),
});

export const esporteSchema = z.object({ esporte: z.enum(ESPORTES) });

export const timeLabels = { esporte: "Esporte", nome: "Nome do time", sigla: "Sigla", cidade: "Cidade", cor: "Cor" };
