/**
 * Os 12 signos para a seção de apresentação da aba Astros, agrupados por elemento.
 * Textos escritos para o site. As datas são aproximadas: a troca de signo varia um dia conforme o ano.
 */

import { ELEMENTS, SIGNS, SIGN_GLYPHS, elementOf, type Element } from "./astro";

export type Modalidade = "Cardinal" | "Fixo" | "Mutável";

export interface Signo {
  index: number;
  key: string;
  nome: (typeof SIGNS)[number];
  glyph: string;
  elemento: Element;
  modalidade: Modalidade;
  datas: string;
  regente: string;
  palavras: [string, string, string];
  frase: string;
  imagem: string | null;
}

export interface ElementoInfo {
  key: Element;
  nome: string;
  lema: string;
  texto: string;
  imagem: string;
}

export const ELEMENTOS_INFO: Record<Element, ElementoInfo> = {
  fogo: {
    key: "fogo",
    nome: "Fogo",
    lema: "Impulso, coragem e entusiasmo",
    texto: "Os signos de fogo agem primeiro e pensam depois. Têm brilho, iniciativa e uma vontade enorme de viver tudo intensamente.",
    imagem: "/images/elementos/fogo.webp",
  },
  terra: {
    key: "terra",
    nome: "Terra",
    lema: "Constância, cuidado e construção",
    texto: "Os signos de terra querem resultados que durem. São práticos, pacientes e mostram carinho com presença e atitudes.",
    imagem: "/images/elementos/terra.webp",
  },
  ar: {
    key: "ar",
    nome: "Ar",
    lema: "Ideias, conversa e conexões",
    texto: "Os signos de ar vivem no mundo das ideias. Curiosos e sociáveis, entendem as coisas conversando e ligando pontos.",
    imagem: "/images/elementos/ar.webp",
  },
  agua: {
    key: "agua",
    nome: "Água",
    lema: "Emoção, intuição e profundidade",
    texto: "Os signos de água sentem antes de entender. Têm intuição afiada, memória afetiva e uma lealdade que vai fundo.",
    imagem: "/images/elementos/agua.webp",
  },
};

const MODALIDADES: Modalidade[] = ["Cardinal", "Fixo", "Mutável"];

/** Medalhões já salvos em /images/signos/<key>.webp. Quando chegar uma imagem nova, basta acrescentar a chave aqui. */
const SIGNO_IMAGENS = new Set<string>([
  "aries", "touro", "gemeos", "cancer", "leao", "virgem", "libra", "escorpiao", "sagitario", "capricornio", "aquario", "peixes",
]);

const DADOS: { key: string; datas: string; regente: string; palavras: [string, string, string]; frase: string }[] = [
  { key: "aries", datas: "21/3 a 19/4", regente: "Marte", palavras: ["coragem", "iniciativa", "franqueza"], frase: "Começa antes de todo mundo e não tem medo de ser a primeira pessoa a tentar." },
  { key: "touro", datas: "20/4 a 20/5", regente: "Vênus", palavras: ["constância", "conforto", "lealdade"], frase: "Vai no próprio ritmo, valoriza o que é bom e não larga quem ama." },
  { key: "gemeos", datas: "21/5 a 20/6", regente: "Mercúrio", palavras: ["curiosidade", "conversa", "agilidade"], frase: "Tem mil assuntos ao mesmo tempo e transforma qualquer conversa em descoberta." },
  { key: "cancer", datas: "21/6 a 22/7", regente: "Lua", palavras: ["acolhimento", "memória", "proteção"], frase: "Faz de qualquer lugar uma casa e guarda cada pessoa querida no coração." },
  { key: "leao", datas: "23/7 a 22/8", regente: "Sol", palavras: ["brilho", "generosidade", "orgulho"], frase: "Ilumina o ambiente, defende os seus e gosta de ser lembrado(a) pelo que faz." },
  { key: "virgem", datas: "23/8 a 22/9", regente: "Mercúrio", palavras: ["cuidado", "detalhe", "utilidade"], frase: "Repara no que ninguém viu e ajuda do jeito mais prático possível." },
  { key: "libra", datas: "23/9 a 22/10", regente: "Vênus", palavras: ["harmonia", "charme", "justiça"], frase: "Busca o equilíbrio em tudo e tem o dom de deixar as pessoas à vontade." },
  { key: "escorpiao", datas: "23/10 a 21/11", regente: "Plutão e Marte", palavras: ["intensidade", "mistério", "lealdade"], frase: "Sente tudo em dobro, enxerga o que está escondido e é fiel até o fim." },
  { key: "sagitario", datas: "22/11 a 21/12", regente: "Júpiter", palavras: ["liberdade", "otimismo", "aventura"], frase: "Sempre de olho no próximo horizonte, com uma piada pronta e muita fé no futuro." },
  { key: "capricornio", datas: "22/12 a 19/1", regente: "Saturno", palavras: ["ambição", "disciplina", "responsabilidade"], frase: "Sobe a montanha passo a passo e chega lá em cima quando os outros já desistiram." },
  { key: "aquario", datas: "20/1 a 18/2", regente: "Urano e Saturno", palavras: ["originalidade", "amizade", "independência"], frase: "Pensa diferente, defende o coletivo e não abre mão de ser quem é." },
  { key: "peixes", datas: "19/2 a 20/3", regente: "Netuno e Júpiter", palavras: ["sensibilidade", "imaginação", "empatia"], frase: "Sonha alto, sente o que os outros sentem e acredita no melhor das pessoas." },
];

export const SIGNOS: Signo[] = DADOS.map((d, i) => ({
  ...d,
  index: i,
  nome: SIGNS[i],
  glyph: SIGN_GLYPHS[i],
  elemento: elementOf(i),
  modalidade: MODALIDADES[i % 3],
  imagem: SIGNO_IMAGENS.has(d.key) ? `/images/signos/${d.key}.webp` : null,
}));

/** Os signos de cada elemento, na ordem do zodíaco (ex.: fogo → Áries, Leão, Sagitário). */
export const SIGNOS_POR_ELEMENTO: { elemento: ElementoInfo; signos: Signo[] }[] = ELEMENTS.map((e) => ({
  elemento: ELEMENTOS_INFO[e],
  signos: SIGNOS.filter((s) => s.elemento === e),
}));
