/**
 * Teste "Quem você seria em The Originals?". Formato "categorias".
 * São 16 personagens.
 * Formato de perfil (ver perfil.ts): 18 perguntas sobre o jeito de quem responde, sem nada da história, e o resultado é o personagem
 * com o perfil mais parecido.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import type { Categoria, Pergunta, TesteDef } from "./comum";
import { calcularPerfil, montarPerfil, pergunta, type Perfil } from "./perfil";

const KLA = "klaus", ELI = "elijah", REB = "rebekah", KOL = "kol", HAY = "hayley", MAR = "marcel", DAV = "davina", FRE = "freya";
const CAM = "camille", DAH = "dahlia", HOP = "hope", JOS = "josh", LUC = "lucien", SOP = "sophie", HOL = "hollow", VIN = "vincent";
const TODOS = [KLA, ELI, REB, KOL, HAY, MAR, DAV, FRE, CAM, DAH, HOP, JOS, LUC, SOP, HOL, VIN];

/** Medalhões em public/images/testes/originals/<key>.webp. Ao salvar um novo, acrescente aqui. */
const IMAGENS = new Set<string>(TODOS);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/originals/${key}.webp` : undefined);
/** Recortes dos personagens (sem fundo) em public/images/testes/originals/personagens/<key>.webp. */
const PERSONAGENS = new Set<string>(TODOS);
const personagem = (key: string) => (PERSONAGENS.has(key) ? `/images/testes/originals/personagens/${key}.webp` : undefined);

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
    description: "Você é ambição, elegância e estratégia. Gosta do que é bom, sabe ser [encantadora|encantador|encantadore] quando quer e está sempre pensando três passos à frente. Guarda mágoas antigas e não esquece quem ficou te devendo.",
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

/** 18 perguntas sobre o jeito de quem responde, 3 por traço, sem nada da história. */
export const ORIGINALS_PERGUNTAS: Pergunta[] = [
  pergunta("o1", "ousadia", "Uma festa de máscaras num casarão antigo, cheia de desconhecidos. Você…", [
    [-2, "Recuso o convite. Não conheço ninguém."],
    [-1, "Vou, mas fico perto de quem conheço."],
    [1, "Vou e circulo para ver quem está lá."],
    [2, "Vou sem máscara, só para chamar atenção."],
  ]),
  pergunta("o2", "ousadia", "Alguém poderoso te desafia na frente de todos. Você…", [
    [-2, "Abaixo a cabeça e saio dali."],
    [-1, "Respondo depois, com calma e em particular."],
    [1, "Respondo na hora, mas com cuidado."],
    [2, "Aceito o desafio ali mesmo."],
  ]),
  pergunta("o3", "ousadia", "Você recebe uma proposta arriscada que pode mudar a sua vida. Você…", [
    [-2, "Recuso. Prefiro o que já conheço."],
    [-1, "Peço um tempo e provavelmente recuso."],
    [1, "Aceito, depois de entender os riscos."],
    [2, "Aceito antes de ouvir o resto."],
  ]),
  pergunta("s1", "social", "Uma noite livre no Bairro Francês. Você…", [
    [-2, "Fico em casa, longe do barulho."],
    [-1, "Um jantar tranquilo com uma pessoa só."],
    [1, "Um bar com música ao vivo e alguns amigos."],
    [2, "Desfile, festa de rua e gente até amanhecer."],
  ]),
  pergunta("s2", "social", "Como as pessoas costumam te descrever logo que te conhecem?", [
    [-2, "Fechad{a}. Difícil de ler."],
    [-1, "Na sua, mas educad{a}."],
    [1, "Simpátic{a} e fácil de conversar."],
    [2, "A alma da festa."],
  ]),
  pergunta("s3", "social", "Você está passando por uma fase difícil. Você…", [
    [-2, "Some do mapa até melhorar."],
    [-1, "Conta para uma pessoa só."],
    [1, "Chama alguns amigos para distrair."],
    [2, "Enche a casa de gente. Sozinh{a} é pior."],
  ]),
  pergunta("c1", "coracao", "Alguém que você ama fez uma coisa errada. O que pesa mais?", [
    [-2, "O que a pessoa fez. Erro é erro."],
    [-1, "O erro, mas considero o contexto."],
    [1, "O que sinto pela pessoa, mas o erro conta."],
    [2, "O amor. Eu perdoo quase tudo."],
  ]),
  pergunta("c2", "coracao", "Quando você está com raiva, todo mundo…", [
    [-2, "Nem percebe. Eu guardo tudo."],
    [-1, "Percebe só pelo silêncio."],
    [1, "Percebe pela cara e pelo tom."],
    [2, "Fica sabendo na hora, e em alto volume."],
  ]),
  pergunta("c3", "coracao", "Uma decisão grande precisa ser tomada até amanhã. Você…", [
    [-2, "Analiso os fatos e ignoro o que sinto."],
    [-1, "Faço uma lista e consulto a minha intuição no fim."],
    [1, "Vou pelo que sinto e confiro se faz sentido."],
    [2, "Sigo o coração, mesmo que pareça loucura."],
  ]),
  pergunta("r1", "ordem", "Como você lida com um inimigo?", [
    [-2, "Reajo na hora, do jeito que der."],
    [-1, "Penso um pouco e ajo."],
    [1, "Monto um plano antes de qualquer passo."],
    [2, "Tenho um plano, um plano B e um plano C."],
  ]),
  pergunta("r2", "ordem", "Sua agenda da semana é…", [
    [-2, "Não existe. Cada dia é uma surpresa."],
    [-1, "Só os compromissos importantes."],
    [1, "Organizada, com espaço para imprevistos."],
    [2, "Detalhada hora a hora."],
  ]),
  pergunta("r3", "ordem", "Você vai dar uma festa. Como prepara?", [
    [-2, "Chamo o pessoal na hora e vejo o que acontece."],
    [-1, "Compro umas coisas no mesmo dia."],
    [1, "Organizo lista de convidados e cardápio."],
    [2, "Planejo cada detalhe semanas antes."],
  ]),
  pergunta("b1", "bondade", "Um desconhecido pede abrigo numa noite de tempestade. Você…", [
    [-2, "Não abro a porta. Não é problema meu."],
    [-1, "Indico um lugar para ele ir."],
    [1, "Deixo entrar, com um olho nele."],
    [2, "Abro a porta, preparo um chá e arrumo a cama."],
  ]),
  pergunta("b2", "bondade", "Você pode ganhar muito, mas alguém perderia com isso. Você…", [
    [-2, "Ganho. O mundo é assim."],
    [-1, "Ganho e tento compensar a pessoa depois."],
    [1, "Procuro um jeito de ninguém sair perdendo."],
    [2, "Abro mão. Não vale o mal que causa."],
  ]),
  pergunta("b3", "bondade", "O que vem primeiro para você?", [
    [-2, "Eu."],
    [-1, "Eu, e depois quem eu escolhi."],
    [1, "Quem eu amo, depois eu."],
    [2, "Qualquer um que precise, mesmo quem eu nem conheço."],
  ]),
  pergunta("l1", "lideranca", "Num grupo sem rumo, você…", [
    [-2, "Espero alguém decidir."],
    [-1, "Apoio quem tiver a melhor ideia."],
    [1, "Dou a direção, mas escuto todo mundo."],
    [2, "Assumo, e quem não gostar que saia."],
  ]),
  pergunta("l2", "lideranca", "Quando alguém te dá uma ordem, você…", [
    [-2, "Cumpro sem discutir."],
    [-1, "Cumpro e falo depois se não concordei."],
    [1, "Questiono antes de cumprir."],
    [2, "Só cumpro se eu concordar."],
  ]),
  pergunta("l3", "lideranca", "Qual lugar você prefere ocupar?", [
    [-2, "Nos bastidores, sem atenção."],
    [-1, "Ao lado de quem manda, como conselheir{a}."],
    [1, "Dividindo o comando com alguém de confiança."],
    [2, "No trono."],
  ]),
];

/** Perfil de cada personagem: [ousadia, social, coração, ordem, bondade, liderança], de -2 a 2 (ver perfil.ts). */
const PERFIS: Record<string, Perfil> = {
  klaus: [2, 0, 2, -1, -2, 2],
  elijah: [0, 0, -1, 2, 1, 1],
  rebekah: [2, 1, 2, -2, 0, 0],
  kol: [2, 1, 0, -2, -2, -1],
  hayley: [2, 0, 1, -1, 1, 1],
  marcel: [1, 2, 0, 1, 0, 2],
  davina: [1, -1, 2, -1, 0, -1],
  freya: [-1, -1, 0, 2, 2, 0],
  camille: [-1, 1, 1, 0, 2, -1],
  dahlia: [1, -1, -2, 2, -2, 2],
  hope: [2, -2, 1, 0, 2, 0],
  josh: [0, 2, 1, -1, 1, -2],
  lucien: [1, 1, -2, 2, -1, 1],
  sophie: [1, 0, 0, 1, 2, 2],
  hollow: [0, -2, -2, 2, -2, 1],
  vincent: [0, -1, -1, 1, 2, 1],
};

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
  montar: (rand) => montarPerfil(ORIGINALS_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularPerfil(escolhas, PERFIS);
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
