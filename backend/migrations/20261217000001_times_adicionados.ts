import type { Knex } from "knex";

/**
 * Times adicionados pelas pessoas nos testes "Qual é o seu time?" (futebol e basquete), quando o time delas não
 * está na lista do site. Quem adiciona já pode escolher o time na hora; para o resto do site ele só aparece depois
 * de aprovado por uma conta de ADMIN_USERNAMES. Recusar apaga a linha (e o brasão no Cloudinary).
 *
 * - brasao_url: o brasão (PNG sem fundo) no Cloudinary, em 400x400 com fundo transparente.
 * - brasao_id: o public_id no Cloudinary, para apagar a imagem junto com o time.
 * - criado_por: a conta que adicionou. Se a conta for apagada, o time aprovado continua (fica sem dono).
 */
export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable("times_adicionados", (table) => {
    table.increments("id").primary();
    table.enum("esporte", ["futebol", "basquete"]).notNullable();
    table.string("nome", 60).notNullable();
    table.string("sigla", 4).nullable();
    table.string("cidade", 60).nullable();
    table.string("cor", 7).notNullable();
    table.string("brasao_url", 300).notNullable();
    table.string("brasao_id", 120).notNullable();
    table.boolean("aprovado").notNullable().defaultTo(false);
    table.integer("criado_por").unsigned().nullable().references("id").inTable("users").onDelete("SET NULL");
    table.timestamp("created_at").notNullable().defaultTo(knex.fn.now());
    table.timestamp("aprovado_em").nullable();
    table.index(["esporte", "aprovado"]);
    table.index(["criado_por"]);
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTableIfExists("times_adicionados");
}
