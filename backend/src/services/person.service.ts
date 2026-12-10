import type { Knex } from "knex";
import { db } from "../config/database";
import { ApiError } from "../utils/ApiError";
import { POINT_KEYS } from "../astro/points";
import type { Person, PersonInput, PersonRow, Placements, PlacementRow } from "../interfaces/Person";

function toPerson(row: PersonRow, placementRows: PlacementRow[]): Person {
  const placements: Placements = {};
  for (const p of placementRows) {
    placements[p.point] = { sign: p.sign, degree: p.degree, retrograde: Boolean(p.retrograde) };
  }
  return { id: row.id, name: row.name, relation: row.relation, birth_info: row.birth_info, birth_name: row.birth_name, placements };
}

/** Pessoas da conta, na ordem em que foram adicionadas. */
export async function listPeople(userId: number): Promise<Person[]> {
  const rows = await db<PersonRow>("people").where({ user_id: userId }).orderBy([{ column: "sort_order" }, { column: "id" }]);
  if (!rows.length) return [];
  const placements = await db<PlacementRow>("placements").whereIn(
    "person_id",
    rows.map((r) => r.id)
  );
  return rows.map((row) => toPerson(row, placements.filter((p) => p.person_id === row.id)));
}

/** Garante que a pessoa é da conta; para quem não é dono, ela simplesmente "não existe". */
export async function assertOwner(personId: number, userId: number, trx: Knex | Knex.Transaction = db): Promise<PersonRow> {
  const row = await trx<PersonRow>("people").where({ id: personId, user_id: userId }).first();
  if (!row) throw ApiError.notFound("Pessoa não encontrada");
  return row;
}

export async function getPerson(id: number, userId: number): Promise<Person> {
  const row = await assertOwner(id, userId);
  const placements = await db<PlacementRow>("placements").where({ person_id: id });
  return toPerson(row, placements);
}

async function replacePlacements(trx: Knex.Transaction, personId: number, placements: Placements) {
  await trx("placements").where({ person_id: personId }).delete();
  const rows = POINT_KEYS.filter((key) => placements[key]).map((key) => ({
    person_id: personId,
    point: key,
    sign: placements[key]!.sign,
    degree: placements[key]!.degree,
    retrograde: placements[key]!.retrograde,
  }));
  if (rows.length) await trx("placements").insert(rows);
}

export async function createPerson(userId: number, input: PersonInput): Promise<Person> {
  const id = await db.transaction(async (trx) => {
    const last = await trx("people").where({ user_id: userId }).max<{ max: number | null }>("sort_order as max").first();
    const [newId] = await trx("people").insert({
      user_id: userId,
      name: input.name,
      relation: input.relation,
      birth_info: input.birth_info,
      birth_name: input.birth_name,
      sort_order: (last?.max ?? -1) + 1,
    });
    await replacePlacements(trx, newId, input.placements);
    return newId;
  });
  return getPerson(id, userId);
}

export async function updatePerson(id: number, userId: number, input: PersonInput): Promise<Person> {
  await db.transaction(async (trx) => {
    await assertOwner(id, userId, trx);
    await trx("people").where({ id }).update({ name: input.name, relation: input.relation, birth_info: input.birth_info, birth_name: input.birth_name });
    await replacePlacements(trx, id, input.placements);
  });
  return getPerson(id, userId);
}

/** Remove a pessoa e as leituras que a envolviam (como no site original). */
export async function deletePerson(id: number, userId: number): Promise<void> {
  await db.transaction(async (trx) => {
    await assertOwner(id, userId, trx);
    const readingIds = await trx("reading_people").where({ person_id: id }).pluck("reading_id");
    if (readingIds.length) await trx("readings").whereIn("id", readingIds).andWhere({ user_id: userId }).delete();
    await trx("people").where({ id }).delete();
  });
}
