import { db } from "../config/database";
import { ApiError } from "../utils/ApiError";
import type { Reading, ReadingInput, ReadingRow } from "../interfaces/Reading";

export async function listReadings(userId: number, personId?: number): Promise<Reading[]> {
  const query = db<ReadingRow>("readings")
    .select("readings.*")
    .where("readings.user_id", userId)
    .orderBy("readings.created_at", "desc")
    .orderBy("readings.id", "desc");
  if (personId) {
    query.whereIn("readings.id", db("reading_people").where({ person_id: personId }).select("reading_id"));
  }
  const rows = await query;
  if (!rows.length) return [];

  const links: { reading_id: number; person_id: number }[] = await db("reading_people").whereIn(
    "reading_id",
    rows.map((r) => r.id)
  );
  return rows.map((row) => ({
    id: row.id,
    question: row.question,
    answer: row.answer,
    created_at: new Date(row.created_at).toISOString(),
    person_ids: links.filter((l) => l.reading_id === row.id).map((l) => l.person_id),
  }));
}

export async function createReading(userId: number, input: ReadingInput): Promise<Reading> {
  const ids = [...new Set(input.person_ids)];
  // Só dá para salvar leitura com pessoas da própria conta
  const owned = await db("people").whereIn("id", ids).andWhere({ user_id: userId }).pluck("id");
  if (owned.length !== ids.length) {
    throw ApiError.badRequest("Alguma das pessoas da leitura não existe mais");
  }
  const id = await db.transaction(async (trx) => {
    const [newId] = await trx("readings").insert({ user_id: userId, question: input.question, answer: input.answer });
    await trx("reading_people").insert(ids.map((personId) => ({ reading_id: newId, person_id: personId })));
    return newId;
  });
  const row = await db<ReadingRow>("readings").where({ id }).first();
  return {
    id,
    question: input.question,
    answer: input.answer,
    created_at: new Date(row?.created_at ?? Date.now()).toISOString(),
    person_ids: ids,
  };
}

export async function deleteReading(id: number, userId: number): Promise<void> {
  const deleted = await db("readings").where({ id, user_id: userId }).delete();
  if (!deleted) throw ApiError.notFound("Leitura não encontrada");
}
