/**
 * Teste "Qual monstro de Monster High você seria?" (universo de Monster High). Formato "categorias".
 * Perguntas originais: 12 perguntas × 6 opções, uma de cada personagem (cada uma aparece 12 vezes).
 * Palavras que mudam com o gênero vêm marcadas como no Meio-Sangue ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const DRA = "draculaura", FRA = "frankie", CLA = "clawdeen", CLE = "cleo", LAG = "lagoona", GHO = "ghoulia";

/** Ilustrações já salvas em public/images/testes/monster/<key>.png. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/monster/${key}.png` : undefined);

/** Uma opção para cada personagem, na ordem: Draculaura, Frankie, Clawdeen, Cleo, Lagoona, Ghoulia. */
const seis = (id: string, text: string, ops: [string, string, string, string, string, string]): Pergunta => ({
  id,
  text,
  options: [DRA, FRA, CLA, CLE, LAG, GHO].map((k, i) => ({ label: ops[i], pesos: { [k]: 1 } })),
});

export const MONSTER_CATEGORIAS: Categoria[] = [
  {
    key: DRA,
    imagem: imagem(DRA),
    name: "Draculaura",
    sub: "A filha do Drácula",
    emoji: "",
    color: "#e85aa8",
    description: "Você é doçura com um toque gótico. Romântic{a}, otimista e muito carinhos{a}, abraça todo mundo, ama tudo que é rosa e defende que ninguém precisa morder para ser forte.",
  },
  {
    key: FRA,
    imagem: imagem(FRA),
    name: "Frankie Stein",
    sub: "A filha do Frankenstein",
    emoji: "",
    color: "#4fbf8a",
    description: "Você é curiosidade e entusiasmo em forma de faísca. Nov{a} em tudo e sem medo de errar, acredita que as diferenças são o que deixam a gente incrível, e luta para que todo mundo se aceite.",
  },
  {
    key: CLA,
    imagem: imagem(CLA),
    name: "Clawdeen Wolf",
    sub: "A filha do Lobisomem",
    emoji: "",
    color: "#8a4fbf",
    description: "Você é confiança, estilo e lealdade de matilha. Ousad{a} e franc{a}, tem um olho ótimo para moda, fala o que pensa e é sempre quem sai primeiro em defesa da turma.",
  },
  {
    key: CLE,
    imagem: imagem(CLE),
    name: "Cleo de Nile",
    sub: "A filha da Múmia",
    emoji: "",
    color: "#d4a017",
    description: "Você nasceu para brilhar. Determinad{a}, elegante e um pouco [mandona|mandão|mandone], gosta de estar no comando, mas por trás da pose de realeza tem um coração que cuida muito de quem ama.",
  },
  {
    key: LAG,
    imagem: imagem(LAG),
    name: "Lagoona Blue",
    sub: "A filha do Monstro do Mar",
    emoji: "",
    color: "#2f9fd6",
    description: "Você é leveza, calma e amor pela natureza. Tranquil{a} e espontâne{a}, adora o mar, os esportes e as causas do planeta, e deixa qualquer ambiente mais relaxado.",
  },
  {
    key: GHO,
    imagem: imagem(GHO),
    name: "Ghoulia Yelps",
    sub: "A filha dos Zumbis",
    emoji: "",
    color: "#5b8fd6",
    description: "Você é a mente mais brilhante da escola. Inteligente, quiet{a} e leal, fala pouco, mas quando fala resolve, e guarda uma paixão secreta por quadrinhos e jogos.",
  },
];

export const MONSTER_PERGUNTAS: Pergunta[] = [
  seis("intervalo", "O que você faz no intervalo das aulas?", [
    "Abraço todo mundo e conto as fofocas boas.",
    "Tento descobrir como tudo funciona na escola.",
    "Dou dicas de moda para as amigas.",
    "Organizo o próximo ensaio da equipe de torcida.",
    "Vou para a piscina.",
    "Leio um quadrinho na biblioteca.",
  ]),
  seis("cor", "Qual dessas combinações é a sua cara?", [
    "Rosa e preto.",
    "Preto, branco e verde-menta.",
    "Roxo e estampa de oncinha.",
    "Dourado e azul-turquesa.",
    "Azul-oceano e verde.",
    "Azul e vermelho, com óculos de gatinho.",
  ]),
  seis("defeito", "Qual é o seu defeito, com toda a sinceridade?", [
    "Sou ingênu{a} demais.",
    "Às vezes perco a linha e solto faísca.",
    "Sou franc{a} até demais.",
    "Gosto de mandar em tudo.",
    "Às vezes sou relaxad{a} demais.",
    "Sou tímid{a} com quem não conheço.",
  ]),
  seis("pet", "Qual bichinho de estimação você teria?", [
    "Um morcego fofinho.",
    "Um cachorro feito de pedaços.",
    "Um gato elegante.",
    "Uma serpente real.",
    "Um peixinho que adora passear.",
    "Uma coruja de estimação.",
  ]),
  seis("problema", "Uma amiga está chateada. Você…", [
    "Dou o abraço mais longo do mundo.",
    "Faço mil perguntas para entender o que houve.",
    "Vou tirar satisfação com quem a magoou.",
    "Planejo um dia de spa para animá-la.",
    "Chamo para dar um mergulho e esfriar a cabeça.",
    "Encontro uma solução prática e mostro no papel.",
  ]),
  seis("festa", "Qual seria a festa perfeita para você?", [
    "Uma festa do pijama cheia de doces.",
    "Uma festa com luzes neon e música eletrônica.",
    "Um desfile de moda no meio da festa.",
    "Um baile de gala com tema de faraó.",
    "Um luau na praia.",
    "Uma maratona de jogos e filmes.",
  ]),
  seis("materia", "Qual seria a sua matéria preferida em Monster High?", [
    "Culinária assustadora.",
    "Biologia monstruosa.",
    "Arte e design.",
    "História dos monstros.",
    "Educação física aquática.",
    "Matemática morta.",
  ]),
  seis("medo", "Qual é o seu maior medo?", [
    "Que alguém fique triste por minha causa.",
    "Não ser aceit{a} do jeito que eu sou.",
    "Ver a minha matilha separada.",
    "Perder o meu lugar de destaque.",
    "Ver os oceanos poluídos.",
    "Ter que falar em público.",
  ]),
  seis("sonho", "Qual é o seu maior sonho?", [
    "Viver um grande amor.",
    "Mostrar ao mundo que ser diferente é incrível.",
    "Ter a minha própria grife.",
    "Ser lembrad{a} para sempre.",
    "Salvar o planeta.",
    "Inventar algo que mude o mundo.",
  ]),
  seis("estilo", "Como você descreveria o seu estilo?", [
    "Fofo e gótico ao mesmo tempo.",
    "Criativo, cheio de costuras e misturas.",
    "Ousado, com muita atitude.",
    "Luxuoso, digno da realeza.",
    "Esportivo e praiano.",
    "Nerd chique.",
  ]),
  seis("superpoder", "Qual seria o seu poder?", [
    "Virar morcego e voar pela noite.",
    "Soltar faíscas de eletricidade.",
    "Ter os sentidos de um lobo.",
    "Controlar os ventos do deserto.",
    "Respirar debaixo d'água.",
    "Pensar mais rápido que um computador.",
  ]),
  seis("amizade", "O que mais importa numa amizade?", [
    "Carinho todo dia.",
    "Aceitação total.",
    "Lealdade de matilha.",
    "Que estejam do meu lado em público e no privado.",
    "Leveza e boas risadas.",
    "Confiança, mesmo sem muitas palavras.",
  ]),
];

export const MONSTER: TesteDef = {
  id: "monster",
  titulo: "Monster High",
  pergunta: "Qual monstro de Monster High você seria?",
  descricao: "Draculaura, Frankie, Clawdeen, Cleo, Lagoona ou Ghoulia: descubra qual monstro da escola mais assustadora combina com você.",
  emoji: "",
  cor: "#d6297a",
  formato: "categorias",
  grupo: "universo",
  usaGenero: true,
  categorias: MONSTER_CATEGORIAS,
  aviso: "Não tem relação com a Mattel. Monster High pertence aos seus donos.",
  montar: (rand) => montarCategorias(MONSTER_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularCategorias(escolhas, MONSTER_CATEGORIAS.map((c) => c.key));
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
