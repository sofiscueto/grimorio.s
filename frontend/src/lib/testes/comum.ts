/**
 * Base dos testes da aba "Testes": tipos e contas que todos os testes usam.
 * Cada teste fica num arquivo próprio (narnia.ts, avatar.ts…) e é registrado em index.ts.
 *
 * Formatos de pontuação:
 * - "categorias": cada opção soma peso para uma ou mais categorias (como a Seleção de Hogwarts).
 * - "pares": duas opções de categorias diferentes, frente a frente (Linguagem do amor).
 * - "escala": frase em primeira pessoa com uma escala de 5 pontos (como o Meio-Sangue).
 * - "eixos": situações em que cada opção puxa para um lado de um eixo; o resultado junta os eixos (Alinhamento moral).
 */

import type { Gender } from "@/lib/semideuses";
import { FILMES_DREAMWORKS, FILMES_PIXAR } from "./animacoes/lista";

/** Ids dos testes (curtos: a coluna quiz_results.quiz aceita até 30 caracteres). Iguais aos TESTES do backend. */
export const TESTE_IDS = ["narnia", "avatar", "amor", "mbti", "mbti-cognitivo", "fadas", "vorazes", "divergente", "terra-media", "winx", "cacadores", "dere", "poneis", "pokemon", "eneagrama", "descendentes", "crepusculo", "monster", "temperamentos", "emocoes", "vingadores", "xmen", "liga", "gotham", "stranger", "tvd", "originals", "bridgerton", "disney", "sanrio", "fnaf", "alinhamento", "estetica", "tarot", "scream", "barbie", "mitologia", "nordica", "bigfive", "disc", "arquetipos", "inteligencias", "virtudes", "pecados", "futebol", "basquete", "apego", "defesa", "sombra", "comunicacao", "conflito", "necessidades", "papel", "flags", "trope", "romance", "estacao", "flor", "pedra", "cor", "perfume", "criatura", "poder", "elemento", "maldicao", "stopmotion", "starwars", "got", "hp-personagem", "hp-familia", "ursinhos", "wandinha", "cyberpunk", ...FILMES_PIXAR, ...FILMES_DREAMWORKS] as const;
export type TesteId = (typeof TESTE_IDS)[number];

export const isTesteId = (value: string): value is TesteId => (TESTE_IDS as readonly string[]).includes(value);

export type Formato = "categorias" | "pares" | "escala" | "eixos";

/** Onde o teste aparece no catálogo (os títulos ficam em GRUPOS, lib/catalogo.ts). */
export type Grupo = "universo" | "personalidade" | "esportes" | "emocoes" | "estetica" | "mistico";

export interface Categoria {
  key: string;
  name: string;
  /** Linha curta abaixo do nome (ex.: "O líder protetor"). */
  sub?: string;
  emoji: string;
  /** Ilustração do resultado (aparece no lugar do emoji, num círculo). */
  imagem?: string;
  /** Recorte do personagem (PNG sem fundo), que aparece na frente da ilustração quando ela é grande. */
  personagem?: string;
  /** Aumenta o recorte (ex.: 1.4 para quem está agachado ou de lado, que fica pequeno no mesmo espaço). */
  personagemEscala?: number;
  /**
   * Segunda foto, para quem muda muito ao longo da história (ex.: Tom Riddle jovem e Voldemort): em tamanho grande as
   * duas aparecem lado a lado (`imagem` → `imagemDepois`); em tamanho pequeno, só esta.
   */
  imagemDepois?: string;
  /** A imagem é um brasão sem fundo: aparece inteira (sem recorte redondo). */
  brasao?: boolean;
  /** Sem ilustração, aparece no lugar da inicial (ex.: o número romano de uma carta, a letra de um polo). */
  sigla?: string;
  color: string;
  /** Pode ter marcas de gênero ({a}, [a|o|e]), ajustadas com genderize. */
  description: string;
}

export interface Opcao {
  label: string;
  /** Pontos que a opção soma para cada categoria (ou eixo, nos testes de escala). */
  pesos: Record<string, number>;
  /** Detalhes que vão direto para o extra do resultado (ex.: o id de um time adicionado). */
  extra?: Record<string, string>;
}

export interface Pergunta {
  id: string;
  text: string;
  options: Opcao[];
  /** Mesma pergunta, com as mesmas opções, em vários testes: quem já respondeu num deles pode aproveitar a resposta nos outros. */
  comum?: string;
}

/** Formato salvo no backend (testeResultSchema). */
export interface TesteResult {
  result: string;
  second?: string;
  /** Porcentagem (0–100) de cada categoria ou polo. */
  scores: Record<string, number>;
  /** Detalhes próprios de cada teste (ex.: genero, faccoes). */
  extra?: Record<string, string>;
}

export interface TesteDef {
  id: TesteId;
  /** Nome curto (grade e menu da página). */
  titulo: string;
  /** A pergunta do teste (ex.: "Qual irmão Pevensie você seria?"). */
  pergunta: string;
  descricao: string;
  emoji: string;
  /** Cor de destaque do teste. */
  cor: string;
  formato: Formato;
  grupo: Grupo;
  /** Frases com marcas de gênero: pergunta "feminino ou masculino" antes de começar. */
  usaGenero?: boolean;
  /** Texto fixo acima das duas opções (formato "pares"). */
  enunciado?: string;
  /** Categorias que recebem pontos (as barras do resultado). */
  categorias: Categoria[];
  /** Resultados que não são uma categoria pontuada (ex.: "Avatar", os 16 tipos do MBTI). */
  especiais?: Categoria[];
  /** Testes com dois polos por eixo (MBTI, Alinhamento): o resultado mostra uma barra por eixo. */
  eixos?: [string, string][];
  /** Eixos com meio-termo (Alinhamento): a categoria do meio de cada eixo, na mesma ordem de `eixos`. */
  meios?: string[];
  /** Os polos (ou meios) de um resultado, um por eixo. Sem isso, cada letra do resultado é um polo (MBTI). */
  polosDe?: (resultado: string) => string[];
  /**
   * Sem perguntas: a pessoa escolhe o resultado direto (ex.: o time do coração). `botao` é o texto do botão de começar;
   * a categoria `outro`, se existir, abre um campo de texto e o nome digitado fica em extra.nome.
   * `times`: no lugar do campo de texto, a pessoa pode adicionar o time (nome e brasão), que entra na lista depois
   * de aprovado. O resultado fica como `outro`, com extra.nome e extra.time (o id do time adicionado).
   */
  escolha?: { botao: string; refazer: string; times?: "futebol" | "basquete" };
  /**
   * Dois resultados de listas separadas (ex.: uma red flag e uma green flag): `result` sai da primeira lista e
   * `second` da segunda (ver calcularPar em simples.ts). `rotulos` são os títulos de cada um no resultado.
   */
  par?: { rotulos: [string, string]; grupos: [string[], string[]] };
  /** Segunda parte do aviso de fã (depois de "Projeto de fã, feito por diversão e sem fins comerciais."). */
  aviso: string;
  /** Testes com muitos resultados (perfil): o resultado mostra "também combina com" o 2º e o 3º mais parecidos. */
  tresMelhores?: boolean;
  montar: (rand?: () => number) => Pergunta[];
  calcular: (escolhas: Opcao[], gender?: Gender) => TesteResult;
}

/** O resultado (categoria ou especial) com esse id. */
export function categoriaDe(def: TesteDef, key: string | undefined): Categoria | undefined {
  if (!key) return undefined;
  return def.categorias.find((c) => c.key === key) ?? def.especiais?.find((c) => c.key === key);
}

export function embaralhar<T>(list: T[], rand: () => number = Math.random): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Testes de escala longos: cada rodada usa só `porChave` frases de cada item (o item é a chave dos pesos da frase),
 * sorteadas, e embaralha a ordem. Assim o teste fica mais curto e cada item continua com o mesmo número de frases.
 */
export function amostrarPorChave(perguntas: Pergunta[], porChave: number, rand: () => number = Math.random): Pergunta[] {
  const grupos = new Map<string, Pergunta[]>();
  for (const q of perguntas) {
    const k = Object.keys(q.options[0]?.pesos ?? {})[0] ?? "";
    grupos.set(k, [...(grupos.get(k) ?? []), q]);
  }
  return embaralhar([...grupos.values()].flatMap((g) => embaralhar(g, rand).slice(0, porChave)), rand);
}

/** Formato "categorias": embaralha a ordem das perguntas e das opções. */
export function montarCategorias(perguntas: Pergunta[], rand: () => number = Math.random): Pergunta[] {
  return embaralhar(perguntas, rand).map((q) => ({ ...q, options: embaralhar(q.options, rand) }));
}

/**
 * Formato "categorias", igual ao computeHouse: soma os pesos de cada categoria.
 * Empate: vence a mais forte nas últimas 3 respostas; se ainda empatar, a escolhida por último (como no calcularAmor).
 * A % é a parte de cada categoria no total de pontos.
 */
export function calcularCategorias(escolhas: Opcao[], keys: string[]) {
  const pontos = Object.fromEntries(keys.map((k) => [k, 0])) as Record<string, number>;
  escolhas.forEach((o) => {
    for (const [k, v] of Object.entries(o.pesos)) if (k in pontos) pontos[k] += v;
  });
  const recent = (k: string) => escolhas.slice(-3).reduce((s, o) => s + (o.pesos[k] ?? 0), 0);
  const last = (k: string) => escolhas.findLastIndex((o) => (o.pesos[k] ?? 0) > 0);
  const ordem = [...keys].sort((a, b) => pontos[b] - pontos[a] || recent(b) - recent(a) || last(b) - last(a));
  const total = Object.values(pontos).reduce((a, b) => a + b, 0) || 1;
  const scores = Object.fromEntries(keys.map((k) => [k, Math.round((pontos[k] / total) * 100)]));
  return { result: ordem[0], second: ordem[1], scores, pontos, ordem };
}

/** Escala de 5 pontos dos testes em primeira pessoa. */
export const ESCALA = [
  { value: -2, label: "Discordo totalmente" },
  { value: -1, label: "Discordo" },
  { value: 0, label: "Neutro" },
  { value: 1, label: "Concordo" },
  { value: 2, label: "Concordo totalmente" },
] as const;

/** Opções de uma frase de escala: concordar soma para `chave`; itens invertidos (sinal -1) tiram. */
export const opcoesEscala = (chave: string, sinal: 1 | -1 = 1): Opcao[] =>
  ESCALA.map((e) => ({ label: e.label, pesos: { [chave]: e.value * sinal } }));

/** Os polos de um resultado de um teste com eixos, um por eixo (ex.: "INTJ" → I, N, T, J). */
export function polosDoResultado(def: TesteDef, key: string): Categoria[] {
  const keys = def.polosDe ? def.polosDe(key) : key.split("");
  return keys.map((k) => categoriaDe(def, k)).filter((c): c is Categoria => !!c);
}

/** Resultados "entre dois" (ex.: Divergente entre Abnegação e Audácia), guardados em extra.entre como "a,b". */
export function entreDe(def: TesteDef, r: TesteResult): Categoria[] {
  return (r.extra?.entre ?? "")
    .split(",")
    .map((k) => categoriaDe(def, k))
    .filter((c): c is Categoria => !!c);
}

/** Os resultados possíveis de um teste: no MBTI, os 16 tipos; nos outros, as categorias e os especiais (como o Avatar). */
export function resultadosDe(def: TesteDef): Categoria[] {
  return def.eixos ? (def.especiais ?? []) : [...def.categorias, ...(def.especiais ?? [])];
}
