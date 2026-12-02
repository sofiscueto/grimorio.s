import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable("readings", (table) => {
    table.increments("id").primary();
    table.string("question", 500).notNullable();
    table.text("answer").notNullable();
    table.timestamp("created_at").notNullable().defaultTo(knex.fn.now());
  });

  // Uma leitura pode envolver várias pessoas (ex.: "a gente combina?").
  await knex.schema.createTable("reading_people", (table) => {
    table.integer("reading_id").unsigned().notNullable().references("id").inTable("readings").onDelete("CASCADE");
    table.integer("person_id").unsigned().notNullable().references("id").inTable("people").onDelete("CASCADE");
    table.primary(["reading_id", "person_id"]);
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTableIfExists("reading_people");
  await knex.schema.dropTableIfExists("readings");
}
