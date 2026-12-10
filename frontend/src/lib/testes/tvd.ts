/**
 * Teste "Quem você seria em The Vampire Diaries?". Formato "categorias".
 * Perguntas originais sobre o jeito de ser (não precisa ter visto a série): 16 perguntas × 4 opções.
 * São 8 personagens, e as combinações de cada pergunta foram montadas para que cada um apareça exatamente 8 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const ELE = "elena", STE = "stefan", DAM = "damon", CAR = "caroline", BON = "bonnie", KAT = "katherine", ALA = "alaric", MAT = "matt";

/** Ilustrações já salvas em public/images/testes/tvd/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/tvd/${key}.webp` : undefined);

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
  q("diario", "Como você lida com o que sente?", [
    ["elena", "Escrevo. Colocar no papel me ajuda a entender."],
    ["bonnie", "Guardo para mim e sigo cuidando dos outros."],
    ["stefan", "Remoo em silêncio por muito, muito tempo."],
    ["caroline", "Falo com todo mundo até a ansiedade passar."],
  ]),
  q("ajuda", "Um amigo pede ajuda com algo complicado. Você…", [
    ["stefan", "Ajudo, mesmo que isso me custe caro."],
    ["matt", "Apareço com o carro e a boa vontade, sem perguntar muito."],
    ["caroline", "Monto uma planilha com tudo o que precisa ser feito."],
    ["alaric", "Dou um conselho honesto e de quem já viu muita coisa."],
  ]),
  q("conflito", "Alguém que você ama fez algo imperdoável. E agora?", [
    ["stefan", "Perdoo, mas fico sofrendo calad{a} por muito tempo."],
    ["katherine", "Penso no que eu ganho ficando ou indo embora."],
    ["damon", "Fico furios{a}, falo o que não devia, e perdoo depois."],
    ["bonnie", "Me afasto, mesmo que doa. Tenho limites."],
  ]),
  q("medo", "Qual é o seu maior medo?", [
    ["katherine", "Ficar sem saída, sem plano B."],
    ["caroline", "Ser sempre a segunda opção de alguém."],
    ["matt", "Ficar para trás enquanto todo mundo segue em frente."],
    ["damon", "Descobrir que ninguém escolheria a mim."],
  ]),
  q("festa", "Numa festa, você é quem…", [
    ["damon", "Está no bar, fazendo comentários ácidos."],
    ["alaric", "Está tomando conta de alguém, sem conseguir relaxar."],
    ["caroline", "Organizou tudo e está conferindo se está tudo perfeito."],
    ["katherine", "Chegou sem convite e virou o centro das atenções."],
  ]),
  q("raiva", "Quando você fica com raiva, o que acontece?", [
    ["caroline", "Fico mais organizad{a} e mais [mandona|mandão|mandone]."],
    ["stefan", "Fico quiet{a} e me fecho. É pior do que gritar."],
    ["katherine", "Sorrio, e planejo."],
    ["elena", "Choro, desabafo, e depois volto a pensar nos outros."],
  ]),
  q("segredo", "Um amigo te conta um segredo pesado. Você…", [
    ["caroline", "Guardo, mas é muito difícil não contar para ninguém."],
    ["matt", "Guardo. Sou tipo um cofre."],
    ["bonnie", "Guardo e tento descobrir como ajudar."],
    ["alaric", "Guardo, e talvez conte que já fiz coisa parecida."],
  ]),
  q("frase", "Qual destas frases é a sua cara?", [
    ["matt", "Eu sou a pessoa normal no meio do caos."],
    ["katherine", "Eu sempre escolho a mim mesm{a}."],
    ["stefan", "Eu tento ser melhor do que fui ontem."],
    ["bonnie", "Eu sempre acabo me sacrificando pelos outros."],
  ]),
  q("defeito", "Qual é o seu defeito?", [
    ["bonnie", "Me coloco em último lugar."],
    ["elena", "Quero salvar todo mundo e esqueço de mim."],
    ["katherine", "Penso primeiro em mim."],
    ["matt", "Acho que não sou tão importante quanto os outros."],
  ]),
  q("poder", "Se pudesse ter um dom extraordinário, qual escolheria?", [
    ["damon", "Fazer as pessoas esquecerem as besteiras que eu falei."],
    ["elena", "Apagar a dor de quem eu amo."],
    ["bonnie", "Proteger os meus de qualquer mal."],
    ["matt", "Nenhum. Quero só uma vida normal."],
  ]),
  q("plano", "O grupo precisa de um plano. Como você ajuda?", [
    ["katherine", "Penso em como sair daquilo se der errado."],
    ["stefan", "Me ofereço para a parte mais arriscada."],
    ["alaric", "Pesquiso a história do problema para entender a raiz."],
    ["elena", "Lembro a todos por que estamos fazendo isso."],
  ]),
  q("lugar", "Onde você se sente em paz?", [
    ["bonnie", "Num lugar cheio de lembranças da minha família."],
    ["damon", "Na estrada, de carro, com a música alta."],
    ["alaric", "Numa sala de aula vazia, depois do expediente."],
    ["stefan", "Num lugar calmo, lendo algo antigo."],
  ]),
  q("sabado", "Sábado à tarde. O que você faz?", [
    ["alaric", "Corrijo provas e tomo algo forte depois."],
    ["damon", "Durmo até tarde e depois provoco alguém."],
    ["matt", "Trabalho e depois jogo bola com os amigos."],
    ["stefan", "Leio, ou escrevo, ou fico pensando na vida."],
  ]),
  q("grupo", "No seu grupo de amigos, você é quem…", [
    ["alaric", "Tenta tomar conta de todo mundo, quase sempre sem sucesso."],
    ["bonnie", "Resolve os problemas que ninguém mais consegue."],
    ["elena", "Une todo mundo e é o motivo de muitos dos problemas."],
    ["caroline", "Organiza tudo e não aceita um não."],
  ]),
  q("elogio", "Qual elogio te toca mais?", [
    ["matt", "Você é a pessoa mais confiável que eu conheço."],
    ["caroline", "Você é muito mais forte do que acha."],
    ["elena", "Você faz todo mundo querer ser melhor."],
    ["damon", "Por trás de toda essa pose, você tem um bom coração."],
  ]),
  q("amor", "Como você ama?", [
    ["elena", "Com o coração dividido entre o que é seguro e o que é intenso."],
    ["alaric", "Com cuidado. Já perdi gente demais."],
    ["damon", "Com tudo, mesmo sabendo que posso estragar."],
    ["katherine", "Com intensidade, mas nunca mais do que a mim mesm{a}."],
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
