/**
 * Teste "Qual pônei você seria?" (universo de My Little Pony: A Amizade é Mágica). Formato "categorias".
 * Perguntas originais: 12 perguntas × 6 opções, uma de cada pônei (cada uma aparece 12 vezes).
 * Palavras que mudam com o gênero vêm marcadas como no Meio-Sangue ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const TWI = "twilight", RAI = "rainbow", PIN = "pinkie", RAR = "rarity", APP = "applejack", FLU = "fluttershy";

/** Ilustrações já salvas em public/images/testes/poneis/<key>.png. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/poneis/${key}.png` : undefined);

/** Uma opção para cada pônei, na ordem: Twilight, Rainbow, Pinkie, Rarity, Applejack, Fluttershy. */
const seis = (id: string, text: string, ops: [string, string, string, string, string, string]): Pergunta => ({
  id,
  text,
  options: [TWI, RAI, PIN, RAR, APP, FLU].map((k, i) => ({ label: ops[i], pesos: { [k]: 1 } })),
});

export const PONEIS_CATEGORIAS: Categoria[] = [
  {
    key: TWI,
    imagem: imagem(TWI),
    name: "Twilight Sparkle",
    sub: "O Elemento da Magia",
    emoji: "",
    color: "#8e5bd6",
    description: "Você ama aprender, organizar e entender como tudo funciona. Estudios{a} e responsável, descobriu que a maior magia de todas é a amizade, e é quem une a turma.",
  },
  {
    key: RAI,
    imagem: imagem(RAI),
    name: "Rainbow Dash",
    sub: "O Elemento da Lealdade",
    emoji: "",
    color: "#3fa9f5",
    description: "Você é velocidade, coragem e um pouquinho de exibição. Competitiv{a} e destemid{a}, nunca abandona um amigo, mesmo quando isso custa o seu sonho.",
  },
  {
    key: PIN,
    imagem: imagem(PIN),
    name: "Pinkie Pie",
    sub: "O Elemento do Riso",
    emoji: "",
    color: "#f06aa8",
    description: "Você transforma qualquer dia numa festa. Animad{a}, criativ{a} e cheia de energia, lembra do aniversário de todo mundo e faz de tudo para ver os amigos sorrindo.",
  },
  {
    key: RAR,
    imagem: imagem(RAR),
    name: "Rarity",
    sub: "O Elemento da Generosidade",
    emoji: "",
    color: "#5c6bc0",
    description: "Você tem bom gosto, elegância e um coração generoso. Caprichos{a} em tudo, cria coisas lindas e não pensa duas vezes antes de dar o melhor que tem para quem ama.",
  },
  {
    key: APP,
    imagem: imagem(APP),
    name: "Applejack",
    sub: "O Elemento da Honestidade",
    emoji: "",
    color: "#e8912d",
    description: "Você é trabalho duro, família e verdade dita na cara. Prátic{a} e confiável, segura as pontas quando a coisa aperta e não sabe mentir nem para se livrar de uma encrenca.",
  },
  {
    key: FLU,
    imagem: imagem(FLU),
    name: "Fluttershy",
    sub: "O Elemento da Bondade",
    emoji: "",
    color: "#e9c74a",
    description: "Você é gentileza em forma de gente. Tímid{a} e delicad{a}, cuida dos bichos e das pessoas com um carinho enorme, e quando precisa defender alguém, descobre uma coragem que ninguém esperava.",
  },
];

export const PONEIS_PERGUNTAS: Pergunta[] = [
  seis("tarde", "Como seria a sua tarde perfeita em Ponyville?", [
    "Na biblioteca, lendo e organizando minhas anotações.",
    "Voando o mais rápido possível e treinando manobras.",
    "Preparando uma festa surpresa para alguém.",
    "No meu ateliê, criando um vestido novo.",
    "Trabalhando na fazenda e depois tomando cidra com a família.",
    "Cuidando dos bichinhos no meu chalé, em silêncio.",
  ]),
  seis("problema", "Um problema mágico ameaça a cidade. Você…", [
    "Pesquiso em todos os livros até achar a solução.",
    "Vou direto para cima do problema, sem medo.",
    "Faço todo mundo rir para ninguém entrar em pânico.",
    "Penso em como fazer isso com estilo e organização.",
    "Arregaço as mangas e trabalho até resolver.",
    "Fico com medo, mas vou se meus amigos precisarem de mim.",
  ]),
  seis("defeito", "Qual é o seu defeito, com toda a sinceridade?", [
    "Fico ansios{a} quando as coisas saem do plano.",
    "Me exibo um pouquinho demais.",
    "Às vezes exagero e não sei a hora de parar.",
    "Sou dramátic{a}.",
    "Sou teimos{a} e não gosto de pedir ajuda.",
    "Tenho dificuldade de dizer não.",
  ]),
  seis("presente", "Qual presente você daria para um amigo?", [
    "Um livro que tem tudo a ver com ele.",
    "Um ingresso para um show aéreo.",
    "Uma festa inteira só para ele.",
    "Algo feito por mim, sob medida.",
    "Uma torta de maçã caseira.",
    "Um bichinho de pelúcia e um cartão escrito à mão.",
  ]),
  seis("medo", "Qual é o seu maior medo?", [
    "Falhar numa prova importante.",
    "Ser vist{a} como lent{a} ou frac{a}.",
    "Que meus amigos não queiram mais brincar comigo.",
    "Que algo que eu criei seja um fracasso.",
    "Não conseguir sustentar a minha família.",
    "Ter que falar em público.",
  ]),
  seis("festa", "Numa festa, você é quem…", [
    "Ficou responsável pela lista de tarefas.",
    "Desafia todo mundo para uma competição.",
    "Organizou tudo, encheu os balões e está pulando no meio da pista.",
    "Está com a roupa mais bonita da festa.",
    "Trouxe a comida e está ajudando na cozinha.",
    "Fica num cantinho, feliz de estar com os amigos.",
  ]),
  seis("talento", "Qual seria a sua marca especial?", [
    "Uma estrela mágica.",
    "Uma nuvem com um raio colorido.",
    "Balões de festa.",
    "Três diamantes.",
    "Três maçãs.",
    "Três borboletas.",
  ]),
  seis("amizade", "O que mais importa numa amizade?", [
    "Aprender junto e crescer um com o outro.",
    "Lealdade: estar lá, aconteça o que acontecer.",
    "Rir junto todos os dias.",
    "Generosidade: dividir o que se tem.",
    "Honestidade, mesmo quando é difícil.",
    "Gentileza e paciência.",
  ]),
  seis("dia-chuvoso", "Num dia de chuva, você…", [
    "Aproveita para estudar um feitiço novo.",
    "Fica entediad{a} porque não dá para voar.",
    "Inventa uma brincadeira dentro de casa.",
    "Costura e assiste a um filme romântico.",
    "Conserta o telhado do celeiro.",
    "Coloca uma coberta nos bichinhos e faz chá.",
  ]),
  seis("briga", "Dois amigos brigaram. O que você faz?", [
    "Escrevo uma carta sobre o que aprendemos com isso.",
    "Proponho uma corrida para resolver de uma vez.",
    "Faço os dois rirem até esquecerem a briga.",
    "Mostro aos dois que a generosidade vale mais do que ter razão.",
    "Digo a verdade para os dois, sem rodeios.",
    "Escuto cada um com calma e ajudo a fazerem as pazes.",
  ]),
  seis("lugar", "Onde você moraria?", [
    "Num castelo de cristal com uma biblioteca enorme.",
    "Numa casa nas nuvens.",
    "Em cima de uma confeitaria.",
    "Numa boutique elegante.",
    "Numa fazenda cheia de macieiras.",
    "Num chalé perto da floresta, cheio de bichos.",
  ]),
  seis("sonho", "Qual é o seu maior sonho?", [
    "Ser uma pessoa sábia e ensinar os outros.",
    "Ser [a mais rápida|o mais rápido|e mais rápide] do céu e entrar para a elite.",
    "Fazer o mundo inteiro sorrir.",
    "Ver minhas criações nas maiores vitrines.",
    "Ver minha família e minha fazenda prosperando.",
    "Viver em paz, cercad{a} de quem eu amo.",
  ]),
];

export const PONEIS: TesteDef = {
  id: "poneis",
  titulo: "My Little Pony",
  pergunta: "Qual pônei você seria?",
  descricao: "Twilight, Rainbow Dash, Pinkie Pie, Rarity, Applejack ou Fluttershy: descubra qual Elemento da Harmonia combina com você.",
  emoji: "",
  cor: "#c26fe0",
  formato: "categorias",
  grupo: "universo",
  usaGenero: true,
  categorias: PONEIS_CATEGORIAS,
  aviso: "Não tem relação com a Hasbro. My Little Pony pertence aos seus donos.",
  montar: (rand) => montarCategorias(PONEIS_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularCategorias(escolhas, PONEIS_CATEGORIAS.map((c) => c.key));
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
