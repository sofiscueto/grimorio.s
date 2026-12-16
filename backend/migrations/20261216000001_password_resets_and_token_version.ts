import type { Knex } from "knex";

/**
 * "Esqueci minha senha" e sessões que podem ser derrubadas.
 *
 * - users.token_version: vai dentro de cada token de sessão. Quando a senha é trocada, o número sobe e
 *   todos os tokens antigos (de qualquer aparelho) deixam de valer.
 * - password_resets: um pedido de nova senha. Do token que vai no e-mail só guardamos o hash (SHA-256),
 *   então quem ler o banco não consegue usar o link. Vale 1 hora e uma vez só (used_at).
 */
export async function up(knex: Knex): Promise<void> {
  await knex.schema.alterTable("users", (table) => {
    table.integer("token_version").unsigned().notNullable().defaultTo(0).after("password_hash");
  });

  await knex.schema.createTable("password_resets", (table) => {
    table.increments("id").primary();
    table.integer("user_id").unsigned().notNullable().references("id").inTable("users").onDelete("CASCADE");
    table.string("token_hash", 64).notNullable().unique();
    table.dateTime("expires_at").notNullable();
    table.dateTime("used_at").nullable();
    table.timestamp("created_at").notNullable().defaultTo(knex.fn.now());
    table.index(["user_id"]);
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTableIfExists("password_resets");
  await knex.schema.alterTable("users", (table) => {
    table.dropColumn("token_version");
  });
}
