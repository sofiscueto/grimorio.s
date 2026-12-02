import { db } from "../config/database";
import { ApiError } from "../utils/ApiError";
import { assertOwner } from "./person.service";
import type { Quiz } from "../schemas/quiz.schema";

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

/** Resultados das pessoas da conta. */
export async function listResults(userId: number, quiz?: Quiz): Promise<QuizResult[]> {
  const query = db<QuizRow>("quiz_results")
    .join("people", "people.id", "quiz_results.person_id")
    .where("people.user_id", userId)
    .select("quiz_results.person_id", "quiz_results.quiz", "quiz_results.result", "quiz_results.updated_at");
  if (quiz) query.andWhere("quiz_results.quiz", quiz);
  return (await query).map(toResult);
}

/** Salva (ou substitui) o resultado do teste da pessoa. */
export async function saveResult(userId: number, personId: number, quiz: Quiz, result: unknown): Promise<QuizResult> {
  await assertOwner(personId, userId);

  const payload = { result: JSON.stringify(result), updated_at: db.fn.now() };
  const updated = await db("quiz_results").where({ person_id: personId, quiz }).update(payload);
  if (!updated) await db("quiz_results").insert({ person_id: personId, quiz, ...payload });

  const row = await db<QuizRow>("quiz_results").where({ person_id: personId, quiz }).first();
  return toResult(row!);
}

export async function deleteResult(userId: number, personId: number, quiz: Quiz): Promise<void> {
  await assertOwner(personId, userId);
  const deleted = await db("quiz_results").where({ person_id: personId, quiz }).delete();
  if (!deleted) throw ApiError.notFound("Resultado não encontrado");
}
