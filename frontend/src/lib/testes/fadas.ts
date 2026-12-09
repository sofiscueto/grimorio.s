/**
 * Teste "Qual seria o seu talento de fada?" (universo de Tinker Bell / Refúgio das Fadas). Formato "categorias".
 * Perguntas originais: 12 perguntas × 4 opções. São 8 talentos, então cada pergunta traz 4 deles,
 * combinados de modo que cada talento apareça 6 vezes no total.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const ART = "artesa", AGU = "agua", LUZ = "luz", JAR = "jardim", ANI = "animais", VOO = "voo", GEL = "gelo", PO = "po";
const um = (k: string) => ({ [k]: 1 });

export const FADAS_CATEGORIAS: Categoria[] = [
  {
    key: ART,
    imagem: "/images/testes/fadas/artesa.png",
    name: "Artesã",
    sub: "O talento de Tinker Bell",
    emoji: "🔨",
    color: "#3f9d4a",
    description: "Você vê utilidade onde os outros veem sucata. Curiosidade, mãos inquietas e cabeça cheia de invenções: se não existe, você constrói.",
  },
  {
    key: AGU,
    imagem: "/images/testes/fadas/agua.png",
    name: "Água",
    sub: "O talento de Silvermist",
    emoji: "💧",
    color: "#3a8fd9",
    description: "Você flui com a vida e acalma quem está por perto. Sensibilidade, intuição e um jeito sereno de deixar as coisas seguirem o curso.",
  },
  {
    key: LUZ,
    imagem: "/images/testes/fadas/luz.png",
    name: "Luz",
    sub: "O talento de Iridessa",
    emoji: "☀️",
    color: "#e8b520",
    description: "Você ilumina os lugares por onde passa. Gosta das coisas bem feitas, do dia claro e de levar um pouco de brilho para quem precisa.",
  },
  {
    key: JAR,
    imagem: "/images/testes/fadas/jardim.png",
    name: "Jardim",
    sub: "O talento de Rosetta",
    emoji: "🌹",
    color: "#e0567a",
    description: "Você faz as coisas florescerem, das plantas às pessoas. Charme, capricho e um cuidado enorme com tudo o que é bonito.",
  },
  {
    key: ANI,
    imagem: "/images/testes/fadas/animais.png",
    name: "Animais",
    sub: "O talento de Fawn",
    emoji: "🐰",
    color: "#c97a3a",
    description: "Você entende quem não sabe falar. Coração mole, coragem para defender os pequenos e um jeito brincalhão que conquista qualquer bicho.",
  },
  {
    key: VOO,
    imagem: "/images/testes/fadas/voo.png",
    name: "Voo veloz",
    sub: "O talento de Vidia",
    emoji: "🌬️",
    color: "#7a5cc9",
    description: "Você é rapidez, independência e língua afiada. Gosta de chegar primeiro, de fazer do seu jeito, e por trás da pose existe muita lealdade.",
  },
  {
    key: GEL,
    imagem: "/images/testes/fadas/gelo.png",
    name: "Gelo",
    sub: "O talento de Periwinkle",
    emoji: "❄️",
    color: "#4fb3d9",
    description: "Você é calmaria por fora e curiosidade por dentro. Gosta do silêncio, das paisagens frias e de descobrir o que existe além da fronteira.",
  },
  {
    key: PO,
    imagem: "/images/testes/fadas/po.png",
    name: "Guardiã do pó mágico",
    sub: "Quem cuida do pó de fada",
    emoji: "✨",
    color: "#d07ab8",
    description: "Você protege o que é precioso. Responsabilidade, organização e um cuidado que mantém tudo funcionando, mesmo quando ninguém percebe.",
  },
];

export const FADAS_PERGUNTAS: Pergunta[] = [
  {
    id: "chegada",
    text: "Você chega ao Refúgio das Fadas pela primeira vez. O que chama a sua atenção?",
    options: [
      { label: "Uma oficina cheia de engrenagens, parafusos e coisas que ninguém mais quer.", pesos: um(ART) },
      { label: "O riacho, com gotas de orvalho brilhando nas folhas.", pesos: um(AGU) },
      { label: "O jeito como o sol atravessa as asas das fadas.", pesos: um(LUZ) },
      { label: "As flores de todas as cores abrindo ao mesmo tempo.", pesos: um(JAR) },
    ],
  },
  {
    id: "primavera",
    text: "Qual tarefa da chegada da primavera você escolheria?",
    options: [
      { label: "Pendurar gotas de orvalho nas teias de aranha.", pesos: um(AGU) },
      { label: "Levar a luz do sol para os campos que ainda estão frios.", pesos: um(LUZ) },
      { label: "Acordar os botões de flor, um por um.", pesos: um(JAR) },
      { label: "Ensinar os passarinhos filhotes a cantar.", pesos: um(ANI) },
    ],
  },
  {
    id: "folga",
    text: "Seu dia de folga perfeito seria…",
    options: [
      { label: "Ver o pôr do sol do alto de uma colina.", pesos: um(LUZ) },
      { label: "Cuidar das plantas e deixar tudo bonito.", pesos: um(JAR) },
      { label: "Passear pela floresta conversando com os bichos.", pesos: um(ANI) },
      { label: "Voar o mais rápido possível, só pela sensação.", pesos: um(VOO) },
    ],
  },
  {
    id: "refugio",
    text: "Qual lugar é o seu refúgio?",
    options: [
      { label: "Um canteiro perfumado, cheio de cor.", pesos: um(JAR) },
      { label: "Uma toca quentinha com coelhos dormindo.", pesos: um(ANI) },
      { label: "O céu aberto, bem acima das nuvens.", pesos: um(VOO) },
      { label: "Uma floresta silenciosa coberta de neve.", pesos: um(GEL) },
    ],
  },
  {
    id: "amigos",
    text: "Como os seus amigos te descreveriam?",
    options: [
      { label: "Coração mole e paciência infinita.", pesos: um(ANI) },
      { label: "Velocidade, independência e língua afiada.", pesos: um(VOO) },
      { label: "Calmaria por fora e muita curiosidade por dentro.", pesos: um(GEL) },
      { label: "Responsabilidade e cuidado com o que importa.", pesos: um(PO) },
    ],
  },
  {
    id: "tempestade",
    text: "Uma tempestade se aproxima do Refúgio. O que você faz?",
    options: [
      { label: "Voo na frente para avisar todo mundo antes que ela chegue.", pesos: um(VOO) },
      { label: "Mantenho a calma: frio e vento não me assustam.", pesos: um(GEL) },
      { label: "Protejo o estoque de pó mágico antes de qualquer coisa.", pesos: um(PO) },
      { label: "Invento um jeito de proteger as casas com o que tiver por perto.", pesos: um(ART) },
    ],
  },
  {
    id: "aventura",
    text: "Qual objeto você levaria numa aventura?",
    options: [
      { label: "Um floco de neve que nunca derrete.", pesos: um(GEL) },
      { label: "Um frasquinho de pó mágico, bem guardado.", pesos: um(PO) },
      { label: "Uma caixa de ferramentas feita de casca de noz.", pesos: um(ART) },
      { label: "Uma gota de orvalho que reflete lugares distantes.", pesos: um(AGU) },
    ],
  },
  {
    id: "irrita",
    text: "O que mais te irrita?",
    options: [
      { label: "Desperdício, ainda mais do que é precioso.", pesos: um(PO) },
      { label: "Ouvir que algo não tem conserto.", pesos: um(ART) },
      { label: "Briga e gritaria. Gosto quando tudo flui.", pesos: um(AGU) },
      { label: "Dias cinzentos que não acabam nunca.", pesos: um(LUZ) },
    ],
  },
  {
    id: "admira",
    text: "Qual talento você mais admiraria em outra fada?",
    options: [
      { label: "Transformar sucata em invenção.", pesos: um(ART) },
      { label: "Fazer um arco-íris aparecer no céu.", pesos: um(LUZ) },
      { label: "Acalmar um animal assustado só com a voz.", pesos: um(ANI) },
      { label: "Desenhar cristais de gelo nas janelas.", pesos: um(GEL) },
    ],
  },
  {
    id: "defeito",
    text: "Qual é o seu maior defeito?",
    options: [
      { label: "Fico no meu mundo e me distraio fácil.", pesos: um(AGU) },
      { label: "Não suporto me sujar nem bagunça.", pesos: um(JAR) },
      { label: "A competitividade às vezes fala mais alto.", pesos: um(VOO) },
      { label: "Me preocupo demais e não deixo ninguém ajudar.", pesos: um(PO) },
    ],
  },
  {
    id: "criar",
    text: "Você ganhou uma tarde inteira para criar alguma coisa. O que faz?",
    options: [
      { label: "Um carrinho que anda sozinho, feito de peças velhas.", pesos: um(ART) },
      { label: "Um jardim suspenso em cima de uma vitória-régia.", pesos: um(JAR) },
      { label: "Uma casinha de inverno para os esquilos.", pesos: um(ANI) },
      { label: "Um sistema para o pó mágico nunca faltar.", pesos: um(PO) },
    ],
  },
  {
    id: "estacao",
    text: "Qual estação do ano é a sua?",
    options: [
      { label: "Primavera chuvosa, com os riachos cheios.", pesos: um(AGU) },
      { label: "Verão, com sol o dia inteiro.", pesos: um(LUZ) },
      { label: "Outono, com vento forte para voar.", pesos: um(VOO) },
      { label: "Inverno, claro.", pesos: um(GEL) },
    ],
  },
];

export const FADAS: TesteDef = {
  id: "fadas",
  titulo: "Tinker Bell",
  pergunta: "Qual seria o seu talento de fada?",
  descricao: "Artesã, Água, Luz, Jardim, Animais, Voo veloz, Gelo ou Guardiã do pó mágico: 12 perguntas para descobrir o seu lugar no Refúgio das Fadas.",
  emoji: "🧚",
  cor: "#3f9d4a",
  formato: "categorias",
  grupo: "universo",
  categorias: FADAS_CATEGORIAS,
  aviso: "Não tem relação com a Disney. Tinker Bell e as fadas do Refúgio das Fadas pertencem aos seus donos.",
  montar: (rand) => montarCategorias(FADAS_PERGUNTAS, rand),
  calcular: (escolhas) => {
    const { result, second, scores } = calcularCategorias(escolhas, FADAS_CATEGORIAS.map((c) => c.key));
    return { result, second, scores };
  },
};
