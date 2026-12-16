/**
 * Peças repetidas dos testes simples de "categorias" (Onda 3 em diante): pergunta em que cada opção soma 1 ponto
 * para uma categoria, resultado com ilustração opcional e a conta dos testes de dois resultados (Red flag e green flag).
 */

import { calcularCategorias, type Categoria, type Opcao, type Pergunta, type TesteResult } from "./comum";

/** Pergunta em que cada opção vale 1 ponto para a categoria indicada. */
export const perguntaSimples = (id: string, text: string, ops: [string, string][]): Pergunta => ({
  id,
  text,
  options: ops.map(([k, label]) => ({ label, pesos: { [k]: 1 } })),
});

/**
 * Fábrica de resultados de um teste: a ilustração fica em public/images/testes/<pasta>/<key>.webp e só aparece
 * quando a key está em `imagens` (ao salvar uma nova, acrescente no Set do teste). Sem ilustração, aparece a inicial.
 */
export const fabricaResultado =
  (pasta: string, imagens: Set<string>, personagens: Set<string> = new Set()) =>
  (key: string, name: string, sub: string, color: string, description: string): Categoria => ({
    key,
    name,
    sub,
    emoji: "",
    color,
    description,
    imagem: imagens.has(key) ? `/images/testes/${pasta}/${key}.webp` : undefined,
    personagem: personagens.has(key) ? `/images/testes/${pasta}/personagens/${key}.webp` : undefined,
  });

/** Conta padrão do formato "categorias", guardando o gênero quando o teste pergunta. */
export const calcularSimples = (keys: string[]) => (escolhas: Opcao[], gender?: string): TesteResult => {
  const { result, second, scores } = calcularCategorias(escolhas, keys);
  return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
};

/**
 * Testes de dois resultados (TesteDef.par): cada lista é contada à parte. `result` sai da primeira lista e
 * `second` da segunda; as porcentagens de cada lista somam 100% entre si.
 */
export const calcularPar = (a: string[], b: string[]) => (escolhas: Opcao[], gender?: string): TesteResult => {
  const x = calcularCategorias(escolhas, a);
  const y = calcularCategorias(escolhas, b);
  return { result: x.result, second: y.result, scores: { ...x.scores, ...y.scores }, ...(gender ? { extra: { genero: gender } } : {}) };
};
