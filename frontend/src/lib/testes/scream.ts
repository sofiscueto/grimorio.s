/**
 * Teste "Quem você seria em Pânico?" (universo dos filmes Pânico). Formato "categorias".
 * Perguntas originais sobre o jeito de ser (não precisa ter visto os filmes): 16 perguntas × 4 opções.
 * São 8 personagens, e as combinações de cada pergunta foram montadas para que cada um apareça exatamente 8 vezes.
 * Tom de filme de terror divertido, sem violência. Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const SID = "sidney", GAL = "gale", DEW = "dewey", RAN = "randy", TAR = "tara", SAM = "sam", CHA = "chad", MIN = "mindy";

/** Ilustrações já salvas em public/images/testes/scream/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/scream/${key}.webp` : undefined);

const q = (id: string, text: string, ops: [string, string][]): Pergunta => ({
  id,
  text,
  options: ops.map(([k, label]) => ({ label, pesos: { [k]: 1 } })),
});

export const SCREAM_CATEGORIAS: Categoria[] = [
  {
    key: SID,
    imagem: imagem(SID),
    name: "Sidney",
    sub: "A sobrevivente que nunca desiste",
    emoji: "",
    color: "#b3121b",
    description: "Você já passou por muita coisa e continua de pé. Desconfiad{a} no começo e muito forte por dentro, protege quem ama, não aceita ser vítima e sempre encontra um jeito de virar o jogo.",
  },
  {
    key: GAL,
    imagem: imagem(GAL),
    name: "Gale",
    sub: "A jornalista que não larga uma história",
    emoji: "",
    color: "#c9a227",
    description: "Você é ambição, coragem e língua afiada. Curios{a} e determinad{a}, vai atrás da verdade custe o que custar, e por trás da pose de durona tem um coração que aprendeu a se importar.",
  },
  {
    key: DEW,
    imagem: imagem(DEW),
    name: "Dewey",
    sub: "O coração mais leal da cidade",
    emoji: "",
    color: "#5a7fb0",
    description: "Você é bondade pura, mesmo sendo meio atrapalhad{a}. Leal e [protetora|protetor|protetore], aparece sempre que alguém precisa e acredita que fazer o certo vale mais do que parecer [corajosa|corajoso|corajose].",
  },
  {
    key: RAN,
    imagem: imagem(RAN),
    name: "Randy",
    sub: "O especialista em filmes de terror",
    emoji: "",
    color: "#6a8f3a",
    description: "Você sabe todas as regras do jogo antes de todo mundo. Fala muito, tem teoria para tudo e faz piada no pior momento, mas é justamente esse jeito que deixa o grupo mais leve.",
  },
  {
    key: TAR,
    imagem: imagem(TAR),
    name: "Tara",
    sub: "A caçula que é mais forte do que parece",
    emoji: "",
    color: "#d65f8a",
    description: "Você é divertid{a}, espontâne{a} e muito mais [corajosa|corajoso|corajose] do que imaginam. Gosta de aproveitar a vida, confia nos amigos e, quando precisa, mostra uma força que surpreende todo mundo.",
  },
  {
    key: SAM,
    imagem: imagem(SAM),
    name: "Sam",
    sub: "A irmã que protege a qualquer custo",
    emoji: "",
    color: "#3d3d4a",
    description: "Você é intens{a}, [protetora|protetor|protetore] e não tem medo do próprio lado sombrio. Carrega muita coisa nas costas, mas faria qualquer coisa por quem ama, e não descansa até todo mundo estar a salvo.",
  },
  {
    key: CHA,
    imagem: imagem(CHA),
    name: "Chad",
    sub: "O amigo leal que topa tudo",
    emoji: "",
    color: "#2f9a6a",
    description: "Você é otimismo, lealdade e bom humor. Topa qualquer plano, defende os amigos sem pensar duas vezes e sobrevive a tudo com um sorriso no rosto.",
  },
  {
    key: MIN,
    imagem: imagem(MIN),
    name: "Mindy",
    sub: "A teórica que sempre tem um palpite",
    emoji: "",
    color: "#7a5cc8",
    description: "Você é inteligente, confiante e chei{a} de teorias. Ama analisar tudo, fala o que pensa sem filtro e adora explicar para os outros como as coisas realmente funcionam.",
  },
];

export const SCREAM_PERGUNTAS: Pergunta[] = [
  q("papel", "Num grupo de amigos, você é quem…", [
    ["sidney", "Já passou por muita coisa e não se deixa abalar fácil."],
    ["randy", "Sabe uma curiosidade sobre tudo e não para de contar."],
    ["gale", "Sabe da vida de todo mundo, e às vezes usa isso."],
    ["dewey", "É subestimad{a}, mas é o primeiro a aparecer para ajudar."],
  ]),
  q("elogio", "Qual elogio você mais gostaria de ouvir?", [
    ["dewey", "Você tem o coração mais bonito do grupo."],
    ["mindy", "Você é a pessoa mais esperta da sala, e sabe disso."],
    ["randy", "Você sabe coisas que ninguém mais sabe."],
    ["chad", "Você é leal como ninguém."],
  ]),
  q("telefone", "Seu celular toca às duas da manhã, número desconhecido. Você…", [
    ["tara", "Atendo. Estou sozinh{a} e entediad{a}."],
    ["mindy", "Atendo e já começo a fazer perguntas de volta."],
    ["sam", "Não atendo. E confiro se as portas estão trancadas."],
    ["chad", "Atendo e pergunto se a pessoa está bem."],
  ]),
  q("frase", "Qual destas frases é sua?", [
    ["tara", "Eu sei me cuidar, obrigad{a}."],
    ["mindy", "Eu avisei que isso ia acontecer."],
    ["sam", "Faço qualquer coisa para proteger quem eu amo."],
    ["chad", "Relaxa, vai dar tudo certo."],
  ]),
  q("sexta", "Sexta à noite. O que você faz?", [
    ["sidney", "Fico em casa com quem eu confio, longe do agito."],
    ["sam", "Fico de olho na minha família, sem conseguir relaxar."],
    ["gale", "Trabalho. Uma boa história não espera."],
    ["tara", "Saio com os amigos, mesmo que me peçam para ficar."],
  ]),
  q("sonho", "Qual é o seu sonho?", [
    ["gale", "Ser reconhecid{a} como [a melhor|o melhor|e melhor] no que eu faço."],
    ["mindy", "Provar que eu tinha razão o tempo inteiro."],
    ["randy", "Que alguém finalmente me leve a sério."],
    ["sam", "Que minha família fique em paz."],
  ]),
  q("defeito", "Qual é o seu defeito?", [
    ["dewey", "Sou ingênu{a} e confio demais."],
    ["mindy", "Às vezes falo o que não devia, só para ter razão."],
    ["randy", "Falo demais quando estou nervos{a}."],
    ["chad", "Me preocupo mais com os outros do que comigo."],
  ]),
  q("plano", "Algo estranho está acontecendo. Qual é o seu plano?", [
    ["dewey", "Proteger todo mundo, mesmo sem saber direito como."],
    ["mindy", "Listar todos os suspeitos e cortar um por um."],
    ["randy", "Lembrar de todas as regras que já vi funcionar."],
    ["chad", "Ficar perto de quem eu amo e não deixar ninguém para trás."],
  ]),
  q("barulho", "Você ouve um barulho estranho em casa. O que faz?", [
    ["sidney", "Pego algo para me defender e vou ver."],
    ["chad", "Chamo alguém e vou junto."],
    ["dewey", "Vou ver com toda a coragem que consigo juntar."],
    ["tara", "Mando mensagem para a minha irmã."],
  ]),
  q("confianca", "Em quem você confia?", [
    ["sidney", "Em pouquíssimas pessoas. Aprendi do jeito difícil."],
    ["chad", "Em quase todo mundo. Prefiro acreditar no melhor."],
    ["dewey", "Em quem já provou que fica."],
    ["tara", "Na minha família e nos meus amigos, e só."],
  ]),
  q("amigos", "Como você é como amig{a}?", [
    ["gale", "Difícil, mas sempre volto quando importa."],
    ["mindy", "Sincer{a} até demais."],
    ["randy", "Engraçad{a}, meio sem jeito, totalmente leal."],
    ["sam", "[Protetora|Protetor|Protetore] ao extremo."],
  ]),
  q("festa", "Numa festa, você…", [
    ["sidney", "Fica perto dos amigos e vai embora cedo."],
    ["randy", "Começa uma discussão sobre filmes."],
    ["gale", "Fala com as pessoas certas."],
    ["dewey", "Fica de olho em todo mundo, só por garantia."],
  ]),
  q("filme", "Que tipo de filme você escolhe?", [
    ["sidney", "Um que não seja de terror, por favor."],
    ["randy", "Um clássico que eu já vi dez vezes."],
    ["gale", "Um documentário investigativo."],
    ["dewey", "Uma comédia boba."],
  ]),
  q("presente", "Que presente você daria?", [
    ["sidney", "Algo simples e com significado."],
    ["sam", "Algo que proteja a pessoa."],
    ["gale", "Algo caro e impressionante."],
    ["tara", "Ingresso para um filme de terror."],
  ]),
  q("medo", "Qual é o seu maior medo?", [
    ["tara", "Ser tratad{a} como criança para sempre."],
    ["mindy", "Ser [a primeira|o primeiro|e primeire] a cair, logo eu."],
    ["sam", "Que descubram o que eu escondo."],
    ["chad", "Perder alguém que eu amo."],
  ]),
  q("problema", "Quando tudo dá errado, você…", [
    ["sidney", "Fica firme e enfrenta."],
    ["sam", "Faz o que for preciso, mesmo que assuste."],
    ["gale", "Pensa em como transformar isso numa vantagem."],
    ["tara", "Mostra que é mais forte do que pensam."],
  ]),
];

export const SCREAM: TesteDef = {
  id: "scream",
  titulo: "Pânico",
  pergunta: "Quem você seria em Pânico?",
  descricao: "Sidney, Gale, Dewey, Randy, Tara, Sam, Chad ou Mindy: descubra quem você seria num filme de terror (e se sobreviveria até o final).",
  emoji: "",
  cor: "#b3121b",
  formato: "categorias",
  grupo: "universo",
  usaGenero: true,
  categorias: SCREAM_CATEGORIAS,
  aviso: "Não tem relação com os estúdios nem com os criadores dos filmes Pânico. Os personagens pertencem aos seus donos.",
  montar: (rand) => montarCategorias(SCREAM_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularCategorias(escolhas, SCREAM_CATEGORIAS.map((c) => c.key));
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
