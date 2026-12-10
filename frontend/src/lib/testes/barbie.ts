/**
 * Teste "Quem você seria no mundo da Barbie?" (universo do filme Barbie). Formato "categorias".
 * Perguntas originais sobre o jeito de ser (não precisa ter visto o filme): 12 perguntas × 4 opções.
 * São 6 personagens, e as combinações de cada pergunta foram montadas para que cada um apareça exatamente 8 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const EST = "estereotipada", PRE = "presidente", ESQ = "estranha", KEN = "ken", ALL = "allan", GLO = "gloria";

/** Ilustrações já salvas em public/images/testes/barbie/<key>.png. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/barbie/${key}.png` : undefined);

const q = (id: string, text: string, ops: [string, string][]): Pergunta => ({
  id,
  text,
  options: ops.map(([k, label]) => ({ label, pesos: { [k]: 1 } })),
});

export const BARBIE_CATEGORIAS: Categoria[] = [
  {
    key: EST,
    imagem: imagem(EST),
    name: "Barbie Estereotipada",
    sub: "O dia perfeito (até deixar de ser)",
    emoji: "",
    color: "#e0218a",
    description: "Você é doçura, otimismo e um sorriso que contagia. Ama uma rotina bonita e um dia perfeito, e está descobrindo que sentir coisas difíceis também faz parte de ser gente de verdade.",
  },
  {
    key: PRE,
    imagem: imagem(PRE),
    name: "Barbie Presidente",
    sub: "A líder que nasceu para comandar",
    emoji: "",
    color: "#c9a227",
    description: "Você é liderança, confiança e visão. Organizad{a} e determinad{a}, toma decisões sem medo, inspira todo mundo à sua volta e acredita que todas as pessoas podem ser o que quiserem.",
  },
  {
    key: ESQ,
    imagem: imagem(ESQ),
    name: "Barbie Estranha",
    sub: "A sabedoria de quem é diferente",
    emoji: "",
    color: "#7a5cc8",
    description: "Você é diferente, e tem orgulho disso. Sincer{a}, criativ{a} e chei{a} de sabedoria, já foi deixad{a} de lado, mas é exatamente para você que todo mundo corre quando precisa de uma resposta de verdade.",
  },
  {
    key: KEN,
    imagem: imagem(KEN),
    name: "Ken",
    sub: "Descobrindo que é suficiente",
    emoji: "",
    color: "#3fa9f5",
    description: "Você é dedicação, bom humor e um coração enorme. Às vezes quer muito ser notad{a}, mas está aprendendo que tem valor por si só, com ou sem plateia.",
  },
  {
    key: ALL,
    imagem: imagem(ALL),
    name: "Allan",
    sub: "O quieto que resolve tudo",
    emoji: "",
    color: "#e0a526",
    description: "Você é discret{a}, prestativ{a} e muito mais capaz do que imaginam. Fala pouco, ajuda muito e, quando a situação aperta, é quem encontra a saída sem fazer alarde.",
  },
  {
    key: GLO,
    imagem: imagem(GLO),
    name: "Gloria",
    sub: "A voz que diz a verdade",
    emoji: "",
    color: "#d9581f",
    description: "Você é criatividade, sensibilidade e coragem de falar o que sente. Cansad{a} de expectativas impossíveis, diz verdades que todo mundo precisava ouvir e transforma o cansaço em inspiração.",
  },
];

export const BARBIE_PERGUNTAS: Pergunta[] = [
  q("manha", "Como é a sua manhã ideal?", [
    [EST, "Acordar sorrindo, escolher um look lindo e cumprimentar todo mundo."],
    [PRE, "Reunião às 8h e agenda cheia."],
    [ESQ, "Acordar sem horário e fazer o que der vontade."],
    [KEN, "Ir à praia e torcer para alguém me notar."],
  ]),
  q("grupo", "Num trabalho em grupo, você…", [
    [PRE, "Lidero e divido as tarefas."],
    [ESQ, "Dou a ideia mais diferente de todas."],
    [ALL, "Faço a minha parte em silêncio e ajudo quem precisa."],
    [GLO, "Falo o que todo mundo está pensando e ninguém tem coragem de dizer."],
  ]),
  q("crise", "Você está tendo um dia difícil. Você…", [
    [EST, "Fico [confusa|confuso|confuse]: isso não estava nos planos."],
    [KEN, "Procuro alguém para me dar atenção."],
    [ALL, "Fico quiet{a} e espero passar."],
    [GLO, "Desabafo tudo de uma vez."],
  ]),
  q("roupa", "Qual roupa tem mais a sua cara?", [
    [EST, "Rosa, da cabeça aos pés."],
    [PRE, "Um terninho elegante."],
    [ESQ, "Uma combinação que ninguém mais teria coragem de usar."],
    [ALL, "Algo confortável e discreto."],
  ]),
  q("defeito", "Qual é o seu defeito, com toda a sinceridade?", [
    [PRE, "Quero controlar tudo."],
    [ESQ, "Sou estranh{a} demais para algumas pessoas."],
    [KEN, "Preciso muito da aprovação dos outros."],
    [GLO, "Me cobro demais."],
  ]),
  q("festa", "Numa festa, você é quem…", [
    [EST, "Organizou tudo e quer que seja perfeito."],
    [KEN, "Faz a coreografia no meio da pista."],
    [ALL, "Ajuda a arrumar sem ninguém perceber."],
    [GLO, "Faz o discurso emocionante."],
  ]),
  q("conselho", "Uma amiga pede um conselho. Você…", [
    [PRE, "Monto um plano de ação para ela."],
    [KEN, "Digo que ela é incrível e pronto."],
    [ALL, "Escuto mais do que falo."],
    [GLO, "Falo a verdade, com carinho."],
  ]),
  q("sonho", "Qual é o seu maior sonho?", [
    [EST, "Que todo dia seja o melhor dia."],
    [PRE, "Mudar o mundo."],
    [ESQ, "Ser aceit{a} exatamente como sou."],
    [KEN, "Descobrir quem eu sou de verdade."],
  ]),
  q("lugar", "Onde você moraria?", [
    [EST, "Numa casa dos sonhos cor-de-rosa."],
    [ESQ, "Numa casa torta e cheia de coisas estranhas."],
    [ALL, "Num lugar tranquilo onde ninguém me cobra nada."],
    [GLO, "Numa casa de verdade, bagunçada e cheia de amor."],
  ]),
  q("elogio", "O que as pessoas mais elogiam em você?", [
    [EST, "O sorriso."],
    [PRE, "A liderança."],
    [ALL, "A ajuda."],
    [GLO, "A sinceridade."],
  ]),
  q("medo", "Qual é o seu maior medo?", [
    [EST, "Que nada seja perfeito."],
    [PRE, "Perder o controle."],
    [ESQ, "Ficar sozinh{a} para sempre."],
    [KEN, "Ser ignorad{a}."],
  ]),
  q("frase", "Qual frase combina com você?", [
    [ESQ, "Ser diferente é o meu superpoder."],
    [KEN, "Eu sou suficiente."],
    [ALL, "Deixa comigo, eu resolvo."],
    [GLO, "Ser gente de verdade é difícil, e tudo bem."],
  ]),
];

export const BARBIE: TesteDef = {
  id: "barbie",
  titulo: "Barbie",
  pergunta: "Quem você seria no mundo da Barbie?",
  descricao: "Barbie Estereotipada, Barbie Presidente, Barbie Estranha, Ken, Allan ou Gloria: descubra quem você seria na Barbielândia (e no mundo real).",
  emoji: "",
  cor: "#e0218a",
  formato: "categorias",
  grupo: "universo",
  usaGenero: true,
  categorias: BARBIE_CATEGORIAS,
  aviso: "Não tem relação com a Mattel nem com os estúdios do filme. Os personagens pertencem aos seus donos.",
  montar: (rand) => montarCategorias(BARBIE_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularCategorias(escolhas, BARBIE_CATEGORIAS.map((c) => c.key));
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
