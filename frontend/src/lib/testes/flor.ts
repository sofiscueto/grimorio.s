/**
 * Teste "Qual flor é você?" Formato "categorias".
 * Perguntas originais: 12 perguntas × 4 opções, cada flor aparece 6 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { montarCategorias, type Pergunta, type TesteDef } from "./comum";
import { calcularSimples, fabricaResultado, perguntaSimples as q } from "./simples";

const ROS = "rosa", GIR = "girassol", LIR = "lirio", LAV = "lavanda", ORQ = "orquidea", MAR = "margarida", TUL = "tulipa", LOT = "lotus";

/** Ilustrações já salvas em public/images/testes/flor/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>(["rosa", "girassol", "lirio", "lavanda", "orquidea", "margarida", "tulipa", "lotus"]);
const flor = fabricaResultado("flor", IMAGENS);

export const FLOR_CATEGORIAS = [
  flor(ROS, "Rosa", "Paixão com espinhos", "#c0283a", "Você é rosa: romântic{a}, intens{a} e clássic{a}. Ama com tudo, tem um charme que não sai de moda e sabe se defender quando precisa. Quem chega perto descobre que os espinhos só protegem um coração enorme."),
  flor(GIR, "Girassol", "Sempre virado para a luz", "#f0b020", "Você é girassol: alegre, otimista e iluminad{a}. Procura o lado bom de tudo, contagia quem está perto e transforma dia cinza em dia de sol. É impossível ficar triste do seu lado."),
  flor(LIR, "Lírio", "Elegância serena", "#e8e0f0", "Você é lírio: elegante, seren{a} e de uma pureza que impressiona. Não precisa de barulho para ser notad{a}: a sua presença fala por si. Valoriza a calma, a beleza simples e as pessoas verdadeiras."),
  flor(LAV, "Lavanda", "Calma que perfuma o ambiente", "#9a7ad0", "Você é lavanda: calm{a}, cuidados{a} e [acolhedora|acolhedor|acolhedore]. Traz paz para os lugares e para as pessoas, e o seu jeito tranquilo acalma até os dias mais agitados. Todo mundo dorme melhor sabendo que você está por perto."),
  flor(ORQ, "Orquídea", "Rara e sofisticada", "#c04ab0", "Você é orquídea: sofisticad{a}, únic{a} e um pouco exigente, porque sabe o próprio valor. Floresce no tempo certo, com o cuidado certo, e quando floresce ninguém consegue tirar os olhos."),
  flor(MAR, "Margarida", "Bem me quer", "#f0e8a0", "Você é margarida: simples, sincer{a} e de coração leve. Não tem pose nem mistério: é exatamente quem parece ser, e isso é a coisa mais bonita do mundo. Faz amizade em qualquer lugar."),
  flor(TUL, "Tulipa", "Charme e cor", "#e0506a", "Você é tulipa: charmos{a}, criativ{a} e cheia de cor. Tem um estilo próprio, gosta de coisas bonitas e é sempre a pessoa que dá vida ao ambiente. Elegante sem ser séria demais."),
  flor(LOT, "Lótus", "Floresce no meio da lama", "#e8a0b8", "Você é lótus: resiliente, espiritual e profund{a}. Já passou por coisas difíceis e saiu delas mais bonit{a}. Busca sentido em tudo e inspira os outros a crescerem também."),
];

/** Combinações de cada pergunta montadas para que cada flor apareça exatamente 6 vezes. */
export const FLOR_PERGUNTAS: Pergunta[] = [
  q("jardim", "Que tipo de jardim você teria?", [
    [ROS, "Um roseiral clássico, com banco de ferro."],
    [GIR, "Um campo aberto, cheio de sol."],
    [LIR, "Um jardim branco e silencioso."],
    [LAV, "Canteiros perfumados para tomar chá depois."],
  ]),
  q("presente", "Qual presente te encanta?", [
    [ORQ, "Algo raro, que ninguém mais tem."],
    [MAR, "Um bilhete escrito à mão."],
    [TUL, "Algo colorido e cheio de estilo."],
    [LOT, "Um livro que muda a forma de ver a vida."],
  ]),
  q("festa", "Numa festa no jardim, você é quem…", [
    [ROS, "Chama atenção sem esforço."],
    [LIR, "Fica num canto elegante, conversando baixo."],
    [ORQ, "Chega por último, impecável."],
    [TUL, "Anima a pista com o look mais colorido."],
  ]),
  q("dia-ruim", "Num dia ruim, o que te ajuda?", [
    [GIR, "Pensar no lado bom."],
    [LAV, "Um banho quente e silêncio."],
    [MAR, "Uma conversa simples com um amigo."],
    [LOT, "Meditar e entender o que aquilo me ensina."],
  ]),
  q("amor", "Como você ama?", [
    [ROS, "Com paixão, do jeito dos filmes."],
    [GIR, "Com alegria e presença."],
    [ORQ, "Com exigência: só para quem merece."],
    [MAR, "De um jeito simples e sincero."],
  ]),
  q("lugar", "Para onde você fugiria num fim de semana?", [
    [LIR, "Numa igreja antiga ou num museu vazio."],
    [LAV, "Num campo no interior."],
    [TUL, "Numa cidade cheia de arte."],
    [LOT, "Perto de um lago, ao amanhecer."],
  ]),
  q("defeito", "Toda flor tem um espinho. Qual é o seu?", [
    [ROS, "Sou intens{a} demais."],
    [LAV, "Evito conflito até não dar mais."],
    [ORQ, "Sou exigente."],
    [LOT, "Penso demais no sentido de tudo."],
  ]),
  q("cor", "Qual destas cores é mais você?", [
    [GIR, "Amarelo-ouro."],
    [LIR, "Branco perolado."],
    [MAR, "Branco com miolo amarelo."],
    [TUL, "Vermelho-coral."],
  ]),
  q("elogio", "O que escreveriam no cartão de um buquê para você?", [
    [ROS, "\"Você é inesquecível.\""],
    [GIR, "\"Você ilumina qualquer lugar.\""],
    [TUL, "\"Você tem um estilo único.\""],
    [LOT, "\"Você é muito forte.\""],
  ]),
  q("domingo", "O seu domingo ideal:", [
    [LIR, "Uma exposição e um almoço calmo."],
    [LAV, "Cozinhar, ler e cochilar."],
    [ORQ, "Um brunch num lugar especial."],
    [MAR, "Uma volta de bicicleta pelo bairro."],
  ]),
  q("frase", "Qual frase é sua?", [
    [ROS, "\"Se é para viver, que seja intensamente.\""],
    [LIR, "\"Menos é mais.\""],
    [MAR, "\"Simples assim.\""],
    [LOT, "\"Tudo passa e tudo ensina.\""],
  ]),
  q("amigos", "O que os amigos procuram em você?", [
    [GIR, "Ânimo."],
    [LAV, "Calma."],
    [ORQ, "Opinião sincera sobre estilo."],
    [TUL, "Diversão e criatividade."],
  ]),
];

export const FLOR: TesteDef = {
  id: "flor",
  titulo: "Flor",
  pergunta: "Qual flor é você?",
  descricao: "Rosa, girassol, lírio, lavanda, orquídea, margarida, tulipa ou lótus: descubra qual flor tem o seu jeito.",
  emoji: "",
  cor: "#e0607a",
  formato: "categorias",
  grupo: "estetica",
  usaGenero: true,
  categorias: FLOR_CATEGORIAS,
  aviso: "É só uma brincadeira; os textos foram escritos para o site.",
  montar: (rand) => montarCategorias(FLOR_PERGUNTAS, rand),
  calcular: calcularSimples(FLOR_CATEGORIAS.map((c) => c.key)),
};
