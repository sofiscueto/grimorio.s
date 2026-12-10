/**
 * Teste "Qual princesa Disney você seria?". Formato "categorias".
 * Perguntas originais sobre o jeito de ser (não precisa conhecer os filmes): 18 perguntas × 4 opções.
 * São 12 princesas, e as combinações de cada pergunta foram montadas para que cada uma apareça exatamente 6 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const BRA = "branca", CIN = "cinderela", AUR = "aurora", ARI = "ariel", BEL = "bela", JAS = "jasmine";
const POC = "pocahontas", MUL = "mulan", TIA = "tiana", RAP = "rapunzel", MER = "merida", MOA = "moana";

/** Ilustrações já salvas em public/images/testes/disney/<key>.png. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/disney/${key}.png` : undefined);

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
  q("manha", "Como começa o seu dia ideal?", [
    [BRA, "Arrumando a casa com música alta."],
    [CIN, "Tomando café com calma e pensando no que vem."],
    [BEL, "Com um livro na cama antes de levantar."],
    [MUL, "Com um treino cedinho."],
  ]),
  q("sonho", "Qual sonho é mais seu?", [
    [CIN, "Uma noite mágica que mude tudo."],
    [AUR, "Encontrar um amor que eu já sinto que conheço."],
    [JAS, "Conhecer o mundo fora dos muros."],
    [TIA, "Abrir o meu próprio negócio."],
  ]),
  q("talento", "Seu talento é…", [
    [AUR, "Cantar enquanto faço qualquer coisa."],
    [ARI, "Colecionar objetos que ninguém entende."],
    [POC, "Ouvir o que o coração (e a natureza) diz."],
    [RAP, "Pintar qualquer parede que encontro."],
  ]),
  q("regras", "Como você lida com regras?", [
    [ARI, "Quebro quando acho que o meu sonho vale mais."],
    [BEL, "Questiono e sigo o meu próprio caminho."],
    [MUL, "Quebro para proteger quem eu amo."],
    [MER, "Regras? Que regras?"],
  ]),
  q("presente", "O melhor presente seria…", [
    [BEL, "Uma biblioteca inteira."],
    [JAS, "Um passeio por um lugar desconhecido."],
    [TIA, "Um livro de receitas raro."],
    [MOA, "Um barco para explorar o mar."],
  ]),
  q("conflito", "Quando alguém discorda de você…", [
    [JAS, "Defendo meu ponto e não abaixo a cabeça."],
    [POC, "Tento mostrar o outro lado com calma."],
    [RAP, "Fico confus{a}, mas penso no assunto."],
    [BRA, "Evito a briga e tento ser gentil."],
  ]),
  q("lugar", "Onde você se sente mais em casa?", [
    [POC, "Na floresta, perto de um rio."],
    [MUL, "Com a minha família, todos juntos."],
    [MER, "Em cima de um cavalo, a toda velocidade."],
    [CIN, "Num lugar tranquilo onde ninguém me apressa."],
  ]),
  q("medo", "Seu maior medo:", [
    [MUL, "Decepcionar a minha família."],
    [TIA, "Nunca realizar o que planejei."],
    [MOA, "Ficar a vida inteira sem saber quem sou."],
    [AUR, "Que me tirem a liberdade de sonhar."],
  ]),
  q("amigos", "Com os amigos, você…", [
    [TIA, "Cozinha para todo mundo."],
    [RAP, "Inventa um programa diferente a cada semana."],
    [BRA, "Cuida de todos como se fossem seus irmãos."],
    [ARI, "Conta tudo o que descobriu de novo."],
  ]),
  q("defeito", "Qual é o seu defeito?", [
    [RAP, "Mudo de ideia o tempo todo."],
    [MER, "Sou teimos{a} demais."],
    [CIN, "Aceito coisas demais em silêncio."],
    [BEL, "Às vezes julgo antes de conhecer."],
  ]),
  q("aventura", "Uma aventura perfeita:", [
    [MER, "Uma trilha cheia de desafios."],
    [MOA, "Uma viagem pelo mar sem destino certo."],
    [AUR, "Uma caminhada na floresta ao entardecer."],
    [JAS, "Um voo sobre uma cidade à noite."],
  ]),
  q("ajudar", "Alguém precisa de ajuda. Você…", [
    [MOA, "Assume a frente e resolve."],
    [BRA, "Abre a porta da sua casa sem pensar duas vezes."],
    [ARI, "Ajuda mesmo sem conhecer a pessoa."],
    [POC, "Escuta antes de tudo."],
  ]),
  q("elogio", "Qual elogio te define?", [
    [BRA, "Você é a pessoa mais doce que eu conheço."],
    [CIN, "Você nunca perde a esperança."],
    [BEL, "Você é tão inteligente."],
    [RAP, "Você é chei{a} de vida."],
  ]),
  q("musica", "A música do filme da sua vida seria sobre…", [
    [AUR, "Um amor que eu vi num sonho."],
    [ARI, "Querer fazer parte de outro mundo."],
    [POC, "As cores do vento e da natureza."],
    [MOA, "Até onde eu consigo ir."],
  ]),
  q("trabalho", "No trabalho (ou na escola), você é…", [
    [BEL, "Quem lê tudo e faz as perguntas difíceis."],
    [JAS, "Quem não aceita ser mandad{a} sem motivo."],
    [TIA, "Quem trabalha mais do que todo mundo."],
    [CIN, "Quem ajuda todo mundo sem pedir nada."],
  ]),
  q("coragem", "Para você, coragem é…", [
    [POC, "Seguir o próprio coração."],
    [MUL, "Fazer o que precisa ser feito, mesmo com medo."],
    [MER, "Mudar o próprio destino."],
    [ARI, "Arriscar tudo por um sonho."],
  ]),
  q("festa", "Numa festa, você…", [
    [TIA, "Cuida da comida e todo mundo elogia."],
    [RAP, "Dança no meio da praça com todo mundo."],
    [BRA, "Conversa com todo mundo e faz amizade."],
    [JAS, "Fica um pouco e sai para ver as estrelas."],
  ]),
  q("frase", "Qual frase é mais você?", [
    [MER, "Eu decido o meu destino."],
    [MOA, "Eu sei quem eu sou."],
    [AUR, "Sonhar não custa nada."],
    [MUL, "Faço o que for preciso por quem eu amo."],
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
