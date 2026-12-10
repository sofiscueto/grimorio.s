/**
 * Teste "Quem você seria em The Originals?". Formato "categorias".
 * Perguntas originais sobre o jeito de ser (não precisa ter visto a série): 16 perguntas × 4 opções.
 * São 8 personagens, e as combinações de cada pergunta foram montadas para que cada um apareça exatamente 8 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const KLA = "klaus", ELI = "elijah", REB = "rebekah", KOL = "kol", HAY = "hayley", MAR = "marcel", DAV = "davina", FRE = "freya";

/** Ilustrações já salvas em public/images/testes/originals/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/originals/${key}.webp` : undefined);

const q = (id: string, text: string, ops: [string, string][]): Pergunta => ({
  id,
  text,
  options: ops.map(([k, label]) => ({ label, pesos: { [k]: 1 } })),
});

export const ORIGINALS_CATEGORIAS: Categoria[] = [
  {
    key: KLA,
    imagem: imagem(KLA),
    name: "Klaus",
    sub: "O artista intenso que quer ser amado",
    emoji: "🎨",
    color: "#7a1c2e",
    description: "Você é intensidade pura: ama demais, se magoa demais e não esquece nada. Artista, orgulhos{a} e muito [protetora|protetor|protetore] com a família, tem medo de ser abandonad{a} e às vezes afasta quem mais queria por perto.",
  },
  {
    key: ELI,
    imagem: imagem(ELI),
    name: "Elijah",
    sub: "Elegância, honra e promessas cumpridas",
    emoji: "🎩",
    color: "#2a2a3a",
    description: "Você é elegância, palavra cumprida e senso de dever. Calm{a} por fora e firme por dentro, coloca a família acima de tudo e guarda um lado sombrio que só aparece quando alguém ameaça quem você protege.",
  },
  {
    key: REB,
    imagem: imagem(REB),
    name: "Rebekah",
    sub: "A romântica que quer uma vida só dela",
    emoji: "🌹",
    color: "#c74a74",
    description: "Você é romântic{a}, impulsiv{a} e cheia de vontade de viver a sua própria história. Ama a família, mas não aceita ser controlad{a}, e luta com garra pelo direito de ser feliz do seu jeito.",
  },
  {
    key: KOL,
    imagem: imagem(KOL),
    name: "Kol",
    sub: "O caos divertido da família",
    emoji: "🃏",
    color: "#d07a1e",
    description: "Você é imprevisível, engraçad{a} e meio caótic{a}. Gosta de testar limites, adora uma provocação e esconde um lado curioso e apaixonado que pouca gente conhece.",
  },
  {
    key: HAY,
    imagem: imagem(HAY),
    name: "Hayley",
    sub: "A loba que protege a matilha",
    emoji: "🐺",
    color: "#4f7a3a",
    description: "Você é força, independência e instinto protetor. Já teve que se virar sozinh{a}, por isso não abaixa a cabeça para ninguém, e faria qualquer coisa pela sua família e pelo seu povo.",
  },
  {
    key: MAR,
    imagem: imagem(MAR),
    name: "Marcel",
    sub: "O rei da cidade que construiu tudo do zero",
    emoji: "🎷",
    color: "#c9a227",
    description: "Você é carisma, ambição e talento para liderar. Construiu o seu espaço do zero, cuida de quem confia em você e não gosta nada de ser tratad{a} como coadjuvante na própria história.",
  },
  {
    key: DAV,
    imagem: imagem(DAV),
    name: "Davina",
    sub: "Poder jovem e coração rebelde",
    emoji: "🎻",
    color: "#7a5cc8",
    description: "Você tem um poder enorme dentro de si e uma vontade ainda maior de decidir o próprio destino. Sensível e rebelde, não aceita ser usad{a} por ninguém e é leal até o fim com quem te trata bem.",
  },
  {
    key: FRE,
    imagem: imagem(FRE),
    name: "Freya",
    sub: "A irmã mais velha que finalmente voltou",
    emoji: "🔮",
    color: "#3a8fb0",
    description: "Você é sabedoria, paciência e magia. Passou muito tempo esperando o seu lugar e, quando encontrou, virou o porto seguro de todo mundo, a voz calma que resolve com estudo o que os outros resolvem na força.",
  },
];

export const ORIGINALS_PERGUNTAS: Pergunta[] = [
  q("familia", "O que família significa para você?", [
    ["klaus", "Tudo. E ai de quem ameaçar a minha."],
    ["hayley", "A que eu escolhi, mais do que a que eu herdei."],
    ["elijah", "Um compromisso que eu mantenho, custe o que custar."],
    ["kol", "Um bando de gente que esquece que eu existo."],
  ]),
  q("segredo", "Você descobre um segredo grande sobre alguém próximo. O que faz?", [
    ["elijah", "Guardo, e cuido para que não machuque ninguém."],
    ["freya", "Investigo mais a fundo antes de falar qualquer coisa."],
    ["kol", "Uso como munição, mas só se me provocarem."],
    ["davina", "Fico com medo e conto para a única pessoa em quem confio."],
  ]),
  q("magoa", "Como você reage quando alguém te magoa?", [
    ["elijah", "Mantenho a compostura. Por dentro, é outra história."],
    ["marcel", "Mostro que sou maior do que a mágoa, e construo algo em cima dela."],
    ["rebekah", "Fico com o coração partido e conto para todo mundo."],
    ["hayley", "Engulo, e sigo em frente pelos que dependem de mim."],
  ]),
  q("conselho", "Que tipo de conselho você costuma dar?", [
    ["marcel", "Conquiste o seu lugar. Ninguém vai te dar de graça."],
    ["kol", "Aproveite. A vida é curta, até para quem vive muito."],
    ["freya", "Proteja quem você ama, mesmo que eles não saibam."],
    ["elijah", "Mantenha a sua palavra. Ela é tudo o que você tem."],
  ]),
  q("talento", "No que você é bo{a}?", [
    ["rebekah", "Em fazer amizade rápido e defender quem eu amo com unhas e dentes."],
    ["davina", "Em aprender coisas difíceis em pouquíssimo tempo."],
    ["kol", "Em irritar as pessoas certas."],
    ["marcel", "Em fazer as pessoas confiarem em mim."],
  ]),
  q("defeito", "Qual é o seu defeito?", [
    ["kol", "Faço coisas imprudentes só para chamar atenção."],
    ["rebekah", "Me apaixono pelas pessoas erradas."],
    ["marcel", "Não sei dividir o que eu construí."],
    ["klaus", "Desconfio de todo mundo, até de quem me ama."],
  ]),
  q("noite", "Uma noite livre. O que você faz?", [
    ["kol", "Saio sem destino e volto com uma história escandalosa."],
    ["freya", "Fico em casa estudando um assunto antigo."],
    ["hayley", "Fico com quem eu amo, em casa, em silêncio."],
    ["davina", "Saio escondid{a} para ver os amigos."],
  ]),
  q("frase", "Qual destas frases é sua?", [
    ["freya", "Esperei muito tempo para ter uma família. Não vou perder."],
    ["marcel", "Esta cidade é minha. Eu a construí."],
    ["rebekah", "Eu só queria uma vida normal."],
    ["hayley", "Faço o que for preciso pelos meus."],
  ]),
  q("lider", "Como você lidera?", [
    ["hayley", "Pelo exemplo, na linha de frente."],
    ["klaus", "Pelo medo, se for preciso. E pelo respeito, se der."],
    ["marcel", "Pelo carisma. As pessoas me seguem porque querem."],
    ["freya", "Nos bastidores, cuidando de tudo sem aparecer."],
  ]),
  q("liberdade", "O que liberdade significa para você?", [
    ["rebekah", "Viver longe da família por um tempo e ser só eu."],
    ["klaus", "Não depender de ninguém. Mas ter todos ao meu lado."],
    ["hayley", "Correr sem destino, sem ninguém me prendendo."],
    ["freya", "Não ter mais ninguém controlando a minha vida."],
  ]),
  q("medo", "Qual é o seu maior medo?", [
    ["marcel", "Ser esquecid{a} por quem me criou."],
    ["elijah", "Descobrir que eu sou o monstro da história."],
    ["davina", "Ser usad{a} por quem diz que me protege."],
    ["klaus", "Ser abandonad{a} por todos, de novo."],
  ]),
  q("presente", "Qual presente você daria a alguém especial?", [
    ["hayley", "Um lugar seguro para ficar."],
    ["elijah", "Um livro antigo, com uma dedicatória escrita à mão."],
    ["davina", "Algo feito por mim, com um significado que só a gente entende."],
    ["rebekah", "Uma noite inesquecível, com dança e vestido bonito."],
  ]),
  q("arte", "Qual forma de arte mais combina com você?", [
    ["davina", "Violino, ou qualquer coisa que dê para tocar sozinh{a}."],
    ["rebekah", "Dança, numa festa cheia."],
    ["freya", "Coisas antigas: símbolos, desenhos em pedra."],
    ["elijah", "Piano clássico."],
  ]),
  q("protecao", "Alguém ameaça uma pessoa que você ama. Você…", [
    ["davina", "Fico com raiva e faço algo que talvez me arrependa."],
    ["hayley", "Me coloco entre a ameaça e a pessoa."],
    ["klaus", "Faço essa ameaça desaparecer. De um jeito ou de outro."],
    ["kol", "Revido em dobro, só por diversão."],
  ]),
  q("briga", "Numa briga de família, você é quem…", [
    ["freya", "Tenta reunir todo mundo de novo."],
    ["kol", "Joga lenha na fogueira."],
    ["klaus", "Começou a briga."],
    ["rebekah", "Ameaça ir embora, e às vezes vai."],
  ]),
  q("amor", "Como você ama?", [
    ["klaus", "Intensamente, mas com dificuldade de confiar."],
    ["davina", "Como alguém que ainda está aprendendo."],
    ["elijah", "De longe, por anos, sem dizer nada."],
    ["marcel", "Com lealdade e com muita história junto."],
  ]),
];

export const ORIGINALS: TesteDef = {
  id: "originals",
  titulo: "The Originals",
  pergunta: "Quem você seria em The Originals?",
  descricao: "Klaus, Elijah, Rebekah, Kol, Hayley, Marcel, Davina ou Freya: descubra quem de Nova Orleans tem o seu jeito.",
  emoji: "🎷",
  cor: "#7a1c2e",
  formato: "categorias",
  grupo: "universo",
  usaGenero: true,
  categorias: ORIGINALS_CATEGORIAS,
  aviso: "Não tem relação com a The CW nem com a Warner Bros. Os personagens pertencem aos seus donos.",
  montar: (rand) => montarCategorias(ORIGINALS_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularCategorias(escolhas, ORIGINALS_CATEGORIAS.map((c) => c.key));
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
