/**
 * Testes de personagens por perfil. Em vez de cada resposta valer um personagem (o que exige uma pergunta para cada
 * grupo de personagens e deixa as respostas com cara de "essa é a fala da Fulana"), cada personagem tem um perfil em
 * seis traços e cada pergunta mede um traço do jeito de quem responde, sem citar nada da história.
 * O resultado é o personagem com o perfil mais parecido com o da pessoa.
 *
 * Traços, de -2 a +2:
 *   ousadia    cautela … se joga
 *   social     reservad{a} … expansiv{a}
 *   coracao    razão … emoção
 *   ordem      improviso … planejamento
 *   bondade    pensa em si … pensa nos outros
 *   lideranca  acompanha … comanda
 *
 * Cada pergunta mede um só traço, e cada traço tem o mesmo número de perguntas. As opções valem -2, -1, +1 ou +2
 * nesse traço, então a média de cada traço pode chegar exatamente a qualquer valor inteiro do perfil: todo personagem
 * pode sair como resultado.
 */

import { embaralhar, type Categoria, type Opcao, type Pergunta } from "./comum";

export const TRACOS = ["ousadia", "social", "coracao", "ordem", "bondade", "lideranca"] as const;
export type Traco = (typeof TRACOS)[number];
/** Perfil na ordem de TRACOS: [ousadia, social, coracao, ordem, bondade, lideranca], cada um de -2 a 2. */
export type Perfil = [number, number, number, number, number, number];
export type Valor = -2 | -1 | 1 | 2;

/** Uma pergunta de perfil: o traço que ela mede e as opções com o valor de cada uma nesse traço. */
export const pergunta = (id: string, traco: Traco, text: string, ops: [Valor, string][]): Pergunta => ({
  id,
  text,
  options: ops.map(([v, label]) => ({ label, pesos: { [traco]: v } })),
});

/** Embaralha perguntas e opções. */
export const montarPerfil = (perguntas: Pergunta[], rand: () => number = Math.random): Pergunta[] =>
  embaralhar(perguntas, rand).map((q) => ({ ...q, options: embaralhar(q.options, rand) }));

/** Média de cada traço nas respostas (de -2 a 2). Traço sem resposta fica em 0. */
export function perfilDasRespostas(escolhas: Opcao[]): Perfil {
  const soma = Object.fromEntries(TRACOS.map((t) => [t, 0])) as Record<Traco, number>;
  const conta = Object.fromEntries(TRACOS.map((t) => [t, 0])) as Record<Traco, number>;
  for (const o of escolhas)
    for (const [k, v] of Object.entries(o.pesos))
      if (k in soma) {
        soma[k as Traco] += v;
        conta[k as Traco]++;
      }
  return TRACOS.map((t) => (conta[t] ? soma[t] / conta[t] : 0)) as Perfil;
}

const DIST_MAX = Math.sqrt(TRACOS.length * 16);

/**
 * Resultado: o personagem mais perto do perfil das respostas. A % de cada um é a semelhança (100% = perfil idêntico).
 * Empate: vence quem vem primeiro na lista, para o resultado não depender da sorte.
 */
export function calcularPerfil(escolhas: Opcao[], perfis: Record<string, Perfil>) {
  const eu = perfilDasRespostas(escolhas);
  const dist = Object.fromEntries(
    Object.entries(perfis).map(([k, p]) => [k, Math.sqrt(p.reduce((s, v, i) => s + (v - eu[i]) ** 2, 0))]),
  );
  const keys = Object.keys(perfis);
  const ordem = [...keys].sort((a, b) => dist[a] - dist[b] || keys.indexOf(a) - keys.indexOf(b));
  const scores = Object.fromEntries(keys.map((k) => [k, Math.round((1 - dist[k] / DIST_MAX) * 100)]));
  return { result: ordem[0], second: ordem[1], scores };
}

const tamanho = (p: Perfil) => Math.sqrt(p.reduce((s, v) => s + v * v, 0));

/**
 * Como calcularPerfil, mas compara a direção dos perfis (quais traços são fortes e para que lado), não a distância.
 * Pela distância, um personagem morno em tudo fica perto de quase todo mundo e sai na maioria das vezes; pela direção,
 * não. Empate (um perfil é o outro mais intenso): vence o mais perto. A % vai de 0 (oposto) a 100 (mesma direção).
 */
export function calcularPerfilPorDirecao(escolhas: Opcao[], perfis: Record<string, Perfil>) {
  const eu = perfilDasRespostas(escolhas);
  const keys = Object.keys(perfis);
  const semelhanca = Object.fromEntries(
    keys.map((k) => {
      const base = tamanho(eu) * tamanho(perfis[k]);
      return [k, base ? perfis[k].reduce((s, v, i) => s + v * eu[i], 0) / base : 0];
    }),
  );
  const dist = (k: string) => tamanho(perfis[k].map((v, i) => v - eu[i]) as Perfil);
  const ordem = [...keys].sort((a, b) => {
    const d = semelhanca[b] - semelhanca[a];
    return Math.abs(d) > 1e-9 ? d : dist(a) - dist(b) || keys.indexOf(a) - keys.indexOf(b);
  });
  const scores = Object.fromEntries(keys.map((k) => [k, Math.round(((semelhanca[k] + 1) / 2) * 100)]));
  return { result: ordem[0], second: ordem[1], scores };
}

/** Confere os perfis: valores de -2 a 2 e nenhum repetido (dois personagens iguais nunca sairiam os dois). */
export function perfisRepetidos(categorias: Categoria[], perfis: Record<string, Perfil>): string[] {
  const vistos = new Map<string, string>();
  const erros: string[] = [];
  for (const c of categorias) {
    const p = perfis[c.key];
    if (!p) erros.push(`${c.key}: sem perfil`);
    else if (p.some((v) => v < -2 || v > 2 || !Number.isInteger(v))) erros.push(`${c.key}: valor fora de -2..2`);
    else {
      const s = p.join(",");
      if (vistos.has(s)) erros.push(`${c.key} = ${vistos.get(s)}`);
      else vistos.set(s, c.key);
    }
  }
  return erros;
}
