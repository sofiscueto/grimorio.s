/**
 * Teste "Quem você seria em Crepúsculo?" (universo da saga Crepúsculo). Formato "categorias".
 * Perguntas originais: 12 perguntas × 6 opções, uma de cada personagem (cada um aparece 12 vezes).
 * Palavras que mudam com o gênero vêm marcadas como no Meio-Sangue ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const BEL = "bella", EDW = "edward", JAC = "jacob", ALI = "alice", ROS = "rosalie", CAR = "carlisle";

/** Ilustrações já salvas em public/images/testes/crepusculo/<key>.png. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/crepusculo/${key}.png` : undefined);

/** Uma opção para cada personagem, na ordem: Bella, Edward, Jacob, Alice, Rosalie, Carlisle. */
const seis = (id: string, text: string, ops: [string, string, string, string, string, string]): Pergunta => ({
  id,
  text,
  options: [BEL, EDW, JAC, ALI, ROS, CAR].map((k, i) => ({ label: ops[i], pesos: { [k]: 1 } })),
});

export const CREPUSCULO_CATEGORIAS: Categoria[] = [
  {
    key: BEL,
    imagem: imagem(BEL),
    name: "Bella Swan",
    sub: "A humana que escolheu o próprio destino",
    emoji: "",
    color: "#6b7fa8",
    description: "Você é [observadora|observador|observadore], reservad{a} e muito mais [corajosa|corajoso|corajose] do que parece. Não liga para ser o centro das atenções, mas quando decide algo, vai até o fim, nem que seja contra o mundo inteiro.",
  },
  {
    key: EDW,
    imagem: imagem(EDW),
    name: "Edward Cullen",
    sub: "O vampiro que lê mentes",
    emoji: "",
    color: "#8b1a2b",
    description: "Você é intens{a}, cult{a} e romântic{a}, com uma alma meio antiga. Pensa demais, se cobra demais e protege quem ama com todas as forças, às vezes até demais.",
  },
  {
    key: JAC,
    imagem: imagem(JAC),
    name: "Jacob Black",
    sub: "O lobo de La Push",
    emoji: "",
    color: "#a0632b",
    description: "Você é calor humano em pessoa. Leal, divertid{a} e impulsiv{a}, faz qualquer um se sentir em casa, ama a sua matilha e não esconde o que sente.",
  },
  {
    key: ALI,
    imagem: imagem(ALI),
    name: "Alice Cullen",
    sub: "A vampira que vê o futuro",
    emoji: "",
    color: "#c76aa6",
    description: "Você é energia, otimismo e estilo. Animad{a} e intuitiv{a}, adora organizar uma festa, dar conselhos de moda e parece sempre saber o que vai acontecer antes de todo mundo.",
  },
  {
    key: ROS,
    imagem: imagem(ROS),
    name: "Rosalie Hale",
    sub: "A vampira que queria ser humana",
    emoji: "",
    color: "#c9a227",
    description: "Você é forte, sincer{a} e não tem medo de dizer o que pensa. Parece fri{a} por fora, mas é ferozmente leal à família e guarda um coração que sonha com uma vida simples.",
  },
  {
    key: CAR,
    imagem: imagem(CAR),
    name: "Carlisle Cullen",
    sub: "O médico que escolheu a compaixão",
    emoji: "",
    color: "#7a9e8e",
    description: "Você é calma, sabedoria e compaixão. Seren{a} e paciente, cuida de todo mundo, acolhe quem não tem para onde ir e acredita que ninguém está condenado a ser o que nasceu.",
  },
];

export const CREPUSCULO_PERGUNTAS: Pergunta[] = [
  seis("tarde", "Como seria a sua tarde perfeita em Forks?", [
    "Lendo um clássico enquanto chove lá fora.",
    "Tocando piano numa casa de vidro no meio da floresta.",
    "Andando de moto pela praia de La Push.",
    "Fazendo compras e planejando uma festa.",
    "Consertando um carro na garagem.",
    "Lendo sobre medicina e história, com uma xícara de chá.",
  ]),
  seis("defeito", "Qual é o seu defeito, com toda a sinceridade?", [
    "Sou desajeitad{a} e tomo decisões sem pensar em mim.",
    "Me culpo por tudo e fico remoendo.",
    "Fico com ciúme e esquento rápido.",
    "Às vezes me meto demais na vida dos outros.",
    "Sou dur{a} com quem chega de fora.",
    "Confio demais nas pessoas.",
  ]),
  seis("poder", "Se pudesse ter um dom, qual seria?", [
    "Ter a mente protegida, ninguém conseguiria me ler.",
    "Ler o pensamento das pessoas.",
    "Virar um lobo gigante.",
    "Ver o futuro.",
    "Ter força de sobra.",
    "Resistir a qualquer tentação.",
  ]),
  seis("estacao", "Qual clima tem mais a ver com você?", [
    "Céu nublado e chuva fina.",
    "Noite estrelada e silenciosa.",
    "Sol na praia, mesmo frio.",
    "Primavera, com tudo florindo.",
    "Inverno com neve, bem elegante.",
    "Outono, com folhas caindo.",
  ]),
  seis("briga", "Os vampiros e os lobos estão prestes a brigar. Você…", [
    "Fico no meio, tentando que ninguém se machuque.",
    "Penso em todas as possibilidades antes de agir.",
    "Vou para a linha de frente, com a matilha.",
    "Já vi como termina e aviso todo mundo.",
    "Defendo a minha família, sem discussão.",
    "Proponho um acordo de paz.",
  ]),
  seis("presente", "Qual presente você daria para alguém que ama?", [
    "Uma carta escrita à mão.",
    "Uma música composta só para essa pessoa.",
    "Uma pulseira feita por mim.",
    "Um guarda-roupa novo inteiro.",
    "Um carro consertado e brilhando.",
    "Uma noite de conversa sincera e um conselho bom.",
  ]),
  seis("medo", "Qual é o seu maior medo?", [
    "Envelhecer enquanto quem eu amo fica igual.",
    "Ser um perigo para quem eu amo.",
    "Perder alguém para o outro lado.",
    "Não conseguir ver o que vem pela frente.",
    "Nunca ter a vida que eu queria.",
    "Que a minha família se desfaça.",
  ]),
  seis("musica", "Qual trilha sonora combina com você?", [
    "Indie melancólico.",
    "Música clássica no piano.",
    "Rock alto no rádio do carro.",
    "Pop animado para dançar.",
    "Algo elegante, de outra época.",
    "Algo calmo e instrumental.",
  ]),
  seis("amizade", "O que você mais valoriza numa amizade?", [
    "Que me deixe ser eu, sem cobranças.",
    "Profundidade, conversas que vão longe.",
    "Diversão e lealdade.",
    "Entusiasmo e companhia para tudo.",
    "Sinceridade, mesmo que doa.",
    "Respeito e cuidado.",
  ]),
  seis("lugar", "Onde você gostaria de morar?", [
    "Numa casinha simples, com o meu pai, numa cidade chuvosa.",
    "Numa casa moderna de vidro, no meio da floresta.",
    "Numa casinha na reserva, perto da praia.",
    "Num lugar com um closet enorme.",
    "Numa mansão com garagem para os meus carros.",
    "Num lugar onde eu possa ajudar as pessoas.",
  ]),
  seis("escolha", "Se tivesse que escolher entre dois mundos, você…", [
    "Escolheria o que meu coração mandar, sem medo.",
    "Pensaria mil vezes, com medo de errar.",
    "Ficaria com o meu povo e as minhas raízes.",
    "Já saberia o que escolher antes da pergunta.",
    "Escolheria a vida comum, se pudesse.",
    "Tentaria unir os dois.",
  ]),
  seis("festa", "Numa festa, você é quem…", [
    "Queria estar em casa, mas veio por alguém.",
    "Fica num canto observando todo mundo.",
    "Faz todo mundo rir.",
    "Organizou tudo, da decoração à lista.",
    "Chega por último e todo mundo olha.",
    "Vai conversar com quem está sem companhia.",
  ]),
];

export const CREPUSCULO: TesteDef = {
  id: "crepusculo",
  titulo: "Crepúsculo",
  pergunta: "Quem você seria em Crepúsculo?",
  descricao: "Bella, Edward, Jacob, Alice, Rosalie ou Carlisle: descubra com quem você mais se parece em Forks.",
  emoji: "",
  cor: "#8b1a2b",
  formato: "categorias",
  grupo: "universo",
  usaGenero: true,
  categorias: CREPUSCULO_CATEGORIAS,
  aviso: "Não tem relação com Stephenie Meyer nem com os estúdios dos filmes. Crepúsculo pertence aos seus donos.",
  montar: (rand) => montarCategorias(CREPUSCULO_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularCategorias(escolhas, CREPUSCULO_CATEGORIAS.map((c) => c.key));
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
