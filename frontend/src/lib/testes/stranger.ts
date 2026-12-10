/**
 * Teste "Quem você seria em Stranger Things?". Formato "categorias".
 * Perguntas originais sobre o jeito de ser (não precisa ter visto a série): 15 perguntas × 4 opções.
 * São 10 personagens, e as combinações de cada pergunta foram montadas para que cada um apareça exatamente 6 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const ONZ = "onze", MIK = "mike", DUS = "dustin", LUC = "lucas", WIL = "will", MAX = "max", STE = "steve", NAN = "nancy", ROB = "robin", EDD = "eddie";

/** Ilustrações já salvas em public/images/testes/stranger/<key>.png. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/stranger/${key}.png` : undefined);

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
  q("grupo", "No seu grupo de amigos, você é quem…", [
    [ONZ, "Fala pouco, mas todo mundo sabe que pode contar com você."],
    [DUS, "Traz as ideias mais doidas e as piadas."],
    [LUC, "Avisa quando o plano não vai dar certo."],
    [NAN, "Pesquisa tudo antes de qualquer decisão."],
  ]),
  q("noite", "Uma noite perfeita para você é…", [
    [MIK, "Jogar alguma coisa com os amigos até tarde."],
    [LUC, "Sair de bicicleta pela cidade sem rumo."],
    [WIL, "Ficar em casa desenhando com música baixinha."],
    [ROB, "Ver um filme e comentar cada cena sem parar."],
  ]),
  q("medo", "Quando sente medo, você…", [
    [DUS, "Pensa em voz alta até achar uma solução."],
    [WIL, "Fica em silêncio e tenta aguentar firme."],
    [MAX, "Finge que não está com medo nenhum."],
    [EDD, "Diz que vai fugir, mas acaba ficando."],
  ]),
  q("amizade", "O que mais importa numa amizade?", [
    [LUC, "Sinceridade, mesmo quando dói."],
    [MAX, "Respeito ao meu espaço."],
    [STE, "Estar lá quando o outro precisa."],
    [ONZ, "Nunca mentir para mim."],
  ]),
  q("escola", "Na escola, você era (ou é)…", [
    [WIL, "Quiet{a}, sempre com um caderno de desenhos."],
    [STE, "Conhecid{a} por todo mundo, nem sempre pelo motivo certo."],
    [NAN, "Aplicad{a} e com tudo organizado."],
    [MIK, "Do clube de alguma coisa que ninguém entendia."],
  ]),
  q("perigo", "Quando aparece um problema sério, seu primeiro passo é…", [
    [MAX, "Resolver sozinh{a}, sem pedir ajuda."],
    [NAN, "Investigar até entender o que está acontecendo."],
    [ROB, "Juntar as pistas que ninguém viu."],
    [DUS, "Chamar os amigos pelo rádio (ou pelo grupo)."],
  ]),
  q("defeito", "Seu defeito, sendo bem sincer{a}:", [
    [STE, "Às vezes sou meio desligad{a}."],
    [ROB, "Falo demais quando fico nervos{a}."],
    [EDD, "Exagero em tudo."],
    [LUC, "Fico com o pé atrás com tudo que é novo."],
  ]),
  q("presente", "O presente que mais te emocionaria:", [
    [NAN, "Um caderno bonito para anotar tudo."],
    [EDD, "Um disco raro da sua banda favorita."],
    [ONZ, "Algo que alguém fez só para você."],
    [WIL, "Um kit de lápis e tintas novos."],
  ]),
  q("festa", "Numa festa, você…", [
    [ROB, "Fica num canto comentando tudo com um amigo."],
    [ONZ, "Observa tudo, meio sem entender as regras."],
    [MIK, "Só vai se a sua turma for junto."],
    [MAX, "Some cedo, sem avisar ninguém."],
  ]),
  q("frase", "Qual frase combina mais com você?", [
    [EDD, "Ser diferente é o que me faz ser eu."],
    [MIK, "Amigos não mentem."],
    [DUS, "A ciência explica (quase) tudo."],
    [STE, "Alguém tem que cuidar dessas crianças."],
  ]),
  q("ferias", "Nas férias, você gostaria de…", [
    [ONZ, "Conhecer um lugar novo com quem você ama."],
    [MIK, "Passar o tempo todo com a sua turma."],
    [MAX, "Andar de skate até o sol se pôr."],
    [STE, "Trabalhar num lugar divertido com os amigos."],
  ]),
  q("critica", "Alguém te critica na frente de todo mundo. Você…", [
    [DUS, "Responde com uma piada e segue em frente."],
    [LUC, "Rebate na hora, com calma e argumentos."],
    [NAN, "Prova que a pessoa estava errada com resultados."],
    [ROB, "Solta um comentário sarcástico que deixa todo mundo rindo."],
  ]),
  q("talento", "Seu talento escondido é…", [
    [WIL, "Perceber quando alguma coisa não está certa."],
    [MAX, "Fugir de qualquer encrenca na velocidade da luz."],
    [EDD, "Inventar histórias que prendem todo mundo."],
    [ONZ, "Fazer muito com pouquíssimas palavras."],
  ]),
  q("apoio", "Um amigo está triste. Você…", [
    [STE, "Leva para tomar um sorvete e conversar."],
    [NAN, "Ajuda a resolver o problema, passo a passo."],
    [MIK, "Fica do lado dele até ele melhorar."],
    [DUS, "Faz de tudo para arrancar uma risada."],
  ]),
  q("musica", "Qual música tocaria no filme da sua vida?", [
    [ROB, "Uma pop dos anos 80 para cantar junto."],
    [EDD, "Um metal bem pesado com solo de guitarra."],
    [LUC, "Algo animado para fazer cesta no último segundo."],
    [WIL, "Uma balada calma que faz pensar na vida."],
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
