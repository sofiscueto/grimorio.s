import "server-only";
import { slug, type HogwartsResult } from "../hogwarts";
import { patronoForma } from "../patronos";
import { turmaDoGuia } from "./turma";

export type PessoaGuia = { nome: string; detalhe?: string };

/**
 * Quem da turma tem algo em Hogwarts (uma casa, uma madeira, um patrono…). `null` = não entrou.
 * `escolher` devolve o detalhe a mostrar ao lado do nome, ou `false` se a pessoa não entra na lista.
 */
export async function turmaHogwarts(escolher: (r: HogwartsResult) => string | undefined | false): Promise<PessoaGuia[] | null> {
  const turma = await turmaDoGuia<HogwartsResult>("hogwarts");
  if (!turma) return null;
  const nomes = new Map(turma.people.map((p) => [p.id, p.name]));
  return turma.results.flatMap((r) => {
    const nome = nomes.get(r.person_id);
    const detalhe = nome ? escolher(r.result) : false;
    return nome && detalhe !== false ? [{ nome, detalhe: detalhe || undefined }] : [];
  });
}

/** A forma de patrono "oficial" de um nome salvo (as do teste do Grimório também estão na lista). */
export const patronoSlug = (name?: string) => slug(patronoForma(name)?.name ?? name ?? "");
