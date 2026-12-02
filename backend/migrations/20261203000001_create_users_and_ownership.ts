import type { Knex } from "knex";

/**
 * Contas de usuário. Cada pessoa e cada leitura passa a ter um dono (user_id); os resultados dos testes
 * seguem o dono da pessoa. Linhas antigas ficam sem dono (null) até alguém criar a conta com o e-mail de
 * OWNER_EMAIL, que herda tudo (ver auth.service.ts).
 */
export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable("users", (table) => {
    table.increments("id").primary();
    table.string("name", 80).notNullable();
    table.string("email", 160).notNullable().unique();
    table.string("password_hash", 100).notNullable();
    table.timestamp("created_at").notNullable().defaultTo(knex.fn.now());
  });

  await knex.schema.alterTable("people", (table) => {
    table.integer("user_id").unsigned().nullable().references("id").inTable("users").onDelete("CASCADE");
    table.index(["user_id"]);
  });

  await knex.schema.alterTable("readings", (table) => {
    table.integer("user_id").unsigned().nullable().references("id").inTable("users").onDelete("CASCADE");
    table.index(["user_id"]);
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.alterTable("readings", (table) => {
    table.dropForeign(["user_id"]);
    table.dropColumn("user_id");
  });
  await knex.schema.alterTable("people", (table) => {
    table.dropForeign(["user_id"]);
    table.dropColumn("user_id");
  });
  await knex.schema.dropTableIfExists("users");
}
