/** O que os testes guardam neste aparelho (localStorage): o rascunho de cada teste e as respostas de perguntas comuns. */

import type { Gender } from "./semideuses";
import type { Pergunta } from "./testes";

export const rascunhoTeste = (teste: string, pessoa: number) => `teste-${teste}-${pessoa}`;
export const rascunhoSelecao = (pessoa: number) => `hw-selecao-${pessoa}`;
export const rascunhoVarinha = (pessoa: number) => `hw-varinha-${pessoa}`;
export const rascunhoMeio = (pessoa: number) => `meio-rascunho-${pessoa}`;

/** Ao apagar um resultado, o teste parado no meio vai junto: senão, refazer continuaria com as respostas antigas. */
export function apagarRascunhos(...chaves: string[]) {
  try {
    chaves.forEach((c) => localStorage.removeItem(c));
  } catch {
    // navegador sem localStorage: não há rascunho para apagar
  }
}

/** Respostas de uma pessoa às perguntas comuns a vários testes (Pergunta.comum), pelo texto da opção escolhida. */
interface Comuns {
  respostas: Record<string, string>;
  gender?: Gender;
}

const chaveComuns = (pessoa: number) => `respostas-comuns-${pessoa}`;

export function lerComuns(pessoa: number): Comuns {
  try {
    const lido = JSON.parse(localStorage.getItem(chaveComuns(pessoa)) ?? "null") as Comuns | null;
    return lido?.respostas ? lido : { respostas: {} };
  } catch {
    return { respostas: {} };
  }
}

export function guardarComuns(pessoa: number, perguntas: Pergunta[], escolhas: number[], gender?: Gender) {
  const novas = perguntas.flatMap((q, i) => (q.comum && q.options[escolhas[i]] ? [[q.comum, q.options[escolhas[i]].label] as const] : []));
  if (!novas.length) return;
  try {
    const antes = lerComuns(pessoa);
    localStorage.setItem(chaveComuns(pessoa), JSON.stringify({ respostas: { ...antes.respostas, ...Object.fromEntries(novas) }, gender: gender ?? antes.gender }));
  } catch {
    // sem espaço ou sem localStorage: o próximo teste só pergunta tudo de novo
  }
}

/** A opção já respondida de cada pergunta (ou -1, quando a pergunta é nova ou a opção mudou de texto). */
export const respostasConhecidas = (perguntas: Pergunta[], comuns: Comuns) =>
  perguntas.map((q) => (q.comum ? q.options.findIndex((o) => o.label === comuns.respostas[q.comum!]) : -1));
