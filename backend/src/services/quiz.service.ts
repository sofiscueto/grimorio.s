import { db } from "../config/database";
import { ApiError } from "../utils/ApiError";
import { assertOwner, visiblePersonIds } from "./person.service";
import type { Quiz } from "../schemas/quiz.schema";
import { avisarResultado, chaveDoResultado } from "./avisos.service";

export interface QuizResult {
  person_id: number;
  quiz: Quiz;
  result: unknown;
  updated_at: string;
}

interface QuizRow {
  person_id: number;
  quiz: Quiz;
  result: string;
  updated_at: Date;
}

const toResult = (row: QuizRow): QuizResult => ({
  person_id: row.person_id,
  quiz: row.quiz,
  result: JSON.parse(row.result),
  updated_at: new Date(row.updated_at).toISOString(),
});

/** Resultados das pessoas da conta e da pessoa "você" de cada amigo (só leitura: salvar e apagar continuam só para o dono). */
export async function listResults(userId: number, quiz?: Quiz): Promise<QuizResult[]> {
  const ids = await visiblePersonIds(userId);
  if (!ids.length) return [];
  const query = db<QuizRow>("quiz_results")
    .whereIn("person_id", ids)
    .select("person_id", "quiz", "result", "updated_at");
  if (quiz) query.andWhere("quiz", quiz);
  return (await query).map(toResult);
}

/** Salva (ou substitui) o resultado do teste da pessoa. */
export async function saveResult(userId: number, personId: number, quiz: Quiz, result: unknown): Promise<QuizResult> {
  const pessoa = await assertOwner(personId, userId);
  const antes = await db<QuizRow>("quiz_results").where({ person_id: personId, quiz }).first("result");

  const payload = { result: JSON.stringify(result), updated_at: db.fn.now() };
  const updated = await db("quiz_results").where({ person_id: personId, quiz }).update(payload);
  if (!updated) await db("quiz_results").insert({ person_id: personId, quiz, ...payload });

  const row = await db<QuizRow>("quiz_results").where({ person_id: personId, quiz }).first();
  // e-mail para os amigos: só pela pessoa "você" da conta e só quando o resultado mudou
  const chaveAntes = antes ? chaveDoResultado(quiz, JSON.parse(antes.result)) : null;
  if (pessoa.is_self && chaveDoResultado(quiz, result) && chaveDoResultado(quiz, result) !== chaveAntes) avisarResultado(userId, quiz, result);
  return toResult(row!);
}

export async function deleteResult(userId: number, personId: number, quiz: Quiz): Promise<void> {
  await assertOwner(personId, userId);
  const deleted = await db("quiz_results").where({ person_id: personId, quiz }).delete();
  if (!deleted) throw ApiError.notFound("Resultado não encontrado");
}
