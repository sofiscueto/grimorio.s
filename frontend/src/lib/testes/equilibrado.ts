/**
 * Testes de universo "equilibrados" (onda 5): formato "categorias", em que cada resposta vale 2 pontos para um
 * personagem (o principal) e 1 para outro de jeito parecido (o secundário).
 * Regra: todo personagem é o principal no mesmo número de respostas e o secundário no mesmo número de respostas,
 * e numa pergunta ninguém aparece duas vezes. Assim nenhum personagem sai mais só por aparecer mais.
 * As secundárias foram escolhidas por um script, entre os personagens de perfil mais parecido.
 */

import { calcularCategorias, embaralhar, type Opcao, type Pergunta, type TesteResult } from "./comum";
import type { Gender } from "@/lib/semideuses";

/** Uma pergunta: cada opção é [texto, principal, secundário]. */
export const perguntaEq = (id: string, text: string, ops: [string, string, string][]): Pergunta => ({
  id,
  text,
  options: ops.map(([label, p, s]) => ({ label, pesos: { [p]: 2, [s]: 1 } })),
});

/** Embaralha a ordem das perguntas e das opções. */
export const montarEq = (perguntas: Pergunta[], rand: () => number = Math.random): Pergunta[] =>
  embaralhar(perguntas, rand).map((q) => ({ ...q, options: embaralhar(q.options, rand) }));

export function calcularEq(escolhas: Opcao[], keys: string[], gender?: Gender): TesteResult {
  const { result, second, scores } = calcularCategorias(escolhas, keys);
  return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
}

/** Confere a regra do banco: devolve os problemas encontrados (deve ser vazio). */
export function equilibrioEq(perguntas: Pergunta[], keys: string[]): string[] {
  const prim = Object.fromEntries(keys.map((k) => [k, 0])) as Record<string, number>;
  const sec = { ...prim };
  const erros: string[] = [];
  for (const q of perguntas) {
    const vistos = new Set<string>();
    for (const o of q.options) {
      for (const [k, v] of Object.entries(o.pesos)) {
        if (!(k in prim)) erros.push(`${q.id}: ${k} não existe`);
        else if (v === 2) prim[k]++;
        else if (v === 1) sec[k]++;
        if (vistos.has(k)) erros.push(`${q.id}: ${k} repetido`);
        vistos.add(k);
      }
    }
  }
  const p = new Set(Object.values(prim)), s = new Set(Object.values(sec));
  if (p.size !== 1) erros.push(`principais desiguais: ${JSON.stringify(prim)}`);
  if (s.size !== 1) erros.push(`secundários desiguais: ${JSON.stringify(sec)}`);
  return erros;
}
