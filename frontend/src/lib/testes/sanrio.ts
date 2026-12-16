/**
 * Teste "Qual personagem da Sanrio você seria?". Formato "categorias".
 * São 12 personagens.
 * Formato de perfil (ver perfil.ts): 18 perguntas sobre o jeito de quem responde, sem nada da história, e o resultado é o personagem
 * com o perfil mais parecido.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import type { Categoria, Pergunta, TesteDef } from "./comum";
import { calcularPerfil, montarPerfil, pergunta, type Perfil } from "./perfil";

const KIT = "kitty", MEL = "melody", KUR = "kuromi", CIN = "cinnamoroll", POM = "pompompurin", KER = "keroppi", POC = "pochacco", BAD = "badtz";
const GUD = "gudetama", CHO = "chococat", LAL = "lala", KIK = "kiki";
const TODOS = [KIT, MEL, KUR, CIN, POM, KER, POC, BAD, GUD, CHO, LAL, KIK];

/** Medalhões em public/images/testes/sanrio/<key>.webp. Ao salvar um novo, acrescente aqui. */
const IMAGENS = new Set<string>(TODOS);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/sanrio/${key}.webp` : undefined);
/** Recortes dos personagens (sem fundo) em public/images/testes/sanrio/personagens/<key>.webp. */
const PERSONAGENS = new Set<string>(TODOS);
const personagem = (key: string) => (PERSONAGENS.has(key) ? `/images/testes/sanrio/personagens/${key}.webp` : undefined);

export const SANRIO_CATEGORIAS: Categoria[] = [
  {
    key: KIT,
    imagem: imagem(KIT),
    personagem: personagem(KIT),
    name: "Hello Kitty",
    sub: "A amiga gentil de todo mundo",
    emoji: "🎀",
    color: "#e8384f",
    description: "Você é gentileza, carinho e amizade para todo mundo. Adora fazer coisas para os outros, como um bolo ou um presente feito à mão, e tem o dom de deixar qualquer pessoa à vontade.",
  },
  {
    key: MEL,
    imagem: imagem(MEL),
    personagem: personagem(MEL),
    name: "My Melody",
    sub: "Doce, sincera e um pouquinho distraída",
    emoji: "🌸",
    color: "#f28cb8",
    description: "Você é doçura e sinceridade: fala o que sente, confia nas pessoas e leva a vida com leveza. Às vezes é distraíd{a}, mas o seu coração bom conquista todo mundo.",
  },
  {
    key: KUR,
    imagem: imagem(KUR),
    personagem: personagem(KUR),
    name: "Kuromi",
    sub: "Rebelde por fora, fofa por dentro",
    emoji: "💀",
    color: "#5b3f8f",
    description: "Você tem pose de rebelde, gosta de preto e não leva desaforo, mas por dentro é fof{a}, romântic{a} e escreve tudo num diário. Leal com os seus, só não deixa todo mundo ver esse lado.",
  },
  {
    key: CIN,
    imagem: imagem(CIN),
    personagem: personagem(CIN),
    name: "Cinnamoroll",
    sub: "Tímido, fofo e voando nas nuvens",
    emoji: "☁️",
    color: "#7fc4f0",
    description: "Você é tímid{a} no começo, mas quando se solta é a pessoa mais fofa do mundo. Adora um café com doce, uma tarde tranquila com amigos e vive com a cabeça nas nuvens (no bom sentido).",
  },
  {
    key: POM,
    imagem: imagem(POM),
    personagem: personagem(POM),
    name: "Pompompurin",
    sub: "Calmo, preguiçoso e sempre de bom humor",
    emoji: "🍮",
    color: "#e0b030",
    description: "Você é calma e bom humor: ama cochilar, comer bem e ficar de boa. Não se estressa por pouca coisa, é ótim{a} companhia para qualquer programa e transforma qualquer dia num dia tranquilo.",
  },
  {
    key: KER,
    imagem: imagem(KER),
    personagem: personagem(KER),
    name: "Keroppi",
    sub: "Animado, aventureiro e cheio de amigos",
    emoji: "🐸",
    color: "#3fa84a",
    description: "Você é animação e aventura: adora nadar, sair, inventar programas e conhecer gente. Alegre e corajos{a}, é [aquela|aquele|aquele] amig{a} que sempre topa tudo e deixa qualquer passeio mais divertido.",
  },
  {
    key: POC,
    imagem: imagem(POC),
    personagem: personagem(POC),
    name: "Pochacco",
    sub: "Esportista, curioso e sem parar quieto",
    emoji: "🏀",
    color: "#4a7fd0",
    description: "Você é energia, curiosidade e espírito esportivo. Não para quiet{a}, quer experimentar tudo, adora um jogo e encara cada dia como uma chance de descobrir alguma coisa nova.",
  },
  {
    key: BAD,
    imagem: imagem(BAD),
    personagem: personagem(BAD),
    name: "Badtz-Maru",
    sub: "O travesso que quer mandar em tudo",
    emoji: "🐧",
    color: "#2a2a3a",
    description: "Você é travess{a}, sarcástic{a} e tem um jeito meio marrento que todo mundo adora. Sonha grande, quer ser o chefe de tudo e, por trás da cara fechada, é um amor de pessoa.",
  },
  {
    key: GUD,
    imagem: imagem(GUD),
    personagem: personagem(GUD),
    name: "Gudetama",
    sub: "Preguiçoso, sincero e sem pressa de nada",
    emoji: "",
    color: "#f2a93b",
    description: "Você é a preguiça em pessoa, e não tem vergonha disso. Fala o que pensa sem rodeios, não liga para a pressa do mundo e acha que quase tudo pode esperar. No fundo, é sincer{a} como ninguém e diverte todo mundo sem nem tentar.",
  },
  {
    key: CHO,
    imagem: imagem(CHO),
    personagem: personagem(CHO),
    name: "Chococat",
    sub: "Esperto, observador e sempre bem informado",
    emoji: "",
    color: "#6b4f3a",
    description: "Você é inteligência e curiosidade: fica sabendo de tudo antes de todo mundo, adora aprender e tem resposta para quase qualquer pergunta. Às vezes se perde nas próprias ideias, mas está sempre pront{a} para ajudar com o que sabe.",
  },
  {
    key: LAL,
    imagem: imagem(LAL),
    personagem: personagem(LAL),
    name: "Lala",
    sub: "Sonhadora, delicada e cheia de arte",
    emoji: "",
    color: "#e58fc4",
    description: "Você é sensibilidade e imaginação: desenha, escreve, enfeita tudo e faz pedidos para as estrelas. Sente tudo com intensidade, se emociona fácil e enxerga beleza onde ninguém mais vê.",
  },
  {
    key: KIK,
    imagem: imagem(KIK),
    personagem: personagem(KIK),
    name: "Kiki",
    sub: "Curioso, inventivo e de olho nas estrelas",
    emoji: "",
    color: "#6f9be0",
    description: "Você é curiosidade e invenção: quer entender como tudo funciona, tem ideias o tempo todo e sonha em ir cada vez mais longe. Espontâne{a} e um pouco impulsiv{a}, transforma qualquer dúvida numa aventura.",
  },
];

/** 18 perguntas sobre o jeito de quem responde, 3 por traço, sem nada da história. */
export const SANRIO_PERGUNTAS: Pergunta[] = [
  pergunta("o1", "ousadia", "Um brinquedo novo no parque, que ninguém testou ainda. Você…", [
    [-2, "Espero uns meses para ver se é seguro."],
    [-1, "Olho os outros irem primeiro."],
    [1, "Vou, segurando a mão de alguém."],
    [2, "Sou a primeira pessoa da fila."],
  ]),
  pergunta("o2", "ousadia", "Uma comida que você nunca viu no cardápio. Você…", [
    [-2, "Peço o de sempre."],
    [-1, "Provo do prato de alguém."],
    [1, "Peço, mas com um acompanhamento conhecido."],
    [2, "Peço a mais estranha de todas."],
  ]),
  pergunta("o3", "ousadia", "Alguém te chama para uma aventura sem destino. Você…", [
    [-2, "Fico em casa, quentinh{a}."],
    [-1, "Pergunto mil detalhes antes."],
    [1, "Vou, levando um lanche."],
    [2, "Já estou na porta."],
  ]),
  pergunta("s1", "social", "Seu aniversário ideal é…", [
    [-2, "Em casa, sem festa."],
    [-1, "Com uma ou duas pessoas especiais."],
    [1, "Com os amigos de sempre."],
    [2, "Festa grande, com todo mundo convidado."],
  ]),
  pergunta("s2", "social", "No recreio, você…", [
    [-2, "Fico lendo num cantinho."],
    [-1, "Converso com o melhor amigo."],
    [1, "Brinco com o grupo."],
    [2, "Conheço todo mundo e todo mundo me conhece."],
  ]),
  pergunta("s3", "social", "Uma tarde livre perfeita é…", [
    [-2, "Sozinh{a}, sem ninguém para conversar."],
    [-1, "Um chá com uma pessoa querida."],
    [1, "Um piquenique com amigos."],
    [2, "Um passeio com um monte de gente."],
  ]),
  pergunta("c1", "coracao", "Você ganha um presente feito à mão. Você…", [
    [-2, "Agradeço e guardo."],
    [-1, "Fico contente e agradeço."],
    [1, "Fico emocionad{a} e guardo com carinho."],
    [2, "Choro de alegria."],
  ]),
  pergunta("c2", "coracao", "Para escolher um presente para alguém, você pensa…", [
    [-2, "No que é mais útil."],
    [-1, "No que a pessoa precisa, com um toque pessoal."],
    [1, "No que vai deixar a pessoa feliz."],
    [2, "Em algo que faça a pessoa chorar de emoção."],
  ]),
  pergunta("c3", "coracao", "Quando alguém está triste perto de você, você…", [
    [-2, "Ofereço uma solução prática."],
    [-1, "Pergunto o que aconteceu."],
    [1, "Dou um abraço."],
    [2, "Fico triste junto."],
  ]),
  pergunta("r1", "ordem", "Seu estojo é…", [
    [-2, "Uma bagunça. Nem sei o que tem dentro."],
    [-1, "Meio bagunçado."],
    [1, "Arrumadinho."],
    [2, "Cada caneta no lugar, por cor."],
  ]),
  pergunta("r2", "ordem", "Fim de semana, você…", [
    [-2, "Acordo e vejo o que dá vontade."],
    [-1, "Tenho uma ou duas ideias."],
    [1, "Já sei o que vou fazer."],
    [2, "Tenho tudo anotado na agenda."],
  ]),
  pergunta("r3", "ordem", "Arrumar o quarto, para você, é…", [
    [-2, "Algo que eu faço uma vez por ano."],
    [-1, "Algo que eu faço quando não dá mais."],
    [1, "Parte da semana."],
    [2, "Parte do dia."],
  ]),
  pergunta("b1", "bondade", "Você tem um doce e um amigo não tem nenhum. Você…", [
    [-2, "Como escondid{a}."],
    [-1, "Dou uma mordida para ele."],
    [1, "Divido ao meio."],
    [2, "Dou inteiro."],
  ]),
  pergunta("b2", "bondade", "Alguém da escola está sozinho. Você…", [
    [-2, "Não é comigo."],
    [-1, "Sorrio de longe."],
    [1, "Chamo para brincar."],
    [2, "Viro a companhia favorita dessa pessoa."],
  ]),
  pergunta("b3", "bondade", "Você ganha um prêmio num jogo em grupo. Você…", [
    [-2, "Fico com ele, eu que ganhei."],
    [-1, "Fico, mas deixo os outros verem."],
    [1, "Divido com o grupo."],
    [2, "Dou para quem ficou mais triste por perder."],
  ]),
  pergunta("l1", "lideranca", "Numa brincadeira em grupo, você…", [
    [-2, "Faço o que os outros decidirem."],
    [-1, "Dou uma ideia baixinho."],
    [1, "Sugiro as regras."],
    [2, "Invento a brincadeira e mando nas regras."],
  ]),
  pergunta("l2", "lideranca", "Se você tivesse um clube, você seria…", [
    [-2, "Um membro tranquilo."],
    [-1, "Quem ajuda a presidência."],
    [1, "Vice-presidente."],
    [2, "Presidente, claro."],
  ]),
  pergunta("l3", "lideranca", "Quando o grupo não sabe o que fazer, você…", [
    [-2, "Espero alguém resolver."],
    [-1, "Dou uma sugestão tímida."],
    [1, "Proponho algo e pergunto o que acham."],
    [2, "Decido por todo mundo."],
  ]),
];

/** Perfil de cada personagem: [ousadia, social, coração, ordem, bondade, liderança], de -2 a 2 (ver perfil.ts). */
const PERFIS: Record<string, Perfil> = {
  kitty: [0, 2, 1, 1, 2, 0],
  melody: [-1, 1, 1, -1, 1, -1],
  kuromi: [2, 0, 1, -1, -1, 1],
  cinnamoroll: [-1, -1, 1, 0, 1, -1],
  pompompurin: [-1, 1, 0, -2, 1, -1],
  keroppi: [2, 2, 1, 0, 1, 1],
  pochacco: [2, 1, 0, -1, 0, 0],
  badtz: [1, 0, -1, -2, -1, 2],
  gudetama: [-2, -2, -1, -2, 0, -2],
  chococat: [0, 1, -2, 1, 0, 0],
  lala: [-1, -1, 2, 0, 1, 0],
  kiki: [1, -1, -1, 1, 0, 1],
};

export const SANRIO: TesteDef = {
  id: "sanrio",
  titulo: "Sanrio",
  pergunta: "Qual personagem da Sanrio você seria?",
  descricao: "Hello Kitty, Kuromi, Cinnamoroll, Gudetama, Chococat, Kiki, Lala e mais: descubra qual personagem da Sanrio tem o seu jeito.",
  emoji: "🎀",
  cor: "#f06292",
  formato: "categorias",
  grupo: "universo",
  usaGenero: true,
  categorias: SANRIO_CATEGORIAS,
  aviso: "Não tem relação com a Sanrio. Os personagens pertencem aos seus donos.",
  montar: (rand) => montarPerfil(SANRIO_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularPerfil(escolhas, PERFIS);
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
