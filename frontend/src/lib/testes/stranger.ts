/**
 * Teste "Quem você seria em Stranger Things?". Formato "categorias".
 * Perguntas originais sobre o jeito de ser (não precisa ter visto a série): 15 perguntas × 4 opções.
 * São 10 personagens, e as combinações de cada pergunta foram montadas para que cada um apareça exatamente 6 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const ONZ = "onze", MIK = "mike", DUS = "dustin", LUC = "lucas", WIL = "will", MAX = "max", STE = "steve", NAN = "nancy", ROB = "robin", EDD = "eddie";

/** Ilustrações já salvas em public/images/testes/stranger/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/stranger/${key}.webp` : undefined);

const q = (id: string, text: string, ops: [string, string][]): Pergunta => ({
  id,
  text,
  options: ops.map(([k, label]) => ({ label, pesos: { [k]: 1 } })),
});

export const STRANGER_CATEGORIAS: Categoria[] = [
  {
    key: ONZ,
    imagem: imagem(ONZ),
    name: "Onze",
    sub: "Poucas palavras e uma força enorme",
    emoji: "🧇",
    color: "#e0457b",
    description: "Você fala pouco, sente muito e tem uma força que nem você sabe o tamanho. Ainda está descobrindo o mundo do seu jeito, e quando alguém mexe com quem você ama, ninguém segura.",
  },
  {
    key: MIK,
    imagem: imagem(MIK),
    name: "Mike",
    sub: "O coração que mantém o grupo junto",
    emoji: "🎲",
    color: "#3d6fd1",
    description: "Você é o centro da turma: organiza, chama todo mundo e não deixa ninguém para trás. Intens{a} e apaixonad{a}, defende os amigos com unhas e dentes, mesmo quando é teimos{a}.",
  },
  {
    key: DUS,
    imagem: imagem(DUS),
    name: "Dustin",
    sub: "Curiosidade, ciência e muito carisma",
    emoji: "🧢",
    color: "#e08a1e",
    description: "Você é curiosidade pura: quer entender como tudo funciona e ainda faz todo mundo rir no caminho. Otimista e sem vergonha de ser quem é, faz amizade até com quem ninguém esperava.",
  },
  {
    key: LUC,
    imagem: imagem(LUC),
    name: "Lucas",
    sub: "O pé no chão que protege a turma",
    emoji: "🏹",
    color: "#3f9d5a",
    description: "Você é a voz da razão: desconfia do plano maluco, mas vai junto para proteger todo mundo. Prátic{a}, corajos{a} e leal, prefere a verdade dura a uma ilusão bonita.",
  },
  {
    key: WIL,
    imagem: imagem(WIL),
    name: "Will",
    sub: "Sensível, artista e mais forte do que parece",
    emoji: "🎨",
    color: "#7a5cc8",
    description: "Você é quiet{a}, sensível e cheio de imaginação. Sente as coisas antes de todo mundo e se expressa melhor desenhando do que falando, e já aguentou mais do que muita gente aguentaria.",
  },
  {
    key: MAX,
    imagem: imagem(MAX),
    name: "Max",
    sub: "Independente, sarcástica e de coração guardado",
    emoji: "🛹",
    color: "#d9482b",
    description: "Você é independente, dura na queda e tem resposta afiada para tudo. Não gosta de mostrar quando está mal, mas quem conquista a sua confiança ganha alguém leal para a vida inteira.",
  },
  {
    key: STE,
    imagem: imagem(STE),
    name: "Steve",
    sub: "De popular a babá oficial da turma",
    emoji: "🏏",
    color: "#c9a227",
    description: "Você tem um coração bem maior do que a primeira impressão mostra. Aprendeu com os próprios erros, cuida dos mais novos como se fossem seus e encara qualquer perigo com o cabelo impecável.",
  },
  {
    key: NAN,
    imagem: imagem(NAN),
    name: "Nancy",
    sub: "A investigadora que não larga a verdade",
    emoji: "📰",
    color: "#b5254f",
    description: "Você é determinação: quando quer descobrir alguma coisa, não para até chegar na verdade. Organizad{a}, corajos{a} e muito competente, não aceita que ninguém te subestime.",
  },
  {
    key: ROB,
    imagem: imagem(ROB),
    name: "Robin",
    sub: "Fala sem parar e decifra qualquer código",
    emoji: "🍦",
    color: "#2a9db0",
    description: "Você pensa rápido, fala mais rápido ainda e tem um humor que conquista qualquer um. Inteligente e autêntic{a}, decifra o que ninguém entende e é a amizade mais divertida que alguém pode ter.",
  },
  {
    key: EDD,
    imagem: imagem(EDD),
    name: "Eddie",
    sub: "O excluído com orgulho e coração de ouro",
    emoji: "🎸",
    color: "#4a4a5a",
    description: "Você não liga para o que a escola acha de você e acolhe todo mundo que se sente diferente. Barulhent{a}, dramátic{a} e generos{a}, descobre na hora certa que é bem mais corajos{a} do que pensava.",
  },
];

export const STRANGER_PERGUNTAS: Pergunta[] = [
  q("grupo", "Num grupo de amigos, qual é o seu papel?", [
    ["onze", "Falo pouco, mas quando agem contra os meus, sou a primeira pessoa a reagir."],
    ["nancy", "Quem descobre a verdade quando todo mundo prefere não ver."],
    ["dustin", "Quem tem as ideias mais malucas e explica cada uma por vinte minutos."],
    ["lucas", "Quem pergunta se isso é mesmo uma boa ideia."],
  ]),
  q("frase", "Qual destas frases você diria?", [
    ["eddie", "Os esquisitos são os mais interessantes."],
    ["steve", "Eu não sou [a mais esperta|o mais esperto|e mais esperte], mas eu fico."],
    ["mike", "Amigo não mente."],
    ["dustin", "Calma, eu tenho uma teoria."],
  ]),
  q("noite", "Sexta à noite em casa. O que você faz?", [
    ["mike", "Chamo os amigos para jogar algo que dure a madrugada toda."],
    ["robin", "Maratono filmes antigos e comento cada cena."],
    ["lucas", "Jogo alguma coisa competitiva, de preferência ganhando."],
    ["will", "Desenho, de fone, sem ver o tempo passar."],
  ]),
  q("apoio", "Um amigo está com medo de algo. Você…", [
    ["steve", "Digo que vou junto e que nada vai acontecer com ele."],
    ["dustin", "Explico com dados por que o medo não faz sentido."],
    ["nancy", "Ajudo a descobrir o que está por trás desse medo."],
    ["mike", "Lembro que a gente sempre deu um jeito, juntos."],
  ]),
  q("medo", "Qual é o seu maior medo?", [
    ["dustin", "Que meus amigos sigam em frente e me deixem para trás."],
    ["eddie", "Fugir quando deveria ter ficado."],
    ["will", "Que ninguém entenda o que se passa dentro de mim."],
    ["max", "Que eu mesm{a} me afunde e não consiga sair."],
  ]),
  q("critica", "Qual crítica você mais ouve?", [
    ["dustin", "Você não para de falar."],
    ["robin", "Você fala rápido demais quando fica nervos{a}."],
    ["lucas", "Você é pé no chão demais."],
    ["nancy", "Você não descansa até conseguir o que quer."],
  ]),
  q("amizade", "O que você oferece numa amizade?", [
    ["lucas", "Lealdade e bom senso, mesmo quando ninguém quer ouvir."],
    ["onze", "Tudo. Quem me acolhe tem a minha vida."],
    ["max", "Pouca gente entra. Quem entra, eu protejo."],
    ["steve", "Carona, conselho ruim e muito cuidado."],
  ]),
  q("festa", "Você está numa festa. Onde te encontram?", [
    ["robin", "Fazendo um comentário irônico sobre a festa."],
    ["max", "Perto da porta, pront{a} para ir embora quando quiser."],
    ["onze", "Do lado de quem me trouxe, observando tudo."],
    ["mike", "Discutindo com alguém sobre algo que importa."],
  ]),
  q("escola", "Na escola, como você era (ou é)?", [
    ["will", "Na minha, no fundo da sala, desenhando no caderno."],
    ["mike", "No clube mais nerd da escola, e com orgulho."],
    ["steve", "Popular no começo. Depois, alguém melhor."],
    ["nancy", "[Primeira|Primeiro|Primeire] da turma e escrevendo para o jornal."],
  ]),
  q("ferias", "Férias de verão. O que você faz?", [
    ["onze", "Tento viver coisas normais pela primeira vez."],
    ["steve", "Arrumo um emprego qualquer e cuido da molecada."],
    ["mike", "Passo o tempo com quem eu amo e brigo por pouca coisa."],
    ["max", "Ando por aí sem rumo, de fone."],
  ]),
  q("perigo", "Algo estranho acontece na sua cidade. Você…", [
    ["max", "Vou junto, mas sem promessa de ser simpátic{a}."],
    ["dustin", "Monto um plano e acordo todo mundo pelo rádio."],
    ["nancy", "Investigo até descobrir quem está escondendo o quê."],
    ["robin", "Decifro o que ninguém consegue entender."],
  ]),
  q("talento", "Qual é o seu talento?", [
    ["will", "Perceber quando algo não está certo antes de todo mundo."],
    ["onze", "Fazer o impossível quando alguém que amo está em perigo."],
    ["max", "Aguentar muita coisa calad{a}."],
    ["eddie", "Contar uma história que prende todo mundo."],
  ]),
  q("defeito", "Qual é o seu defeito?", [
    ["steve", "Falo sem pensar e depois tento consertar."],
    ["lucas", "Quero ser aceit{a} por todo mundo."],
    ["robin", "Penso demais em voz alta."],
    ["eddie", "Faço drama até das coisas pequenas."],
  ]),
  q("musica", "Qual música toca enquanto você anda pela rua?", [
    ["robin", "Algo que ninguém conhece e eu adoro explicar."],
    ["will", "Algo triste e bonito."],
    ["eddie", "Algo pesado e barulhento."],
    ["lucas", "Algo que todo mundo canta junto."],
  ]),
  q("presente", "Que presente você mais gostaria de ganhar?", [
    ["nancy", "Uma pista para uma história que ninguém contou."],
    ["will", "Um caderno novo e material de desenho."],
    ["eddie", "Um ingresso para um show barulhento."],
    ["onze", "Uma tarde inteira comendo besteira com quem eu amo."],
  ]),
];

export const STRANGER: TesteDef = {
  id: "stranger",
  titulo: "Stranger Things",
  pergunta: "Quem você seria em Stranger Things?",
  descricao: "Onze, Mike, Dustin, Lucas, Will, Max, Steve, Nancy, Robin ou Eddie: descubra quem da turma de Hawkins tem o seu jeito.",
  emoji: "🚲",
  cor: "#d62f2f",
  formato: "categorias",
  grupo: "universo",
  usaGenero: true,
  categorias: STRANGER_CATEGORIAS,
  aviso: "Não tem relação com a Netflix nem com os criadores da série. Os personagens pertencem aos seus donos.",
  montar: (rand) => montarCategorias(STRANGER_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularCategorias(escolhas, STRANGER_CATEGORIAS.map((c) => c.key));
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
