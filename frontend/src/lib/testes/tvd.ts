/**
 * Teste "Quem você seria em The Vampire Diaries?". Formato "categorias".
 * Perguntas originais sobre o jeito de ser (não precisa ter visto a série): 16 perguntas × 4 opções.
 * São 8 personagens, e as combinações de cada pergunta foram montadas para que cada um apareça exatamente 8 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const ELE = "elena", STE = "stefan", DAM = "damon", CAR = "caroline", BON = "bonnie", KAT = "katherine", ALA = "alaric", MAT = "matt";

/** Ilustrações já salvas em public/images/testes/tvd/<key>.png. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/tvd/${key}.png` : undefined);

const q = (id: string, text: string, ops: [string, string][]): Pergunta => ({
  id,
  text,
  options: ops.map(([k, label]) => ({ label, pesos: { [k]: 1 } })),
});

export const TVD_CATEGORIAS: Categoria[] = [
  {
    key: ELE,
    imagem: imagem(ELE),
    name: "Elena",
    sub: "O coração que coloca todo mundo antes de si",
    emoji: "📔",
    color: "#a0522d",
    description: "Você sente tudo com intensidade e faria qualquer coisa por quem ama, até se colocar em risco. Escreve, pensa, se preocupa demais, e mesmo assim encontra força nos piores momentos.",
  },
  {
    key: STE,
    imagem: imagem(STE),
    name: "Stefan",
    sub: "Gentil, leal e em guerra com o próprio lado sombrio",
    emoji: "🌿",
    color: "#3d7a5a",
    description: "Você é gentil, reflexiv{a} e muito leal, sempre tentando fazer o certo. Por dentro, carrega um lado intenso que mantém sob controle com muita disciplina, e isso faz de você alguém profund{a}.",
  },
  {
    key: DAM,
    imagem: imagem(DAM),
    name: "Damon",
    sub: "Sarcástico por fora, apaixonado por dentro",
    emoji: "🥃",
    color: "#2a2a3a",
    description: "Você tem resposta afiada para tudo e finge que não liga para nada. Mas quem chega perto descobre alguém que ama com uma intensidade enorme e que faria o impossível pelas poucas pessoas que deixa entrar.",
  },
  {
    key: CAR,
    imagem: imagem(CAR),
    name: "Caroline",
    sub: "A organizadora que virou a mais forte",
    emoji: "📋",
    color: "#e2a83a",
    description: "Você organiza tudo, tem uma lista para cada coisa e um coração enorme. Já foi subestimad{a}, mas descobriu uma força que ninguém imaginava e se tornou a pessoa que segura todo mundo.",
  },
  {
    key: BON,
    imagem: imagem(BON),
    name: "Bonnie",
    sub: "A amiga que se sacrifica em silêncio",
    emoji: "🕯️",
    color: "#8e3fbf",
    description: "Você é a amiga que sempre aparece, mesmo quando ninguém pergunta como você está. Tem uma força interior enorme, uma lealdade sem tamanho e um jeito de resolver o impossível com muita coragem.",
  },
  {
    key: KAT,
    imagem: imagem(KAT),
    name: "Katherine",
    sub: "Sobrevivente, esperta e sempre um passo à frente",
    emoji: "💋",
    color: "#7a1c2e",
    description: "Você é estratégia, charme e instinto de sobrevivência. Confiante e independente, sabe exatamente o que quer e sempre tem um plano B (e um C). Por trás da pose, só quer nunca mais se sentir vulnerável.",
  },
  {
    key: ALA,
    imagem: imagem(ALA),
    name: "Alaric",
    sub: "O professor que vira família",
    emoji: "📚",
    color: "#5a6b8a",
    description: "Você é o adulto responsável do grupo (mesmo quando não queria ser). Sábi{a}, com humor seco e muita paciência, ensina, protege e acaba virando a família de quem precisa de uma.",
  },
  {
    key: MAT,
    imagem: imagem(MAT),
    name: "Matt",
    sub: "O humano leal no meio do sobrenatural",
    emoji: "🏈",
    color: "#3a78c2",
    description: "Você é o pé no chão do grupo: simples, honest{a} e [trabalhadora|trabalhador|trabalhadore]. Não tem poder nenhum, mas tem um coração enorme e a coragem de enfrentar tudo sendo só você mesm{a}.",
  },
];

export const TVD_PERGUNTAS: Pergunta[] = [
  q("diario", "Quando algo te incomoda, você…", [
    [ELE, "Escreve no diário até entender o que sente."],
    [STE, "Fica em silêncio pensando no que é certo."],
    [CAR, "Faz uma lista de como resolver."],
    [BON, "Guarda para si para não preocupar ninguém."],
  ]),
  q("conflito", "Numa briga entre amigos, você…", [
    [STE, "Tenta acalmar todo mundo e ouvir os dois lados."],
    [DAM, "Solta um comentário sarcástico e piora tudo."],
    [BON, "Escolhe o lado de quem tem razão, mesmo que custe."],
    [KAT, "Observa e decide de que lado vale mais a pena ficar."],
  ]),
  q("festa", "Na organização de uma festa, você é quem…", [
    [DAM, "Só aparece se tiver um bom bar."],
    [CAR, "Comanda tudo, da decoração à playlist."],
    [KAT, "Chega atrasad{a} e rouba a atenção."],
    [ALA, "Fica de olho para ninguém passar dos limites."],
  ]),
  q("segredo", "Alguém te conta um segredo pesado. Você…", [
    [CAR, "Guarda, mas fica nervos{a} o tempo todo."],
    [BON, "Ajuda a pessoa a lidar com ele, custe o que custar."],
    [ALA, "Dá um conselho sensato e não julga."],
    [MAT, "Guarda para sempre, sem contar a ninguém."],
  ]),
  q("defeito", "Qual desses defeitos é mais seu?", [
    [BON, "Me sacrifico demais pelos outros."],
    [KAT, "Penso primeiro em mim."],
    [MAT, "Me acho menos importante do que sou."],
    [ELE, "Me culpo por tudo que dá errado."],
  ]),
  q("plano", "Quando tudo dá errado, você…", [
    [KAT, "Já tinha um plano B pronto."],
    [ALA, "Respira, pensa e encontra uma saída."],
    [ELE, "Se oferece para resolver, mesmo correndo risco."],
    [STE, "Tenta proteger todo mundo antes de si."],
  ]),
  q("sabado", "Seu sábado ideal é…", [
    [ALA, "Um livro bom e um lugar tranquilo."],
    [MAT, "Um jogo com os amigos e depois uma pizza."],
    [STE, "Um passeio calmo e uma conversa profunda."],
    [DAM, "Uma noite sem regras e sem hora para voltar."],
  ]),
  q("elogio", "O elogio que você mais escuta:", [
    [MAT, "Você é a pessoa mais confiável que eu conheço."],
    [ELE, "Você se importa demais com os outros."],
    [DAM, "Você é impossível, mas é engraçad{a}."],
    [CAR, "Você dá conta de tudo!"],
  ]),
  q("amor", "No amor, você é…", [
    [ELE, "Intens{a} e dividid{a} entre o coração e a razão."],
    [DAM, "[Aquela|Aquele|Aquele] que ama em silêncio e para sempre."],
    [KAT, "Quem dita as regras do jogo."],
    [ALA, "Calm{a} e madur{a}, sem drama."],
  ]),
  q("ajuda", "Um amigo precisa de você às três da manhã. Você…", [
    [STE, "Vai na hora, sem perguntar nada."],
    [CAR, "Vai, levando lanche e um plano."],
    [ALA, "Atende e ajuda a pessoa a pensar com calma."],
    [MAT, "Pega o carro e aparece em dez minutos."],
  ]),
  q("poder", "Se pudesse ter um poder, seria…", [
    [DAM, "Convencer qualquer pessoa a fazer o que eu quero."],
    [BON, "Magia para proteger quem eu amo."],
    [MAT, "Nenhum: prefiro continuar sendo eu."],
    [ELE, "Voltar no tempo e consertar os erros."],
  ]),
  q("raiva", "Quando fica com raiva, você…", [
    [CAR, "Fala tudo de uma vez, muito rápido."],
    [KAT, "Sorri e espera a hora certa de dar o troco."],
    [ELE, "Chora e depois respira fundo."],
    [STE, "Se afasta antes de perder o controle."],
  ]),
  q("lugar", "Onde você se sente em casa?", [
    [BON, "Na casa da minha avó, cheia de lembranças."],
    [ALA, "Numa sala de aula ou numa biblioteca."],
    [STE, "Num lugar com história e silêncio."],
    [DAM, "Em qualquer bar onde ninguém me conhece."],
  ]),
  q("medo", "Qual é o seu maior medo?", [
    [KAT, "Perder o controle da minha vida."],
    [MAT, "Ficar sozinh{a} enquanto todo mundo vai embora."],
    [DAM, "Perder a única pessoa que me entende."],
    [CAR, "Não ser a primeira escolha de ninguém."],
  ]),
  q("grupo", "No grupo, você é a pessoa…", [
    [ALA, "Responsável, mesmo sem querer ser."],
    [ELE, "Por quem todo mundo luta."],
    [CAR, "Que organiza e lembra de tudo."],
    [BON, "Que resolve o impossível nos bastidores."],
  ]),
  q("frase", "Qual frase combina com você?", [
    [MAT, "Não preciso de poder para fazer a diferença."],
    [STE, "Sempre existe um jeito certo de fazer as coisas."],
    [BON, "Eu dou conta, como sempre."],
    [KAT, "Eu sempre sobrevivo."],
  ]),
];

export const TVD: TesteDef = {
  id: "tvd",
  titulo: "The Vampire Diaries",
  pergunta: "Quem você seria em The Vampire Diaries?",
  descricao: "Elena, Stefan, Damon, Caroline, Bonnie, Katherine, Alaric ou Matt: descubra quem de Mystic Falls tem o seu jeito.",
  emoji: "🌘",
  cor: "#8b1a2b",
  formato: "categorias",
  grupo: "universo",
  usaGenero: true,
  categorias: TVD_CATEGORIAS,
  aviso: "Não tem relação com a The CW, a Warner Bros. nem com os autores dos livros. Os personagens pertencem aos seus donos.",
  montar: (rand) => montarCategorias(TVD_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularCategorias(escolhas, TVD_CATEGORIAS.map((c) => c.key));
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
