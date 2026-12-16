import type { Knex } from "knex";
import { db } from "../config/database";
import { ApiError } from "../utils/ApiError";
import { avisarAceite, avisarPedido } from "./avisos.service";

interface FriendshipRow {
  id: number;
  requester_id: number;
  addressee_id: number;
  status: "pending" | "accepted";
  created_at: Date;
}

/** Outra conta, como aparece na lista de amigos e nos pedidos. */
export interface Contato {
  /** id da amizade (para aceitar, recusar, cancelar ou desfazer). */
  id: number;
  user_id: number;
  name: string;
  /** Nome de usuário (o e-mail não aparece para os outros). */
  username: string | null;
  /** Foto da conta. */
  avatar_url: string | null;
  /** A pessoa "você" dessa conta, se já foi marcada (é ela que aparece nos testes). */
  person_id: number | null;
}

export interface Amizades {
  friends: Contato[];
  /** Pedidos que chegaram para mim. */
  incoming: Contato[];
  /** Pedidos que eu mandei e ainda não foram aceitos. */
  outgoing: Contato[];
}

/** ids das contas que são minhas amigas (amizade aceita, em qualquer direção). */
export async function friendIds(userId: number, trx: Knex | Knex.Transaction = db): Promise<number[]> {
  const rows = await trx<FriendshipRow>("friendships")
    .where({ status: "accepted" })
    .andWhere((q) => q.where({ requester_id: userId }).orWhere({ addressee_id: userId }));
  return rows.map((r) => (r.requester_id === userId ? r.addressee_id : r.requester_id));
}

export async function listFriendships(userId: number): Promise<Amizades> {
  const rows = await db<FriendshipRow>("friendships").where({ requester_id: userId }).orWhere({ addressee_id: userId });
  const outros = [...new Set(rows.map((r) => (r.requester_id === userId ? r.addressee_id : r.requester_id)))];
  const users = outros.length ? await db("users").whereIn("id", outros).select("id", "name", "username", "avatar_url") : [];
  const selves = outros.length ? await db("people").whereIn("user_id", outros).andWhere({ is_self: true }).select("id", "user_id") : [];

  const contato = (r: FriendshipRow): Contato => {
    const outro = r.requester_id === userId ? r.addressee_id : r.requester_id;
    const u = users.find((x) => x.id === outro);
    return { id: r.id, user_id: outro, name: u?.name ?? "", username: u?.username ?? null, avatar_url: u?.avatar_url ?? null, person_id: selves.find((p) => p.user_id === outro)?.id ?? null };
  };
  const porNome = (a: Contato, b: Contato) => a.name.localeCompare(b.name, "pt-BR");

  return {
    friends: rows.filter((r) => r.status === "accepted").map(contato).sort(porNome),
    incoming: rows.filter((r) => r.status === "pending" && r.addressee_id === userId).map(contato).sort(porNome),
    outgoing: rows.filter((r) => r.status === "pending" && r.requester_id === userId).map(contato).sort(porNome),
  };
}

/**
 * Pede amizade para a conta com esse nome de usuário. Se ela já tinha me pedido, a amizade é aceita na hora.
 * Devolve se virou amizade ("accepted") ou ficou esperando ("pending").
 */
export async function requestFriendship(userId: number, username: string): Promise<"pending" | "accepted"> {
  const alvo = await db("users").where({ username }).first("id");
  if (!alvo) throw ApiError.notFound(`Não achei ninguém com o nome de usuário @${username}. Confira com a pessoa.`);
  if (alvo.id === userId) throw ApiError.badRequest("Esse é o seu próprio nome de usuário.");

  const status = await db.transaction(async (trx) => {
    const existente = await trx<FriendshipRow>("friendships")
      .where({ requester_id: userId, addressee_id: alvo.id })
      .orWhere({ requester_id: alvo.id, addressee_id: userId })
      .first();
    if (existente?.status === "accepted") throw ApiError.conflict("Vocês já são amigos.");
    if (existente && existente.requester_id === userId) throw ApiError.conflict("Você já mandou um pedido para essa pessoa. Agora é só esperar ela aceitar.");
    if (existente) {
      await trx("friendships").where({ id: existente.id }).update({ status: "accepted" });
      return "accepted" as const;
    }
    await trx("friendships").insert({ requester_id: userId, addressee_id: alvo.id });
    return "pending" as const;
  });
  // pedido novo: avisa quem recebeu; virou amizade na hora (o outro já tinha pedido): avisa quem pediu primeiro
  if (status === "pending") avisarPedido(alvo.id, userId);
  else avisarAceite(alvo.id, userId);
  return status;
}

/** Aceita um pedido que chegou para mim. */
export async function acceptFriendship(userId: number, id: number): Promise<void> {
  const pedido = await db<FriendshipRow>("friendships").where({ id, addressee_id: userId, status: "pending" }).first();
  if (!pedido) throw ApiError.notFound("Pedido de amizade não encontrado");
  const updated = await db("friendships").where({ id, status: "pending" }).update({ status: "accepted" });
  if (!updated) throw ApiError.notFound("Pedido de amizade não encontrado");
  avisarAceite(pedido.requester_id, userId);
}

/** Recusa um pedido, cancela um pedido que mandei ou desfaz uma amizade. */
export async function removeFriendship(userId: number, id: number): Promise<void> {
  const deleted = await db("friendships")
    .where({ id })
    .andWhere((q) => q.where({ requester_id: userId }).orWhere({ addressee_id: userId }))
    .delete();
  if (!deleted) throw ApiError.notFound("Amizade não encontrada");
}
