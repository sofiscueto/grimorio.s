/**
 * Teste "Qual seria o seu talento de fada?" (universo de Tinker Bell / Refúgio das Fadas). Formato "categorias".
 * Perguntas originais: 12 perguntas × 4 opções. São 8 talentos, então cada pergunta traz 4 deles,
 * combinados de modo que cada talento apareça 6 vezes no total.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const ART = "artesa", AGU = "agua", LUZ = "luz", JAR = "jardim", ANI = "animais", VOO = "voo", GEL = "gelo", PO = "po";

const q = (id: string, text: string, ops: [string, string][]): Pergunta => ({
  id,
  text,
  options: ops.map(([k, label]) => ({ label, pesos: { [k]: 1 } })),
});

export const FADAS_CATEGORIAS: Categoria[] = [
  {
    key: ART,
    imagem: "/images/testes/fadas/artesa.webp",
    name: "Artesã",
    sub: "O talento de Tinker Bell",
    emoji: "🔨",
    color: "#3f9d4a",
    description: "Você vê utilidade onde os outros veem sucata. Curiosidade, mãos inquietas e cabeça cheia de invenções: se não existe, você constrói.",
  },
  {
    key: AGU,
    imagem: "/images/testes/fadas/agua.webp",
    name: "Água",
    sub: "O talento de Silvermist",
    emoji: "💧",
    color: "#3a8fd9",
    description: "Você flui com a vida e acalma quem está por perto. Sensibilidade, intuição e um jeito sereno de deixar as coisas seguirem o curso.",
  },
  {
    key: LUZ,
    imagem: "/images/testes/fadas/luz.webp",
    name: "Luz",
    sub: "O talento de Iridessa",
    emoji: "☀️",
    color: "#e8b520",
    description: "Você ilumina os lugares por onde passa. Gosta das coisas bem feitas, do dia claro e de levar um pouco de brilho para quem precisa.",
  },
  {
    key: JAR,
    imagem: "/images/testes/fadas/jardim.webp",
    name: "Jardim",
    sub: "O talento de Rosetta",
    emoji: "🌹",
    color: "#e0567a",
    description: "Você faz as coisas florescerem, das plantas às pessoas. Charme, capricho e um cuidado enorme com tudo o que é bonito.",
  },
  {
    key: ANI,
    imagem: "/images/testes/fadas/animais.webp",
    name: "Animais",
    sub: "O talento de Fawn",
    emoji: "🐰",
    color: "#c97a3a",
    description: "Você entende quem não sabe falar. Coração mole, coragem para defender os pequenos e um jeito brincalhão que conquista qualquer bicho.",
  },
  {
    key: VOO,
    imagem: "/images/testes/fadas/voo.webp",
    name: "Voo veloz",
    sub: "O talento de Vidia",
    emoji: "🌬️",
    color: "#7a5cc9",
    description: "Você é rapidez, independência e língua afiada. Gosta de chegar primeiro, de fazer do seu jeito, e por trás da pose existe muita lealdade.",
  },
  {
    key: GEL,
    imagem: "/images/testes/fadas/gelo.webp",
    name: "Gelo",
    sub: "O talento de Periwinkle",
    emoji: "❄️",
    color: "#4fb3d9",
    description: "Você é calmaria por fora e curiosidade por dentro. Gosta do silêncio, das paisagens frias e de descobrir o que existe além da fronteira.",
  },
  {
    key: PO,
    imagem: "/images/testes/fadas/po.webp",
    name: "Guardiã do pó mágico",
    sub: "Quem cuida do pó de fada",
    emoji: "✨",
    color: "#d07ab8",
    description: "Você protege o que é precioso. Responsabilidade, organização e um cuidado que mantém tudo funcionando, mesmo quando ninguém percebe.",
  },
];

export const FADAS_PERGUNTAS: Pergunta[] = [
  q("chegada", "Primeiro dia num lugar novo. O que você faz antes de tudo?", [
    ["artesa", "Fuço em tudo para entender como as coisas funcionam por ali."],
    ["jardim", "Arrumo o meu espaço até ele parecer meu."],
    ["agua", "Reparo em quem parece tão perdido quanto eu e puxo conversa."],
    ["luz", "Me apresento para todo mundo, com o maior sorriso."],
  ]),
  q("defeito", "Qual é o seu defeito mais conhecido?", [
    ["agua", "Me emociono com tudo, até com propaganda."],
    ["po", "Me preocupo tanto em ajudar que esqueço de mim."],
    ["jardim", "Quero tudo perfeito e sofro quando não fica."],
    ["voo", "Tenho orgulho demais e não peço desculpas fácil."],
  ]),
  q("primavera", "Um evento grande está chegando e todo mundo tem uma tarefa. Qual você pega?", [
    ["agua", "Os detalhes delicados que ninguém tem paciência de fazer."],
    ["animais", "Convencer quem não quer participar a participar."],
    ["luz", "A abertura, na frente de todo mundo."],
    ["jardim", "Deixar o lugar bonito."],
  ]),
  q("irrita", "O que mais te irrita?", [
    ["po", "Gente que promete e não cumpre."],
    ["luz", "Gente que reclama de tudo."],
    ["artesa", "Ouvir que não dá para fazer de outro jeito."],
    ["agua", "Gente que não liga para o que o outro sente."],
  ]),
  q("folga", "Dia de folga. Qual é a sua?", [
    ["luz", "Pegar sol e chamar alguém para fazer qualquer coisa ao ar livre."],
    ["voo", "Fazer alguma coisa rápida e intensa, com adrenalina."],
    ["jardim", "Cuidar das plantas e da casa, sem pressa."],
    ["animais", "Sair por aí e ver aonde o dia me leva."],
  ]),
  q("estacao", "Como você reage a uma notícia triste?", [
    ["agua", "Choro sem vergonha, e depois me sinto mais leve."],
    ["gelo", "Mantenho a calma por fora e sinto tudo por dentro."],
    ["luz", "Procuro alguma coisa boa no meio daquilo."],
    ["voo", "Me fecho e não deixo ninguém ver."],
  ]),
  q("refugio", "Para onde você foge quando precisa pensar?", [
    ["jardim", "Para um lugar bonito e organizado, que acalma."],
    ["gelo", "Para um lugar frio e silencioso."],
    ["animais", "Para o meio do mato, longe de gente."],
    ["voo", "Para lugar nenhum. Eu penso em movimento."],
  ]),
  q("admira", "O que você mais admira numa pessoa?", [
    ["artesa", "Criatividade para fazer muito com pouco."],
    ["gelo", "Coragem para ir até onde ninguém foi."],
    ["luz", "Alegria que contagia."],
    ["animais", "Coragem de se aproximar de quem todo mundo evita."],
  ]),
  q("amigos", "Que tipo de amizade você oferece?", [
    ["animais", "Faço amizade com qualquer um, até com quem tem fama de difícil."],
    ["po", "Estou sempre ali, sem fazer barulho."],
    ["voo", "Demoro para me abrir, mas quando me abro é para sempre."],
    ["gelo", "Mostro um mundo que a pessoa não conhecia."],
  ]),
  q("criar", "Você vai fazer um presente para alguém. O que faz?", [
    ["artesa", "Monto algo com peças de coisas que iam para o lixo."],
    ["po", "Algo útil, que a pessoa vai usar todos os dias."],
    ["jardim", "Algo vivo, que cresce com o tempo."],
    ["animais", "Algo que lembre um momento que a gente viveu junto."],
  ]),
  q("tempestade", "Tudo está dando errado e o grupo está em pânico. Você…", [
    ["voo", "Resolvo por conta própria, mais rápido do que explicaria."],
    ["artesa", "Invento uma solução com o que tiver à mão."],
    ["gelo", "Mantenho a calma e faço o que precisa ser feito."],
    ["po", "Vou de pessoa em pessoa garantindo que ninguém ficou para trás."],
  ]),
  q("aventura", "Você descobre que existe um lugar onde é proibido ir. E agora?", [
    ["gelo", "Quero ir, mas com cuidado. Só quero ver."],
    ["agua", "Penso em quem poderia sair magoado se eu fosse."],
    ["po", "Fico, mas acompanho de longe quem foi."],
    ["artesa", "Já estou lá. Pensando bem, já estava a caminho."],
  ]),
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
