/**
 * Teste "Qual pônei você seria?" (universo de My Little Pony: A Amizade é Mágica). Formato "categorias".
 * São 6 pôneis. Formato de perfil (ver perfil.ts): 12 perguntas sobre o jeito de quem responde, sem nada da história,
 * e o resultado é o personagem com o perfil mais parecido.
 * Palavras que mudam com o gênero vêm marcadas como no Meio-Sangue ({a}), ver genderize.
 */

import type { Categoria, Pergunta, TesteDef } from "./comum";
import { calcularPerfil, montarPerfil, pergunta, type Perfil } from "./perfil";

const TWI = "twilight", RAI = "rainbow", PIN = "pinkie", RAR = "rarity", APP = "applejack", FLU = "fluttershy";

/** Ilustrações já salvas em public/images/testes/poneis/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([
  "applejack", "fluttershy", "pinkie", "rainbow", "rarity", "twilight",
]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/poneis/${key}.webp` : undefined);
/** Recortes dos personagens (sem fundo) em public/images/testes/poneis/personagens/<key>.webp. */
const PERSONAGENS = new Set<string>(["applejack", "fluttershy", "pinkie", "rainbow", "rarity", "twilight"]);
const personagem = (key: string) => (PERSONAGENS.has(key) ? `/images/testes/poneis/personagens/${key}.webp` : undefined);

export const PONEIS_CATEGORIAS: Categoria[] = [
  {
    key: TWI,
    imagem: imagem(TWI),
    personagem: personagem(TWI),
    name: "Twilight Sparkle",
    sub: "O Elemento da Magia",
    emoji: "",
    color: "#8e5bd6",
    description: "Você ama aprender, organizar e entender como tudo funciona. Estudios{a} e responsável, descobriu que a maior magia de todas é a amizade, e é quem une o grupo.",
  },
  {
    key: RAI,
    imagem: imagem(RAI),
    personagem: personagem(RAI),
    name: "Rainbow Dash",
    sub: "O Elemento da Lealdade",
    emoji: "",
    color: "#3fa9f5",
    description: "Você é velocidade, coragem e um pouquinho de exibição. Competitiv{a} e destemid{a}, nunca abandona um amigo, mesmo quando isso custa o seu sonho.",
  },
  {
    key: PIN,
    imagem: imagem(PIN),
    personagem: personagem(PIN),
    name: "Pinkie Pie",
    sub: "O Elemento do Riso",
    emoji: "",
    color: "#f06aa8",
    description: "Você transforma qualquer dia numa festa. Animad{a}, criativ{a} e cheia de energia, lembra do aniversário de todo mundo e faz de tudo para ver os amigos sorrindo.",
  },
  {
    key: RAR,
    imagem: imagem(RAR),
    personagem: personagem(RAR),
    name: "Rarity",
    sub: "O Elemento da Generosidade",
    emoji: "",
    color: "#5c6bc0",
    description: "Você tem bom gosto, elegância e um coração generoso. Caprichos{a} em tudo, cria coisas lindas e não pensa duas vezes antes de dar o melhor que tem para quem ama.",
  },
  {
    key: APP,
    imagem: imagem(APP),
    personagem: personagem(APP),
    name: "Applejack",
    sub: "O Elemento da Honestidade",
    emoji: "",
    color: "#e8912d",
    description: "Você é trabalho duro, família e verdade dita na cara. Prátic{a} e confiável, segura as pontas quando a coisa aperta e não sabe mentir nem para se livrar de uma encrenca.",
  },
  {
    key: FLU,
    imagem: imagem(FLU),
    personagem: personagem(FLU),
    name: "Fluttershy",
    sub: "O Elemento da Bondade",
    emoji: "",
    color: "#e9c74a",
    description: "Você é gentileza em forma de gente. Tímid{a} e delicad{a}, cuida dos bichos e das pessoas com um carinho enorme, e quando precisa defender alguém, descobre uma coragem que ninguém esperava.",
  },
];

/** 12 perguntas sobre o jeito de quem responde, 2 por traço, sem nada da história. */
export const PONEIS_PERGUNTAS: Pergunta[] = [
  pergunta("o1", "ousadia", "Um desafio que ninguém conseguiu ainda. Você…", [
    [-2, "Nem tento."],
    [-1, "Penso muito antes."],
    [1, "Tento, com preparo."],
    [2, "Tento agora mesmo."],
  ]),
  pergunta("o2", "ousadia", "Um bosque escuro no caminho de casa. Você…", [
    [-2, "Dou a volta, mesmo levando o dobro do tempo."],
    [-1, "Passo, mas só com alguém."],
    [1, "Passo, de lanterna."],
    [2, "Passo cantando."],
  ]),
  pergunta("s1", "social", "Seu jeito de recarregar a energia é…", [
    [-2, "Sozinh{a}, em silêncio."],
    [-1, "Com uma pessoa querida."],
    [1, "Com os amigos."],
    [2, "Numa festa."],
  ]),
  pergunta("s2", "social", "Chega alguém novo na cidade. Você…", [
    [-2, "Me escondo."],
    [-1, "Cumprimento de longe."],
    [1, "Vou dar as boas-vindas."],
    [2, "Faço uma festa de boas-vindas."],
  ]),
  pergunta("c1", "coracao", "Uma pessoa querida está chorando. Você…", [
    [-2, "Ofereço uma solução prática."],
    [-1, "Pergunto o que aconteceu."],
    [1, "Abraço."],
    [2, "Choro junto."],
  ]),
  pergunta("c2", "coracao", "Na hora de decidir, você vai…", [
    [-2, "Pelos fatos."],
    [-1, "Mais pelos fatos."],
    [1, "Mais pelo coração."],
    [2, "Pelo coração."],
  ]),
  pergunta("r1", "ordem", "Uma festa para organizar em uma semana. Você…", [
    [-2, "Resolvo tudo no dia."],
    [-1, "Começo dois dias antes."],
    [1, "Faço uma lista e vou cumprindo."],
    [2, "Tenho cronograma, lista e plano B."],
  ]),
  pergunta("r2", "ordem", "Visita surpresa! Como está o seu quarto?", [
    [-2, "Um caos."],
    [-1, "Meio bagunçado."],
    [1, "Arrumado."],
    [2, "Impecável."],
  ]),
  pergunta("b1", "bondade", "Você tem algo que alguém precisa mais que você. Você…", [
    [-2, "Fico com ele."],
    [-1, "Empresto."],
    [1, "Dou."],
    [2, "Dou e ainda pergunto se precisa de mais alguma coisa."],
  ]),
  pergunta("b2", "bondade", "Um vizinho pede ajuda num dia em que você estava descansando. Você…", [
    [-2, "Digo que não posso."],
    [-1, "Ajudo, reclamando um pouco."],
    [1, "Ajudo."],
    [2, "Ajudo e fico até o fim."],
  ]),
  pergunta("l1", "lideranca", "No grupo de amigos, você…", [
    [-2, "Vou aonde forem."],
    [-1, "Dou ideias."],
    [1, "Organizo os encontros."],
    [2, "Lidero."],
  ]),
  pergunta("l2", "lideranca", "Quando alguém precisa falar com a pessoa responsável, você…", [
    [-2, "Torço para não ser eu."],
    [-1, "Vou junto com alguém."],
    [1, "Vou, se ninguém quiser."],
    [2, "Sou a pessoa responsável."],
  ]),
];

/** Perfil de cada personagem: [ousadia, social, coração, ordem, bondade, liderança], de -2 a 2 (ver perfil.ts). */
const PERFIS: Record<string, Perfil> = {
  twilight: [-1, -2, -1, 2, 1, 1],
  rainbow: [2, 1, -1, -2, 0, 2],
  pinkie: [1, 2, 2, -2, 1, 0],
  rarity: [0, 1, 2, 2, 2, -1],
  applejack: [1, 0, -2, 2, 1, 1],
  fluttershy: [-2, -2, 1, 0, 2, -2],
};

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
  montar: (rand) => montarPerfil(PONEIS_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularPerfil(escolhas, PERFIS);
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
