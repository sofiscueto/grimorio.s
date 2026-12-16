/**
 * Cerimônias de Hogwarts do Grimório: Seleção (casa), Varinha e Patrono.
 * Perguntas originais, no estilo indireto dos testes do site oficial (sem copiá-los):
 * as respostas pesam para várias casas ao mesmo tempo e são sorteadas e embaralhadas a cada vez.
 */

import { patronoForma } from "./patronos";

export type House = "grifinoria" | "sonserina" | "corvinal" | "lufalufa";
export type Trait = "coragem" | "curiosidade" | "lealdade" | "ambicao" | "calma" | "intensidade" | "criatividade" | "empatia";

export interface HouseInfo {
  key: House;
  name: string;
  color: string;
  accent: string;
  /** Versão clara da cor, para textos no tema escuro. */
  light: string;
  animal: string;
  element: string;
  values: string[];
  description: string;
}

export const HOUSES: Record<House, HouseInfo> = {
  grifinoria: {
    key: "grifinoria",
    name: "Grifinória",
    color: "#a6192e",
    accent: "#e0b43c",
    light: "#ff5d6c",
    animal: "Leão",
    element: "Fogo",
    values: ["Coragem", "Ousadia", "Determinação"],
    description: "Quem age com o coração, encara o medo de frente e defende quem precisa, mesmo quando é arriscado.",
  },
  sonserina: {
    key: "sonserina",
    name: "Sonserina",
    color: "#1a6b3c",
    accent: "#c3ccd4",
    light: "#4cc985",
    animal: "Serpente",
    element: "Água",
    values: ["Ambição", "Astúcia", "Liderança"],
    description: "Quem sabe exatamente aonde quer chegar e usa a inteligência e a estratégia para conquistar.",
  },
  corvinal: {
    key: "corvinal",
    name: "Corvinal",
    color: "#1f3c88",
    accent: "#c4874a",
    light: "#7fa2ff",
    animal: "Águia",
    element: "Ar",
    values: ["Inteligência", "Criatividade", "Sabedoria"],
    description: "Quem vive de perguntas, ideias diferentes e vontade de entender como tudo funciona.",
  },
  lufalufa: {
    key: "lufalufa",
    name: "Lufa-Lufa",
    color: "#d9a400",
    accent: "#2b2522",
    light: "#f2c933",
    animal: "Texugo",
    element: "Terra",
    values: ["Lealdade", "Paciência", "Justiça"],
    description: "Quem é fiel aos amigos, trabalha duro sem precisar de palco e trata todo mundo com justiça.",
  },
};

/** Cor do nome da casa que funciona nos dois temas (usar com a classe house-text). */
export const houseText = (h: House) => ({ "--hc": HOUSES[h].color, "--hc-dark": HOUSES[h].light }) as React.CSSProperties;

export const HOUSE_ORDER: House[] = ["grifinoria", "sonserina", "corvinal", "lufalufa"];

type HouseWeights = Partial<Record<House, number>>;
const G = "grifinoria", S = "sonserina", C = "corvinal", L = "lufalufa";

export interface Option {
  label: string;
  houses?: HouseWeights;
  traits?: Trait[];
  /** Varinha: comprimento base (polegadas) e tendência de flexibilidade (0 rígida … 4 maleável). */
  length?: number;
  flex?: number;
}

export interface Question {
  id: string;
  text: string;
  /** "relampago": pergunta curta de duas opções, mostrada em destaque. */
  kind?: "relampago";
  options: Option[];
}

/* ───────────────────────── Seleção ───────────────────────── */

export const SORTING_POOL: Question[] = [
  {
    id: "trem",
    text: "Você acorda num trem que não para em nenhuma estação. O que faz primeiro?",
    options: [
      { label: "Vou até a frente procurar quem está conduzindo.", houses: { [G]: 2, [S]: 1 } },
      { label: "Observo os vagões, os passageiros e os detalhes da janela.", houses: { [C]: 2, [S]: 1 } },
      { label: "Pergunto à pessoa do lado se ela está bem.", houses: { [L]: 2, [G]: 1 } },
      { label: "Me acomodo. Uma hora ele vai parar onde precisa.", houses: { [L]: 1, [C]: 1 } },
    ],
  },
  {
    id: "tacas",
    text: "Quatro taças esperam numa mesa antiga. De qual você bebe?",
    options: [
      { label: "A de prata, com um líquido que reflete estrelas.", houses: { [C]: 2, [S]: 1 } },
      { label: "A caneca de barro, quente, com cheiro de canela.", houses: { [L]: 2, [C]: 1 } },
      { label: "O cálice dourado que estala como fogueira.", houses: { [G]: 2, [L]: 1 } },
      { label: "O frasco escuro, lacrado com cera e sem rótulo.", houses: { [S]: 2, [G]: 1 } },
    ],
  },
  {
    id: "floresta",
    text: "Três trilhas se abrem numa floresta ao anoitecer. Qual você segue?",
    options: [
      { label: "A iluminada por vaga-lumes.", houses: { [L]: 2, [C]: 1 } },
      { label: "A que desce até o barulho de água corrente.", houses: { [S]: 1, [C]: 2 } },
      { label: "A coberta de mato, que ninguém usa há anos.", houses: { [G]: 2, [C]: 1 } },
      { label: "A que tem pegadas frescas de alguém que passou há pouco.", houses: { [S]: 2, [G]: 1 } },
    ],
  },
  {
    id: "caixa",
    text: "O que você guardaria numa caixa trancada?",
    options: [
      { label: "Uma carta que nunca foi enviada.", houses: { [L]: 2, [C]: 1 } },
      { label: "Uma chave que não abre nada que você conheça.", houses: { [C]: 2, [G]: 1 } },
      { label: "Uma moeda antiga que vale uma fortuna.", houses: { [S]: 2, [L]: 1 } },
      { label: "Um pequeno punhal com o seu nome gravado.", houses: { [G]: 2, [S]: 1 } },
    ],
  },
  {
    id: "insonia",
    text: "Noite sem sono. O que você acaba fazendo?",
    options: [
      { label: "Leio até o céu clarear.", houses: { [C]: 2, [L]: 1 } },
      { label: "Escrevo planos para os próximos meses.", houses: { [S]: 2, [C]: 1 } },
      { label: "Mando mensagem para alguém que também está acordado.", houses: { [L]: 2, [G]: 1 } },
      { label: "Saio para olhar o céu, mesmo no frio.", houses: { [G]: 2, [C]: 1 } },
    ],
  },
  {
    id: "carteira",
    text: "Um desconhecido deixa cair a carteira e ninguém mais vê. Você…",
    options: [
      { label: "Corro atrás dele na mesma hora.", houses: { [G]: 2, [L]: 1 } },
      { label: "Devolvo, mas antes dou uma olhada em quem ele é.", houses: { [C]: 1, [S]: 2 } },
      { label: "Deixo num lugar onde ele vai achar e observo de longe.", houses: { [C]: 2, [L]: 1 } },
      { label: "Devolvo e puxo conversa; nunca se sabe.", houses: { [S]: 1, [L]: 1, [G]: 1 } },
    ],
  },
  {
    id: "poder",
    text: "Você pode ter um poder por um único dia. Qual?",
    options: [
      { label: "Ouvir o que as pessoas pensam.", houses: { [S]: 2, [C]: 1 } },
      { label: "Entender qualquer língua, viva ou morta.", houses: { [C]: 2, [L]: 1 } },
      { label: "Curar qualquer ferida com um toque.", houses: { [L]: 2, [G]: 1 } },
      { label: "Não sentir medo de nada.", houses: { [G]: 2, [S]: 1 } },
    ],
  },
  {
    id: "festa",
    text: "Numa festa cheia, onde você está?",
    options: [
      { label: "No meio da roda, contando uma história.", houses: { [G]: 2, [S]: 1 } },
      { label: "Num canto, numa conversa longa e profunda.", houses: { [C]: 2, [L]: 1 } },
      { label: "Na cozinha, ajudando e beliscando.", houses: { [L]: 2, [G]: 1 } },
      { label: "Num lugar de onde dá para ver quem fala com quem.", houses: { [S]: 2, [C]: 1 } },
    ],
  },
  {
    id: "porta",
    text: "Quatro portas num corredor. Qual você abre?",
    options: [
      { label: "A de madeira, com a maçaneta quente ao toque.", houses: { [G]: 2, [L]: 1 } },
      { label: "A de pedra, coberta de símbolos que você não conhece.", houses: { [C]: 2, [G]: 1 } },
      { label: "A de vidro escuro, que reflete o seu rosto.", houses: { [S]: 2, [C]: 1 } },
      { label: "A pintada à mão, com um bilhete escrito \"entre\".", houses: { [L]: 2, [S]: 1 } },
    ],
  },
  {
    id: "prova",
    text: "Amanhã tem uma prova muito difícil. Hoje à noite você…",
    options: [
      { label: "Estuda até tarde, e com prazer.", houses: { [C]: 2, [S]: 1 } },
      { label: "Junta os amigos para estudarem juntos.", houses: { [L]: 2, [C]: 1 } },
      { label: "Descobre o que o professor costuma cobrar.", houses: { [S]: 2, [C]: 1 } },
      { label: "Dorme cedo e confia no que já sabe.", houses: { [G]: 2, [L]: 1 } },
    ],
  },
  {
    id: "retrato",
    text: "Você vai posar para um retrato. Quem posa com você?",
    options: [
      { label: "Um corvo, quieto no ombro.", houses: { [C]: 2, [S]: 1 } },
      { label: "Um cachorro grande, deitado aos pés.", houses: { [L]: 2, [G]: 1 } },
      { label: "Uma raposa, meio escondida atrás da cadeira.", houses: { [S]: 2, [C]: 1 } },
      { label: "Um falcão, com as asas abertas.", houses: { [G]: 2, [S]: 1 } },
    ],
  },
  {
    id: "frase",
    text: "Qual destas frases sobre você mais te incomodaria?",
    options: [
      { label: "\"Não dá para contar com você.\"", houses: { [L]: 2, [G]: 1 } },
      { label: "\"Você é igual a todo mundo.\"", houses: { [S]: 2, [C]: 1 } },
      { label: "\"Você fala sem pensar.\"", houses: { [C]: 2, [S]: 1 } },
      { label: "\"Você sempre dá para trás.\"", houses: { [G]: 2, [L]: 1 } },
    ],
  },
  {
    id: "livro",
    text: "Um livro trancado sussurra o seu nome. Você…",
    options: [
      { label: "Abre de qualquer jeito.", houses: { [G]: 2, [C]: 1 } },
      { label: "Pesquisa de onde ele veio antes de encostar.", houses: { [C]: 2, [L]: 1 } },
      { label: "Leva para alguém de confiança dar uma olhada.", houses: { [L]: 2, [C]: 1 } },
      { label: "Guarda com você e não conta para ninguém.", houses: { [S]: 2, [G]: 1 } },
    ],
  },
  {
    id: "presente",
    text: "Qual presente você mais gostaria de ganhar?",
    options: [
      { label: "Um mapa de um lugar que não aparece em mapa nenhum.", houses: { [G]: 2, [C]: 1 } },
      { label: "Uma pena cuja tinta nunca acaba.", houses: { [C]: 2, [L]: 1 } },
      { label: "Um anel que sempre te leva de volta para casa.", houses: { [L]: 2, [S]: 1 } },
      { label: "Uma caixinha que guarda o segredo de qualquer pessoa.", houses: { [S]: 2, [C]: 1 } },
    ],
  },
  {
    id: "quadro",
    text: "Muitos anos depois, um retrato seu fala com quem passa no corredor. O que ele diz?",
    options: [
      { label: "\"Vá em frente. O medo passa.\"", houses: { [G]: 2, [L]: 1 } },
      { label: "\"Já tentou olhar por outro ângulo?\"", houses: { [C]: 2, [S]: 1 } },
      { label: "\"Já comeu hoje? Senta um pouco.\"", houses: { [L]: 2, [G]: 1 } },
      { label: "\"Lembre de quem eu fui.\"", houses: { [S]: 2, [C]: 1 } },
    ],
  },
  {
    id: "jardim",
    text: "Num jardim encantado, qual planta você levaria para casa?",
    options: [
      { label: "Uma que canta baixinho quando o sol nasce.", houses: { [L]: 2, [C]: 1 } },
      { label: "Uma que muda de cor conforme o seu humor.", houses: { [C]: 2, [G]: 1 } },
      { label: "Uma de espinhos prateados, que só floresce à noite.", houses: { [S]: 2, [C]: 1 } },
      { label: "Uma que cresce na direção de qualquer perigo.", houses: { [G]: 2, [L]: 1 } },
    ],
  },
];

/** Perguntas-relâmpago: duas opções, sem pensar muito. */
export const QUICKFIRE_POOL: Question[] = [
  { id: "fogo-gelo", kind: "relampago", text: "Fogo ou gelo?", options: [{ label: "Fogo", houses: { [G]: 1, [L]: 1 } }, { label: "Gelo", houses: { [S]: 1, [C]: 1 } }] },
  { id: "montanha-oceano", kind: "relampago", text: "Montanha ou oceano?", options: [{ label: "Montanha", houses: { [G]: 1, [C]: 1 } }, { label: "Oceano", houses: { [S]: 1, [L]: 1 } }] },
  { id: "mapa-bussola", kind: "relampago", text: "Mapa ou bússola?", options: [{ label: "Mapa", houses: { [C]: 1, [S]: 1 } }, { label: "Bússola", houses: { [G]: 1, [L]: 1 } }] },
  { id: "sol-lua", kind: "relampago", text: "Sol a pino ou lua cheia?", options: [{ label: "Sol a pino", houses: { [G]: 1, [L]: 1 } }, { label: "Lua cheia", houses: { [C]: 1, [S]: 1 } }] },
  { id: "lanterna-vela", kind: "relampago", text: "Lanterna ou vela?", options: [{ label: "Lanterna", houses: { [G]: 1, [S]: 1 } }, { label: "Vela", houses: { [C]: 1, [L]: 1 } }] },
  { id: "chave-cadeado", kind: "relampago", text: "Chave ou cadeado?", options: [{ label: "Chave", houses: { [G]: 1, [C]: 1 } }, { label: "Cadeado", houses: { [S]: 1, [L]: 1 } }] },
  { id: "trovao-garoa", kind: "relampago", text: "Trovão ou garoa?", options: [{ label: "Trovão", houses: { [G]: 1, [S]: 1 } }, { label: "Garoa", houses: { [L]: 1, [C]: 1 } }] },
];

export const SORTING_SIZE = { scenarios: 7, quickfire: 3 };

/** Sorteia as perguntas da seleção e embaralha as respostas. */
export function drawSorting(rand: () => number = Math.random): Question[] {
  const pick = <T,>(list: T[], n: number) => shuffle(list, rand).slice(0, n);
  const scenarios = pick(SORTING_POOL, SORTING_SIZE.scenarios).map((q) => ({ ...q, options: shuffle(q.options, rand) }));
  const quick = pick(QUICKFIRE_POOL, SORTING_SIZE.quickfire);
  // Relâmpagos espalhados no meio (posições 2, 5 e 8)
  const out = [...scenarios];
  [2, 5, 8].forEach((pos, i) => quick[i] && out.splice(Math.min(pos, out.length), 0, quick[i]));
  return out;
}

export function computeHouse(chosen: Option[]): { house: House; scores: Record<House, number> } {
  const scores: Record<House, number> = { grifinoria: 0, sonserina: 0, corvinal: 0, lufalufa: 0 };
  chosen.forEach((opt) => {
    for (const [h, v] of Object.entries(opt.houses ?? {})) scores[h as House] += v ?? 0;
  });
  // Empate: vale a casa mais forte nas últimas respostas (como quem decide no fim)
  const recent = (h: House) => chosen.slice(-3).reduce((s, o) => s + (o.houses?.[h] ?? 0), 0);
  const house = [...HOUSE_ORDER].sort((a, b) => scores[b] - scores[a] || recent(b) - recent(a))[0];
  return { house, scores };
}

/* ───────────────────────── Varinha ───────────────────────── */

export const WAND_QUESTIONS: Question[] = [
  {
    id: "altura",
    text: "Para começar, o artesão mede você com uma fita prateada. Qual a sua altura?",
    options: [
      { label: "Até 1,55 m", length: 9.5 },
      { label: "De 1,56 m a 1,65 m", length: 10.5 },
      { label: "De 1,66 m a 1,75 m", length: 11.5 },
      { label: "De 1,76 m a 1,85 m", length: 12.5 },
      { label: "Mais de 1,85 m", length: 13.5 },
    ],
  },
  {
    id: "mao",
    text: "Com qual mão você escreve?",
    options: [
      { label: "Direita", traits: ["lealdade"] },
      { label: "Esquerda", traits: ["criatividade"] },
      { label: "As duas, dependendo do dia", traits: ["curiosidade", "criatividade"] },
    ],
  },
  {
    id: "lembrado",
    text: "Como você gostaria de ser descrito por quem te conhece bem?",
    options: [
      { label: "Gentil", traits: ["empatia", "calma"] },
      { label: "Brilhante", traits: ["curiosidade", "ambicao"] },
      { label: "Destemido", traits: ["coragem", "intensidade"] },
      { label: "Único", traits: ["criatividade", "intensidade"] },
      { label: "Leal até o fim", traits: ["lealdade", "coragem"] },
      { label: "Imbatível", traits: ["ambicao", "intensidade"] },
    ],
  },
  {
    id: "cheiro",
    text: "Qual destes cheiros acalma você?",
    options: [
      { label: "Livro antigo", traits: ["curiosidade", "calma"] },
      { label: "Terra molhada", traits: ["empatia", "calma"] },
      { label: "Fumaça de fogueira", traits: ["coragem", "intensidade"] },
      { label: "Maresia", traits: ["criatividade", "intensidade"] },
      { label: "Café recém-passado", traits: ["ambicao", "lealdade"] },
    ],
  },
  {
    id: "perda",
    text: "Você perde algo muito importante. O que acontece?",
    options: [
      { label: "Reviro tudo até achar.", traits: ["intensidade", "lealdade"], flex: 0 },
      { label: "Aceito e sigo em frente.", traits: ["calma"], flex: 3 },
      { label: "Peço ajuda para todo mundo.", traits: ["empatia", "lealdade"], flex: 2 },
      { label: "Faço outro do zero, ainda melhor.", traits: ["ambicao", "criatividade"], flex: 1 },
    ],
  },
  {
    id: "metal",
    text: "Escolha um metal.",
    options: [
      { label: "Prata", traits: ["calma", "curiosidade"] },
      { label: "Ouro", traits: ["ambicao", "coragem"] },
      { label: "Bronze", traits: ["lealdade", "empatia"] },
      { label: "Ferro", traits: ["coragem", "intensidade"] },
      { label: "Cobre", traits: ["criatividade", "empatia"] },
    ],
  },
  {
    id: "decisao",
    text: "Na hora de uma decisão difícil, você confia mais em…",
    options: [
      { label: "Intuição", traits: ["criatividade", "intensidade"], flex: 3 },
      { label: "Lógica", traits: ["curiosidade", "calma"], flex: 1 },
      { label: "Coração", traits: ["empatia", "lealdade"], flex: 2 },
      { label: "Experiência", traits: ["calma", "ambicao"], flex: 0 },
    ],
  },
  {
    id: "estacao",
    text: "Qual estação combina com você?",
    options: [
      { label: "Inverno", traits: ["calma", "ambicao"], flex: 0 },
      { label: "Outono", traits: ["curiosidade", "lealdade"], flex: 1 },
      { label: "Verão", traits: ["intensidade", "coragem"], flex: 2 },
      { label: "Primavera", traits: ["empatia", "criatividade"], flex: 4 },
    ],
  },
];

interface Affinity {
  name: string;
  traits: Trait[];
  hint: string;
}

export const WOODS: Affinity[] = [
  { name: "Carvalho", traits: ["coragem", "lealdade"], hint: "força, proteção e coração firme" },
  { name: "Azevinho", traits: ["intensidade", "empatia"], hint: "guarda quem sente tudo com intensidade" },
  { name: "Salgueiro", traits: ["empatia", "calma"], hint: "sensibilidade e dom para cuidar" },
  { name: "Teixo", traits: ["ambicao", "intensidade"], hint: "poder, permanência e vontade de ferro" },
  { name: "Freixo", traits: ["lealdade", "coragem"], hint: "fiel a uma só pessoa, teimosa e corajosa" },
  { name: "Cerejeira", traits: ["intensidade", "criatividade"], hint: "força escondida atrás da delicadeza" },
  { name: "Videira", traits: ["criatividade", "curiosidade"], hint: "sonhos grandes e propósito escondido" },
  { name: "Nogueira", traits: ["curiosidade", "ambicao"], hint: "inteligência afiada e inovação" },
  { name: "Cedro", traits: ["lealdade", "calma"], hint: "caráter firme e ótima leitura das pessoas" },
  { name: "Faia", traits: ["curiosidade", "calma"], hint: "sabedoria e mente aberta" },
  { name: "Espinheiro", traits: ["intensidade", "coragem"], hint: "contradições e uma coragem que surpreende" },
  { name: "Macieira", traits: ["empatia", "criatividade"], hint: "afeto, carisma e boas intenções" },
  { name: "Pinheiro", traits: ["criatividade", "calma"], hint: "independência e originalidade" },
  { name: "Ébano", traits: ["ambicao", "coragem"], hint: "convicção e individualidade" },
  { name: "Olmo", traits: ["ambicao", "calma"], hint: "elegância, dignidade e precisão" },
  { name: "Abeto", traits: ["coragem", "calma"], hint: "resistência e foco no que importa" },
  { name: "Castanheiro", traits: ["lealdade", "curiosidade"], hint: "dedicação e talento para o que é vivo" },
  { name: "Sorveira", traits: ["empatia", "coragem"], hint: "proteção e coração limpo" },
  { name: "Acácia", traits: ["criatividade", "ambicao"], hint: "sutileza e talento que se revela aos poucos" },
  { name: "Bordo", traits: ["curiosidade", "intensidade"], hint: "vontade de viajar e de mudar de ares" },
  { name: "Choupo", traits: ["lealdade", "empatia"], hint: "integridade e coerência" },
  { name: "Lariço", traits: ["coragem", "criatividade"], hint: "confiança e talentos escondidos" },
];

export const CORES: Affinity[] = [
  { name: "Pena de fênix", traits: ["curiosidade", "criatividade", "coragem"], hint: "rara, independente e cheia de iniciativa" },
  { name: "Fibra de coração de dragão", traits: ["intensidade", "ambicao", "coragem"], hint: "poderosa, intensa e rápida para aprender" },
  { name: "Pelo de unicórnio", traits: ["lealdade", "empatia", "calma"], hint: "fiel, constante e difícil de corromper" },
];

export const FLEXIBILITIES = ["Inflexível", "Bastante firme", "Levemente flexível", "Flexível", "Muito maleável"];

export interface Wand {
  wood?: string;
  core?: string;
  length?: string;
  flexibility?: string;
}

function emptyTraits(): Record<Trait, number> {
  return { coragem: 0, curiosidade: 0, lealdade: 0, ambicao: 0, calma: 0, intensidade: 0, criatividade: 0, empatia: 0 };
}

function best<T extends Affinity>(list: T[], traits: Record<Trait, number>, seed: number): T {
  const scored = list.map((item, i) => ({
    item,
    // a semente desempata de forma estável entre opções com a mesma afinidade
    score: item.traits.reduce((s, t) => s + traits[t], 0) / item.traits.length + (((seed + i * 7) % 13) / 1000),
  }));
  return scored.sort((a, b) => b.score - a.score)[0].item;
}

export function computeWand(chosen: Option[]): Wand {
  const traits = emptyTraits();
  let base = 11;
  const flexes: number[] = [];
  chosen.forEach((o) => {
    o.traits?.forEach((t) => (traits[t] += 1));
    if (o.length != null) base = o.length;
    if (o.flex != null) flexes.push(o.flex);
  });
  const seed = chosen.reduce((s, o, i) => s + (o.label.length + 1) * (i + 3), 0);
  const quarters = (seed % 7) - 3; // de -¾" a +¾" em volta da base
  const inches = Math.max(9, Math.min(14.75, base + quarters / 4));
  const flex = flexes.length ? Math.round(flexes.reduce((a, b) => a + b, 0) / flexes.length) : 2;
  return {
    wood: best(WOODS, traits, seed).name,
    core: best(CORES, traits, seed).name,
    length: formatInches(inches),
    flexibility: FLEXIBILITIES[Math.max(0, Math.min(4, flex))],
  };
}

function formatInches(n: number) {
  const whole = Math.floor(n);
  const frac = n - whole;
  const map: Record<string, string> = { "0": "", "0.25": " ¼", "0.5": " ½", "0.75": " ¾" };
  return `${whole}${map[String(frac)] ?? ""} polegadas`;
}

/* ───────────────────────── Patrono ───────────────────────── */

export const PATRONUS_ROUNDS: { word: string; traits: Trait[] }[][] = [
  [{ word: "Nuvem", traits: ["calma", "criatividade"] }, { word: "Raiz", traits: ["lealdade", "calma"] }, { word: "Faísca", traits: ["intensidade", "coragem"] }],
  [{ word: "Silêncio", traits: ["calma", "curiosidade"] }, { word: "Riso", traits: ["empatia", "criatividade"] }, { word: "Trovão", traits: ["coragem", "intensidade"] }],
  [{ word: "Espelho", traits: ["curiosidade", "ambicao"] }, { word: "Ponte", traits: ["empatia", "lealdade"] }, { word: "Lâmina", traits: ["ambicao", "coragem"] }],
  [{ word: "Pena", traits: ["criatividade", "calma"] }, { word: "Pedra", traits: ["lealdade", "ambicao"] }, { word: "Chama", traits: ["intensidade", "empatia"] }],
  [{ word: "Neblina", traits: ["curiosidade", "calma"] }, { word: "Maré", traits: ["intensidade", "lealdade"] }, { word: "Estrela", traits: ["ambicao", "criatividade"] }],
  [{ word: "Abraço", traits: ["empatia", "lealdade"] }, { word: "Segredo", traits: ["curiosidade", "ambicao"] }, { word: "Corrida", traits: ["coragem", "intensidade"] }],
  [{ word: "Lar", traits: ["lealdade", "empatia"] }, { word: "Horizonte", traits: ["coragem", "criatividade"] }, { word: "Labirinto", traits: ["curiosidade", "intensidade"] }],
  [{ word: "Orvalho", traits: ["calma", "empatia"] }, { word: "Eco", traits: ["curiosidade", "criatividade"] }, { word: "Coroa", traits: ["ambicao", "coragem"] }],
];

/** Segundos para escolher cada palavra; escolher rápido pesa mais. */
export const PATRONUS_SECONDS = 8;

export const PATRONUSES: (Affinity & { emoji: string })[] = [
  { name: "Lobo", emoji: "🐺", traits: ["lealdade", "intensidade"], hint: "protege a matilha acima de tudo" },
  { name: "Raposa", emoji: "🦊", traits: ["curiosidade", "criatividade"], hint: "esperta e cheia de recursos" },
  { name: "Lontra", emoji: "🦦", traits: ["empatia", "criatividade"], hint: "brincalhona e acolhedora" },
  { name: "Cervo", emoji: "🦌", traits: ["coragem", "lealdade"], hint: "nobre e protetor" },
  { name: "Gato", emoji: "🐈", traits: ["curiosidade", "calma"], hint: "independente e observador" },
  { name: "Gato azul-russo", emoji: "🐈", traits: ["calma", "curiosidade"], hint: "sedoso e sofisticado" },
  { name: "Cavalo", emoji: "🐎", traits: ["coragem", "intensidade"], hint: "livre e cheio de energia" },
  { name: "Coruja", emoji: "🦉", traits: ["curiosidade", "calma"], hint: "sábia e atenta" },
  { name: "Águia", emoji: "🦅", traits: ["ambicao", "coragem"], hint: "visão longe e voo alto" },
  { name: "Cisne", emoji: "🦢", traits: ["calma", "empatia"], hint: "elegância e fidelidade" },
  { name: "Lebre", emoji: "🐇", traits: ["intensidade", "curiosidade"], hint: "rápida e inquieta" },
  { name: "Golfinho", emoji: "🐬", traits: ["empatia", "criatividade"], hint: "alegria e inteligência em grupo" },
  { name: "Urso", emoji: "🐻", traits: ["lealdade", "calma"], hint: "força tranquila que protege" },
  { name: "Leão", emoji: "🦁", traits: ["coragem", "ambicao"], hint: "presença e liderança" },
  { name: "Borboleta", emoji: "🦋", traits: ["criatividade", "empatia"], hint: "transformação e leveza" },
  { name: "Serpente", emoji: "🐍", traits: ["ambicao", "calma"], hint: "paciência e estratégia" },
  { name: "Beija-flor", emoji: "🐦", traits: ["intensidade", "empatia"], hint: "energia sem fim e coração enorme" },
  { name: "Cão", emoji: "🐕", traits: ["lealdade", "empatia"], hint: "fidelidade sem condições" },
  { name: "Leopardo", emoji: "🐆", traits: ["ambicao", "intensidade"], hint: "agilidade e foco absoluto" },
  { name: "Tigre", emoji: "🐅", traits: ["coragem", "intensidade"], hint: "força que não pede licença" },
  { name: "Baleia", emoji: "🐋", traits: ["calma", "lealdade"], hint: "profundidade e memória longa" },
  { name: "Tartaruga", emoji: "🐢", traits: ["calma", "ambicao"], hint: "constância que chega lá" },
  { name: "Ouriço", emoji: "🦔", traits: ["curiosidade", "lealdade"], hint: "delicadeza que sabe se defender" },
  { name: "Esquilo", emoji: "🐿️", traits: ["curiosidade", "intensidade"], hint: "agito, faro e planejamento" },
  { name: "Morcego", emoji: "🦇", traits: ["curiosidade", "criatividade"], hint: "enxerga onde ninguém vê" },
  { name: "Pavão", emoji: "🦚", traits: ["ambicao", "criatividade"], hint: "brilho e autoconfiança" },
  { name: "Flamingo", emoji: "🦩", traits: ["empatia", "criatividade"], hint: "graça e vida em comunidade" },
  { name: "Pinguim", emoji: "🐧", traits: ["lealdade", "coragem"], hint: "parceria para enfrentar o frio" },
  { name: "Texugo", emoji: "🦡", traits: ["lealdade", "coragem"], hint: "teimosia boa e coração valente" },
  { name: "Elefante", emoji: "🐘", traits: ["empatia", "calma"], hint: "sabedoria e cuidado com os seus" },
  { name: "Castor", emoji: "🦫", traits: ["ambicao", "lealdade"], hint: "constrói o próprio caminho" },
];

export function computePatronus(picks: { traits: Trait[]; weight: number }[]): string {
  const traits = emptyTraits();
  picks.forEach((p) => p.traits.forEach((t) => (traits[t] += p.weight)));
  const seed = Math.round(picks.reduce((s, p, i) => s + p.weight * 10 * (i + 1), 0));
  return best(PATRONUSES, traits, seed).name;
}

/* ───────────────────────── Comum ───────────────────────── */

export const PETS = [
  { name: "Coruja", emoji: "🦉" },
  { name: "Gato", emoji: "🐈" },
  { name: "Sapo", emoji: "🐸" },
  { name: "Rato", emoji: "🐀" },
];

/** Normaliza nomes para achar arquivos: "Gato azul-russo" vira "gato-azul-russo". */
export function slug(text: string) {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/**
 * Ilustrações já salvas em public/images. Quando chegar uma imagem nova, basta acrescentar o nome aqui.
 * Patrono: /images/patronos/<image>.webp, com o `image` de PATRONO_FORMAS (patronos.ts); várias formas dividem a mesma imagem.
 * Varinha: /images/varinhas/<slug da madeira>.webp (ou a genérica).
 */
const PATRONUS_IMAGES = new Set<string>([
  "aguia", "beija-flor", "borboleta", "cao", "cavalo", "cervo", "cisne", "coruja", "gato", "gato-azul-russo",
  "golfinho", "leao", "lebre", "lobo", "lontra", "raposa", "serpente", "urso",
  "curiango", "deerhound", "doninha", "dragao", "egua", "elefante", "erumpente", "esquilo", "faisao", "falcao", "farosutil", "fenix",
  "flamingo", "foca", "fox-terrier", "galgo",
  "abraxano", "abutre", "albatroz", "andorinha", "baleia", "basset-hound", "beagle", "bloodhound", "bode", "borzoi", "bufalo", "bufo-real",
  "camundongo", "cascavel", "castor", "chow-chow", "cobra-real", "coelho", "corca", "coruja-cinzenta", "coruja-das-neves", "corujinha-de-orelhas", "corvo",
  "garanhao", "garca", "gato-de-pelo-longo", "gato-manx", "gato-selvagem", "gato-sphynx", "gaviao", "gralha", "graniano", "guepardo", "hiena",
  "hipogrifo", "husky", "impala", "jack-russell-terrier", "javali", "lebrel-irlandes", "leoa", "leopardo", "libelula", "lince", "macaco-prego",
  "mamute", "marta", "martim-pescador", "mastim", "melro", "mocho-galego", "occami", "ocicat", "orangotango", "orca", "orix", "ourico", "pardal",
  "pavao", "pega", "pinguim", "piton", "pisco-de-peito-ruivo", "podengo-ibicenco", "porco-da-terra", "porco-espinho", "rato", "rinoceronte",
  "rottweiler", "runespoor", "salamandra", "salamandra-de-fogo", "salmao", "sao-bernardo", "tartaruga", "terra-nova", "testralio", "texugo",
  "tigre", "toirao", "toupeira", "tubarao", "unicornio", "urso-polar", "westie", "morcego",
]);
const WAND_IMAGES = new Set<string>([
  "acacia", "azevinho", "carvalho", "castanheiro", "cedro", "cerejeira", "ebano", "espinheiro", "faia", "freixo", "macieira", "nogueira", "pinheiro",
  "salgueiro", "videira", "teixo", "olmo", "abeto", "sorveira", "bordo", "choupo", "larico",
]);
/** Madeiras sem ilustração própria usam esta. */
const GENERIC_WAND_IMAGE: string | null = "/images/varinhas/varinha.webp";
const PET_IMAGES = new Set<string>(["coruja", "gato", "sapo", "rato"]);

/** Mascote: /images/mascotes/<slug>.webp (coruja, gato, sapo, rato). */
export function petImage(name?: string): string | null {
  if (!name) return null;
  const key = slug(name);
  return PET_IMAGES.has(key) ? `/images/mascotes/${key}.webp` : null;
}

export function patronusImage(name?: string): string | null {
  if (!name) return null;
  // formas da lista usam a imagem compartilhada; as do teste do Grimório (Gato, Urso, Serpente…) usam o próprio nome
  const key = patronoForma(name)?.image ?? slug(name);
  return PATRONUS_IMAGES.has(key) ? `/images/patronos/${key}.webp` : null;
}

export function wandImage(wood?: string): string | null {
  const key = wood ? slug(wood) : "";
  if (key && WAND_IMAGES.has(key)) return `/images/varinhas/${key}.webp`;
  return GENERIC_WAND_IMAGE;
}

export const petEmoji = (name?: string) => PETS.find((p) => p.name === name)?.emoji ?? "🐾";
export const patronusEmoji = (name?: string) => PATRONUSES.find((p) => p.name === name)?.emoji ?? "✨";
export const woodHint = (name?: string) => WOODS.find((w) => w.name === name)?.hint;
export const coreHint = (name?: string) => CORES.find((c) => c.name === name)?.hint;
/** Núcleo: /images/nucleos/<slug>.webp (pena de fênix, coração de dragão, pelo de unicórnio). */
export function coreImage(name?: string): string | null {
  const key = name ? slug(name) : "";
  return ["pena-de-fenix", "fibra-de-coracao-de-dragao", "pelo-de-unicornio"].includes(key) ? `/images/nucleos/${key}.webp` : null;
}
export const patronusHint = (name?: string) => PATRONUSES.find((p) => p.name === name)?.hint;

export interface HogwartsResult {
  source: "teste" | "oficial";
  house: House;
  scores?: Record<string, number>;
  wand?: Wand;
  patronus?: string;
  pet?: string;
}

function shuffle<T>(list: T[], rand: () => number): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
