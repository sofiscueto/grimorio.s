/**
 * Teste "Quem você seria em Crepúsculo?" (universo da saga Crepúsculo). Formato "categorias".
 * São 27 personagens (Cullen, matilha, Volturi, nômades e a família Swan).
 * Formato de perfil (ver perfil.ts): 18 perguntas sobre o jeito de quem responde, sem nada da história, e o resultado é o personagem
 * com o perfil mais parecido.
 * Palavras que mudam com o gênero vêm marcadas como no Meio-Sangue ({a}), ver genderize.
 */

import type { Categoria, Pergunta, TesteDef } from "./comum";
import { calcularPerfil, montarPerfil, pergunta, type Perfil } from "./perfil";

const BEL = "bella", EDW = "edward", JAC = "jacob", ALI = "alice", ROS = "rosalie", CAR = "carlisle";
const REN = "renesmee", ESM = "esme", JAS = "jasper", EMM = "emmett";
const SAM = "sam", SET = "seth", LEA = "leah", QUI = "quil", PAU = "paul", EMB = "embry";
const ARO = "aro", CAI = "caius", MAR = "marcus", JAM = "james", VIC = "victoria", LAU = "laurent";
const JAN = "jane", ALE = "alec";
const CHA = "charlie", REE = "renee", BIL = "billy";

/** Ilustrações já salvas em public/images/testes/crepusculo/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([
  "alec", "alice", "aro", "bella", "billy", "caius", "carlisle", "charlie", "edward", "embry", "emmett", "esme", "jacob", "james", "jane", "jasper", "laurent", "leah", "marcus", "paul", "quil", "renee", "renesmee", "rosalie", "sam", "seth", "victoria",
]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/crepusculo/${key}.webp` : undefined);
/** Recortes dos personagens (PNG sem fundo) em public/images/testes/crepusculo/personagens/<key>.webp. */
const PERSONAGENS = new Set<string>([
  "alec", "alice", "aro", "bella", "billy", "caius", "carlisle", "charlie", "edward", "embry", "emmett", "esme", "jacob", "james", "jane", "jasper", "laurent", "leah", "marcus", "paul", "quil", "renee", "renesmee", "rosalie", "sam", "seth", "victoria",
]);
const personagem = (key: string) => (PERSONAGENS.has(key) ? `/images/testes/crepusculo/personagens/${key}.webp` : undefined);

const p = (key: string, name: string, sub: string, color: string, description: string): Categoria => ({
  key,
  name,
  sub,
  emoji: "",
  color,
  description,
  imagem: imagem(key),
  personagem: personagem(key),
});

export const CREPUSCULO_CATEGORIAS: Categoria[] = [
  p(BEL, "Bella Swan", "A humana que escolheu o próprio destino", "#6b7fa8", "Você é [observadora|observador|observadore], reservad{a} e muito mais [corajosa|corajoso|corajose] do que parece. Não liga para ser o centro das atenções, mas quando decide algo, vai até o fim, nem que seja contra o mundo inteiro."),
  p(EDW, "Edward Cullen", "O vampiro que lê mentes", "#8b1a2b", "Você é intens{a}, cult{a} e romântic{a}, com uma alma meio antiga. Pensa demais, se cobra demais e protege quem ama com todas as forças, às vezes até demais."),
  p(JAC, "Jacob Black", "O lobo de La Push", "#a0632b", "Você é calor humano em pessoa. Leal, divertid{a} e impulsiv{a}, faz qualquer um se sentir em casa, ama a sua matilha e não esconde o que sente."),
  p(ALI, "Alice Cullen", "A vampira que vê o futuro", "#c76aa6", "Você é energia, otimismo e estilo. Animad{a} e intuitiv{a}, adora organizar uma festa, dar conselhos de moda e parece sempre saber o que vai acontecer antes de todo mundo."),
  p(ROS, "Rosalie Hale", "A vampira que queria ser humana", "#c9a227", "Você é forte, sincer{a} e não tem medo de dizer o que pensa. Parece fri{a} por fora, mas é ferozmente leal à família e guarda um coração que sonha com uma vida simples."),
  p(CAR, "Carlisle Cullen", "O médico que escolheu a compaixão", "#7a9e8e", "Você é calma, sabedoria e compaixão. Seren{a} e paciente, cuida de todo mundo, acolhe quem não tem para onde ir e acredita que ninguém está condenado a ser o que nasceu."),
  p(REN, "Renesmee Cullen", "A meio-vampira que une dois mundos", "#b5654a", "Você é curiosidade e doçura. Aprende tudo rápido, encanta quem chega perto e tem o dom de unir pessoas que pareciam não ter nada em comum."),
  p(ESM, "Esme Cullen", "O coração da família Cullen", "#c48a5a", "Você é acolhimento puro. [Carinhosa|Carinhoso|Carinhose] e criativ{a}, transforma qualquer lugar num lar e ama sem pedir nada em troca, como se todo mundo fosse da família."),
  p(JAS, "Jasper Hale", "O vampiro que sente o que os outros sentem", "#8a7a4a", "Você é [calma|calmo|calme] por fora e intens{a} por dentro. Sente o clima de qualquer ambiente, pensa como estrategista e luta todos os dias para ser melhor do que o seu passado."),
  p(EMM, "Emmett Cullen", "O irmão mais forte (e mais divertido)", "#4a6a8a", "Você é força e bom humor. Competitiv{a}, [brincalhona|brincalhão|brincalhone] de coração e sempre pront{a} para uma aposta, transforma qualquer briga em diversão e protege a família sem pensar duas vezes."),
  p(SAM, "Sam Uley", "O alfa da matilha", "#5a4a3a", "Você é responsabilidade e liderança. Carrega o peso das decisões difíceis, protege o seu povo acima de tudo e assume a culpa quando algo dá errado."),
  p(SET, "Seth Clearwater", "O lobo mais gentil de La Push", "#c9a66b", "Você é otimismo e gentileza. Faz amizade com todo mundo, até com quem os outros desconfiam, e acredita de verdade que dá para todos se darem bem."),
  p(LEA, "Leah Clearwater", "A única loba da matilha", "#7a8a9a", "Você é forte, rápid{a} e não tem papas na língua. Já se machucou muito e aprendeu a se proteger, mas por trás da armadura existe alguém leal e muito [corajosa|corajoso|corajose]."),
  p(QUI, "Quil Ateara", "O lobo brincalhão e dedicado", "#d08a3a", "Você é leveza e dedicação. Faz piada de tudo, adora crianças e, quando escolhe cuidar de alguém, cuida para sempre."),
  p(PAU, "Paul Lahote", "O lobo de pavio curto", "#8a3a2a", "Você é pura intensidade. Explode rápido, fala o que pensa e não leva desaforo para casa, mas é leal à matilha e se acalma tão rápido quanto esquenta."),
  p(EMB, "Embry Call", "O amigo leal e silencioso", "#6a7a5a", "Você é lealdade sem barulho. Discret{a} e [observadora|observador|observadore], está sempre ao lado dos amigos, fala pouco e aparece quando mais precisam."),
  p(ARO, "Aro", "O líder carismático dos Volturi", "#6a1a2a", "Você é carisma e ambição. Encanta todo mundo com a sua curiosidade, adora conhecer pessoas talentosas e sempre sabe mais do que deixa transparecer."),
  p(CAI, "Caius", "O Volturi das regras", "#3a3a4a", "Você é firmeza e disciplina. Acredita que regras existem para ser cumpridas, não tem paciência para desculpas e mantém tudo sob controle."),
  p(MAR, "Marcus", "O Volturi que enxerga os laços", "#5a5a6a", "Você é profundidade e melancolia. Percebe os laços entre as pessoas antes de todo mundo, fala pouco e carrega uma saudade que ninguém entende direito."),
  p(JAN, "Jane", "A guarda mais temida dos Volturi", "#7a1f2b", "Você é lealdade absoluta e intensidade. Parece frágil, mas ninguém se atreve a te desafiar duas vezes, e quem você escolhe seguir tem você até o fim."),
  p(ALE, "Alec", "O gêmeo silencioso dos Volturi", "#3a2a3a", "Você é calma e eficiência. Fala pouco, faz o que precisa ser feito sem alarde e prefere observar do que ser o centro das atenções."),
  p(JAM, "James", "O rastreador", "#4a3a2a", "Você é foco e competitividade. Ama um desafio, não desiste de uma pista e transforma qualquer coisa num jogo que precisa vencer."),
  p(VIC, "Victoria", "A vampira que ninguém alcança", "#c0451f", "Você é instinto e lealdade intensa. Escapa de qualquer situação, nunca esquece quem ama e vai até o fim pelo que sente."),
  p(LAU, "Laurent", "O diplomata nômade", "#6a5a3a", "Você é jogo de cintura. Elegante e [diplomática|diplomático|diplomátique], sabe conversar com qualquer um, avalia o terreno antes de agir e sempre encontra uma saída."),
  p(CHA, "Charlie Swan", "O chefe de polícia de Forks", "#5a6a7a", "Você é proteção de poucas palavras. Simples, honest{a} e [protetora|protetor|protetore], demonstra amor com atitudes, adora uma pescaria e nunca deixa faltar nada para quem ama."),
  p(REE, "Renée", "O espírito livre", "#e09a5a", "Você é liberdade e entusiasmo. Muda de hobby toda semana, ama o sol e a aventura e vive cada dia como uma novidade, com um coração enorme."),
  p(BIL, "Billy Black", "O guardião das lendas quileutes", "#7a5a3a", "Você é sabedoria e tradição. Guarda as histórias da sua família, dá conselhos certeiros e sabe que o passado ensina a cuidar do futuro."),
];

/** 18 perguntas sobre o jeito de quem responde, 3 por traço, sem nada da história. */
export const CREPUSCULO_PERGUNTAS: Pergunta[] = [
  pergunta("o1", "ousadia", "Uma trilha na floresta que ninguém usa há anos. Você…", [
    [-2, "Fico na estrada, obrigad{a}."],
    [-1, "Entro um pouco e volto."],
    [1, "Vou, levando um mapa."],
    [2, "Vou até o fim, de preferência correndo."],
  ]),
  pergunta("o2", "ousadia", "Pular de um penhasco no mar. Você…", [
    [-2, "Nunca."],
    [-1, "Só olho os outros pularem."],
    [1, "Pulo, depois de ver alguém fazer primeiro."],
    [2, "Sou a primeira pessoa a pular."],
  ]),
  pergunta("o3", "ousadia", "Você tem a chance de recomeçar a vida numa cidade onde não conhece ninguém. Você…", [
    [-2, "Fico onde estou."],
    [-1, "Penso por meses e talvez vá."],
    [1, "Vou, com um plano de volta."],
    [2, "Faço as malas hoje."],
  ]),
  pergunta("s1", "social", "Um dia de chuva sem nada para fazer. Você…", [
    [-2, "Fico sozinh{a} com um livro."],
    [-1, "Chamo uma pessoa para ver um filme."],
    [1, "Junto um grupo para jogar alguma coisa."],
    [2, "Organizo uma festa mesmo com chuva."],
  ]),
  pergunta("s2", "social", "Primeiro dia numa escola nova. Você…", [
    [-2, "Torço para ninguém me notar."],
    [-1, "Falo só com quem falar comigo."],
    [1, "Puxo conversa com quem senta perto."],
    [2, "No fim do dia, já fiz um grupo."],
  ]),
  pergunta("s3", "social", "Seu jeito de se divertir é…", [
    [-2, "Sozinh{a}, em silêncio."],
    [-1, "Com uma ou duas pessoas próximas."],
    [1, "Com o grupo de sempre."],
    [2, "Com o máximo de gente possível."],
  ]),
  pergunta("c1", "coracao", "Você se apaixona…", [
    [-2, "Raramente, e com muita desconfiança."],
    [-1, "Devagar, depois de conhecer bem."],
    [1, "Fácil, mas com os pés no chão."],
    [2, "Inteir{a}, e para sempre."],
  ]),
  pergunta("c2", "coracao", "Uma pessoa querida vai embora da cidade. Você…", [
    [-2, "Desejo boa sorte e sigo."],
    [-1, "Sinto falta, mas me acostumo."],
    [1, "Fico mal por um tempo."],
    [2, "Sinto como se faltasse um pedaço de mim."],
  ]),
  pergunta("c3", "coracao", "Numa discussão, você usa mais…", [
    [-2, "Argumentos frios."],
    [-1, "Fatos, com um pouco de emoção."],
    [1, "O que eu sinto, com alguns fatos."],
    [2, "O coração aberto, sem filtro."],
  ]),
  pergunta("r1", "ordem", "Uma viagem de fim de semana para a praia. Você…", [
    [-2, "Vou com a roupa do corpo."],
    [-1, "Jogo umas coisas na mochila na hora de sair."],
    [1, "Faço a mala na véspera."],
    [2, "Tenho uma lista e reservas feitas há semanas."],
  ]),
  pergunta("r2", "ordem", "Regras, para você, são…", [
    [-2, "Sugestões."],
    [-1, "Úteis, mas dá para quebrar algumas."],
    [1, "Importantes, com exceções."],
    [2, "Feitas para serem seguidas."],
  ]),
  pergunta("r3", "ordem", "Como é a sua rotina?", [
    [-2, "Não tenho rotina."],
    [-1, "Mais ou menos, depende do dia."],
    [1, "Tenho, e gosto dela."],
    [2, "Igual todo dia, do jeito que eu gosto."],
  ]),
  pergunta("b1", "bondade", "Alguém que você mal conhece está em perigo. Você…", [
    [-2, "Não me meto."],
    [-1, "Chamo ajuda e me afasto."],
    [1, "Ajudo como der."],
    [2, "Me arrisco para tirar a pessoa de lá."],
  ]),
  pergunta("b2", "bondade", "Você tem algo que todo mundo quer. Você…", [
    [-2, "Guardo para mim."],
    [-1, "Divido com quem me der algo em troca."],
    [1, "Divido com quem eu gosto."],
    [2, "Divido com todo mundo."],
  ]),
  pergunta("b3", "bondade", "Para você, vencer…", [
    [-2, "É o que importa, de qualquer jeito."],
    [-1, "É bom, se não machucar ninguém próximo."],
    [1, "Só vale se for justo."],
    [2, "Não vale nada se alguém sair ferido."],
  ]),
  pergunta("l1", "lideranca", "Num grupo, você costuma ser…", [
    [-2, "Quem acompanha."],
    [-1, "Quem apoia quem lidera."],
    [1, "Quem dá a ideia que o grupo segue."],
    [2, "Quem lidera."],
  ]),
  pergunta("l2", "lideranca", "Uma decisão difícil precisa ser tomada pelo grupo. Você…", [
    [-2, "Deixo os outros decidirem."],
    [-1, "Dou minha opinião se me perguntarem."],
    [1, "Puxo a conversa até chegar numa decisão."],
    [2, "Decido e assumo as consequências."],
  ]),
  pergunta("l3", "lideranca", "O que você sente quando todo mundo olha para você esperando uma resposta?", [
    [-2, "Vontade de sumir."],
    [-1, "Desconforto, mas respondo."],
    [1, "Responsabilidade, e gosto disso."],
    [2, "Que estou no meu lugar."],
  ]),
];

/** Perfil de cada personagem: [ousadia, social, coração, ordem, bondade, liderança], de -2 a 2 (ver perfil.ts). */
const PERFIS: Record<string, Perfil> = {
  bella: [1, -2, 1, 0, 1, -1],
  edward: [0, -1, 2, 1, 1, 0],
  jacob: [2, 1, 2, -1, 1, 0],
  alice: [1, 2, 1, 1, 1, 1],
  rosalie: [0, 0, -1, 1, -1, 1],
  carlisle: [-1, 0, 0, 1, 2, 1],
  renesmee: [0, 1, 1, 0, 1, -2],
  esme: [-1, 1, 2, 0, 2, 0],
  jasper: [-1, -1, -1, 2, 0, 1],
  emmett: [2, 2, 0, -2, 0, 0],
  sam: [0, 0, -1, 1, 1, 2],
  seth: [1, 2, 1, 0, 2, -1],
  leah: [1, -1, -1, 0, -1, 0],
  quil: [1, 1, 1, -1, 2, -1],
  paul: [2, 0, 2, -2, -1, -1],
  embry: [0, -2, 0, 0, 1, -1],
  aro: [0, 2, -1, 1, -2, 2],
  caius: [-1, -1, -2, 2, -2, 2],
  marcus: [-2, -2, 2, 0, 0, 0],
  jane: [1, -1, -1, 1, -2, 0],
  alec: [-1, -2, -2, 1, -1, -1],
  james: [2, -1, -1, 1, -2, 1],
  victoria: [2, -1, 2, -1, -2, 1],
  laurent: [-1, 1, -2, 0, -1, -1],
  charlie: [-1, -2, -1, 1, 1, 0],
  renee: [2, 1, 1, -2, 0, -1],
  billy: [-1, 0, 0, 2, 1, 1],
};

export const CREPUSCULO: TesteDef = {
  id: "crepusculo",
  titulo: "Crepúsculo",
  pergunta: "Quem você seria em Crepúsculo?",
  descricao: "Os Cullen, a matilha de La Push, os Volturi, os nômades e a família Swan: descubra com quem você mais se parece entre 27 personagens de Forks.",
  emoji: "",
  cor: "#8b1a2b",
  formato: "categorias",
  grupo: "universo",
  usaGenero: true,
  categorias: CREPUSCULO_CATEGORIAS,
  aviso: "Não tem relação com Stephenie Meyer nem com os estúdios dos filmes. Crepúsculo pertence aos seus donos.",
  montar: (rand) => montarPerfil(CREPUSCULO_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularPerfil(escolhas, PERFIS);
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
