import "server-only";
import { slug, type HogwartsResult } from "../hogwarts";
import { patronoForma } from "../patronos";
import { amigosDoGuia } from "./amigos";

export type PessoaGuia = { nome: string; detalhe?: string };

/**
 * Quem, entre você e seus amigos, tem algo em Hogwarts (uma casa, uma madeira, um patrono…). `null` = não entrou.
 * `escolher` devolve o detalhe a mostrar ao lado do nome, ou `false` se a pessoa não entra na lista.
 */
export async function amigosHogwarts(escolher: (r: HogwartsResult) => string | undefined | false): Promise<PessoaGuia[] | null> {
  const amigos = await amigosDoGuia<HogwartsResult>("hogwarts");
  if (!amigos) return null;
  const nomes = new Map(amigos.people.map((p) => [p.id, p.name]));
  return amigos.results.flatMap((r) => {
    const nome = nomes.get(r.person_id);
    const detalhe = nome ? escolher(r.result) : false;
    return nome && detalhe !== false ? [{ nome, detalhe: detalhe || undefined }] : [];
  });
}

/** A forma de patrono "oficial" de um nome salvo (as do teste do Grimório também estão na lista). */
export const patronoSlug = (name?: string) => slug(patronoForma(name)?.name ?? name ?? "");
