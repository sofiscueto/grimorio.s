/**
 * Teste "Qual elemento você dobraria?" (universo de Avatar: A Lenda de Aang). Formato "categorias".
 * Perguntas originais: 12 perguntas × 4 opções, cada elemento aparece uma vez por pergunta (12 vezes no total).
 * Regra extra: se os 4 elementos ficarem com diferença de até 1 ponto, o resultado é "Avatar".
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const A = "agua", T = "terra", F = "fogo", R = "ar";

const q = (id: string, text: string, ops: [string, string][]): Pergunta => ({
  id,
  text,
  options: ops.map(([k, label]) => ({ label, pesos: { [k]: 1 } })),
});

export const AVATAR_CATEGORIAS: Categoria[] = [
  {
    key: A,
    name: "Água",
    sub: "Adaptação e cuidado",
    emoji: "🌊",
    imagem: "/images/testes/avatar/agua.webp",
    color: "#2f8fd8",
    description: "Você flui: se adapta às mudanças, cuida de quem ama e sabe a hora de recuar e a hora de virar onda. A sua força está na empatia e na persistência.",
  },
  {
    key: T,
    name: "Terra",
    sub: "Firmeza e constância",
    emoji: "🪨",
    imagem: "/images/testes/avatar/terra.webp",
    color: "#5c9a3c",
    description: "Você é rocha: firmeza, honestidade e uma base difícil de derrubar. Encara os problemas de frente, sem pressa, e é a pessoa em quem todo mundo se apoia.",
  },
  {
    key: F,
    name: "Fogo",
    sub: "Paixão e determinação",
    emoji: "🔥",
    imagem: "/images/testes/avatar/fogo.webp",
    color: "#e0482d",
    description: "Você é chama: intensidade, garra e vontade de fazer acontecer. Quando acredita em algo, vai até o fim, e aprende a domar o próprio calor.",
  },
  {
    key: R,
    name: "Ar",
    sub: "Liberdade e leveza",
    emoji: "🌪️",
    imagem: "/images/testes/avatar/ar.webp",
    color: "#e6b422",
    description: "Você é vento: leveza, criatividade e liberdade. Prefere a paz ao conflito, encontra saídas inesperadas e lembra a todos de não levar a vida tão a sério.",
  },
];

export const AVATAR_ESPECIAL: Categoria = {
  key: "avatar",
  name: "Avatar",
  sub: "O equilíbrio dos quatro elementos",
  emoji: "🌀",
  imagem: "/images/testes/avatar/avatar.webp",
  color: "#7a5cf0",
  description: "Nenhum elemento falou mais alto que os outros: você tem um pouco de cada um e transita entre eles com naturalidade. Raro, e uma responsabilidade e tanto.",
};

export const AVATAR_PERGUNTAS: Pergunta[] = [
  q("provocacao", "Alguém te provoca na frente de todo mundo. O que você faz?", [
    ["fogo", "Respondo na hora, e respondo à altura."],
    ["ar", "Rio, faço uma piada e saio dali."],
    ["agua", "Deixo passar agora e resolvo depois, do meu jeito."],
    ["terra", "Não me mexo. A pessoa cansa antes de mim."],
  ]),
  q("lugar", "Onde você se sente mais você?", [
    ["fogo", "Num lugar onde eu possa mostrar do que sou capaz."],
    ["ar", "Num lugar aberto, sem horário e sem compromisso."],
    ["agua", "Perto das pessoas que eu amo, cuidando delas."],
    ["terra", "No meu canto, onde tudo é firme e conhecido."],
  ]),
  q("viagem", "Numa viagem em grupo, você é quem…", [
    ["ar", "Muda o roteiro no meio do caminho porque viu algo interessante."],
    ["fogo", "Quer chegar primeiro e fazer o máximo de coisas."],
    ["agua", "Lembra de todo mundo: remédio, lanche, casaco."],
    ["terra", "Montou o roteiro e não quer saber de mudança."],
  ]),
  q("estacao", "Como você lida com uma mudança que não escolheu?", [
    ["agua", "Me adapto. Dou um jeito de seguir em frente."],
    ["ar", "Encaro como recomeço. Às vezes é até bom."],
    ["terra", "Resisto o quanto dá, depois aceito no meu tempo."],
    ["fogo", "Fico com raiva primeiro, depois uso a raiva para reagir."],
  ]),
  q("aprender", "Como você aprende melhor?", [
    ["fogo", "Com um desafio e alguém para superar."],
    ["ar", "Brincando, sem pressão."],
    ["terra", "Repetindo até virar parte de mim."],
    ["agua", "Observando alguém que eu admiro."],
  ]),
  q("fraco", "Qual é o seu ponto fraco?", [
    ["fogo", "Perco o controle quando sinto que me desrespeitaram."],
    ["ar", "Fujo de responsabilidade quando ela pesa demais."],
    ["terra", "Sou cabeça-dura e demoro a mudar de ideia."],
    ["agua", "Sinto tudo muito, e as emoções às vezes me levam."],
  ]),
  q("admira", "O que você mais admira em alguém?", [
    ["agua", "A capacidade de cuidar sem pedir nada em troca."],
    ["ar", "A leveza de quem não carrega rancor."],
    ["terra", "A firmeza de quem cumpre o que promete."],
    ["fogo", "A garra de quem não desiste do que quer."],
  ]),
  q("decisao", "Uma decisão importante, sem tempo para pensar muito.", [
    ["terra", "Vou no que já funcionou antes."],
    ["ar", "Vou no que me deixa em paz."],
    ["fogo", "Vou no que me dá mais chance de vencer."],
    ["agua", "Vou no que for melhor para quem depende de mim."],
  ]),
  q("serio", "Um amigo está passando por um momento difícil. Você…", [
    ["terra", "Fico do lado dele, firme, quantas semanas precisar."],
    ["agua", "Converso, choro junto se precisar, e ajudo a pôr para fora."],
    ["fogo", "Sinto revolta com quem fez isso e quero agir."],
    ["ar", "Tento tirar ele de casa para espairecer um pouco."],
  ]),
  q("energia", "Depois de uma semana pesada, o que te recarrega?", [
    ["fogo", "Treinar, suar, gastar a energia."],
    ["ar", "Não fazer absolutamente nada e não ter culpa disso."],
    ["agua", "Uma conversa longa com alguém querido."],
    ["terra", "Arrumar a casa e deixar tudo no lugar."],
  ]),
  q("companheiro", "Qual companheiro de viagem você escolheria?", [
    ["ar", "Alguém que topa tudo e ri de tudo."],
    ["fogo", "Alguém que me desafia a ir mais longe."],
    ["agua", "Alguém que conversa até tarde da noite."],
    ["terra", "Alguém em quem eu confio de olhos fechados."],
  ]),
  q("missao", "Se você recebesse uma missão para a vida inteira, qual aceitaria?", [
    ["agua", "Curar o que foi ferido."],
    ["ar", "Manter a paz entre quem vive em guerra."],
    ["terra", "Proteger um lugar e as pessoas que vivem nele."],
    ["fogo", "Provar que quem duvidou de mim estava errado."],
  ]),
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
