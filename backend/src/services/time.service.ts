import { randomBytes } from "node:crypto";
import { db } from "../config/database";
import { ApiError } from "../utils/ApiError";
import { apagarImagem, enviarBrasao } from "./cloudinary.service";
import type { Esporte } from "../schemas/time.schema";

/** Um time adicionado, como o site recebe. `meu`: foi esta conta que adicionou. */
export interface TimeAdicionado {
  id: number;
  esporte: Esporte;
  nome: string;
  sigla: string | null;
  cidade: string | null;
  cor: string;
  brasao_url: string;
  aprovado: boolean;
  meu: boolean;
}

interface TimeRow {
  id: number;
  esporte: Esporte;
  nome: string;
  sigla: string | null;
  cidade: string | null;
  cor: string;
  brasao_url: string;
  brasao_id: string;
  aprovado: number | boolean;
  criado_por: number | null;
  created_at: Date;
}

/** Quantos times uma conta pode ter esperando aprovação ao mesmo tempo. */
const MAX_PENDENTES = 5;

const COLUNAS: string[] = ["id", "esporte", "nome", "sigla", "cidade", "cor", "brasao_url", "brasao_id", "aprovado", "criado_por", "created_at"];

const paraSite = (t: TimeRow, userId: number): TimeAdicionado => ({
  id: t.id,
  esporte: t.esporte,
  nome: t.nome,
  sigla: t.sigla,
  cidade: t.cidade,
  cor: t.cor,
  brasao_url: t.brasao_url,
  aprovado: Boolean(t.aprovado),
  meu: t.criado_por === userId,
});

/** Nome comparável: sem acento, sem diferença de maiúscula e com espaços normalizados. */
const comparavel = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();

/** Times de um esporte que esta conta vê: os aprovados e os que ela mesma adicionou (ainda esperando). */
export async function listar(userId: number, esporte: Esporte): Promise<TimeAdicionado[]> {
  const rows = await db<TimeRow>("times_adicionados")
    .where({ esporte })
    .andWhere((q) => q.where({ aprovado: true }).orWhere({ criado_por: userId }))
    .orderBy("nome")
    .select(COLUNAS) as TimeRow[];
  return rows.map((t) => paraSite(t, userId));
}

/**
 * Um time pelo id, para mostrar o brasão num resultado salvo. Time ainda não aprovado só aparece para quem
 * adicionou e para quem aprova; para os outros, o resultado mostra só o nome.
 */
export async function buscar(userId: number, id: number, admin: boolean): Promise<TimeAdicionado> {
  const t = (await db<TimeRow>("times_adicionados").where({ id }).first(COLUNAS)) as TimeRow | undefined;
  if (!t || (!t.aprovado && t.criado_por !== userId && !admin)) throw ApiError.notFound("Time não encontrado.");
  return paraSite(t, userId);
}

/**
 * Adiciona um time: confere se o nome já existe no esporte (entre os adicionados; os da lista fixa do site o
 * navegador já confere), envia o brasão ao Cloudinary e guarda o time esperando aprovação.
 */
export async function adicionar(
  userId: number,
  dados: { esporte: Esporte; nome: string; sigla: string | null; cidade: string | null; cor: string },
  brasao: { buffer: Buffer; mime: string },
): Promise<TimeAdicionado> {
  const pendentes = await db("times_adicionados").where({ criado_por: userId, aprovado: false }).count<{ n: number }[]>({ n: "*" });
  if (Number(pendentes[0]?.n ?? 0) >= MAX_PENDENTES)
    throw ApiError.badRequest(`Você já tem ${MAX_PENDENTES} times esperando aprovação. Espere algum ser aprovado para adicionar outro.`);

  const nomes = await db<TimeRow>("times_adicionados").where({ esporte: dados.esporte }).select("nome");
  if (nomes.some((t) => comparavel(t.nome) === comparavel(dados.nome)))
    throw ApiError.conflict("Esse time já foi adicionado. Procure por ele na lista.", { nome: "Nome do time: já existe" });

  const arquivo = `time-${randomBytes(8).toString("hex")}`;
  const url = await enviarBrasao(arquivo, brasao.buffer, brasao.mime);
  const [id] = await db("times_adicionados").insert({ ...dados, brasao_url: url, brasao_id: `grimorio/times/${arquivo}`, criado_por: userId });
  return buscar(userId, id, true);
}

/** Fila de aprovação: os times esperando, do mais antigo para o mais novo, com o @ de quem adicionou. */
export async function pendentes(userId: number) {
  const rows = await db<TimeRow>("times_adicionados as t")
    .leftJoin("users as u", "u.id", "t.criado_por")
    .where("t.aprovado", false)
    .orderBy("t.created_at")
    .select(COLUNAS.map((c) => `t.${c}`).concat("u.username as autor"));
  return (rows as (TimeRow & { autor: string | null })[]).map((t) => ({ ...paraSite(t, userId), autor: t.autor, criado_em: t.created_at }));
}

export const contarPendentes = async () =>
  Number((await db("times_adicionados").where({ aprovado: false }).count<{ n: number }[]>({ n: "*" }))[0]?.n ?? 0);

export async function aprovar(id: number): Promise<void> {
  const n = await db("times_adicionados").where({ id }).update({ aprovado: true, aprovado_em: db.fn.now() });
  if (!n) throw ApiError.notFound("Time não encontrado.");
}

/**
 * Recusa (ou tira do site) um time: apaga a linha e o brasão. Quem já tinha escolhido esse time continua com o
 * nome no resultado (fica como "outro time"), só sem o brasão.
 */
export async function remover(id: number): Promise<void> {
  const t = await db<TimeRow>("times_adicionados").where({ id }).first("brasao_id");
  if (!t) throw ApiError.notFound("Time não encontrado.");
  await db("times_adicionados").where({ id }).delete();
  await apagarImagem(t.brasao_id);
}
