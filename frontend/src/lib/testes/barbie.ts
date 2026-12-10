/**
 * Teste "Quem você seria no mundo da Barbie?" (universo do filme Barbie). Formato "categorias".
 * Perguntas originais sobre o jeito de ser (não precisa ter visto o filme): 12 perguntas × 4 opções.
 * São 6 personagens, e as combinações de cada pergunta foram montadas para que cada um apareça exatamente 8 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const EST = "estereotipada", PRE = "presidente", ESQ = "estranha", KEN = "ken", ALL = "allan", GLO = "gloria";

/** Ilustrações já salvas em public/images/testes/barbie/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/barbie/${key}.webp` : undefined);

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
  q("manha", "Como começa o seu dia?", [
    ["estereotipada", "Do mesmo jeito todo dia, e eu adoro essa rotina."],
    ["ken", "Conferindo se alguém respondeu a minha mensagem."],
    ["presidente", "Com a agenda aberta e três reuniões marcadas."],
    ["estranha", "Cada dia de um jeito. Hoje acordei de ponta-cabeça."],
  ]),
  q("elogio", "Qual elogio você mais gosta de ouvir?", [
    ["estereotipada", "Você deixa o dia de todo mundo melhor."],
    ["gloria", "Você fala o que todo mundo pensa e ninguém tem coragem de dizer."],
    ["presidente", "Você nasceu para liderar."],
    ["allan", "Você é a pessoa mais confiável do grupo."],
  ]),
  q("grupo", "Num grupo, você é quem…", [
    ["presidente", "Toma as decisões e assume a responsabilidade."],
    ["gloria", "Faz o discurso que muda a cabeça de todo mundo."],
    ["estranha", "Dá o conselho estranho que funciona."],
    ["allan", "Fica quiet{a}, mas resolve tudo nos bastidores."],
  ]),
  q("sonho", "Qual é o seu sonho?", [
    ["estereotipada", "Que todo dia seja o melhor dia de todos."],
    ["ken", "Ser notad{a} e valorizad{a} por quem eu gosto."],
    ["presidente", "Chegar ao topo e mudar as coisas de lá."],
    ["estranha", "Ser aceit{a} exatamente do jeito que sou."],
  ]),
  q("crise", "De repente você começa a se perguntar qual o sentido de tudo. O que faz?", [
    ["estereotipada", "Me assusto, choro um pouco e saio para descobrir."],
    ["gloria", "Converso com alguém que já passou por isso. Tipo eu mesm{a}."],
    ["ken", "Procuro uma coisa nova para ser a minha identidade."],
    ["allan", "Faço uma pausa e saio de fininho para pensar."],
  ]),
  q("frase", "Qual destas frases é sua?", [
    ["estranha", "Ser diferente é o meu superpoder."],
    ["gloria", "É impossível agradar todo mundo, e tudo bem."],
    ["ken", "Eu só queria que alguém me notasse."],
    ["allan", "Ninguém repara em mim, e às vezes isso é bom."],
  ]),
  q("roupa", "Como você se veste?", [
    ["estereotipada", "Combinando cada detalhe."],
    ["allan", "Igual todo dia. Funciona."],
    ["presidente", "Para impressionar."],
    ["estranha", "Com o que me deu vontade, sem regra."],
  ]),
  q("lugar", "Onde você se sente em casa?", [
    ["estereotipada", "Num lugar onde todo mundo é feliz."],
    ["gloria", "Na minha cozinha, de madrugada, com um caderno."],
    ["estranha", "Num lugar onde ninguém me julga."],
    ["allan", "Num lugar silencioso, longe da confusão."],
  ]),
  q("defeito", "Qual é o seu defeito?", [
    ["presidente", "Acho que sempre tenho razão."],
    ["gloria", "Me cobro demais e não descanso nunca."],
    ["estranha", "Assusto as pessoas sem querer."],
    ["ken", "Faço de tudo para ser aceit{a}, até o que não quero."],
  ]),
  q("medo", "Qual é o seu medo?", [
    ["estereotipada", "Deixar de ser feliz."],
    ["ken", "Não ser importante para ninguém."],
    ["presidente", "Perder o controle da situação."],
    ["estranha", "Ser esquecid{a} num canto."],
  ]),
  q("festa", "Numa festa, você…", [
    ["estereotipada", "Organizou tudo e está dançando no meio."],
    ["gloria", "Conversa com uma pessoa só, por horas."],
    ["ken", "Tenta chamar a atenção de alguém específico."],
    ["allan", "Fica no canto, só olhando, e ninguém nota."],
  ]),
  q("conselho", "Qual conselho você daria?", [
    ["presidente", "Acredite em você e assuma o comando."],
    ["gloria", "Você não precisa ser perfeit{a} para ser incrível."],
    ["ken", "Descubra quem você é sem precisar de ninguém."],
    ["allan", "Às vezes é melhor só observar."],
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
