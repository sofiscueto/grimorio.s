import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable("placements", (table) => {
    table.increments("id").primary();
    table.integer("person_id").unsigned().notNullable().references("id").inTable("people").onDelete("CASCADE");
    /** Chave do ponto (sol, lua, asc, mc…), ver src/astro/points.ts. */
    table.string("point", 20).notNullable();
    /** Signo: 0 = Áries … 11 = Peixes. */
    table.tinyint("sign").unsigned().notNullable();
    /** Grau dentro do signo (0–29). */
    table.tinyint("degree").unsigned().nullable();
    table.boolean("retrograde").notNullable().defaultTo(false);
    table.unique(["person_id", "point"]);
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTableIfExists("placements");
}
