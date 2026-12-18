/**
 * Teste "Qual Vingador você seria?" (universo Marvel). Formato "categorias".
 * São 8 heróis. Formato de perfil (ver perfil.ts): 12 perguntas sobre o jeito de quem responde, sem nada da história,
 * e o resultado é o personagem com o perfil mais parecido.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import type { Categoria, Pergunta, TesteDef } from "./comum";
import { calcularPerfil, montarPerfil, pergunta, type Perfil } from "./perfil";

const FER = "ferro", CAP = "capitao", THO = "thor", VIU = "viuva", HUL = "hulk", GAV = "gaviao", WAN = "wanda", ARA = "aranha";

/** Ilustrações já salvas em public/images/testes/vingadores/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>(["ferro", "capitao", "thor", "viuva", "hulk", "gaviao", "wanda", "aranha"]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/vingadores/${key}.webp` : undefined);
/** Recortes dos personagens em public/images/testes/vingadores/personagens/<key>.webp. */
const PERSONAGENS = new Set<string>(["ferro", "capitao", "thor", "viuva", "hulk", "gaviao", "wanda", "aranha"]);
const personagem = (key: string) => (PERSONAGENS.has(key) ? `/images/testes/vingadores/personagens/${key}.webp` : undefined);
/** Agachados ou de lado ficam pequenos no mesmo espaço: aumentam. */
const ESCALA: Record<string, number> = { ferro: 1.25, viuva: 1.5, gaviao: 1.45, aranha: 1.35 };

export const VINGADORES_CATEGORIAS: Categoria[] = [
  {
    key: FER,
    imagem: imagem(FER),
    personagem: personagem(FER),
    personagemEscala: ESCALA[FER],
    name: "Homem de Ferro",
    sub: "Gênio, inventor e coração escondido na armadura",
    emoji: "",
    color: "#c9302c",
    description: "Você é inteligência, criatividade e muita personalidade. Confiante e engraçad{a}, resolve tudo inventando alguma coisa, mas por trás da pose guarda um coração enorme e uma vontade de proteger todo mundo.",
  },
  {
    key: CAP,
    imagem: imagem(CAP),
    personagem: personagem(CAP),
    personagemEscala: ESCALA[CAP],
    name: "Capitão América",
    sub: "O escudo que nunca abaixa",
    emoji: "",
    color: "#2f5fb5",
    description: "Você é honra, lealdade e firmeza. Faz o certo mesmo quando é difícil, nunca abandona um amigo e é a pessoa em quem todo mundo confia para liderar quando a coisa aperta.",
  },
  {
    key: THO,
    imagem: imagem(THO),
    personagem: personagem(THO),
    personagemEscala: ESCALA[THO],
    name: "Thor",
    sub: "A força do trovão e um coração aberto",
    emoji: "",
    color: "#d4a017",
    description: "Você é força, entusiasmo e bom coração. Intens{a} e divertid{a}, se joga em tudo com o peito aberto, ama uma boa festa e aprendeu que ser dign{a} vale mais do que ser poderos{a}.",
  },
  {
    key: VIU,
    imagem: imagem(VIU),
    personagem: personagem(VIU),
    personagemEscala: ESCALA[VIU],
    name: "Viúva Negra",
    sub: "A estrategista que nunca perde o controle",
    emoji: "",
    color: "#3d3d3d",
    description: "Você é estratégia, discrição e lealdade silenciosa. [Observadora|Observador|Observadore] de primeira, percebe tudo antes de todo mundo, mantém a calma no caos e faria qualquer coisa pela sua família escolhida.",
  },
  {
    key: HUL,
    imagem: imagem(HUL),
    personagem: personagem(HUL),
    personagemEscala: ESCALA[HUL],
    name: "Hulk",
    sub: "A mente brilhante e a força que ninguém segura",
    emoji: "",
    color: "#4f9a3a",
    description: "Você tem dois lados: a cabeça calma e brilhante e uma força enorme quando se irrita. Inteligente e gentil, aprendeu a conviver com a própria intensidade e a usá-la para proteger quem ama.",
  },
  {
    key: GAV,
    imagem: imagem(GAV),
    personagem: personagem(GAV),
    personagemEscala: ESCALA[GAV],
    name: "Gavião Arqueiro",
    sub: "O pé no chão que nunca erra o alvo",
    emoji: "",
    color: "#6a4fa0",
    description: "Você é precisão, humor seco e pé no chão. Sem superpoder nenhum, segura as pontas no meio dos gigantes, ama a família acima de tudo e é a voz sensata quando todo mundo perde a cabeça.",
  },
  {
    key: WAN,
    imagem: imagem(WAN),
    personagem: personagem(WAN),
    personagemEscala: ESCALA[WAN],
    name: "Feiticeira Escarlate",
    sub: "O poder que nasce das emoções",
    emoji: "",
    color: "#b5254f",
    description: "Você sente tudo com uma intensidade enorme, e é daí que vem a sua força. Sensível, misterios{a} e muito poderos{a}, ama sem medida e está sempre aprendendo a lidar com o que sente.",
  },
  {
    key: ARA,
    imagem: imagem(ARA),
    personagem: personagem(ARA),
    personagemEscala: ESCALA[ARA],
    name: "Homem-Aranha",
    sub: "O amigo da vizinhança",
    emoji: "",
    color: "#d63a3a",
    description: "Você é bom humor, coragem e responsabilidade. Equilibra mil coisas ao mesmo tempo, faz piada até no meio do perigo e sabe que, com grandes poderes, vêm grandes responsabilidades.",
  },
];

/** 12 perguntas sobre o jeito de quem responde, 2 por traço, sem nada da história. */
export const VINGADORES_PERGUNTAS: Pergunta[] = [
  pergunta("o1", "ousadia", "Um alarme dispara no prédio e ninguém sabe o motivo. Você…", [
    [-2, "Saio pela escada de emergência, como manda o protocolo."],
    [-1, "Espero alguém descobrir o que é."],
    [1, "Vou ver o que está acontecendo, com cuidado."],
    [2, "Corro na direção do barulho."],
  ]),
  pergunta("o2", "ousadia", "Uma chance única aparece, mas o risco é alto. Você…", [
    [-2, "Deixo passar. Outras virão."],
    [-1, "Penso muito e provavelmente desisto."],
    [1, "Aceito, depois de calcular o risco."],
    [2, "Aceito na hora."],
  ]),
  pergunta("s1", "social", "Uma comemoração depois de um dia vitorioso. Você…", [
    [-2, "Vou para casa descansar, sozinh{a}."],
    [-1, "Fico um pouco e saio de fininho."],
    [1, "Fico até o fim, conversando."],
    [2, "Sou quem puxa o brinde e a música."],
  ]),
  pergunta("s2", "social", "Quantas pessoas sabem de verdade como você está hoje?", [
    [-2, "Ninguém."],
    [-1, "Uma pessoa, talvez."],
    [1, "Alguns amigos próximos."],
    [2, "Todo mundo. Eu conto tudo."],
  ]),
  pergunta("c1", "coracao", "Para decidir algo importante, você confia…", [
    [-2, "Só nos fatos."],
    [-1, "Mais nos fatos, um pouco no instinto."],
    [1, "Mais no que sinto, um pouco nos fatos."],
    [2, "No que o coração mandar."],
  ]),
  pergunta("c2", "coracao", "Uma notícia mexe muito com você. E aí?", [
    [-2, "Disfarço muito bem."],
    [-1, "Deixo passar em silêncio."],
    [1, "Comento com alguém."],
    [2, "Todo mundo vê na hora."],
  ]),
  pergunta("r1", "ordem", "Antes de uma missão importante, você…", [
    [-2, "Vou e vejo na hora."],
    [-1, "Penso por alto no caminho."],
    [1, "Repasso o plano algumas vezes."],
    [2, "Tenho cada passo, cada saída e cada plano B."],
  ]),
  pergunta("r2", "ordem", "Sua relação com horários é…", [
    [-2, "Que horários?"],
    [-1, "Chego mais ou menos na hora."],
    [1, "Chego na hora."],
    [2, "Chego dez minutos antes, sempre."],
  ]),
  pergunta("b1", "bondade", "Alguém que você não conhece precisa de ajuda e você está com pressa. Você…", [
    [-2, "Sigo. Tenho meus compromissos."],
    [-1, "Indico alguém que possa ajudar."],
    [1, "Paro e ajudo rápido."],
    [2, "Paro, ajudo e me atraso sem problema."],
  ]),
  pergunta("b2", "bondade", "Você ganhou o crédito por algo que o grupo fez junto. Você…", [
    [-2, "Aceito. Fui eu que mais apareci."],
    [-1, "Aceito, mas agradeço o grupo depois."],
    [1, "Divido o crédito na hora."],
    [2, "Passo o crédito todo para os outros."],
  ]),
  pergunta("l1", "lideranca", "O grupo discorda sobre o que fazer. Você…", [
    [-2, "Espero decidirem."],
    [-1, "Voto e sigo a maioria."],
    [1, "Proponho um caminho e convenço o grupo."],
    [2, "Decido e assumo a responsabilidade."],
  ]),
  pergunta("l2", "lideranca", "Numa equipe, você prefere…", [
    [-2, "Receber a tarefa pronta."],
    [-1, "Apoiar quem coordena."],
    [1, "Coordenar uma parte."],
    [2, "Coordenar tudo."],
  ]),
];

/** Perfil de cada personagem: [ousadia, social, coração, ordem, bondade, liderança], de -2 a 2 (ver perfil.ts). */
const PERFIS: Record<string, Perfil> = {
  ferro: [2, 1, -1, -1, 0, 2],
  capitao: [1, 0, 0, 2, 2, 2],
  thor: [2, 2, 2, -2, 1, 1],
  viuva: [1, -2, -2, 1, 0, 0],
  hulk: [-2, -1, 1, 0, 1, -1],
  gaviao: [-1, 0, -1, 2, 1, -1],
  wanda: [0, -2, 2, -1, 0, -1],
  aranha: [1, 1, 1, -2, 2, -1],
};

export const VINGADORES: TesteDef = {
  id: "vingadores",
  titulo: "Marvel: Vingadores",
  pergunta: "Qual Vingador você seria?",
  descricao: "Homem de Ferro, Capitão América, Thor, Viúva Negra, Hulk, Gavião Arqueiro, Feiticeira Escarlate ou Homem-Aranha: descubra quem você seria no time.",
  emoji: "",
  cor: "#e23636",
  formato: "categorias",
  grupo: "universo",
  usaGenero: true,
  categorias: VINGADORES_CATEGORIAS,
  aviso: "Não tem relação com a Marvel nem com a Disney. Os personagens pertencem aos seus donos.",
  montar: (rand) => montarPerfil(VINGADORES_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularPerfil(escolhas, PERFIS);
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
