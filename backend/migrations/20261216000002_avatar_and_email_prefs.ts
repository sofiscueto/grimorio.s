import type { Knex } from "knex";

/**
 * Foto de perfil e e-mails de aviso.
 *
 * - users.avatar_url: a foto da conta. Ou o endereço no Cloudinary (enviada pela pessoa, já em 400x400) ou o
 *   caminho de uma imagem do próprio site (/images/...), escolhida na galeria.
 * - users.email_avisos: receber e-mails de pedido de amizade, amizade aceita e resultados dos amigos.
 *   Liga por padrão; desliga no perfil ou pelo link "parar de receber" de qualquer e-mail.
 */
export async function up(knex: Knex): Promise<void> {
  await knex.schema.alterTable("users", (table) => {
    table.string("avatar_url", 300).nullable().after("username");
    table.boolean("email_avisos").notNullable().defaultTo(true).after("avatar_url");
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.alterTable("users", (table) => {
    table.dropColumn("email_avisos");
    table.dropColumn("avatar_url");
  });
}
