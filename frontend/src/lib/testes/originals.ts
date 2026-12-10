/**
 * Teste "Quem você seria em The Originals?". Formato "categorias".
 * Perguntas originais sobre o jeito de ser (não precisa ter visto a série): 16 perguntas × 4 opções.
 * São 8 personagens, e as combinações de cada pergunta foram montadas para que cada um apareça exatamente 8 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const KLA = "klaus", ELI = "elijah", REB = "rebekah", KOL = "kol", HAY = "hayley", MAR = "marcel", DAV = "davina", FRE = "freya";

/** Ilustrações já salvas em public/images/testes/originals/<key>.png. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/originals/${key}.png` : undefined);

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
  q("familia", "Família, para você, é…", [
    [KLA, "Tudo, mesmo quando me deixa louc{a}."],
    [ELI, "Uma promessa que eu cumpro até o fim."],
    [KOL, "Um bando de gente que adoro provocar."],
    [HAY, "Quem eu escolhi proteger."],
  ]),
  q("magoa", "Alguém te magoa. Você…", [
    [ELI, "Perdoa, mas nunca esquece."],
    [REB, "Fica furios{a} e depois chora escondid{a}."],
    [HAY, "Encara de frente na hora."],
    [MAR, "Mostra que não precisa mais daquela pessoa."],
  ]),
  q("talento", "Seu maior talento é…", [
    [REB, "Encontrar beleza na vida mesmo nos dias ruins."],
    [KOL, "Deixar qualquer situação mais divertida."],
    [MAR, "Juntar pessoas em volta de uma ideia."],
    [DAV, "Aprender rápido qualquer coisa nova."],
  ]),
  q("noite", "Uma noite em Nova Orleans seria…", [
    [KOL, "Num bar escondido, aprontando alguma."],
    [HAY, "No meio do mato, sob a lua cheia."],
    [DAV, "Num sótão cheio de velas e livros antigos."],
    [FRE, "Estudando algo raro até o sol nascer."],
  ]),
  q("lider", "Num grupo, você…", [
    [HAY, "Lidera quando ninguém mais quer."],
    [MAR, "Já é quem comanda tudo."],
    [FRE, "Aconselha quem está liderando."],
    [KLA, "Só aceita se for do seu jeito."],
  ]),
  q("medo", "Qual é o seu maior medo?", [
    [MAR, "Perder tudo o que eu construí."],
    [DAV, "Ser controlad{a} por outra pessoa."],
    [KLA, "Ser abandonad{a} por quem eu amo."],
    [ELI, "Perder o controle de quem eu sou."],
  ]),
  q("arte", "Qual forma de arte é mais você?", [
    [DAV, "Música, de preferência um violino."],
    [FRE, "Qualquer coisa antiga, com história."],
    [ELI, "Um bom livro e um terno bem cortado."],
    [REB, "Um vestido lindo para uma festa."],
  ]),
  q("briga", "Numa discussão, você…", [
    [FRE, "Espera todo mundo se acalmar e propõe uma saída."],
    [KLA, "Fala a coisa mais cruel e se arrepende depois."],
    [REB, "Grita, bate a porta e volta meia hora depois."],
    [KOL, "Faz piada até a outra pessoa desistir."],
  ]),
  q("amor", "No amor, você…", [
    [KLA, "Ama de um jeito que assusta."],
    [ELI, "É paciente e espera o tempo que for."],
    [MAR, "Gosta de conquistar."],
    [DAV, "Se entrega de primeira, sem medo."],
  ]),
  q("segredo", "Você descobre um segredo da família. Você…", [
    [ELI, "Guarda para proteger todo mundo."],
    [KOL, "Usa na hora mais engraçada possível."],
    [DAV, "Conta para a pessoa que tem direito de saber."],
    [FRE, "Investiga a fundo antes de decidir."],
  ]),
  q("liberdade", "Se pudesse sumir por um ano, você…", [
    [REB, "Viveria uma vida normal em outra cidade."],
    [HAY, "Iria atrás das suas origens."],
    [FRE, "Estudaria com os melhores do mundo."],
    [KLA, "Pintaria o tempo todo, longe de todo mundo."],
  ]),
  q("defeito", "Seu defeito, com toda a sinceridade:", [
    [KOL, "Não levo nada a sério."],
    [MAR, "Sou orgulhos{a} demais."],
    [KLA, "Desconfio de todo mundo."],
    [REB, "Me apaixono rápido demais."],
  ]),
  q("presente", "O presente perfeito para você:", [
    [HAY, "Um colar com um símbolo da sua família."],
    [DAV, "Um instrumento musical."],
    [REB, "Uma viagem para Paris."],
    [ELI, "Um relógio antigo e elegante."],
  ]),
  q("conselho", "Que conselho você daria?", [
    [MAR, "Ninguém vai te dar nada: conquiste."],
    [FRE, "Antes de agir, entenda."],
    [ELI, "Cumpra o que prometeu."],
    [KOL, "A vida é curta demais para ser séri{a}."],
  ]),
  q("protecao", "Alguém ameaça quem você ama. Você…", [
    [DAV, "Usa tudo o que sabe para impedir."],
    [KLA, "Faz a pessoa se arrepender de ter nascido."],
    [KOL, "Arma uma vingança criativa."],
    [HAY, "Se coloca na frente, sem pensar duas vezes."],
  ]),
  q("frase", "Qual frase combina mais com você?", [
    [FRE, "Toda família precisa de alguém que pense."],
    [REB, "Eu também mereço ser feliz."],
    [HAY, "Ninguém mexe com a minha matilha."],
    [MAR, "Esta cidade é minha."],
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
