/**
 * Teste "Quem você seria em Pânico?" (universo dos filmes Pânico). Formato "categorias".
 * Perguntas originais sobre o jeito de ser (não precisa ter visto os filmes): 16 perguntas × 4 opções.
 * São 8 personagens, e as combinações de cada pergunta foram montadas para que cada um apareça exatamente 8 vezes.
 * Tom de filme de terror divertido, sem violência. Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const SID = "sidney", GAL = "gale", DEW = "dewey", RAN = "randy", TAR = "tara", SAM = "sam", CHA = "chad", MIN = "mindy";

/** Ilustrações já salvas em public/images/testes/scream/<key>.png. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/scream/${key}.png` : undefined);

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
  q("papel", "Num filme de terror, você seria quem…", [
    [SID, "Sobrevive até o final, sem perder a cabeça."],
    [GAL, "Grava tudo para contar a história depois."],
    [DEW, "Tenta proteger todo mundo, mesmo com medo."],
    [RAN, "Explica as regras do filme para os outros."],
  ]),
  q("telefone", "O telefone toca e é um número desconhecido. Você…", [
    [TAR, "Atende e faz piada com quem estiver do outro lado."],
    [SAM, "Atende já preparad{a} para tudo."],
    [CHA, "Atende no viva-voz para a turma toda ouvir."],
    [MIN, "Pesquisa o número antes de decidir se atende."],
  ]),
  q("sexta", "Numa sexta à noite, você…", [
    [SID, "Fica em casa com quem você confia."],
    [GAL, "Vai a um evento onde pode conhecer gente importante."],
    [TAR, "Vai a uma festa e dança até tarde."],
    [SAM, "Fica de olho na sua irmã (ou amiga) na festa."],
  ]),
  q("defeito", "Qual é o seu defeito, com toda a sinceridade?", [
    [DEW, "Sou atrapalhad{a} nos momentos importantes."],
    [RAN, "Falo demais, principalmente quando estou nervos{a}."],
    [CHA, "Confio rápido demais nas pessoas."],
    [MIN, "Acho que sempre sei mais que todo mundo."],
  ]),
  q("barulho", "Você ouve um barulho estranho em casa. Você…", [
    [SID, "Pega o que estiver à mão e vai ver o que é."],
    [DEW, "Liga para alguém e vai junto ver."],
    [TAR, "Manda mensagem no grupo dos amigos."],
    [CHA, "Grita \"quem está aí?\" e vai de peito aberto."],
  ]),
  q("amigos", "No grupo de amigos, você é quem…", [
    [GAL, "Sabe todas as fofocas antes de todo mundo."],
    [RAN, "Indica os filmes e as séries."],
    [SAM, "Cuida de todo mundo, mesmo sem ninguém pedir."],
    [MIN, "Tem uma teoria sobre tudo que acontece."],
  ]),
  q("filme", "Qual filme você escolhe para a noite?", [
    [SID, "Um drama forte, que mexe com a gente."],
    [GAL, "Um documentário sobre um crime real."],
    [DEW, "Uma comédia leve."],
    [RAN, "Um clássico do terror que eu já vi dez vezes."],
  ]),
  q("medo", "Qual é o seu maior medo?", [
    [TAR, "Ser tratad{a} como frágil."],
    [SAM, "Não conseguir proteger quem eu amo."],
    [CHA, "Perder os meus amigos."],
    [MIN, "Estar errad{a} na minha teoria."],
  ]),
  q("problema", "Diante de um problema sério, você…", [
    [SID, "Respira fundo e encara."],
    [GAL, "Investiga até entender tudo."],
    [TAR, "Pede ajuda aos amigos."],
    [SAM, "Resolve sozinh{a}, do seu jeito."],
  ]),
  q("elogio", "O que as pessoas mais elogiam em você?", [
    [DEW, "A bondade."],
    [RAN, "O bom humor."],
    [CHA, "A lealdade."],
    [MIN, "A inteligência."],
  ]),
  q("confianca", "Como você decide em quem confiar?", [
    [SID, "Desconfio de todo mundo até provarem o contrário."],
    [DEW, "Confio em quem é gentil comigo."],
    [TAR, "Confio fácil e vou vendo."],
    [CHA, "Se é amigo do meu amigo, é meu amigo."],
  ]),
  q("sonho", "Qual é o seu maior sonho?", [
    [GAL, "Ser [reconhecida|reconhecido|reconhecide] pelo que eu faço."],
    [RAN, "Saber tudo sobre o que eu amo."],
    [SAM, "Uma vida em paz, longe do passado."],
    [MIN, "Provar que eu estava cert{a} o tempo todo."],
  ]),
  q("festa", "Numa festa, você é quem…", [
    [SID, "Fica num canto com os amigos de verdade."],
    [GAL, "Conversa com todo mundo que interessa."],
    [DEW, "Ajuda a arrumar tudo no fim."],
    [RAN, "Escolhe o filme da sessão da madrugada."],
  ]),
  q("frase", "Qual frase combina com você?", [
    [TAR, "Eu sou mais forte do que pareço."],
    [SAM, "Ninguém mexe com a minha família."],
    [CHA, "Relaxa, a gente vai sair dessa."],
    [MIN, "Eu já sabia que ia acontecer."],
  ]),
  q("presente", "Qual presente você daria para um amigo?", [
    [SID, "Algo simples, mas cheio de significado."],
    [GAL, "Algo caro e impressionante."],
    [TAR, "Ingressos para um show."],
    [SAM, "Um canivete, só por precaução."],
  ]),
  q("plano", "A turma precisa de um plano. Você…", [
    [DEW, "Garanto que ninguém fique sozinho."],
    [RAN, "Lembro das regras de sobrevivência."],
    [CHA, "Topo qualquer plano que a turma escolher."],
    [MIN, "Monto um plano baseado nas minhas teorias."],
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
