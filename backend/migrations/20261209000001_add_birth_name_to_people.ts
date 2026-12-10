import type { Knex } from "knex";

/** Nome completo de nascimento (opcional), usado pela Numerologia do site (Expressão, Alma e Personalidade). */
export async function up(knex: Knex): Promise<void> {
  await knex.schema.alterTable("people", (table) => {
    table.string("birth_name", 160).nullable().after("birth_info");
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.alterTable("people", (table) => {
    table.dropColumn("birth_name");
  });
}
