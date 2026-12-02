import { ApiError } from "./ApiError";

/** Converte o id da URL em número, ou responde 400. */
export function parseId(value: string | undefined): number {
  const id = Number(value);
  if (!Number.isInteger(id) || id <= 0) throw ApiError.badRequest("Identificador inválido");
  return id;
}
