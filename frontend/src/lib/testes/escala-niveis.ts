/**
 * Conta dos testes de escala em que cada item tem o seu próprio nível de 0 a 100% (Big Five, Inteligências múltiplas),
 * em vez de dividir 100% entre todos como no Eneagrama. O resultado é o item mais alto; o segundo, o vizinho.
 */

import type { Opcao } from "./comum";

/** `porItem`: quantas frases cada item tem (cada frase vale de -2 a +2). */
export function calcularNiveis(escolhas: Opcao[], keys: string[], porItem: number) {
  const pontos = Object.fromEntries(keys.map((k) => [k, 0])) as Record<string, number>;
  escolhas.forEach((o) => {
    for (const [k, v] of Object.entries(o.pesos)) if (k in pontos) pontos[k] += v;
  });
  const max = porItem * 2;
  const scores = Object.fromEntries(keys.map((k) => [k, Math.round(((pontos[k] + max) / (2 * max)) * 100)]));
  // empate: vence quem recebeu a resposta mais forte por último
  const last = (k: string) => escolhas.findLastIndex((o) => (o.pesos[k] ?? 0) > 0);
  const ordem = [...keys].sort((a, b) => scores[b] - scores[a] || last(b) - last(a));
  return { result: ordem[0], second: ordem[1], scores };
}
