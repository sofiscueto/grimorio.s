import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable("people", (table) => {
    table.increments("id").primary();
    table.string("name", 80).notNullable();
    /** Quem é a pessoa (ex.: amiga, namorado, mãe). */
    table.string("relation", 60).nullable();
    /** Data, hora e cidade de nascimento, em texto livre. */
    table.string("birth_info", 160).nullable();
    table.integer("sort_order").notNullable().defaultTo(0);
    table.timestamp("created_at").notNullable().defaultTo(knex.fn.now());
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTableIfExists("people");
}
