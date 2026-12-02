import { z } from "zod";
import { ApiError } from "./ApiError";

/**
 * Mensagens do zod em português, sem o nome do campo (o nome entra depois,
 * em `parseOrThrow`, a partir dos rótulos de cada controller).
 */
const ptBrErrorMap: z.ZodErrorMap = (issue, ctx) => {
  switch (issue.code) {
    case z.ZodIssueCode.invalid_type:
      if (issue.received === "undefined" || issue.received === "null") {
        return { message: "campo obrigatório" };
      }
      if (issue.expected === "number") return { message: "informe um número válido" };
      if (issue.expected === "integer") return { message: "informe um número inteiro" };
      if (issue.expected === "boolean") return { message: "deve ser verdadeiro ou falso" };
      if (issue.expected === "string") return { message: "informe um texto válido" };
      return { message: "valor inválido" };

    case z.ZodIssueCode.too_small:
      if (issue.type === "string") {
        return {
          message:
            issue.minimum === 1
              ? "campo obrigatório"
              : `mínimo de ${issue.minimum} caracteres`,
        };
      }
      if (issue.type === "array") return { message: `informe ao menos ${issue.minimum} item(ns)` };
      if (issue.type === "number") {
        return {
          message: issue.inclusive
            ? `deve ser no mínimo ${issue.minimum}`
            : `deve ser maior que ${issue.minimum}`,
        };
      }
      return { message: "valor abaixo do mínimo permitido" };

    case z.ZodIssueCode.too_big:
      if (issue.type === "string") return { message: `máximo de ${issue.maximum} caracteres` };
      if (issue.type === "array") return { message: `máximo de ${issue.maximum} itens` };
      if (issue.type === "number") {
        return {
          message: issue.inclusive
            ? `deve ser no máximo ${issue.maximum}`
            : `deve ser menor que ${issue.maximum}`,
        };
      }
      return { message: "valor acima do máximo permitido" };

    case z.ZodIssueCode.invalid_string:
      if (issue.validation === "email") return { message: "e-mail inválido" };
      if (issue.validation === "url") return { message: "URL inválida" };
      return { message: "formato inválido" };

    case z.ZodIssueCode.invalid_enum_value:
      return { message: `opção inválida (use: ${issue.options.join(", ")})` };

    case z.ZodIssueCode.invalid_date:
      return { message: "data inválida" };

    case z.ZodIssueCode.unrecognized_keys:
      return { message: "campo não reconhecido" };

    default:
      return { message: ctx.defaultError };
  }
};

z.setErrorMap(ptBrErrorMap);

/** Texto opcional: espaços nas pontas são removidos e vazio vira null. */
export function zOptionalText(max: number) {
  return z
    .string()
    .trim()
    .max(max)
    .transform((value) => value || null)
    .nullable()
    .optional();
}

export type FieldLabels = Record<string, string>;

function capitalize(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/**
 * Valida `data` com `schema`. Em caso de erro, lança um 400 com uma mensagem
 * legível ("Descrição: mínimo de 10 caracteres") e `errors` indexado pelo nome
 * do campo, para o admin destacar cada campo.
 * `extraErrors` junta erros checados fora do schema (ex.: arquivo obrigatório), para o
 * usuário ver todos os problemas de uma vez.
 */
export function parseOrThrow<S extends z.ZodTypeAny>(
  schema: S,
  data: unknown,
  labels: FieldLabels = {},
  extraErrors: Record<string, string> = {}
): z.output<S> {
  const result = schema.safeParse(data);
  const hasExtra = Object.keys(extraErrors).length > 0;
  if (result.success && !hasExtra) return result.data;

  const errors: Record<string, string> = {};
  for (const issue of result.success ? [] : result.error.issues) {
    const field = String(issue.path[0] ?? "_");
    if (errors[field]) continue;
    const label = labels[field] ?? field;
    errors[field] = field === "_" ? capitalize(issue.message) : `${label}: ${issue.message}`;
  }
  Object.assign(errors, extraErrors);

  throw ApiError.badRequest(Object.values(errors).join("; "), errors);
}
