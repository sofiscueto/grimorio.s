import type { Categoria, Opcao, Pergunta, TesteResult } from "./comum";

/** Testes de escolha direta: a categoria livre, que abre um campo de texto. */
export const OUTRO = "outro";

/** Uma "pergunta" só, com uma opção por categoria (o TesteRunner mostra como grade de escolha). */
export function montarEscolha(categorias: Categoria[], texto: string): Pergunta[] {
  return [{ id: "escolha", text: texto, options: categorias.map((c) => ({ label: c.name, pesos: { [c.key]: 1 } })) }];
}

/**
 * O resultado é a categoria escolhida; na opção livre, o nome digitado vai em extra.nome (vem no label da opção).
 * Um time adicionado também é "outro", com o id dele em extra.time (vem no extra da opção).
 */
export function calcularEscolha(escolhas: Opcao[]): TesteResult {
  const o = escolhas[escolhas.length - 1];
  const key = Object.keys(o?.pesos ?? {})[0] ?? OUTRO;
  const nome = key === OUTRO ? o.label.trim().slice(0, 80) : "";
  const extra = { ...(nome ? { nome } : {}), ...(key === OUTRO ? o?.extra : {}) };
  return { result: key, scores: { [key]: 100 }, ...(Object.keys(extra).length ? { extra } : {}) };
}

/** Nome para mostrar: o digitado, quando a pessoa escolheu "outro". */
export const nomeDaEscolha = (c: Categoria, r?: TesteResult) => (c.key === OUTRO && r?.extra?.nome ? r.extra.nome : c.name);
