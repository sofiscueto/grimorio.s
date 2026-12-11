import type { Knex } from "knex";

/**
 * Amizades entre contas e a pessoa que representa cada conta.
 *
 * - people.is_self: a pessoa que é a própria dona da conta ("você"). No máximo uma por conta (garantido no código).
 *   É ela, e só ela, que os amigos enxergam (com os resultados), sem poder editar.
 * - friendships: pedido de amizade de requester para addressee. Fica "pending" até quem recebeu aceitar ("accepted").
 *   Recusar, cancelar ou desfazer a amizade apaga a linha.
 */
export async function up(knex: Knex): Promise<void> {
  await knex.schema.alterTable("people", (table) => {
    table.boolean("is_self").notNullable().defaultTo(false).after("user_id");
  });

  await knex.schema.createTable("friendships", (table) => {
    table.increments("id").primary();
    table.integer("requester_id").unsigned().notNullable().references("id").inTable("users").onDelete("CASCADE");
    table.integer("addressee_id").unsigned().notNullable().references("id").inTable("users").onDelete("CASCADE");
    table.enu("status", ["pending", "accepted"]).notNullable().defaultTo("pending");
    table.timestamp("created_at").notNullable().defaultTo(knex.fn.now());
    table.unique(["requester_id", "addressee_id"]);
    table.index(["addressee_id"]);
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTableIfExists("friendships");
  await knex.schema.alterTable("people", (table) => {
    table.dropColumn("is_self");
  });
}
