/**
 * Teste "Qual é a sua linguagem do amor?" — 8 expressões do amor.
 * Formato "pares": cada pergunta coloca duas expressões diferentes frente a frente;
 * cada par aparece 1 vez por rodada (28 perguntas), com frases sorteadas entre as 14 de cada expressão. Frases originais.
 * A pergunta é sempre: "Eu me sinto mais amad{a} quando a pessoa que eu amo…"
 */

import { embaralhar, type TesteDef } from "./comum";

export type AmorKey = "afeto" | "tempo" | "conexao" | "palavras" | "presentes" | "acoes" | "crescimento" | "intelecto";

export interface AmorCategoria { key: AmorKey; name: string; description: string; frases: string[] }

export const AMOR_PERGUNTA = "Eu me sinto mais amad{a} quando a pessoa que eu amo…";

export const AMOR_CATEGORIAS: AmorCategoria[] = [
  {
    key: "afeto",
    name: "Afeto físico",
    description: "Você sente o amor no toque: abraço, cafuné, mão dada, ficar juntinho. O contato físico te dá segurança e conforto.",
    frases: [
      "Me dá um abraço apertado sem motivo nenhum",
      "Faz carinho no meu cabelo enquanto conversamos",
      "Anda de mãos dadas comigo na rua",
      "Me dá um beijo de bom dia",
      "Fica encostad{a} em mim no sofá",
      "Me abraça assim que eu chego",
      "Encosta o pé no meu debaixo da coberta",
      "Me puxa para um abraço quando estou triste",
      "Faz uma massagem nos meus ombros quando estou cansad{a}",
      "Me dá um beijo na bochecha do nada",
      "Deita no meu ombro durante um filme",
      "Segura minha mão em lugares cheios de gente",
      "Me dá um abraço demorado na despedida",
      "Brinca de me agarrar e fazer cosquinha",
    ],
  },
  {
    key: "tempo",
    name: "Tempo juntos",
    description: "Você sente o amor na presença: atenção só para você, programas a dois e momentos vividos juntos, sem celular no meio.",
    frases: [
      "Separa uma noite da semana só para nós",
      "Me chama para conhecer um lugar novo na cidade",
      "Deixa o celular de lado quando estamos juntos",
      "Topa fazer um piquenique comigo",
      "Assiste a uma série comigo, episódio por episódio",
      "Cozinha comigo num domingo à tarde",
      "Me chama para uma viagem curta de fim de semana",
      "Fica comigo vendo o pôr do sol",
      "Joga um jogo de tabuleiro comigo",
      "Me acompanha numa caminhada sem pressa",
      "Vai comigo a um show ou festival",
      "Me leva junto quando vai encontrar os amigos",
      "Passa a tarde inteira comigo sem olhar o relógio",
      "Planeja um passeio surpresa para nós",
    ],
  },
  {
    key: "conexao",
    name: "Conexão emocional",
    description: "Você sente o amor na confiança: ser entendid{a}, poder se abrir sem medo e ter alguém do seu lado nos dias difíceis.",
    frases: [
      "Percebe quando estou mal mesmo sem eu falar",
      "Me conta seus medos e inseguranças",
      "Escuta meu desabafo sem me julgar",
      "Me pergunta como estou me sentindo de verdade",
      "Fala comigo com sinceridade, mesmo quando é difícil",
      "Me aceita do jeito que eu sou",
      "Fica do meu lado num momento difícil",
      "Guarda com cuidado os segredos que eu conto",
      "Me deixa chorar sem tentar resolver tudo na hora",
      "Me conta coisas que nunca contou para ninguém",
      "Pede desculpas de verdade quando erra",
      "Lembra do que me magoou e cuida para não repetir",
      "Me faz sentir segur{a} para ser eu mesm{a}",
      "Me entende só de olhar",
    ],
  },
  {
    key: "palavras",
    name: "Comunicação afetuosa",
    description: "Você sente o amor nas palavras: elogios, mensagens, bilhetes, \"eu te amo\" dito sem você esperar e muita risada junto.",
    frases: [
      "Me diz \"eu te amo\" quando eu menos espero",
      "Me elogia na frente de outras pessoas",
      "Me manda mensagem de bom dia",
      "Escreve um bilhete carinhoso para mim",
      "Diz que tem orgulho de mim",
      "Me agradece pelas pequenas coisas",
      "Me manda um áudio fofo no meio do dia",
      "Elogia algo em mim que ninguém costuma notar",
      "Me faz rir com as nossas piadas internas",
      "Escreve uma mensagem bonita no meu aniversário",
      "Me diz o que mais gosta em mim",
      "Fala comigo com carinho mesmo quando estamos brigando",
      "Me chama por um apelido carinhoso",
      "Me manda mensagem dizendo que está com saudade",
    ],
  },
  {
    key: "presentes",
    name: "Presentes com significado",
    description: "Você sente o amor nos detalhes: um presente pensado em você mostra que a pessoa presta atenção e lembra de você.",
    frases: [
      "Me traz um chocolate que eu adoro",
      "Me dá um presente que tem a ver com uma piada nossa",
      "Guarda um ingresso ou lembrança de um dia especial nosso",
      "Me dá uma flor sem data especial",
      "Me dá algo que eu comentei que queria",
      "Traz uma lembrancinha quando viaja",
      "Faz um presente à mão para mim",
      "Me dá um livro escolhido pensando em mim",
      "Monta uma caixinha de surpresas para mim",
      "Me dá uma foto nossa impressa",
      "Compra meu lanche favorito de surpresa",
      "Me dá algo que mostra que prestou atenção em mim",
      "Me surpreende com algo especial no meu aniversário",
      "Me dá um objeto pequeno que me lembra dele(a)",
    ],
  },
  {
    key: "acoes",
    name: "Ações",
    description: "Você sente o amor na prática: quando a pessoa faz coisas por você, cuida, ajuda e alivia o seu dia a dia.",
    frases: [
      "Lava a louça para eu descansar",
      "Me ajuda a arrumar minhas coisas numa mudança",
      "Vem me buscar quando está tarde",
      "Faz uma comida para mim quando estou ocupad{a}",
      "Resolve uma tarefa chata no meu lugar",
      "Me lembra de coisas importantes que eu ia esquecer",
      "Arruma algo quebrado sem eu pedir",
      "Cuida de mim quando estou doente",
      "Me ajuda a organizar a minha semana",
      "Carrega minhas coisas pesadas",
      "Me faz um favor sem reclamar",
      "Prepara um café para mim de manhã",
      "Me ajuda com um trabalho que está atrasado",
      "Cumpre tudo o que promete",
    ],
  },
  {
    key: "crescimento",
    name: "Crescimento e apoio",
    description: "Você sente o amor no incentivo: alguém que acredita em você, apoia seus sonhos e te ajuda a crescer.",
    frases: [
      "Me incentiva a correr atrás de um sonho",
      "Comemora quando eu consigo algo no trabalho ou na faculdade",
      "Me ajuda a estudar para uma prova",
      "Acredita em mim quando eu duvido de mim mesm{a}",
      "Me aconselha numa decisão importante",
      "Me apoia quando quero começar algo novo",
      "Me lembra das minhas metas quando eu desanimo",
      "Me ajuda a planejar o meu futuro",
      "Me incentiva a cuidar da minha saúde",
      "Me motiva a sair da zona de conforto",
      "Divulga e apoia os meus projetos",
      "Me dá um retorno sincero para eu melhorar",
      "Me ajuda a ensaiar uma entrevista ou apresentação",
      "Fica feliz de verdade com o meu crescimento",
    ],
  },
  {
    key: "intelecto",
    name: "Estímulo intelectual",
    description: "Você sente o amor nas ideias: boas conversas, aprender junto e alguém que se interessa pelo que você pensa.",
    frases: [
      "Conversa comigo sobre assuntos que me interessam",
      "Me indica um filme ou documentário que me faz pensar",
      "Debate ideias comigo de um jeito divertido",
      "Me ensina algo novo que sabe",
      "Aprende comigo sobre algo que eu gosto",
      "Faz perguntas curiosas sobre o que eu penso",
      "Lê o mesmo livro que eu para conversarmos depois",
      "Me manda um vídeo ou texto interessante",
      "Faz um curso ou oficina comigo",
      "Conversa comigo até tarde sobre a vida e o universo",
      "Resolve charadas e quebra-cabeças comigo",
      "Se interessa de verdade pelas minhas opiniões",
      "Visita um museu ou exposição comigo",
      "Me conta uma ideia nova que mudou o jeito dele(a) pensar",
    ],
  },
];

export interface AmorPergunta { a: { key: AmorKey; text: string }; b: { key: AmorKey; text: string } }

/** Monta as 28 perguntas: cada par de expressões 1 vez, frases sorteadas sem repetir, ordem embaralhada. */
export function montarPerguntasAmor(rand: () => number = Math.random): AmorPergunta[] {
  const used: Record<string, number> = {};
  const cats = AMOR_CATEGORIAS;
  const out: AmorPergunta[] = [];
  const sorteadas = Object.fromEntries(cats.map((c) => [c.key, embaralhar(c.frases, rand)])) as Record<string, string[]>;
  for (let r = 0; r < 1; r++)
    for (let i = 0; i < cats.length; i++)
      for (let j = i + 1; j < cats.length; j++) {
        let [x, y] = [cats[i], cats[j]];
        if (rand() < 0.5) [x, y] = [y, x];
        const pick = (c: AmorCategoria) => ({ key: c.key, text: sorteadas[c.key][(used[c.key] = (used[c.key] ?? -1) + 1)] });
        out.push({ a: pick(x), b: pick(y) });
      }
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Porcentagem de cada expressão (cada uma aparece 7 vezes; total = 28 respostas). */
export function calcularAmor(escolhas: AmorKey[]): { result: AmorKey; second: AmorKey; scores: Record<AmorKey, number> } {
  const pts = Object.fromEntries(AMOR_CATEGORIAS.map((c) => [c.key, 0])) as Record<AmorKey, number>;
  escolhas.forEach((k) => pts[k]++);
  const total = escolhas.length || 1;
  // Empate: vale a mais escolhida nas últimas 3 respostas; se ainda empatar, a que foi escolhida por último
  const recent = (k: AmorKey) => escolhas.slice(-3).filter((e) => e === k).length;
  const last = (k: AmorKey) => escolhas.lastIndexOf(k);
  const order = AMOR_CATEGORIAS.map((c) => c.key).sort((a, b) => pts[b] - pts[a] || recent(b) - recent(a) || last(b) - last(a));
  const scores = Object.fromEntries(order.map((k) => [k, Math.round((pts[k] / total) * 100)])) as Record<AmorKey, number>;
  return { result: order[0], second: order[1], scores };
}

/* ───────────────────────── Registro na aba Testes ───────────────────────── */

const AMOR_VISUAL: Record<AmorKey, { emoji: string; color: string }> = {
  afeto: { emoji: "🤗", color: "#e8608a" },
  tempo: { emoji: "⏳", color: "#8e6cf0" },
  conexao: { emoji: "🫶", color: "#d0457a" },
  palavras: { emoji: "💌", color: "#f08a5d" },
  presentes: { emoji: "🎁", color: "#d9a21b" },
  acoes: { emoji: "🧺", color: "#2fa36b" },
  crescimento: { emoji: "🌱", color: "#3aa89a" },
  intelecto: { emoji: "💡", color: "#4a8fe0" },
};

export const AMOR: TesteDef = {
  id: "amor",
  titulo: "Linguagem do amor",
  pergunta: "Qual é a sua linguagem do amor?",
  descricao: "28 duplas de gestos de carinho. Em cada uma, escolha o que mais faz você se sentir amado(a). No fim, as 8 expressões do amor em ordem.",
  emoji: "💞",
  cor: "#e8608a",
  formato: "pares",
  grupo: "personalidade",
  usaGenero: true,
  enunciado: AMOR_PERGUNTA,
  categorias: AMOR_CATEGORIAS.map((c) => ({ key: c.key, name: c.name, description: c.description, ...AMOR_VISUAL[c.key], imagem: `/images/testes/amor/${c.key}.webp` })),
  aviso: "As oito expressões do amor deste teste foram escritas para o site e não são um teste psicológico.",
  montar: (rand) =>
    montarPerguntasAmor(rand).map((p, i) => ({
      id: `par-${i}`,
      text: AMOR_PERGUNTA,
      options: [p.a, p.b].map((o) => ({ label: o.text, pesos: { [o.key]: 1 } })),
    })),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularAmor(escolhas.map((o) => Object.keys(o.pesos)[0] as AmorKey));
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
