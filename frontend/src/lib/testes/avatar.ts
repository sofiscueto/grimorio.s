/**
 * Teste "Qual elemento você dobraria?" (universo de Avatar: A Lenda de Aang). Formato "categorias".
 * Perguntas originais: 12 perguntas × 4 opções, cada elemento aparece uma vez por pergunta (12 vezes no total).
 * Regra extra: se os 4 elementos ficarem com diferença de até 1 ponto, o resultado é "Avatar".
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const A = "agua", T = "terra", F = "fogo", R = "ar";
const um = (k: string) => ({ [k]: 1 });

export const AVATAR_CATEGORIAS: Categoria[] = [
  {
    key: A,
    name: "Água",
    sub: "Adaptação e cuidado",
    emoji: "🌊",
    imagem: "/images/testes/avatar/agua.png",
    color: "#2f8fd8",
    description: "Você flui: se adapta às mudanças, cuida de quem ama e sabe a hora de recuar e a hora de virar onda. A sua força está na empatia e na persistência.",
  },
  {
    key: T,
    name: "Terra",
    sub: "Firmeza e constância",
    emoji: "🪨",
    imagem: "/images/testes/avatar/terra.png",
    color: "#5c9a3c",
    description: "Você é rocha: firmeza, honestidade e uma base difícil de derrubar. Encara os problemas de frente, sem pressa, e é a pessoa em quem todo mundo se apoia.",
  },
  {
    key: F,
    name: "Fogo",
    sub: "Paixão e determinação",
    emoji: "🔥",
    imagem: "/images/testes/avatar/fogo.png",
    color: "#e0482d",
    description: "Você é chama: intensidade, garra e vontade de fazer acontecer. Quando acredita em algo, vai até o fim, e aprende a domar o próprio calor.",
  },
  {
    key: R,
    name: "Ar",
    sub: "Liberdade e leveza",
    emoji: "🌪️",
    imagem: "/images/testes/avatar/ar.png",
    color: "#e6b422",
    description: "Você é vento: leveza, criatividade e liberdade. Prefere a paz ao conflito, encontra saídas inesperadas e lembra a todos de não levar a vida tão a sério.",
  },
];

export const AVATAR_ESPECIAL: Categoria = {
  key: "avatar",
  name: "Avatar",
  sub: "O equilíbrio dos quatro elementos",
  emoji: "🌀",
  imagem: "/images/testes/avatar/avatar.png",
  color: "#7a5cf0",
  description: "Nenhum elemento falou mais alto que os outros: você tem um pouco de cada um e transita entre eles com naturalidade. Raro, e uma responsabilidade e tanto.",
};

export const AVATAR_PERGUNTAS: Pergunta[] = [
  {
    id: "provocacao",
    text: "Alguém te provoca na frente de todo mundo. Como você reage?",
    options: [
      { label: "Respondo na hora, com a mesma intensidade.", pesos: um(F) },
      { label: "Deixo a onda passar e devolvo quando for a hora certa.", pesos: um(A) },
      { label: "Não saio do lugar. Quem me conhece sabe quem eu sou.", pesos: um(T) },
      { label: "Faço uma piada e saio leve da situação.", pesos: um(R) },
    ],
  },
  {
    id: "viagem",
    text: "Para onde seria a viagem perfeita?",
    options: [
      { label: "Um templo no alto das montanhas, com vento e silêncio.", pesos: um(R) },
      { label: "Uma vila no gelo, à beira do oceano.", pesos: um(A) },
      { label: "Uma cidade enorme cercada por muralhas antigas.", pesos: um(T) },
      { label: "Uma ilha vulcânica, com sol forte e festivais.", pesos: um(F) },
    ],
  },
  {
    id: "aprender",
    text: "Como você aprende algo difícil?",
    options: [
      { label: "Treinando com disciplina até dominar.", pesos: um(F) },
      { label: "Repetindo com paciência, sem pular etapas.", pesos: um(T) },
      { label: "Observando quem faz e adaptando ao meu jeito.", pesos: um(A) },
      { label: "Brincando. Aprendo melhor quando é divertido.", pesos: um(R) },
    ],
  },
  {
    id: "admira",
    text: "Qual qualidade você mais admira em alguém?",
    options: [
      { label: "Saber se adaptar e cuidar dos outros.", pesos: um(A) },
      { label: "Firmeza, honestidade e palavra cumprida.", pesos: um(T) },
      { label: "Ter garra e paixão pelo que faz.", pesos: um(F) },
      { label: "Viver em paz consigo, sem se prender a nada.", pesos: um(R) },
    ],
  },
  {
    id: "serio",
    text: "O que mais te tira do sério?",
    options: [
      { label: "Gente que muda de ideia a toda hora.", pesos: um(T) },
      { label: "Ficar parado, esperando, sem poder agir.", pesos: um(F) },
      { label: "Regras e rotinas que não me deixam respirar.", pesos: um(R) },
      { label: "Ver alguém de quem eu gosto sofrendo sem poder ajudar.", pesos: um(A) },
    ],
  },
  {
    id: "companheiro",
    text: "Qual companheiro de aventura você escolheria?",
    options: [
      { label: "Um bisão voador, calmo e gigante.", pesos: um(R) },
      { label: "Uma lontra-do-mar que nada sempre ao seu lado.", pesos: um(A) },
      { label: "Uma toupeira enorme que sente tudo pelo chão.", pesos: um(T) },
      { label: "Um dragãozinho de olhos brilhantes.", pesos: um(F) },
    ],
  },
  {
    id: "missao",
    text: "Num grupo de amigos em missão, você é quem…",
    options: [
      { label: "Cura os machucados e mantém todo mundo unido.", pesos: um(A) },
      { label: "Segura a barra quando as coisas apertam.", pesos: um(T) },
      { label: "Empurra o grupo para frente.", pesos: um(F) },
      { label: "Lembra de parar, rir e respirar.", pesos: um(R) },
    ],
  },
  {
    id: "estacao",
    text: "Qual estação do ano é a sua?",
    options: [
      { label: "Inverno, com o mundo quieto e branco.", pesos: um(A) },
      { label: "Primavera, com tudo brotando do chão.", pesos: um(T) },
      { label: "Verão, com o sol mais forte do ano.", pesos: um(F) },
      { label: "Outono, com folhas voando para todo lado.", pesos: um(R) },
    ],
  },
  {
    id: "decisao",
    text: "Diante de uma decisão difícil, você…",
    options: [
      { label: "Pesa os fatos e não volta atrás depois de decidir.", pesos: um(T) },
      { label: "Segue o coração e encara as consequências.", pesos: um(F) },
      { label: "Escuta todos os lados e procura um meio-termo.", pesos: um(A) },
      { label: "Busca a saída que não machuque ninguém.", pesos: um(R) },
    ],
  },
  {
    id: "lugar",
    text: "Qual lugar da casa tem a sua cara?",
    options: [
      { label: "A cozinha, com o fogão aceso e cheiro de tempero.", pesos: um(F) },
      { label: "A varanda num dia de chuva.", pesos: um(A) },
      { label: "O quintal, com as mãos na terra.", pesos: um(T) },
      { label: "O terraço, de onde dá para ver o céu inteiro.", pesos: um(R) },
    ],
  },
  {
    id: "energia",
    text: "De onde vem a sua energia?",
    options: [
      { label: "Da vontade de vencer e provar o meu valor.", pesos: um(F) },
      { label: "Das pessoas que eu amo.", pesos: um(A) },
      { label: "Da sensação de estar com os pés no chão.", pesos: um(T) },
      { label: "Da liberdade de ir aonde eu quiser.", pesos: um(R) },
    ],
  },
  {
    id: "fraco",
    text: "O seu ponto fraco é…",
    options: [
      { label: "O pavio curto.", pesos: um(F) },
      { label: "A teimosia.", pesos: um(T) },
      { label: "Guardar mágoa por tempo demais.", pesos: um(A) },
      { label: "Fugir dos problemas em vez de encarar.", pesos: um(R) },
    ],
  },
];

export const AVATAR: TesteDef = {
  id: "avatar",
  titulo: "Avatar",
  pergunta: "Qual elemento você dobraria?",
  descricao: "Água, Terra, Fogo ou Ar. E, se os quatro ficarem equilibrados, talvez você seja o Avatar.",
  emoji: "🌀",
  cor: "#7a5cf0",
  formato: "categorias",
  grupo: "universo",
  categorias: AVATAR_CATEGORIAS,
  especiais: [AVATAR_ESPECIAL],
  aviso: "Não tem relação com a Nickelodeon nem com a Paramount. Avatar: A Lenda de Aang pertence aos seus donos.",
  montar: (rand) => montarCategorias(AVATAR_PERGUNTAS, rand),
  calcular: (escolhas) => {
    const { result, second, scores, pontos } = calcularCategorias(escolhas, AVATAR_CATEGORIAS.map((c) => c.key));
    const valores = Object.values(pontos);
    // Os quatro elementos com diferença de até 1 ponto: o Avatar (o elemento mais forte vira o "segundo")
    if (Math.max(...valores) - Math.min(...valores) <= 1) return { result: AVATAR_ESPECIAL.key, second: result, scores };
    return { result, second, scores };
  },
};
