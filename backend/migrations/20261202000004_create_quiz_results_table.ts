import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
  // Resultado de cada teste por pessoa (Hogwarts, Meio-Sangue…). Refazer o teste substitui o anterior.
  await knex.schema.createTable("quiz_results", (table) => {
    table.increments("id").primary();
    table.integer("person_id").unsigned().notNullable().references("id").inTable("people").onDelete("CASCADE");
    /** Qual teste: "hogwarts" ou "semideus". */
    table.string("quiz", 30).notNullable();
    /** Resultado em JSON (formato validado por src/schemas/quiz.schema.ts). */
    table.text("result").notNullable();
    table.timestamp("updated_at").notNullable().defaultTo(knex.fn.now());
    table.unique(["person_id", "quiz"]);
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTableIfExists("quiz_results");
}
