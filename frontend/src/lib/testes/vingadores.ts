/**
 * Teste "Qual Vingador você seria?" (universo Marvel). Formato "categorias".
 * Perguntas originais sobre o jeito de ser (não precisa conhecer os filmes): 16 perguntas × 4 opções.
 * São 8 heróis, e as combinações de cada pergunta foram montadas para que cada um apareça exatamente 8 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const FER = "ferro", CAP = "capitao", THO = "thor", VIU = "viuva", HUL = "hulk", GAV = "gaviao", WAN = "wanda", ARA = "aranha";

/** Ilustrações já salvas em public/images/testes/vingadores/<key>.png. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>(["ferro", "capitao", "thor", "viuva", "hulk", "gaviao", "wanda", "aranha"]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/vingadores/${key}.png` : undefined);
/** Recortes dos personagens em public/images/testes/vingadores/personagens/<key>.png. */
const PERSONAGENS = new Set<string>(["ferro", "capitao", "thor", "viuva", "hulk", "gaviao", "wanda", "aranha"]);
const personagem = (key: string) => (PERSONAGENS.has(key) ? `/images/testes/vingadores/personagens/${key}.png` : undefined);
/** Agachados ou de lado ficam pequenos no mesmo espaço: aumentam. */
const ESCALA: Record<string, number> = { ferro: 1.25, viuva: 1.5, gaviao: 1.45, aranha: 1.35 };

const q = (id: string, text: string, ops: [string, string][]): Pergunta => ({
  id,
  text,
  options: ops.map(([k, label]) => ({ label, pesos: { [k]: 1 } })),
});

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

export const VINGADORES_PERGUNTAS: Pergunta[] = [
  q("grupo", "Num trabalho em grupo, você…", [
    [FER, "Faz a parte mais difícil sozinh{a}, do seu jeito."],
    [CAP, "Divide as tarefas e garante que ninguém fique para trás."],
    [THO, "Anima todo mundo e traz o lanche."],
    [VIU, "Percebe quem não está fazendo nada e resolve em silêncio."],
  ]),
  q("problema", "Seu jeito de resolver um problema é…", [
    [HUL, "Pensar com calma, estudar e só agir quando tiver certeza."],
    [GAV, "Ir no simples: o que funciona, funciona."],
    [WAN, "Seguir o que eu sinto, mesmo sem explicar."],
    [ARA, "Improvisar no caminho e torcer para dar certo."],
  ]),
  q("sexta", "Numa sexta à noite livre, você…", [
    [FER, "Dá uma festa na sua casa."],
    [CAP, "Janta com os amigos de sempre."],
    [HUL, "Fica em casa lendo ou vendo um documentário."],
    [GAV, "Fica com a família jogando alguma coisa."],
  ]),
  q("defeito", "Qual é o seu defeito, com toda a sinceridade?", [
    [THO, "Ajo antes de pensar."],
    [VIU, "Não deixo quase ninguém me conhecer de verdade."],
    [WAN, "Sinto tudo demais."],
    [ARA, "Prometo coisas demais e me atraso para tudo."],
  ]),
  q("amigo", "Um amigo está passando por um momento difícil. Você…", [
    [FER, "Resolve o problema dele, mesmo sem ele pedir."],
    [THO, "Chama para sair e esquecer um pouco."],
    [HUL, "Escuta sem julgar, porque sabe como é."],
    [WAN, "Sente junto e fica do lado o tempo todo."],
  ]),
  q("irrita", "O que mais te irrita?", [
    [CAP, "Gente que se aproveita de quem é mais fraco."],
    [VIU, "Gente que fala demais e não percebe nada."],
    [GAV, "Drama sem necessidade."],
    [ARA, "Não conseguir ajudar quando eu poderia."],
  ]),
  q("critica", "Como você reage a uma crítica?", [
    [FER, "Respondo com uma piada e finjo que não ligo."],
    [CAP, "Escuto e penso se tem razão."],
    [THO, "Fico chatead{a} na hora, depois passa."],
    [VIU, "Não demonstro nada, mas guardo."],
  ]),
  q("elogio", "O que as pessoas mais elogiam em você?", [
    [HUL, "A inteligência."],
    [GAV, "O bom senso."],
    [WAN, "A sensibilidade."],
    [ARA, "O bom humor."],
  ]),
  q("medo", "Qual é o seu maior medo?", [
    [FER, "Não conseguir proteger quem eu amo."],
    [CAP, "Ficar sem lugar num mundo que mudou."],
    [HUL, "Machucar alguém sem querer."],
    [GAV, "Que algo aconteça com a minha família."],
  ]),
  q("dia-livre", "Você ganhou um dia inteiro sem compromissos. O que faz?", [
    [THO, "Uma aventura: trilha, praia, qualquer coisa ao ar livre."],
    [VIU, "Fico em paz, sozinh{a}, sem ninguém me procurar."],
    [WAN, "Maratono séries antigas enrolad{a} numa coberta."],
    [ARA, "Ajudo alguém e depois como algo gostoso na rua."],
  ]),
  q("discussao", "Numa discussão, você…", [
    [FER, "Tenho sempre a última palavra."],
    [THO, "Falo alto e depois peço desculpas."],
    [HUL, "Saio antes de perder a paciência."],
    [WAN, "Me emociono e falo o que estava guardado."],
  ]),
  q("motiva", "O que te motiva a levantar da cama?", [
    [CAP, "Saber que alguém conta comigo."],
    [VIU, "Ter uma missão para cumprir."],
    [GAV, "As pessoas que estão me esperando em casa."],
    [ARA, "A chance de fazer o dia de alguém melhor."],
  ]),
  q("regras", "Como você lida com regras?", [
    [FER, "Se a minha ideia for melhor, eu faço do meu jeito."],
    [CAP, "Sigo as justas e enfrento as injustas."],
    [THO, "Esqueço que existem."],
    [VIU, "Sei todas, e sei como contornar cada uma."],
  ]),
  q("frase", "Qual frase combina com você?", [
    [HUL, "Calma, eu me controlo. Quase sempre."],
    [GAV, "Alguém tem que manter os pés no chão."],
    [WAN, "Ninguém sente as coisas como eu."],
    [ARA, "Com grandes poderes vêm grandes responsabilidades."],
  ]),
  q("viagem", "Numa viagem com amigos, você é quem…", [
    [FER, "Paga o hotel mais chique e reclama do Wi-Fi."],
    [CAP, "Fez o roteiro e confere se todo mundo está bem."],
    [HUL, "Leva livros e fica na sombra."],
    [GAV, "Dirige e acerta todos os atalhos."],
  ]),
  q("sonho", "Qual é o seu maior sonho?", [
    [THO, "Ser lembrad{a} como alguém que fez grandes coisas."],
    [VIU, "Deixar o passado para trás de uma vez."],
    [WAN, "Ter uma vida tranquila com quem eu amo."],
    [ARA, "Dar conta de tudo e ainda deixar orgulho em quem me criou."],
  ]),
];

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
  montar: (rand) => montarCategorias(VINGADORES_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularCategorias(escolhas, VINGADORES_CATEGORIAS.map((c) => c.key));
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
