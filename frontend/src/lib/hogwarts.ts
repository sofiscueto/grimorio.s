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

/**
 * Resposta de cenário: 2 pontos para a casa principal e 1 para a secundária.
 * Regra do banco (conferida em equilibrioSelecao): em cada pergunta, cada casa é principal em exatamente uma resposta
 * e secundária em exatamente uma. Assim nenhuma casa sai na frente só por ter mais respostas.
 */
const op = (label: string, principal: House, secundaria: House): Option => ({ label, houses: { [principal]: 2, [secundaria]: 1 } });

export const SORTING_POOL: Question[] = [
  {
    id: "trem",
    text: "Você acorda num trem que não para em nenhuma estação. O que faz primeiro?",
    options: [
      op("Vou até a frente descobrir quem está conduzindo.", G, S),
      op("Procuro a cabine mais confortável e me sento como se fosse minha.", S, C),
      op("Observo os vagões, os passageiros e os detalhes da janela.", C, L),
      op("Pergunto à pessoa do lado se ela está bem.", L, G),
    ],
  },
  {
    id: "tacas",
    text: "Quatro taças esperam numa mesa antiga. De qual você bebe?",
    options: [
      op("O cálice dourado que estala como fogueira.", G, L),
      op("O frasco escuro, lacrado com cera e sem rótulo.", S, G),
      op("A de prata, com um líquido que reflete estrelas.", C, S),
      op("A caneca de barro, quente, com cheiro de canela.", L, C),
    ],
  },
  {
    id: "floresta",
    text: "Quatro trilhas se abrem numa floresta ao anoitecer. Qual você segue?",
    options: [
      op("A coberta de mato, que ninguém usa há anos.", G, C),
      op("A que tem pegadas frescas de alguém que passou há pouco.", S, L),
      op("A que desce até o barulho de água corrente.", C, G),
      op("A iluminada por vaga-lumes.", L, S),
    ],
  },
  {
    id: "caixa",
    text: "O que você guardaria numa caixa trancada?",
    options: [
      op("Um pequeno punhal com o seu nome gravado.", G, S),
      op("Uma moeda antiga que vale uma fortuna.", S, C),
      op("Uma chave que não abre nada que você conheça.", C, L),
      op("Uma carta que nunca foi enviada.", L, G),
    ],
  },
  {
    id: "insonia",
    text: "Noite sem sono. O que você acaba fazendo?",
    options: [
      op("Saio para olhar o céu, mesmo no frio.", G, L),
      op("Escrevo planos para os próximos meses.", S, G),
      op("Leio até o céu clarear.", C, S),
      op("Mando mensagem para alguém que também está acordado.", L, C),
    ],
  },
  {
    id: "carteira",
    text: "Um desconhecido deixa cair a carteira e ninguém mais vê. Você…",
    options: [
      op("Corro atrás dele na mesma hora.", G, C),
      op("Devolvo e puxo conversa; nunca se sabe quem ele é.", S, L),
      op("Reparo no que tem dentro para descobrir como achar o dono.", C, G),
      op("Entrego no balcão mais próximo e espero ele voltar.", L, S),
    ],
  },
  {
    id: "poder",
    text: "Você pode ter um poder por um único dia. Qual?",
    options: [
      op("Não sentir medo de nada.", G, S),
      op("Ouvir o que as pessoas pensam.", S, C),
      op("Entender qualquer língua, viva ou morta.", C, L),
      op("Curar qualquer ferida com um toque.", L, G),
    ],
  },
  {
    id: "festa",
    text: "Numa festa cheia, onde você está?",
    options: [
      op("No meio da roda, contando uma história.", G, L),
      op("Num lugar de onde dá para ver quem fala com quem.", S, G),
      op("Num canto, numa conversa longa e profunda.", C, S),
      op("Na cozinha, ajudando e beliscando.", L, C),
    ],
  },
  {
    id: "porta",
    text: "Quatro portas num corredor. Qual você abre?",
    options: [
      op("A de madeira, com a maçaneta quente ao toque.", G, C),
      op("A de vidro escuro, que reflete o seu rosto.", S, L),
      op("A de pedra, coberta de símbolos que você não conhece.", C, G),
      op("A pintada à mão, com um bilhete escrito \"entre\".", L, S),
    ],
  },
  {
    id: "prova",
    text: "Amanhã tem uma prova muito difícil. Hoje à noite você…",
    options: [
      op("Dorme cedo e confia no que já sabe.", G, S),
      op("Descobre o que o professor costuma cobrar.", S, C),
      op("Estuda até tarde, e com prazer.", C, L),
      op("Junta os amigos para estudarem juntos.", L, G),
    ],
  },
  {
    id: "retrato",
    text: "Você vai posar para um retrato. Quem posa com você?",
    options: [
      op("Um falcão, com as asas abertas.", G, L),
      op("Uma raposa, meio escondida atrás da cadeira.", S, G),
      op("Um corvo, quieto no ombro.", C, S),
      op("Um cachorro grande, deitado aos pés.", L, C),
    ],
  },
  {
    id: "frase",
    text: "Qual destas frases sobre você mais te incomodaria?",
    options: [
      op("\"Você sempre dá para trás.\"", G, C),
      op("\"Você é igual a todo mundo.\"", S, L),
      op("\"Você fala sem pensar.\"", C, G),
      op("\"Não dá para contar com você.\"", L, S),
    ],
  },
  {
    id: "livro",
    text: "Um livro trancado sussurra o seu nome. Você…",
    options: [
      op("Abre de qualquer jeito.", G, S),
      op("Guarda com você e não conta para ninguém.", S, C),
      op("Pesquisa de onde ele veio antes de encostar.", C, L),
      op("Leva para alguém de confiança dar uma olhada.", L, G),
    ],
  },
  {
    id: "presente",
    text: "Qual presente você mais gostaria de ganhar?",
    options: [
      op("Um mapa de um lugar que não aparece em mapa nenhum.", G, L),
      op("Uma caixinha que guarda o segredo de qualquer pessoa.", S, G),
      op("Uma pena cuja tinta nunca acaba.", C, S),
      op("Um anel que sempre te leva de volta para casa.", L, C),
    ],
  },
  {
    id: "quadro",
    text: "Muitos anos depois, um retrato seu fala com quem passa no corredor. O que ele diz?",
    options: [
      op("\"Vá em frente. O medo passa.\"", G, C),
      op("\"Lembre de quem eu fui.\"", S, L),
      op("\"Já tentou olhar por outro ângulo?\"", C, G),
      op("\"Já comeu hoje? Senta um pouco.\"", L, S),
    ],
  },
  {
    id: "jardim",
    text: "Num jardim encantado, qual planta você levaria para casa?",
    options: [
      op("Uma que cresce na direção de qualquer perigo.", G, S),
      op("Uma de espinhos prateados, que só floresce à noite.", S, C),
      op("Uma que muda de cor conforme o seu humor.", C, L),
      op("Uma que canta baixinho quando o sol nasce.", L, G),
    ],
  },
  {
    id: "injustica",
    text: "Um colega leva a culpa por algo que não fez. Você…",
    options: [
      op("Levanto a mão e digo a verdade, mesmo que sobre para mim.", G, L),
      op("Espero o momento certo para mostrar quem foi, com provas.", S, G),
      op("Junto as pistas até ficar impossível negar.", C, S),
      op("Fico do lado dele até tudo se resolver.", L, C),
    ],
  },
  {
    id: "lideranca",
    text: "O grupo precisa de alguém para comandar. O que acontece?",
    options: [
      op("Assumo antes que alguém pense duas vezes.", G, C),
      op("Assumo, e já sei quem vai fazer o quê.", S, L),
      op("Prefiro ser quem tem as ideias, não quem dá as ordens.", C, G),
      op("Apoio quem for escolhido e faço a minha parte bem feita.", L, S),
    ],
  },
  {
    id: "erro",
    text: "Você comete um erro grande na frente de todo mundo. E agora?",
    options: [
      op("Assumo na hora e encaro as consequências.", G, S),
      op("Transformo aquilo em vantagem antes que alguém perceba.", S, C),
      op("Entendo onde errei para nunca mais repetir.", C, L),
      op("Peço desculpas a quem foi afetado e ajudo a consertar.", L, G),
    ],
  },
  {
    id: "lago",
    text: "Algo brilha no fundo de um lago gelado. O que você faz?",
    options: [
      op("Mergulho para buscar.", G, L),
      op("Convenço alguém que nada melhor a ir comigo, e fico com metade.", S, G),
      op("Penso num feitiço ou num jeito de trazer sem me molhar.", C, S),
      op("Chamo os amigos para buscarmos juntos, com segurança.", L, C),
    ],
  },
  {
    id: "fama",
    text: "Daqui a cem anos, o que você quer que digam sobre você?",
    options: [
      op("Que fiz algo que ninguém teve coragem de fazer.", G, C),
      op("Que cheguei mais longe do que todos esperavam.", S, L),
      op("Que deixei uma descoberta que mudou o jeito de pensar.", C, G),
      op("Que fui boa companhia e tratei todo mundo com justiça.", L, S),
    ],
  },
  {
    id: "regra",
    text: "Uma regra da escola parece não fazer sentido. Você…",
    options: [
      op("Quebro, se for para ajudar alguém.", G, S),
      op("Descubro a brecha e uso a meu favor.", S, C),
      op("Quero saber por que ela existe antes de decidir.", C, L),
      op("Sigo, mas converso com quem pode mudá-la.", L, G),
    ],
  },
  {
    id: "tarefa",
    text: "Um trabalho em grupo vai mal e falta um dia. Qual é o seu papel?",
    options: [
      op("Tomo a frente e puxo o grupo para a reta final.", G, L),
      op("Decido o que dá para entregar e deixo o resto de lado.", S, G),
      op("Refaço a parte mais difícil do meu jeito, que é mais rápido.", C, S),
      op("Viro a noite com quem precisar de ajuda.", L, C),
    ],
  },
  {
    id: "medo",
    text: "Qual destes medos é o mais seu?",
    options: [
      op("Não fazer nada enquanto algo errado acontece.", G, C),
      op("Passar pela vida sem deixar marca.", S, L),
      op("Perder a cabeça e não conseguir mais pensar direito.", C, G),
      op("Perder as pessoas que eu amo.", L, S),
    ],
  },
  {
    id: "duelo",
    text: "Alguém te desafia para um duelo no corredor. Você…",
    options: [
      op("Aceito na hora.", G, S),
      op("Aceito, mas escolho o lugar e a hora.", S, C),
      op("Desarmo a pessoa com um feitiço que ela nunca viu.", C, L),
      op("Tento resolver na conversa antes de sacar a varinha.", L, G),
    ],
  },
  {
    id: "viagem",
    text: "Você ganhou uma viagem. Para onde vai?",
    options: [
      op("Para uma montanha que pouca gente escalou.", G, L),
      op("Para a cidade onde estão as pessoas mais importantes do meio que eu quero.", S, G),
      op("Para uma biblioteca antiga do outro lado do mundo.", C, S),
      op("Para a casa de alguém querido que mora longe.", L, C),
    ],
  },
];

/** Perguntas-relâmpago: duas opções, sem pensar muito. Cada casa aparece em exatamente uma das duas. */
export const QUICKFIRE_POOL: Question[] = [
  { id: "fogo-gelo", kind: "relampago", text: "Fogo ou gelo?", options: [{ label: "Fogo", houses: { [G]: 1, [L]: 1 } }, { label: "Gelo", houses: { [S]: 1, [C]: 1 } }] },
  { id: "montanha-oceano", kind: "relampago", text: "Montanha ou oceano?", options: [{ label: "Montanha", houses: { [G]: 1, [C]: 1 } }, { label: "Oceano", houses: { [S]: 1, [L]: 1 } }] },
  { id: "mapa-bussola", kind: "relampago", text: "Mapa ou bússola?", options: [{ label: "Mapa", houses: { [C]: 1, [S]: 1 } }, { label: "Bússola", houses: { [G]: 1, [L]: 1 } }] },
  { id: "sol-lua", kind: "relampago", text: "Sol a pino ou lua cheia?", options: [{ label: "Sol a pino", houses: { [G]: 1, [L]: 1 } }, { label: "Lua cheia", houses: { [C]: 1, [S]: 1 } }] },
  { id: "lanterna-vela", kind: "relampago", text: "Lanterna ou vela?", options: [{ label: "Lanterna", houses: { [G]: 1, [S]: 1 } }, { label: "Vela", houses: { [C]: 1, [L]: 1 } }] },
  { id: "chave-cadeado", kind: "relampago", text: "Chave ou cadeado?", options: [{ label: "Chave", houses: { [G]: 1, [C]: 1 } }, { label: "Cadeado", houses: { [S]: 1, [L]: 1 } }] },
  { id: "trovao-garoa", kind: "relampago", text: "Trovão ou garoa?", options: [{ label: "Trovão", houses: { [G]: 1, [S]: 1 } }, { label: "Garoa", houses: { [L]: 1, [C]: 1 } }] },
  { id: "cara-coroa", kind: "relampago", text: "Cara ou coroa?", options: [{ label: "Cara", houses: { [G]: 1, [L]: 1 } }, { label: "Coroa", houses: { [S]: 1, [C]: 1 } }] },
  { id: "pergunta-resposta", kind: "relampago", text: "Pergunta ou resposta?", options: [{ label: "Pergunta", houses: { [C]: 1, [G]: 1 } }, { label: "Resposta", houses: { [S]: 1, [L]: 1 } }] },
  { id: "estrada-trilha", kind: "relampago", text: "Estrada ou trilha?", options: [{ label: "Estrada", houses: { [S]: 1, [L]: 1 } }, { label: "Trilha", houses: { [G]: 1, [C]: 1 } }] },
];

/**
 * A última pergunta é sempre esta, como o Chapéu que leva em conta o que a pessoa quer.
 * Vale 3 pontos e, em caso de empate, decide entre as casas empatadas.
 */
export const HAT_QUESTION: Question = {
  id: "chapeu",
  text: "O Chapéu Seletor hesita e cochicha: \"O que você quer que eu enxergue em você?\"",
  options: [
    { label: "A coragem de fazer o que é certo, mesmo com medo.", houses: { [G]: 3 } },
    { label: "A vontade de chegar onde ninguém chegou.", houses: { [S]: 3 } },
    { label: "Uma mente que nunca para de perguntar.", houses: { [C]: 3 } },
    { label: "Um coração leal, que trata todo mundo com justiça.", houses: { [L]: 3 } },
  ],
};

export const SORTING_SIZE = { scenarios: 12, quickfire: 4, hat: 1 };
export const SORTING_TOTAL = SORTING_SIZE.scenarios + SORTING_SIZE.quickfire + SORTING_SIZE.hat;

/** Sorteia as perguntas da seleção e embaralha as respostas. O Chapéu fecha sempre. */
export function drawSorting(rand: () => number = Math.random): Question[] {
  const pick = <T,>(list: T[], n: number) => shuffle(list, rand).slice(0, n);
  const scenarios = pick(SORTING_POOL, SORTING_SIZE.scenarios).map((q) => ({ ...q, options: shuffle(q.options, rand) }));
  const quick = pick(QUICKFIRE_POOL, SORTING_SIZE.quickfire);
  // Relâmpagos espalhados no meio (posições 2, 6, 10 e 14)
  const out = [...scenarios];
  [2, 6, 10, 14].forEach((pos, i) => quick[i] && out.splice(Math.min(pos, out.length), 0, quick[i]));
  out.push({ ...HAT_QUESTION, options: shuffle(HAT_QUESTION.options, rand) });
  return out;
}

const principal = (o: Option): House | undefined => {
  const entries = Object.entries(o.houses ?? {}) as [House, number][];
  const max = Math.max(0, ...entries.map(([, v]) => v));
  const top = entries.filter(([, v]) => v === max);
  return top.length === 1 ? top[0][0] : undefined;
};

/**
 * Soma os pontos. Empate, em ordem:
 * 1. a casa escolhida na pergunta do Chapéu (é o que a pessoa quer);
 * 2. a casa que foi a principal em mais respostas;
 * 3. a casa mais forte nas últimas respostas.
 */
export function computeHouse(chosen: Option[]): { house: House; scores: Record<House, number> } {
  const scores: Record<House, number> = { grifinoria: 0, sonserina: 0, corvinal: 0, lufalufa: 0 };
  const firsts: Record<House, number> = { grifinoria: 0, sonserina: 0, corvinal: 0, lufalufa: 0 };
  chosen.forEach((opt) => {
    for (const [h, v] of Object.entries(opt.houses ?? {})) scores[h as House] += v ?? 0;
    const p = principal(opt);
    if (p) firsts[p] += 1;
  });
  // as respostas voltam do rascunho como cópias: compara pelo texto
  const hatPick = chosen.find((o) => HAT_QUESTION.options.some((h) => h.label === o.label));
  const hat = hatPick ? principal(hatPick) : undefined;
  const recent = (h: House) => chosen.slice(-4).reduce((s, o) => s + (o.houses?.[h] ?? 0), 0);
  const house = [...HOUSE_ORDER].sort(
    (a, b) => scores[b] - scores[a] || Number(b === hat) - Number(a === hat) || firsts[b] - firsts[a] || recent(b) - recent(a)
  )[0];
  return { house, scores };
}

/** Confere a regra do banco: devolve os ids das perguntas desequilibradas (deve ser vazio). */
export function equilibrioSelecao(): string[] {
  const ruins: string[] = [];
  for (const q of SORTING_POOL) {
    const prim = q.options.map((o) => Object.entries(o.houses ?? {}).find(([, v]) => v === 2)?.[0]);
    const sec = q.options.map((o) => Object.entries(o.houses ?? {}).find(([, v]) => v === 1)?.[0]);
    if (new Set(prim).size !== 4 || new Set(sec).size !== 4 || q.options.length !== 4) ruins.push(q.id);
  }
  for (const q of QUICKFIRE_POOL) {
    const casas = q.options.flatMap((o) => Object.keys(o.houses ?? {}));
    if (new Set(casas).size !== 4 || casas.length !== 4) ruins.push(q.id);
  }
  return ruins;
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

/** Flexibilidades para o formulário do resultado oficial, da mais rígida à mais maleável (inclui as do teste). */
export const FLEXIBILIDADES_FORM = [
  "Inflexível", "Inquebrável", "Rígida", "Sólida", "Dura", "Bastante firme", "Levemente flexível", "Levemente maleável",
  "Razoavelmente flexível", "Flexível", "Bastante flexível", "Surpreendentemente flexível", "Muito maleável", "Quebradiça",
];

/** Comprimentos do formulário: de 9 a 15 polegadas, de meia em meia. */
export const COMPRIMENTOS = Array.from({ length: 13 }, (_, i) => formatInches(9 + i / 2));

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
