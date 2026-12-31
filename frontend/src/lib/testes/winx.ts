/**
 * Teste "Qual fada Winx você seria?" (universo do Clube das Winx). Formato "categorias".
 * São 6 fadas. Formato de perfil (ver perfil.ts): 12 perguntas sobre o jeito de quem responde, sem nada da história,
 * e o resultado é o personagem com o perfil mais parecido.
 */

import type { Categoria, Pergunta, TesteDef } from "./comum";
import { calcularPerfil, montarPerfil, pergunta, type Perfil } from "./perfil";

const BLO = "bloom", STE = "stella", FLO = "flora", MUS = "musa", TEC = "tecna", AIS = "aisha";

/** Ilustrações já salvas em public/images/testes/winx/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([
  "aisha", "bloom", "flora", "musa", "stella", "tecna",
]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/winx/${key}.webp` : undefined);
/** Recortes dos personagens (sem fundo) em public/images/testes/winx/personagens/<key>.webp. */
const PERSONAGENS = new Set<string>(["aisha", "bloom", "flora", "musa", "stella", "tecna"]);
const personagem = (key: string) => (PERSONAGENS.has(key) ? `/images/testes/winx/personagens/${key}.webp` : undefined);

export const WINX_CATEGORIAS: Categoria[] = [
  {
    key: BLO,
    imagem: imagem(BLO),
    personagem: personagem(BLO),
    name: "Bloom",
    sub: "A Chama do Dragão",
    emoji: "",
    color: "#e8553d",
    description: "Você tem um fogo por dentro que não apaga. Corajos{a}, de coração enorme e um pouco impulsiv{a}, é quem puxa o grupo para a frente quando alguém precisa de ajuda.",
  },
  {
    key: STE,
    imagem: imagem(STE),
    personagem: personagem(STE),
    name: "Stella",
    sub: "A fada do Sol e da Lua",
    emoji: "",
    color: "#e6b422",
    description: "Você brilha onde chega. Alegre, vaidos{a} no melhor sentido e muito leal, transforma qualquer dia comum num evento e defende os amigos com unhas (bem feitas) e dentes.",
  },
  {
    key: FLO,
    imagem: imagem(FLO),
    personagem: personagem(FLO),
    name: "Flora",
    sub: "A fada da Natureza",
    emoji: "",
    color: "#5fa84a",
    description: "Você é gentileza que acalma. Sensível, paciente e cuidados{a}, entende plantas, bichos e pessoas, e é quem todo mundo procura quando precisa de colo.",
  },
  {
    key: MUS,
    imagem: imagem(MUS),
    personagem: personagem(MUS),
    // deitada, com as pernas esticadas: no mesmo espaço fica menor que as outras
    personagemEscala: 1.3,
    name: "Musa",
    sub: "A fada da Música",
    emoji: "",
    color: "#c0396b",
    description: "Você sente tudo em forma de música. Intens{a}, sincer{a} e de humor afiado, guarda muita emoção por dentro e se expressa melhor pela arte do que pelas palavras.",
  },
  {
    key: TEC,
    imagem: imagem(TEC),
    personagem: personagem(TEC),
    name: "Tecna",
    sub: "A fada da Tecnologia",
    emoji: "",
    color: "#7d5cc9",
    description: "Você resolve com lógica. Inteligente, organizad{a} e prátic{a}, tem sempre um plano, um dado e uma solução, mesmo quando as emoções confundem todo mundo.",
  },
  {
    key: AIS,
    imagem: imagem(AIS),
    personagem: personagem(AIS),
    name: "Aisha",
    sub: "A fada das Ondas",
    emoji: "",
    color: "#2a9d8f",
    description: "Você é energia, ritmo e independência. Esportiv{a} e determinad{a}, não gosta de regras sem sentido e se adapta a qualquer situação como a água que controla.",
  },
];

/** 12 perguntas sobre o jeito de quem responde, 2 por traço, sem nada da história. */
export const WINX_PERGUNTAS: Pergunta[] = [
  pergunta("o1", "ousadia", "Você descobre que tem um poder novo. Você…", [
    [-2, "Fico com medo e não uso."],
    [-1, "Testo escondid{a}."],
    [1, "Treino até dominar."],
    [2, "Uso na primeira oportunidade."],
  ]),
  pergunta("o2", "ousadia", "Uma viagem para um lugar que você não conhece. Você…", [
    [-2, "Prefiro ficar."],
    [-1, "Vou, se for com amigos."],
    [1, "Vou e exploro."],
    [2, "Vou sozinh{a}, se precisar."],
  ]),
  pergunta("s1", "social", "Uma tarde de folga. Você…", [
    [-2, "Fico no quarto, com fone."],
    [-1, "Com a minha melhor amizade."],
    [1, "Com o grupo."],
    [2, "No shopping, encontrando todo mundo."],
  ]),
  pergunta("s2", "social", "Numa festa, você…", [
    [-2, "Não vou."],
    [-1, "Fico perto de quem conheço."],
    [1, "Converso com todo mundo."],
    [2, "Sou a última pessoa a ir embora."],
  ]),
  pergunta("c1", "coracao", "Diante de um problema, você usa…", [
    [-2, "A lógica."],
    [-1, "Mais a lógica."],
    [1, "Mais a intuição."],
    [2, "A intuição."],
  ]),
  pergunta("c2", "coracao", "Quando algo te emociona, você…", [
    [-2, "Disfarço."],
    [-1, "Guardo para mim."],
    [1, "Conto para alguém."],
    [2, "Todo mundo percebe na hora."],
  ]),
  pergunta("r1", "ordem", "Prova importante na semana que vem. Você…", [
    [-2, "Estudo no dia."],
    [-1, "Estudo na véspera."],
    [1, "Estudo durante a semana."],
    [2, "Estudo com cronograma desde o mês passado."],
  ]),
  pergunta("r2", "ordem", "Seu quarto é…", [
    [-2, "Uma bagunça."],
    [-1, "Meio bagunçado."],
    [1, "Arrumado."],
    [2, "Cada coisa no seu lugar."],
  ]),
  pergunta("b1", "bondade", "Uma colega está com dificuldade numa matéria que você domina. Você…", [
    [-2, "Não é comigo."],
    [-1, "Ajudo, se pedir."],
    [1, "Ofereço ajuda."],
    [2, "Monto um grupo de estudo para ela."],
  ]),
  pergunta("b2", "bondade", "O grupo ganhou um prêmio graças a você. Você…", [
    [-2, "Faço questão de que todo mundo saiba."],
    [-1, "Gosto que reconheçam."],
    [1, "Divido o mérito."],
    [2, "Digo que foi o grupo todo."],
  ]),
  pergunta("l1", "lideranca", "Na hora do perigo, você…", [
    [-2, "Sigo as outras."],
    [-1, "Apoio quem lidera."],
    [1, "Dou a ideia do plano."],
    [2, "Vou na frente."],
  ]),
  pergunta("l2", "lideranca", "Num trabalho em grupo, você…", [
    [-2, "Faço o que me pedem."],
    [-1, "Ajudo quem organiza."],
    [1, "Divido as tarefas com alguém."],
    [2, "Organizo tudo."],
  ]),
];

/** Perfil de cada personagem: [ousadia, social, coração, ordem, bondade, liderança], de -2 a 2 (ver perfil.ts). */
const PERFIS: Record<string, Perfil> = {
  bloom: [2, 0, 2, -1, 1, 2],
  stella: [1, 2, 1, -2, 0, 0],
  flora: [-1, 0, 2, 0, 2, -1],
  musa: [0, -2, 1, -1, -1, 0],
  tecna: [-1, -1, -2, 2, 0, 0],
  aisha: [2, 1, 0, 0, 1, 1],
};

export const WINX: TesteDef = {
  id: "winx",
  titulo: "Winx",
  pergunta: "Qual fada Winx você seria?",
  descricao: "Bloom, Stella, Flora, Musa, Tecna ou Aisha: descubra qual fada de Alfea tem mais a ver com você.",
  emoji: "",
  cor: "#e85aa8",
  formato: "categorias",
  grupo: "universo",
  usaGenero: true,
  categorias: WINX_CATEGORIAS,
  aviso: "Não tem relação com a Rainbow nem com a Nickelodeon. O Clube das Winx pertence aos seus donos.",
  montar: (rand) => montarPerfil(WINX_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularPerfil(escolhas, PERFIS);
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
