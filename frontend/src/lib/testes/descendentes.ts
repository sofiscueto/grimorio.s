/**
 * Teste "Qual descendente você seria?" (universo de Descendentes). Formato "categorias".
 * São 10 personagens. Formato de perfil (ver perfil.ts): 12 perguntas sobre o jeito de quem responde, sem nada da história,
 * e o resultado é o personagem com o perfil mais parecido.
 * Palavras que mudam com o gênero vêm marcadas como no Meio-Sangue ({a}), ver genderize.
 */

import type { Categoria, Pergunta, TesteDef } from "./comum";
import { calcularPerfil, montarPerfil, pergunta, type Perfil } from "./perfil";

const MAL = "mal", EVI = "evie", JAY = "jay", CAR = "carlos", BEN = "ben", UMA = "uma";
const HAR = "harry", AUD = "audrey", RED = "red", CHL = "chloe";

/** Ilustrações já salvas em public/images/testes/descendentes/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>(["mal", "evie", "jay", "carlos", "ben", "uma", "harry", "audrey", "red", "chloe"]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/descendentes/${key}.webp` : undefined);
/** Recortes dos personagens (PNG sem fundo) em public/images/testes/descendentes/personagens/<key>.webp. */
const PERSONAGENS = new Set<string>(["chloe", "uma", "ben", "evie", "mal", "audrey", "harry", "carlos", "jay", "red"]);
const personagem = (key: string) => (PERSONAGENS.has(key) ? `/images/testes/descendentes/personagens/${key}.webp` : undefined);

export const DESCENDENTES_CATEGORIAS: Categoria[] = [
  {
    key: MAL,
    imagem: imagem(MAL),
    personagem: personagem(MAL),
    name: "Mal",
    sub: "A filha da Malévola",
    emoji: "",
    color: "#8e3fbf",
    description: "Você tem um lado sombrio e um coração enorme, e vive descobrindo como os dois cabem juntos. Ousad{a}, criativ{a} e [protetora|protetor|protetore] dos seus, prefere escrever o próprio destino a seguir o que esperam de você.",
  },
  {
    key: EVI,
    imagem: imagem(EVI),
    personagem: personagem(EVI),
    name: "Evie",
    sub: "A filha da Rainha Má",
    emoji: "",
    color: "#2f6fd6",
    description: "Você tem estilo, inteligência e um talento enorme para fazer os outros brilharem. Por trás do espelho, aprendeu que vale muito mais do que a aparência, e quer que todo mundo descubra isso também.",
  },
  {
    key: JAY,
    imagem: imagem(JAY),
    personagem: personagem(JAY),
    name: "Jay",
    sub: "O filho de Jafar",
    emoji: "",
    color: "#c9302c",
    description: "Você é rápid{a}, espert{a} e atlétic{a}, com uma lábia que ninguém vence. Já foi de pegar o que não era seu; hoje usa a agilidade para jogar em time e defender os amigos.",
  },
  {
    key: CAR,
    imagem: imagem(CAR),
    personagem: personagem(CAR),
    name: "Carlos",
    sub: "O filho da Cruella",
    emoji: "",
    color: "#3d3d3d",
    description: "Você é inteligente, engraçad{a} e um pouco medros{a}, mas sempre aparece quando precisam. Inventa, conserta, entende de tecnologia e tem um coração mole para bichos.",
  },
  {
    key: BEN,
    imagem: imagem(BEN),
    personagem: personagem(BEN),
    name: "Ben",
    sub: "O filho da Bela e da Fera",
    emoji: "",
    color: "#d4a017",
    description: "Você acredita em segundas chances. Gentil, just{a} e otimista, enxerga o melhor nas pessoas e tem coragem de mudar as regras quando elas são injustas.",
  },
  {
    key: UMA,
    imagem: imagem(UMA),
    personagem: personagem(UMA),
    name: "Uma",
    sub: "A filha da Úrsula",
    emoji: "",
    color: "#1fa59a",
    description: "Você é forte, determinad{a} e não aceita ficar em segundo plano. Líder nat{a}, lembra de cada promessa quebrada e luta com tudo pelo que acha justo para os seus.",
  },
  {
    key: HAR,
    imagem: imagem(HAR),
    personagem: personagem(HAR),
    name: "Harry Hook",
    sub: "O filho do Capitão Gancho",
    emoji: "",
    color: "#9b2335",
    description: "Você é intens{a}, teatral e leal até o fim. Adora uma provocação, vive cada momento como se fosse uma batalha no convés e nunca abandona quem escolheu seguir.",
  },
  {
    key: AUD,
    imagem: imagem(AUD),
    personagem: personagem(AUD),
    name: "Audrey",
    sub: "A filha da Bela Adormecida",
    emoji: "",
    color: "#e07aa8",
    description: "Você é elegante, ambicios{a} e sabe o que quer. Cresceu ouvindo que tudo daria certo, e por isso sente demais quando as coisas fogem do plano. No fundo, só quer ser [reconhecida|reconhecido|reconhecide] pelo que é.",
  },
  {
    key: RED,
    imagem: imagem(RED),
    personagem: personagem(RED),
    name: "Red",
    sub: "A filha da Rainha de Copas",
    emoji: "",
    color: "#c8102e",
    description: "Você é rebeldia, coragem e um coração que não aceita injustiça. Desafia quem manda, não tem medo de fazer barulho e quer mudar o mundo, mesmo que precise voltar no tempo para isso.",
  },
  {
    key: CHL,
    imagem: imagem(CHL),
    personagem: personagem(CHL),
    name: "Chloe Charming",
    sub: "A filha da Cinderela",
    emoji: "",
    color: "#5b9bd5",
    description: "Você é otimista, curios{a} e chei{a} de vontade de viver uma grande aventura. Acredita no lado bom das pessoas, gosta de seguir um plano e tem coragem de mudar de ideia quando descobre a verdade.",
  },
];

/** 12 perguntas sobre o jeito de quem responde, 2 por traço, sem nada da história. */
export const DESCENDENTES_PERGUNTAS: Pergunta[] = [
  pergunta("o1", "ousadia", "Você tem a chance de mudar de escola para um lugar onde ninguém te conhece. Você…", [
    [-2, "Fico onde estou."],
    [-1, "Penso muito e talvez vá."],
    [1, "Vou, um pouco nervos{a}."],
    [2, "Vou e já chego fazendo barulho."],
  ]),
  pergunta("o2", "ousadia", "Uma regra injusta na escola. Você…", [
    [-2, "Cumpro."],
    [-1, "Reclamo com os amigos."],
    [1, "Falo com a direção."],
    [2, "Quebro a regra na frente de todo mundo."],
  ]),
  pergunta("s1", "social", "No refeitório, você…", [
    [-2, "Como sozinh{a}."],
    [-1, "Sento com o melhor amigo."],
    [1, "Sento com o grupo."],
    [2, "Passo em todas as mesas."],
  ]),
  pergunta("s2", "social", "Num baile da escola, você…", [
    [-2, "Não vou."],
    [-1, "Vou e fico num canto."],
    [1, "Danço com os amigos."],
    [2, "Sou a atração da pista."],
  ]),
  pergunta("c1", "coracao", "Seus sentimentos são…", [
    [-2, "Assunto só meu."],
    [-1, "Algo que eu mostro pouco."],
    [1, "Fáceis de perceber."],
    [2, "Escancarados."],
  ]),
  pergunta("c2", "coracao", "Para escolher um lado, você vai…", [
    [-2, "Pelo que é vantajoso."],
    [-1, "Pela lógica."],
    [1, "Pelo que sinto."],
    [2, "Por quem eu amo, sempre."],
  ]),
  pergunta("r1", "ordem", "Um evento importante na semana que vem. Você…", [
    [-2, "Lembro no dia."],
    [-1, "Me preparo na véspera."],
    [1, "Me preparo com antecedência."],
    [2, "Já está tudo pronto há semanas."],
  ]),
  pergunta("r2", "ordem", "Sua rotina é…", [
    [-2, "Inexistente."],
    [-1, "Flexível."],
    [1, "Organizada."],
    [2, "Rígida."],
  ]),
  pergunta("b1", "bondade", "Alguém de quem você não gosta está em apuros. Você…", [
    [-2, "Assisto de camarote."],
    [-1, "Não ajudo, mas não atrapalho."],
    [1, "Ajudo, sem muita vontade."],
    [2, "Ajudo de verdade."],
  ]),
  pergunta("b2", "bondade", "Você consegue algo que todo mundo quer. Você…", [
    [-2, "Guardo para mim."],
    [-1, "Divido com o meu grupo."],
    [1, "Divido com quem precisar."],
    [2, "Dou para quem nunca teve."],
  ]),
  pergunta("l1", "lideranca", "No seu grupo, você é…", [
    [-2, "Quem segue."],
    [-1, "O braço direito."],
    [1, "Quem divide o comando."],
    [2, "Quem manda."],
  ]),
  pergunta("l2", "lideranca", "Alguém precisa falar em nome do grupo. Você…", [
    [-2, "Me escondo."],
    [-1, "Ajudo a preparar o discurso."],
    [1, "Falo, se me pedirem."],
    [2, "Já estou no microfone."],
  ]),
];

/** Perfil de cada personagem: [ousadia, social, coração, ordem, bondade, liderança], de -2 a 2 (ver perfil.ts). */
const PERFIS: Record<string, Perfil> = {
  mal: [1, -1, 1, -1, 1, 1],
  evie: [0, 2, 1, 1, 1, -1],
  jay: [2, 1, -1, -1, 0, 0],
  carlos: [-2, -1, -1, 1, 1, -2],
  ben: [0, 1, 1, 1, 2, 2],
  uma: [2, 0, -1, 0, -2, 2],
  harry: [2, 2, 1, -2, -1, -1],
  audrey: [0, 1, 1, 2, -1, 1],
  red: [2, -1, 0, -1, 0, 1],
  chloe: [2, 2, 1, -1, 1, 0],
};

export const DESCENDENTES: TesteDef = {
  id: "descendentes",
  titulo: "Descendentes",
  pergunta: "Qual descendente você seria?",
  descricao: "Mal, Evie, Jay, Carlos, Ben, Uma, Harry Hook, Audrey, Red ou Chloe Charming: descubra com quem você mais se parece entre os filhos dos heróis e dos vilões.",
  emoji: "",
  cor: "#8e3fbf",
  formato: "categorias",
  grupo: "universo",
  usaGenero: true,
  categorias: DESCENDENTES_CATEGORIAS,
  aviso: "Não tem relação com a Disney. Descendentes pertence aos seus donos.",
  montar: (rand) => montarPerfil(DESCENDENTES_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularPerfil(escolhas, PERFIS);
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
