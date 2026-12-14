import type { Knex } from "knex";
import { db } from "../config/database";
import { ApiError } from "../utils/ApiError";
import { POINT_KEYS } from "../astro/points";
import type { Person, PersonInput, PersonRow, Placements, PlacementRow } from "../interfaces/Person";
import { friendIds } from "./friendship.service";

function toPerson(row: PersonRow, placementRows: PlacementRow[], dono: { owner: "me" | "friend"; owner_name: string | null } = { owner: "me", owner_name: null }): Person {
  const placements: Placements = {};
  for (const p of placementRows) {
    placements[p.point] = { sign: p.sign, degree: p.degree, retrograde: Boolean(p.retrograde) };
  }
  return {
    id: row.id,
    is_self: Boolean(row.is_self),
    ...dono,
    name: row.name,
    relation: row.relation,
    birth_info: row.birth_info,
    birth_name: row.birth_name,
    placements,
  };
}

/**
 * Pessoas que a conta enxerga: primeiro "você", depois as outras pessoas da conta (na ordem em que foram
 * adicionadas) e por fim a pessoa "você" de cada conta amiga, só para ver (owner "friend").
 */
export async function listPeople(userId: number): Promise<Person[]> {
  const proprias = await db<PersonRow>("people")
    .where({ user_id: userId })
    .orderBy([{ column: "is_self", order: "desc" }, { column: "sort_order" }, { column: "id" }]);
  const amigos = await friendIds(userId);
  const deAmigos = amigos.length
    ? await db("people")
        .join("users", "users.id", "people.user_id")
        .whereIn("people.user_id", amigos)
        .andWhere("people.is_self", true)
        .select<(PersonRow & { owner_name: string })[]>("people.*", "users.name as owner_name")
    : [];
  deAmigos.sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));

  const ids = [...proprias, ...deAmigos].map((r) => r.id);
  if (!ids.length) return [];
  const placements = await db<PlacementRow>("placements").whereIn("person_id", ids);
  const de = (id: number) => placements.filter((p) => p.person_id === id);
  return [
    ...proprias.map((row) => toPerson(row, de(row.id))),
    ...deAmigos.map((row) => toPerson(row, de(row.id), { owner: "friend", owner_name: row.owner_name })),
  ];
}

/** ids das pessoas cujos resultados a conta pode ver: as dela e a pessoa "você" de cada amigo. */
export async function visiblePersonIds(userId: number): Promise<number[]> {
  const amigos = await friendIds(userId);
  return db("people")
    .where({ user_id: userId })
    .orWhere((q) => (amigos.length ? q.whereIn("user_id", amigos).andWhere({ is_self: true }) : q.whereRaw("1 = 0")))
    .pluck("id");
}

/** Marca uma pessoa da conta como "você" (desmarcando a anterior). */
export async function markSelf(id: number, userId: number): Promise<Person> {
  await db.transaction(async (trx) => {
    await assertOwner(id, userId, trx);
    await trx("people").where({ user_id: userId }).update({ is_self: false });
    await trx("people").where({ id }).update({ is_self: true });
  });
  return getPerson(id, userId);
}

/** Garante que a pessoa é da conta; para quem não é dono, ela simplesmente "não existe". */
export async function assertOwner(personId: number, userId: number, trx: Knex | Knex.Transaction = db): Promise<PersonRow> {
  const row = await trx<PersonRow>("people").where({ id: personId, user_id: userId }).first();
  if (!row) throw ApiError.notFound("Pessoa não encontrada");
  return row;
}

export async function getPerson(id: number, userId: number, conn: Knex | Knex.Transaction = db): Promise<Person> {
  const row = await assertOwner(id, userId, conn);
  const placements = await conn<PlacementRow>("placements").where({ person_id: id });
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

/** Cria uma pessoa na conta. `isSelf`: ela é a própria dona da conta (só se ainda não houver uma). */
export async function createPerson(userId: number, input: PersonInput, isSelf = false, conn: Knex | Knex.Transaction = db): Promise<Person> {
  const run = async (trx: Knex.Transaction) => {
    if (isSelf && (await trx("people").where({ user_id: userId, is_self: true }).first())) {
      throw ApiError.conflict("A conta já tem uma pessoa marcada como você.");
    }
    const last = await trx("people").where({ user_id: userId }).max<{ max: number | null }>("sort_order as max").first();
    const [newId] = await trx("people").insert({
      user_id: userId,
      is_self: isSelf,
      name: input.name,
      relation: input.relation,
      birth_info: input.birth_info,
      birth_name: input.birth_name,
      sort_order: (last?.max ?? -1) + 1,
    });
    await replacePlacements(trx, newId, input.placements);
    return newId;
  };
  // dentro de uma transação de quem chamou (ex.: criar a conta) ou numa nova
  const id = (conn as Knex.Transaction).isTransaction ? await run(conn as Knex.Transaction) : await db.transaction(run);
  return getPerson(id, userId, conn);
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
    // a pessoa que é a própria dona da conta não se exclui: é ela que os amigos veem
    if (await trx("people").where({ id, is_self: true }).first()) throw ApiError.badRequest("Você não pode excluir a si mesma da sua conta.");
    const readingIds = await trx("reading_people").where({ person_id: id }).pluck("reading_id");
    if (readingIds.length) await trx("readings").whereIn("id", readingIds).andWhere({ user_id: userId }).delete();
    await trx("people").where({ id }).delete();
  });
}
