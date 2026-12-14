/**
 * Teste "Quem você seria em The Originals?". Formato "categorias".
 * Perguntas originais sobre o jeito de ser (não precisa ter visto a série): 32 perguntas × 4 opções.
 * São 16 personagens, e as combinações de cada pergunta foram montadas para que cada um apareça exatamente 8 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const KLA = "klaus", ELI = "elijah", REB = "rebekah", KOL = "kol", HAY = "hayley", MAR = "marcel", DAV = "davina", FRE = "freya";
const CAM = "camille", DAH = "dahlia", HOP = "hope", JOS = "josh", LUC = "lucien", SOP = "sophie", HOL = "hollow", VIN = "vincent";
const TODOS = [KLA, ELI, REB, KOL, HAY, MAR, DAV, FRE, CAM, DAH, HOP, JOS, LUC, SOP, HOL, VIN];

/** Medalhões em public/images/testes/originals/<key>.webp. Ao salvar um novo, acrescente aqui. */
const IMAGENS = new Set<string>(TODOS);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/originals/${key}.webp` : undefined);
/** Recortes dos personagens (sem fundo) em public/images/testes/originals/personagens/<key>.webp. */
const PERSONAGENS = new Set<string>(TODOS);
const personagem = (key: string) => (PERSONAGENS.has(key) ? `/images/testes/originals/personagens/${key}.webp` : undefined);

const q = (id: string, text: string, ops: [string, string][]): Pergunta => ({
  id,
  text,
  options: ops.map(([k, label]) => ({ label, pesos: { [k]: 1 } })),
});

export const ORIGINALS_CATEGORIAS: Categoria[] = [
  {
    key: KLA,
    imagem: imagem(KLA),
    personagem: personagem(KLA),
    name: "Klaus",
    sub: "O artista intenso que quer ser amado",
    emoji: "",
    color: "#7a1c2e",
    description: "Você é intensidade pura: ama demais, se magoa demais e não esquece nada. Artista, orgulhos{a} e muito [protetora|protetor|protetore] com a família, tem medo de ser abandonad{a} e às vezes afasta quem mais queria por perto.",
  },
  {
    key: ELI,
    imagem: imagem(ELI),
    personagem: personagem(ELI),
    name: "Elijah",
    sub: "Elegância, honra e promessas cumpridas",
    emoji: "",
    color: "#2a2a3a",
    description: "Você é elegância, palavra cumprida e senso de dever. Calm{a} por fora e firme por dentro, coloca a família acima de tudo e guarda um lado sombrio que só aparece quando alguém ameaça quem você protege.",
  },
  {
    key: REB,
    imagem: imagem(REB),
    personagem: personagem(REB),
    name: "Rebekah",
    sub: "A romântica que quer uma vida só dela",
    emoji: "",
    color: "#c74a74",
    description: "Você é romântic{a}, impulsiv{a} e cheia de vontade de viver a sua própria história. Ama a família, mas não aceita ser controlad{a}, e luta com garra pelo direito de ser feliz do seu jeito.",
  },
  {
    key: KOL,
    imagem: imagem(KOL),
    personagem: personagem(KOL),
    name: "Kol",
    sub: "O caos divertido da família",
    emoji: "",
    color: "#d07a1e",
    description: "Você é imprevisível, engraçad{a} e meio caótic{a}. Gosta de testar limites, adora uma provocação e esconde um lado curioso e apaixonado que pouca gente conhece.",
  },
  {
    key: HAY,
    imagem: imagem(HAY),
    personagem: personagem(HAY),
    name: "Hayley",
    sub: "A loba que protege a matilha",
    emoji: "",
    color: "#4f7a3a",
    description: "Você é força, independência e instinto protetor. Já teve que se virar sozinh{a}, por isso não abaixa a cabeça para ninguém, e faria qualquer coisa pela sua família e pelo seu povo.",
  },
  {
    key: MAR,
    imagem: imagem(MAR),
    personagem: personagem(MAR),
    name: "Marcel",
    sub: "O rei da cidade que construiu tudo do zero",
    emoji: "",
    color: "#c9a227",
    description: "Você é carisma, ambição e talento para liderar. Construiu o seu espaço do zero, cuida de quem confia em você e não gosta nada de ser tratad{a} como coadjuvante na própria história.",
  },
  {
    key: DAV,
    imagem: imagem(DAV),
    personagem: personagem(DAV),
    name: "Davina",
    sub: "Poder jovem e coração rebelde",
    emoji: "",
    color: "#7a5cc8",
    description: "Você tem um poder enorme dentro de si e uma vontade ainda maior de decidir o próprio destino. Sensível e rebelde, não aceita ser usad{a} por ninguém e é leal até o fim com quem te trata bem.",
  },
  {
    key: FRE,
    imagem: imagem(FRE),
    personagem: personagem(FRE),
    name: "Freya",
    sub: "A irmã mais velha que finalmente voltou",
    emoji: "",
    color: "#3a8fb0",
    description: "Você é sabedoria, paciência e magia. Passou muito tempo esperando o seu lugar e, quando encontrou, virou o porto seguro de todo mundo, a voz calma que resolve com estudo o que os outros resolvem na força.",
  },
  {
    key: CAM,
    imagem: imagem(CAM),
    personagem: personagem(CAM),
    name: "Cami",
    sub: "A que enxerga o lado bom de todo mundo",
    emoji: "",
    color: "#b5476a",
    description: "Você é empatia e curiosidade: quer entender por que as pessoas são como são, e enxerga humanidade até em quem todo mundo desistiu. Escuta como ninguém, fala a verdade com carinho e é corajos{a} do jeito mais humano possível.",
  },
  {
    key: DAH,
    imagem: imagem(DAH),
    personagem: personagem(DAH),
    name: "Dahlia",
    sub: "Poder, controle e promessas cobradas",
    emoji: "",
    color: "#4a2a5e",
    description: "Você é poder e determinação. Sabe exatamente o que quer, não aceita meio-termo e cobra cada promessa que te fazem. Por trás do controle, existe alguém que só queria nunca ficar sozinh{a}.",
  },
  {
    key: HOP,
    imagem: imagem(HOP),
    personagem: personagem(HOP),
    name: "Hope",
    sub: "Herdeira de um legado pesado, e de um coração enorme",
    emoji: "",
    color: "#c98a3a",
    description: "Você carrega um peso grande e, mesmo assim, escolhe ser boa pessoa. Corajos{a}, artístic{a} e meio solitári{a}, se coloca na frente para proteger os outros e está sempre tentando ser melhor do que a história que herdou.",
  },
  {
    key: JOS,
    imagem: imagem(JOS),
    personagem: personagem(JOS),
    name: "Josh",
    sub: "O amigo engraçado que sobrevive a tudo",
    emoji: "",
    color: "#5a7a9a",
    description: "Você faz piada no meio do caos, é leal até o fim e sobrevive a situações que derrubariam qualquer um. Às vezes insegur{a} por dentro, mas sempre presente para os amigos, e muito mais corajos{a} do que se acha.",
  },
  {
    key: LUC,
    imagem: imagem(LUC),
    personagem: personagem(LUC),
    name: "Lucien",
    sub: "Ambição, charme e planos dentro de planos",
    emoji: "",
    color: "#6b2a2a",
    description: "Você é ambição, elegância e estratégia. Gosta do que é bom, sabe ser encantador{a} quando quer e está sempre pensando três passos à frente. Guarda mágoas antigas e não esquece quem ficou te devendo.",
  },
  {
    key: SOP,
    imagem: imagem(SOP),
    personagem: personagem(SOP),
    name: "Sophie",
    sub: "A que luta pelo seu povo, custe o que custar",
    emoji: "",
    color: "#9a4a2a",
    description: "Você é garra e senso de dever. Coloca a sua comunidade acima de tudo, faz alianças difíceis quando precisa e não descansa até fazer justiça por quem perdeu. Prática, direta e incansável.",
  },
  {
    key: HOL,
    imagem: imagem(HOL),
    personagem: personagem(HOL),
    name: "The Hollow",
    sub: "A força antiga que nunca desiste",
    emoji: "",
    color: "#3a2a4a",
    description: "Você é paciência e persistência levadas ao extremo: quando quer algo, volta de novo e de novo até conseguir. Misterios{a}, persuasiv{a} e difícil de ler, mostra só o que quer e guarda tudo o que sente para si.",
  },
  {
    key: VIN,
    imagem: imagem(VIN),
    personagem: personagem(VIN),
    name: "Vincent",
    sub: "O bruxo relutante que protege a comunidade",
    emoji: "",
    color: "#4a6a5a",
    description: "Você não queria liderar ninguém, mas ninguém faz isso melhor. Tem princípios firmes, desconfia de quem quer poder demais e protege a sua comunidade com sabedoria, mesmo quando preferia estar longe de tudo.",
  },
];

export const ORIGINALS_PERGUNTAS: Pergunta[] = [
  q("familia", "O que família significa para você?", [
    ["klaus", "Tudo. E ai de quem ameaçar a minha."],
    ["hayley", "A que eu escolhi, mais do que a que eu herdei."],
    ["elijah", "Um compromisso que eu mantenho, custe o que custar."],
    ["hope", "Um legado que eu quero honrar, e um peso que eu carrego."],
  ]),
  q("segredo", "Você descobre um segredo grande sobre alguém próximo. O que faz?", [
    ["elijah", "Guardo, e cuido para que não machuque ninguém."],
    ["freya", "Investigo mais a fundo antes de falar qualquer coisa."],
    ["camille", "Tento entender por que a pessoa escondeu isso."],
    ["davina", "Fico com medo e conto para a única pessoa em quem confio."],
  ]),
  q("magoa", "Como você reage quando alguém te magoa?", [
    ["lucien", "Sorrio, espero, e cobro com juros."],
    ["marcel", "Mostro que sou maior do que a mágoa, e construo algo em cima dela."],
    ["rebekah", "Fico com o coração partido e conto para todo mundo."],
    ["hayley", "Engulo, e sigo em frente pelos que dependem de mim."],
  ]),
  q("conselho", "Que tipo de conselho você costuma dar?", [
    ["marcel", "Conquiste o seu lugar. Ninguém vai te dar de graça."],
    ["kol", "Aproveite. A vida é curta, até para quem vive muito."],
    ["freya", "Proteja quem você ama, mesmo que eles não saibam."],
    ["vincent", "Não mexa com o que você não entende."],
  ]),
  q("talento", "No que você é bo{a}?", [
    ["josh", "Em fazer piada no meio do caos."],
    ["davina", "Em aprender coisas difíceis em pouquíssimo tempo."],
    ["kol", "Em irritar as pessoas certas."],
    ["marcel", "Em fazer as pessoas confiarem em mim."],
  ]),
  q("defeito", "Qual é o seu defeito?", [
    ["kol", "Faço coisas imprudentes só para chamar atenção."],
    ["rebekah", "Me apaixono pelas pessoas erradas."],
    ["marcel", "Não sei dividir o que eu construí."],
    ["dahlia", "Quero controlar tudo e todos."],
  ]),
  q("noite", "Uma noite livre. O que você faz?", [
    ["kol", "Saio sem destino e volto com uma história escandalosa."],
    ["sophie", "Fico até tarde no trabalho e depois resolvo os problemas da comunidade."],
    ["hayley", "Fico com quem eu amo, em casa, em silêncio."],
    ["davina", "Saio escondid{a} para ver os amigos."],
  ]),
  q("frase", "Qual destas frases é sua?", [
    ["freya", "Esperei muito tempo para ter uma família. Não vou perder."],
    ["marcel", "Esta cidade é minha. Eu a construí."],
    ["rebekah", "Eu só queria uma vida normal."],
    ["hollow", "Cedo ou tarde, todos vão me ouvir."],
  ]),
  q("lider", "Como você lidera?", [
    ["hayley", "Pelo exemplo, na linha de frente."],
    ["klaus", "Pelo medo, se for preciso. E pelo respeito, se der."],
    ["sophie", "Pela causa. Faço o que for preciso pelo meu povo."],
    ["freya", "Nos bastidores, cuidando de tudo sem aparecer."],
  ]),
  q("liberdade", "O que liberdade significa para você?", [
    ["rebekah", "Viver longe da família por um tempo e ser só eu."],
    ["hollow", "Nunca mais ficar pres{a} a nada nem a ninguém."],
    ["hayley", "Correr sem destino, sem ninguém me prendendo."],
    ["freya", "Não ter mais ninguém controlando a minha vida."],
  ]),
  q("medo", "Qual é o seu maior medo?", [
    ["marcel", "Ser esquecid{a} por quem me criou."],
    ["elijah", "Descobrir que eu sou o monstro da história."],
    ["josh", "Ficar sozinh{a}, sem ninguém que me aceite como eu sou."],
    ["klaus", "Ser abandonad{a} por todos, de novo."],
  ]),
  q("presente", "Qual presente você daria a alguém especial?", [
    ["hayley", "Um lugar seguro para ficar."],
    ["elijah", "Um livro antigo, com uma dedicatória escrita à mão."],
    ["camille", "Uma conversa sincera, daquelas que mudam o dia."],
    ["rebekah", "Uma noite inesquecível, com dança e vestido bonito."],
  ]),
  q("arte", "Qual forma de arte mais combina com você?", [
    ["davina", "Violino, ou qualquer coisa que dê para tocar sozinh{a}."],
    ["rebekah", "Dança, numa festa cheia."],
    ["lucien", "Coisas caras e bem-feitas, que mostram quem eu sou."],
    ["elijah", "Piano clássico."],
  ]),
  q("protecao", "Alguém ameaça uma pessoa que você ama. Você…", [
    ["davina", "Fico com raiva e faço algo que talvez me arrependa."],
    ["vincent", "Tento resolver sem magia, mas, se precisar, uso tudo o que sei."],
    ["klaus", "Faço essa ameaça desaparecer. De um jeito ou de outro."],
    ["kol", "Revido em dobro, só por diversão."],
  ]),
  q("briga", "Numa briga de família, você é quem…", [
    ["freya", "Tenta reunir todo mundo de novo."],
    ["kol", "Joga lenha na fogueira."],
    ["klaus", "Começou a briga."],
    ["dahlia", "Coloca todo mundo no lugar, porque quem manda sou eu."],
  ]),
  q("amor", "Como você ama?", [
    ["klaus", "Intensamente, mas com dificuldade de confiar."],
    ["davina", "Como alguém que ainda está aprendendo."],
    ["elijah", "De longe, por anos, sem dizer nada."],
    ["hope", "Com coragem, mesmo com medo de perder."],
  ]),
  q("bar", "Num bar, você é quem…", [
    ["camille", "Está atrás do balcão, ouvindo a história de todo mundo."],
    ["dahlia", "Observa todos de longe, decidindo quem vale a pena."],
    ["josh", "Faz piada de nervoso e escolhe a próxima música."],
    ["klaus", "Chega tarde e transforma a noite num espetáculo."],
  ]),
  q("heranca", "O que você herdou da sua família?", [
    ["dahlia", "Um poder enorme, e o direito de cobrar o que é meu."],
    ["hope", "Um nome pesado demais para carregar."],
    ["lucien", "Nada. Tudo o que eu tenho, eu conquistei."],
    ["elijah", "Um senso de dever que nunca me abandona."],
  ]),
  q("sozinho", "Quando está sozinh{a}, você…", [
    ["hope", "Desenho, e tento não pensar em tudo o que perdi."],
    ["josh", "Coloco os fones e me desligo do mundo."],
    ["sophie", "Penso no próximo passo do plano."],
    ["rebekah", "Sonho com a vida que eu ainda vou ter."],
  ]),
  q("mentira", "Alguém mentiu para você. Como reage?", [
    ["josh", "Fico magoad{a}, mas perdoo rápido demais."],
    ["lucien", "Anoto. Um dia eu cobro."],
    ["hollow", "Eu já sabia. Também estava mentindo."],
    ["kol", "Minto de volta, e melhor."],
  ]),
  q("comunidade", "O que você faz pelas pessoas à sua volta?", [
    ["lucien", "Ofereço oportunidades, sempre com alguma condição."],
    ["sophie", "Luto por elas, mesmo que precise sujar as mãos."],
    ["vincent", "Protejo, e tento manter todo mundo longe de confusão."],
    ["hayley", "Fico na linha de frente, sem pensar duas vezes."],
  ]),
  q("poder", "Se tivesse um poder enorme, o que faria?", [
    ["sophie", "Usaria para salvar quem eu amo."],
    ["hollow", "Usaria até ninguém mais conseguir me parar."],
    ["camille", "Tentaria entender, antes de usar."],
    ["marcel", "Construiria um lugar onde todos fossem bem-vindos."],
  ]),
  q("controle", "Quanto você gosta de estar no controle?", [
    ["hollow", "Gosto de controlar sem que ninguém perceba."],
    ["vincent", "Prefiro não mandar em nada, mas assumo se for preciso."],
    ["dahlia", "Muito. Tudo fica melhor do meu jeito."],
    ["davina", "Odeio que me controlem, então eu cuido da minha vida."],
  ]),
  q("perdido", "Um amigo está perdido. O que você diz?", [
    ["vincent", "Fique longe do que não é da sua conta, e vai dar tudo certo."],
    ["camille", "Me conta o que está sentindo. A gente entende junto."],
    ["hope", "Você é mais forte do que pensa. Eu sei, porque já estive aí."],
    ["freya", "Vamos com calma. Tudo tem solução se a gente estudar."],
  ]),
  q("sexta", "Sexta à noite. Onde você está?", [
    ["camille", "No bar, trabalhando e conversando com estranhos."],
    ["dahlia", "Em casa, sozinh{a}, exatamente como eu quero."],
    ["josh", "Numa festa, perto da saída, mas me divertindo."],
    ["kol", "Arrumando confusão em algum lugar da cidade."],
  ]),
  q("ambicao", "Qual é a sua ambição?", [
    ["dahlia", "Ter tudo o que me pertence. Inclusive pessoas."],
    ["hope", "Proteger todo mundo, mesmo que custe caro."],
    ["lucien", "Ser [a mais poderosa|o mais poderoso|e mais poderose] da sala."],
    ["hayley", "Dar à minha família uma vida em paz."],
  ]),
  q("insonia", "O que te tira o sono?", [
    ["hope", "Repetir os erros da minha família."],
    ["josh", "Decepcionar os meus amigos."],
    ["sophie", "Não conseguir fazer justiça por quem eu perdi."],
    ["marcel", "Perder tudo o que eu construí."],
  ]),
  q("estilo", "Como é o seu estilo?", [
    ["josh", "Camiseta, fone de ouvido e um moletom confortável."],
    ["lucien", "Roupa sob medida e um relógio caro."],
    ["hollow", "Algo simples e escuro. Não preciso chamar atenção."],
    ["davina", "Vestido leve e um colar que significa muito para mim."],
  ]),
  q("regras", "O que você acha das regras?", [
    ["lucien", "Servem para quem não sabe contorná-las."],
    ["sophie", "Respeito as que protegem o meu povo."],
    ["vincent", "Existem por um motivo. Eu sigo, e cobro de quem não segue."],
    ["freya", "Algumas eu estudo, outras eu reescrevo."],
  ]),
  q("chance", "Você daria uma segunda chance a quem te traiu?", [
    ["sophie", "Se for útil para a causa, sim."],
    ["hollow", "Não. Eu espero, e me vingo."],
    ["camille", "Sim. Todo mundo merece ser ouvido."],
    ["klaus", "Talvez. Mas eu nunca esqueço."],
  ]),
  q("passado", "Como você lida com o passado?", [
    ["hollow", "Volto, de novo e de novo, até conseguir o que quero."],
    ["vincent", "Tento deixar para trás, mas ele sempre me encontra."],
    ["dahlia", "Guardo cada promessa que me fizeram, e cobro."],
    ["elijah", "Carrego com dignidade, mesmo pesando."],
  ]),
  q("lar", "O que faz um lugar virar lar?", [
    ["vincent", "Uma comunidade unida, em que um cuida do outro."],
    ["camille", "Gente com quem dá para conversar de verdade."],
    ["hope", "Estar perto de quem sobrou da minha família."],
    ["rebekah", "Um lugar onde eu possa finalmente ser feliz."],
  ]),
];

export const ORIGINALS: TesteDef = {
  id: "originals",
  titulo: "The Originals",
  pergunta: "Quem você seria em The Originals?",
  descricao: "Klaus, Elijah, Rebekah, Kol, Hayley, Marcel, Davina, Hope e mais: descubra quem de Nova Orleans tem o seu jeito.",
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
