/**
 * Teste "Qual princesa Disney você seria?". Formato "categorias".
 * Perguntas originais sobre o jeito de ser (não precisa conhecer os filmes): 18 perguntas × 4 opções.
 * São 12 princesas, e as combinações de cada pergunta foram montadas para que cada uma apareça exatamente 6 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const BRA = "branca", CIN = "cinderela", AUR = "aurora", ARI = "ariel", BEL = "bela", JAS = "jasmine";
const POC = "pocahontas", MUL = "mulan", TIA = "tiana", RAP = "rapunzel", MER = "merida", MOA = "moana";

/** Ilustrações já salvas em public/images/testes/disney/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/disney/${key}.webp` : undefined);

const q = (id: string, text: string, ops: [string, string][]): Pergunta => ({
  id,
  text,
  options: ops.map(([k, label]) => ({ label, pesos: { [k]: 1 } })),
});

export const DISNEY_CATEGORIAS: Categoria[] = [
  {
    key: BRA,
    imagem: imagem(BRA),
    name: "Branca de Neve",
    sub: "Doçura que transforma qualquer lugar em lar",
    emoji: "🍎",
    color: "#c0392b",
    description: "Você é gentileza pura: acredita no melhor das pessoas, cuida de quem chega e transforma qualquer lugar bagunçado num lar. Sua doçura não é fraqueza, é o que faz todo mundo querer ficar por perto.",
  },
  {
    key: CIN,
    imagem: imagem(CIN),
    name: "Cinderela",
    sub: "Bondade e esperança que não se apagam",
    emoji: "👠",
    color: "#7fb0e0",
    description: "Você é paciência, bondade e uma esperança que ninguém consegue apagar. Mesmo nos dias difíceis, trata todo mundo com carinho e acredita que coisas boas ainda vão acontecer.",
  },
  {
    key: AUR,
    imagem: imagem(AUR),
    name: "Aurora",
    sub: "Sonhadora, calma e romântica",
    emoji: "🌹",
    color: "#e080b0",
    description: "Você é calma, romântic{a} e vive com um pé no mundo dos sonhos. Ama a natureza, uma boa música e momentos tranquilos, e tem uma doçura que deixa o ambiente mais leve.",
  },
  {
    key: ARI,
    imagem: imagem(ARI),
    name: "Ariel",
    sub: "Curiosa por tudo o que está além",
    emoji: "🐚",
    color: "#2aa88a",
    description: "Você é curiosidade e vontade de conhecer o mundo além do que te mostraram. Coleciona coisas, sonha alto e, quando quer algo de verdade, vai atrás com coragem, mesmo que todo mundo diga que não dá.",
  },
  {
    key: BEL,
    imagem: imagem(BEL),
    name: "Bela",
    sub: "A leitora que vê além das aparências",
    emoji: "📖",
    color: "#e0a526",
    description: "Você ama livros, ideias e histórias, e não liga de ser vist{a} como diferente. Enxerga além das aparências, tem opinião própria e é corajos{a} o bastante para defender quem ama.",
  },
  {
    key: JAS,
    imagem: imagem(JAS),
    name: "Jasmine",
    sub: "Independente e dona do próprio destino",
    emoji: "🐯",
    color: "#2f8fb0",
    description: "Você é independente, decidid{a} e não aceita que escolham por você. Quer conhecer o mundo de verdade, fora dos muros, e luta para ter voz sobre a própria vida.",
  },
  {
    key: POC,
    imagem: imagem(POC),
    name: "Pocahontas",
    sub: "Espírito livre que ouve a natureza",
    emoji: "🍃",
    color: "#a0522d",
    description: "Você é espírito livre, conexão com a natureza e sabedoria para ouvir o próprio coração. Corajos{a} e sensível, constrói pontes entre pessoas muito diferentes.",
  },
  {
    key: MUL,
    imagem: imagem(MUL),
    name: "Mulan",
    sub: "Coragem para proteger quem ama",
    emoji: "🗡️",
    color: "#c7372f",
    description: "Você é coragem, inteligência e amor pela família. Nem sempre se encaixa no que esperam de você, mas é exatamente por ser quem é que consegue fazer o que ninguém mais faria.",
  },
  {
    key: TIA,
    imagem: imagem(TIA),
    name: "Tiana",
    sub: "Trabalho duro e sonhos com prazo",
    emoji: "🐸",
    color: "#4f9a3a",
    description: "Você é determinação e trabalho duro: sonha alto, mas com planilha e prazo. Responsável e talentos{a}, está aprendendo que, além de trabalhar, também é preciso parar para curtir a vida.",
  },
  {
    key: RAP,
    imagem: imagem(RAP),
    name: "Rapunzel",
    sub: "Criativa, curiosa e cheia de energia",
    emoji: "🏮",
    color: "#a25bd8",
    description: "Você é criatividade, curiosidade e energia que não acaba. Pinta, inventa, aprende tudo que dá, e quando finalmente sai para viver, se encanta com cada detalhe do mundo.",
  },
  {
    key: MER,
    imagem: imagem(MER),
    name: "Merida",
    sub: "Selvagem, livre e teimosa",
    emoji: "🏹",
    color: "#d9581f",
    description: "Você é liberdade, aventura e teimosia na medida certa. Não nasceu para seguir roteiro, ama o ar livre e, quando erra, tem a coragem de consertar o que quebrou.",
  },
  {
    key: MOA,
    imagem: imagem(MOA),
    name: "Moana",
    sub: "O chamado do oceano e da própria identidade",
    emoji: "🌊",
    color: "#1f8fc0",
    description: "Você é coragem, liderança e um chamado interno que não te deixa ficar parad{a}. Ama a sua origem, mas sabe que precisa explorar para descobrir quem é de verdade.",
  },
];

export const DISNEY_PERGUNTAS: Pergunta[] = [
  q("manha", "Como começa a sua manhã?", [
    ["branca", "Cantarolando e abrindo a janela, mesmo com a casa bagunçada."],
    ["mulan", "Atrasad{a}, correndo, tentando dar conta de tudo."],
    ["cinderela", "Cedo, resolvendo as obrigações antes de todo mundo acordar."],
    ["bela", "Com um livro e um café, antes de falar com qualquer pessoa."],
  ]),
  q("frase", "Qual destas frases é a sua cara?", [
    ["merida", "Eu decido o meu próprio destino."],
    ["mulan", "Não quero decepcionar a minha família."],
    ["moana", "Sinto que tem algo maior me chamando."],
    ["aurora", "Às vezes, eu sonho acordad{a}."],
  ]),
  q("sonho", "Qual é o seu sonho?", [
    ["cinderela", "Uma vida mais leve, com gente que me trate bem."],
    ["tiana", "Abrir o meu próprio negócio e ver ele dar certo."],
    ["aurora", "Encontrar alguém que me conheça de verdade."],
    ["jasmine", "Escolher a minha vida sem ninguém decidir por mim."],
  ]),
  q("musica", "Quando você canta sozinh{a}, sobre o que é a música?", [
    ["aurora", "Sobre alguém que eu ainda vou conhecer."],
    ["moana", "Sobre ir além do horizonte."],
    ["ariel", "Sobre um mundo que não é o meu."],
    ["pocahontas", "Sobre escutar o que está ao meu redor."],
  ]),
  q("talento", "Qual é o seu talento?", [
    ["aurora", "Fazer amizade com quem aparecer pelo caminho."],
    ["rapunzel", "Fazer arte com qualquer coisa: parede, papel, tecido."],
    ["ariel", "Encontrar valor em coisas que os outros jogam fora."],
    ["pocahontas", "Fazer dois lados que não se entendem conversarem."],
  ]),
  q("ajudar", "Alguém precisa de ajuda. Você…", [
    ["moana", "Vou até o fim, mesmo que ninguém tenha pedido."],
    ["pocahontas", "Escuto primeiro e depois ajudo do jeito que a pessoa precisa."],
    ["branca", "Ofereço abrigo, comida e carinho."],
    ["ariel", "Ajudo, mesmo que isso me meta em encrenca."],
  ]),
  q("regras", "O que você faz com uma regra que não faz sentido?", [
    ["ariel", "Quebro, e depois lido com as consequências."],
    ["merida", "Brigo abertamente contra ela."],
    ["bela", "Questiono, e leio tudo sobre ela."],
    ["mulan", "Quebro em segredo, para ajudar alguém."],
  ]),
  q("coragem", "Quando você foi mais corajos{a}?", [
    ["pocahontas", "Quando defendi alguém que todos já tinham condenado."],
    ["ariel", "Quando larguei tudo para ir atrás do que eu queria."],
    ["mulan", "Quando tomei o lugar de alguém da família."],
    ["merida", "Quando disse não para a minha mãe."],
  ]),
  q("presente", "Qual presente você mais gostaria de ganhar?", [
    ["bela", "Uma biblioteca."],
    ["moana", "Um barco, ou uma passagem só de ida."],
    ["jasmine", "Um passeio pela cidade sem ninguém me vigiando."],
    ["tiana", "Um livro de receitas antigo da família."],
  ]),
  q("aventura", "Uma aventura aparece de surpresa. Você…", [
    ["merida", "Monto no primeiro cavalo e vou."],
    ["jasmine", "Fujo de casa por uma noite, e sem arrependimento."],
    ["moana", "Vou, mesmo que todo mundo diga que é loucura."],
    ["aurora", "Vou, mas fico pensando em quem deixei para trás."],
  ]),
  q("conflito", "Numa briga, você…", [
    ["jasmine", "Falo o que penso, sem medo de quem está na minha frente."],
    ["branca", "Tento fazer as pazes com todo mundo."],
    ["pocahontas", "Procuro entender os dois lados."],
    ["rapunzel", "Fico confus{a}, mas defendo quem eu gosto."],
  ]),
  q("elogio", "Qual elogio mais combina com você?", [
    ["branca", "Você é bondade pura."],
    ["rapunzel", "Você transborda vida."],
    ["cinderela", "Você é forte sem precisar parecer forte."],
    ["bela", "Você vê além das aparências."],
  ]),
  q("lugar", "Onde você mais gosta de estar?", [
    ["pocahontas", "No meio da mata, ouvindo o vento."],
    ["cinderela", "Num lugar onde eu seja bem-vind{a}."],
    ["mulan", "Num lugar onde eu possa ser eu mesm{a}."],
    ["merida", "Num campo aberto, sem ninguém me dizendo o que fazer."],
  ]),
  q("trabalho", "Como você é no trabalho?", [
    ["bela", "Faço bem feito, mas sonhando com outras coisas."],
    ["cinderela", "Aguento tudo com paciência, sem reclamar."],
    ["jasmine", "Questiono tudo que me mandam fazer."],
    ["tiana", "Dou o máximo, sempre com um objetivo na cabeça."],
  ]),
  q("medo", "Qual é o seu medo?", [
    ["mulan", "Envergonhar a minha família."],
    ["aurora", "Perder o que nem cheguei a viver."],
    ["tiana", "Chegar perto do sonho e não conseguir realizar."],
    ["moana", "Ficar pres{a} no mesmo lugar a vida inteira."],
  ]),
  q("festa", "Numa festa, você…", [
    ["tiana", "Está na cozinha, preparando a comida."],
    ["jasmine", "Está conversando com quem não é da sua turma."],
    ["rapunzel", "Está dançando com todo mundo, sem parar."],
    ["branca", "Está cuidando para que todo mundo se divirta."],
  ]),
  q("amigos", "Que tipo de amig{a} você é?", [
    ["tiana", "Leal e [trabalhadora|trabalhador|trabalhadore], mas às vezes esqueço de me divertir."],
    ["ariel", "Curios{a}, chei{a} de perguntas sobre tudo."],
    ["rapunzel", "Animad{a}, sempre querendo fazer coisas novas."],
    ["branca", "Doce, [acolhedora|acolhedor|acolhedore], sempre com um sorriso."],
  ]),
  q("defeito", "Qual é o seu defeito?", [
    ["rapunzel", "Confio demais em quem acabei de conhecer."],
    ["bela", "Às vezes sou orgulhos{a} demais."],
    ["merida", "Sou teimos{a} até o fim."],
    ["cinderela", "Aguento calad{a} o que não deveria."],
  ]),
];

export const DISNEY: TesteDef = {
  id: "disney",
  titulo: "Princesas Disney",
  pergunta: "Qual princesa Disney você seria?",
  descricao: "Branca de Neve, Cinderela, Aurora, Ariel, Bela, Jasmine, Pocahontas, Mulan, Tiana, Rapunzel, Merida ou Moana: descubra qual tem o seu jeito.",
  emoji: "👑",
  cor: "#d65fa0",
  formato: "categorias",
  grupo: "universo",
  usaGenero: true,
  categorias: DISNEY_CATEGORIAS,
  aviso: "Não tem relação com a Disney. As personagens pertencem aos seus donos.",
  montar: (rand) => montarCategorias(DISNEY_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularCategorias(escolhas, DISNEY_CATEGORIAS.map((c) => c.key));
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
