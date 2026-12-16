/**
 * Teste "Qual monstro de Monster High você seria?" (universo de Monster High). Formato "categorias".
 * São 6 personagens. Formato de perfil (ver perfil.ts): 12 perguntas sobre o jeito de quem responde, sem nada da história,
 * e o resultado é o personagem com o perfil mais parecido.
 * Palavras que mudam com o gênero vêm marcadas como no Meio-Sangue ({a}), ver genderize.
 */

import type { Categoria, Pergunta, TesteDef } from "./comum";
import { calcularPerfil, montarPerfil, pergunta, type Perfil } from "./perfil";

const DRA = "draculaura", FRA = "frankie", CLA = "clawdeen", CLE = "cleo", LAG = "lagoona", GHO = "ghoulia";

/** Ilustrações já salvas em public/images/testes/monster/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([
  "clawdeen", "cleo", "draculaura", "frankie", "ghoulia", "lagoona",
]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/monster/${key}.webp` : undefined);
/** Recortes dos personagens (sem fundo) em public/images/testes/monster/personagens/<key>.webp. */
const PERSONAGENS = new Set<string>(["clawdeen", "cleo", "draculaura", "frankie", "ghoulia", "lagoona"]);
const personagem = (key: string) => (PERSONAGENS.has(key) ? `/images/testes/monster/personagens/${key}.webp` : undefined);

export const MONSTER_CATEGORIAS: Categoria[] = [
  {
    key: DRA,
    imagem: imagem(DRA),
    personagem: personagem(DRA),
    name: "Draculaura",
    sub: "A filha do Drácula",
    emoji: "",
    color: "#e85aa8",
    description: "Você é doçura com um toque gótico. Romântic{a}, otimista e muito carinhos{a}, abraça todo mundo, ama tudo que é rosa e defende que ninguém precisa morder para ser forte.",
  },
  {
    key: FRA,
    imagem: imagem(FRA),
    personagem: personagem(FRA),
    name: "Frankie Stein",
    sub: "A filha do Frankenstein",
    emoji: "",
    color: "#4fbf8a",
    description: "Você é curiosidade e entusiasmo em forma de faísca. Nov{a} em tudo e sem medo de errar, acredita que as diferenças são o que deixam a gente incrível, e luta para que todo mundo se aceite.",
  },
  {
    key: CLA,
    imagem: imagem(CLA),
    personagem: personagem(CLA),
    name: "Clawdeen Wolf",
    sub: "A filha do Lobisomem",
    emoji: "",
    color: "#8a4fbf",
    description: "Você é confiança, estilo e lealdade de matilha. Ousad{a} e franc{a}, tem um olho ótimo para moda, fala o que pensa e é sempre quem sai primeiro em defesa dos amigos.",
  },
  {
    key: CLE,
    imagem: imagem(CLE),
    personagem: personagem(CLE),
    name: "Cleo de Nile",
    sub: "A filha da Múmia",
    emoji: "",
    color: "#d4a017",
    description: "Você nasceu para brilhar. Determinad{a}, elegante e um pouco [mandona|mandão|mandone], gosta de estar no comando, mas por trás da pose de realeza tem um coração que cuida muito de quem ama.",
  },
  {
    key: LAG,
    imagem: imagem(LAG),
    personagem: personagem(LAG),
    name: "Lagoona Blue",
    sub: "A filha do Monstro do Mar",
    emoji: "",
    color: "#2f9fd6",
    description: "Você é leveza, calma e amor pela natureza. Tranquil{a} e espontâne{a}, adora o mar, os esportes e as causas do planeta, e deixa qualquer ambiente mais relaxado.",
  },
  {
    key: GHO,
    imagem: imagem(GHO),
    personagem: personagem(GHO),
    name: "Ghoulia Yelps",
    sub: "A filha dos Zumbis",
    emoji: "",
    color: "#5b8fd6",
    description: "Você é a mente mais brilhante da escola. Inteligente, quiet{a} e leal, fala pouco, mas quando fala resolve, e guarda uma paixão secreta por quadrinhos e jogos.",
  },
];

/** 12 perguntas sobre o jeito de quem responde, 2 por traço, sem nada da história. */
export const MONSTER_PERGUNTAS: Pergunta[] = [
  pergunta("o1", "ousadia", "Primeira semana numa escola nova. Você…", [
    [-2, "Fico quiet{a} até entender como tudo funciona."],
    [-1, "Me arrisco aos poucos."],
    [1, "Experimento tudo que der."],
    [2, "Já entrei em três clubes e num time."],
  ]),
  pergunta("o2", "ousadia", "Um visual totalmente diferente do seu. Você…", [
    [-2, "Nunca."],
    [-1, "Só um detalhe."],
    [1, "Experimento num fim de semana."],
    [2, "Uso no primeiro dia de aula."],
  ]),
  pergunta("s1", "social", "No intervalo, você…", [
    [-2, "Fico sozinh{a}, lendo."],
    [-1, "Fico com a minha melhor amizade."],
    [1, "Fico com o grupo."],
    [2, "Passo por todas as mesas."],
  ]),
  pergunta("s2", "social", "Sua festa do pijama ideal tem…", [
    [-2, "Só eu."],
    [-1, "Uma pessoa."],
    [1, "Umas cinco pessoas."],
    [2, "A escola inteira."],
  ]),
  pergunta("c1", "coracao", "Uma crush não responde sua mensagem. Você…", [
    [-2, "Nem reparo."],
    [-1, "Penso que está ocupad{a}."],
    [1, "Fico ansios{a}."],
    [2, "Monto um drama inteiro na cabeça."],
  ]),
  pergunta("c2", "coracao", "Para escolher uma roupa, você pensa…", [
    [-2, "No que é prático."],
    [-1, "No que combina com o dia."],
    [1, "No que tem a ver com o meu humor."],
    [2, "No que vai me fazer sentir incrível."],
  ]),
  pergunta("r1", "ordem", "Seu armário é…", [
    [-2, "Um caos."],
    [-1, "Meio bagunçado."],
    [1, "Arrumado."],
    [2, "Organizado por cor e ocasião."],
  ]),
  pergunta("r2", "ordem", "Trabalho para entregar sexta. Você…", [
    [-2, "Faço na sexta de manhã."],
    [-1, "Faço quinta à noite."],
    [1, "Faço durante a semana."],
    [2, "Entreguei na segunda."],
  ]),
  pergunta("b1", "bondade", "Alguém novo está sendo excluíd{a}. Você…", [
    [-2, "Não me meto."],
    [-1, "Dou um sorriso."],
    [1, "Chamo para sentar comigo."],
    [2, "Apresento para todo mundo e defendo."],
  ]),
  pergunta("b2", "bondade", "Você ganhou um ingresso a mais para um show. Você…", [
    [-2, "Vendo."],
    [-1, "Dou para quem me fizer um favor."],
    [1, "Dou para um amigo."],
    [2, "Dou para quem nunca foi a um show."],
  ]),
  pergunta("l1", "lideranca", "No grupo de amigos, quem decide o programa?", [
    [-2, "Os outros."],
    [-1, "Dou sugestões."],
    [1, "Eu, perguntando o que acham."],
    [2, "Eu."],
  ]),
  pergunta("l2", "lideranca", "Ser [a capitã|o capitão|e capitane] de um time é…", [
    [-2, "Pressão demais."],
    [-1, "Algo que aceito se ninguém quiser."],
    [1, "Legal."],
    [2, "O meu lugar."],
  ]),
];

/** Perfil de cada personagem: [ousadia, social, coração, ordem, bondade, liderança], de -2 a 2 (ver perfil.ts). */
const PERFIS: Record<string, Perfil> = {
  draculaura: [0, 2, 2, -1, 2, 0],
  frankie: [2, 1, 1, -1, 1, -1],
  clawdeen: [2, 1, 1, 0, 2, 1],
  cleo: [1, 1, -1, 2, -1, 2],
  lagoona: [-1, 0, 1, -2, 1, -2],
  ghoulia: [-1, -2, -2, 1, 0, -1],
};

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
  montar: (rand) => montarPerfil(MONSTER_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularPerfil(escolhas, PERFIS);
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
