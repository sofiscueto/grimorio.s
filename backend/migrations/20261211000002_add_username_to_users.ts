import type { Knex } from "knex";

/**
 * Nome de usuário (ex.: "sofia"): único, é por ele que os amigos se encontram (sem expor o e-mail).
 * Fica nulo para as contas que já existiam até a pessoa escolher um (o site pede na página Amigos).
 */
export async function up(knex: Knex): Promise<void> {
  await knex.schema.alterTable("users", (table) => {
    table.string("username", 20).nullable().unique().after("name");
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.alterTable("users", (table) => {
    table.dropUnique(["username"]);
    table.dropColumn("username");
  });
}
