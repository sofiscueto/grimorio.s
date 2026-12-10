/**
 * Teste "Qual Vingador você seria?" (universo Marvel). Formato "categorias".
 * Perguntas originais sobre o jeito de ser (não precisa conhecer os filmes): 16 perguntas × 4 opções.
 * São 8 heróis, e as combinações de cada pergunta foram montadas para que cada um apareça exatamente 8 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const FER = "ferro", CAP = "capitao", THO = "thor", VIU = "viuva", HUL = "hulk", GAV = "gaviao", WAN = "wanda", ARA = "aranha";

/** Ilustrações já salvas em public/images/testes/vingadores/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>(["ferro", "capitao", "thor", "viuva", "hulk", "gaviao", "wanda", "aranha"]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/vingadores/${key}.webp` : undefined);
/** Recortes dos personagens em public/images/testes/vingadores/personagens/<key>.webp. */
const PERSONAGENS = new Set<string>(["ferro", "capitao", "thor", "viuva", "hulk", "gaviao", "wanda", "aranha"]);
const personagem = (key: string) => (PERSONAGENS.has(key) ? `/images/testes/vingadores/personagens/${key}.webp` : undefined);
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
  q("grupo", "Num trabalho em grupo, você é quem…", [
    ["ferro", "Refaz a parte dos outros de madrugada porque achou que dava para fazer melhor."],
    ["viuva", "Faz a parte mais chata sem reclamar e sem ninguém perceber."],
    ["capitao", "Reúne todo mundo e lembra por que a gente está fazendo isso."],
    ["thor", "Anima o grupo com uma energia meio exagerada."],
  ]),
  q("dia-livre", "Um dia livre, sem obrigação nenhuma. Como ele é?", [
    ["thor", "Comida boa, gente barulhenta e uma história bem contada."],
    ["aranha", "Tento fazer dez coisas e acabo atrasad{a} para todas."],
    ["viuva", "Sozinh{a}, num lugar que ninguém sabe que eu frequento."],
    ["wanda", "Em casa, revendo uma série antiga que me acalma."],
  ]),
  q("problema", "Um problema enorme cai no seu colo. O que você faz?", [
    ["hulk", "Respiro fundo, porque minha primeira reação nunca é a melhor."],
    ["aranha", "Tento resolver sozinh{a} antes de alguém descobrir."],
    ["gaviao", "Resolvo de forma prática e volto para casa a tempo do jantar."],
    ["wanda", "Sinto tudo de uma vez, e isso pode me ajudar ou me atrapalhar."],
  ]),
  q("frase", "Qual destas frases é a sua cara?", [
    ["hulk", "Eu estou sempre tentando manter a calma."],
    ["aranha", "Eu dou conta. Acho. Talvez."],
    ["gaviao", "Alguém tem que ser o normal do grupo."],
    ["wanda", "O que eu sinto é grande demais para caber em mim."],
  ]),
  q("sexta", "Sexta-feira à noite. Onde você está?", [
    ["ferro", "Numa festa que eu mesm{a} dei, mas entediad{a} no meio dela."],
    ["gaviao", "Em casa com a família, comendo pizza."],
    ["capitao", "Com dois amigos de longa data, numa conversa sem pressa."],
    ["hulk", "Lendo ou estudando. Lugar cheio me deixa tens{a}."],
  ]),
  q("motiva", "O que te faz levantar da cama num dia difícil?", [
    ["capitao", "Saber que alguém precisa de mim."],
    ["aranha", "A sensação de que dá para fazer diferença no meu bairro."],
    ["viuva", "Ainda tenho contas a acertar com o meu passado."],
    ["gaviao", "Quem está me esperando em casa."],
  ]),
  q("defeito", "Qual é o seu defeito mais sincero?", [
    ["thor", "Me acho mais do que deveria, e às vezes isso dá errado."],
    ["aranha", "Assumo coisas demais e não consigo dizer não."],
    ["viuva", "Não confio em quase ninguém."],
    ["wanda", "Quando sofro, levo tudo junto comigo."],
  ]),
  q("sonho", "Qual seria a sua vida dos sonhos?", [
    ["thor", "Ter a minha família reunida de novo, mesmo a parte complicada dela."],
    ["aranha", "Conseguir equilibrar tudo e ainda ter tempo para os amigos."],
    ["viuva", "Ter uma família que eu escolhi, e que me escolheu também."],
    ["wanda", "Uma vida simples, numa casa tranquila, com quem eu amo."],
  ]),
  q("amigo", "Que tipo de amig{a} você é?", [
    ["ferro", "[Aquela|Aquele|Aquele] que resolve seu problema com um presente caríssimo, e depois uma piada."],
    ["wanda", "[Aquela|Aquele|Aquele] que sente junto com você, intensamente."],
    ["thor", "[Aquela|Aquele|Aquele] que te dá um abraço apertado e te chama de irmão."],
    ["hulk", "[Aquela|Aquele|Aquele] que escuta, sem julgar, com toda a paciência."],
  ]),
  q("discussao", "No meio de uma discussão, você…", [
    ["ferro", "Ganho no argumento e na ironia, e depois me arrependo."],
    ["wanda", "Fico em silêncio até explodir de uma vez."],
    ["thor", "Falo alto, mas esqueço da briga em dez minutos."],
    ["hulk", "Saio da sala antes de perder o controle."],
  ]),
  q("irrita", "O que mais te irrita?", [
    ["capitao", "Gente que abandona os outros quando aperta."],
    ["aranha", "Adulto que não leva você a sério."],
    ["viuva", "Gente que fala demais e não faz nada."],
    ["gaviao", "Drama desnecessário."],
  ]),
  q("regras", "O que você pensa das regras?", [
    ["ferro", "Regras são para quem não tem ideia melhor."],
    ["viuva", "Aprendi a quebrar regras. Hoje escolho quais seguir."],
    ["capitao", "Sigo as justas, e enfrento quem impõe as injustas."],
    ["thor", "Gosto delas, até elas me atrapalharem."],
  ]),
  q("critica", "Alguém te critica com razão. Você…", [
    ["ferro", "Respondo com uma piada e depois passo a noite pensando nisso."],
    ["viuva", "Agradeço, guardo e ajusto sem fazer alarde."],
    ["capitao", "Escuto, admito e peço desculpas."],
    ["thor", "Fico ofendid{a} por um minuto, depois concordo."],
  ]),
  q("viagem", "Numa viagem, você é quem…", [
    ["ferro", "Paga o hotel bom para todo mundo e muda o roteiro."],
    ["gaviao", "Leva o lanche, o remédio e o carregador extra."],
    ["capitao", "Visita museus e lugares históricos."],
    ["hulk", "Procura um lugar calmo, longe da multidão."],
  ]),
  q("elogio", "Qual elogio você gostaria de ouvir?", [
    ["hulk", "Você é muito mais gentil do que pensa."],
    ["aranha", "Você é muito mais madur{a} do que a sua idade."],
    ["gaviao", "Você é a pessoa mais confiável que eu conheço."],
    ["wanda", "Você é muito mais forte do que imagina."],
  ]),
  q("medo", "Qual é o seu maior medo?", [
    ["ferro", "Não ter feito o suficiente para proteger todo mundo."],
    ["gaviao", "Não estar lá quando minha família precisar."],
    ["capitao", "Ficar sem lugar num mundo que mudou sem mim."],
    ["hulk", "Machucar alguém sem querer."],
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
