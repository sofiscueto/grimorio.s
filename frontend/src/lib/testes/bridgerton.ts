/**
 * Teste "Quem você seria em Bridgerton?". Formato "categorias".
 * Perguntas originais sobre o jeito de ser (não precisa ter visto a série nem lido os livros): 16 perguntas × 4 opções.
 * São 8 personagens, e as combinações de cada pergunta foram montadas para que cada um apareça exatamente 8 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const DAP = "daphne", ANT = "anthony", KAT = "kate", BEN = "benedict", COL = "colin", ELO = "eloise", PEN = "penelope", DAN = "danbury";

/** Ilustrações já salvas em public/images/testes/bridgerton/<key>.png. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/bridgerton/${key}.png` : undefined);

const q = (id: string, text: string, ops: [string, string][]): Pergunta => ({
  id,
  text,
  options: ops.map(([k, label]) => ({ label, pesos: { [k]: 1 } })),
});

export const BRIDGERTON_CATEGORIAS: Categoria[] = [
  {
    key: DAP,
    imagem: imagem(DAP),
    name: "Daphne",
    sub: "Graça, charme e uma vontade firme",
    emoji: "💎",
    color: "#7fa8d9",
    description: "Você é doce, elegante e sabe exatamente o que quer do coração. Parece delicad{a}, mas tem uma vontade de ferro e não aceita menos do que um amor de verdade.",
  },
  {
    key: ANT,
    imagem: imagem(ANT),
    name: "Anthony",
    sub: "O mais velho que carrega o peso da família",
    emoji: "🐝",
    color: "#2f4f7a",
    description: "Você sente que precisa cuidar de todo mundo e leva as responsabilidades muito a sério. [Controladora|Controlador|Controladore] às vezes, mas por puro medo de perder alguém. Quando baixa a guarda, ama com tudo.",
  },
  {
    key: KAT,
    imagem: imagem(KAT),
    name: "Kate",
    sub: "Independente, competitiva e de língua afiada",
    emoji: "🏇",
    color: "#7a4fa0",
    description: "Você é independente, competitiv{a} e não leva desaforo para casa. Coloca a família em primeiro lugar, esquece de cuidar de si e adora uma boa disputa, seja numa conversa ou num jogo.",
  },
  {
    key: BEN,
    imagem: imagem(BEN),
    name: "Benedict",
    sub: "O artista que foge do óbvio",
    emoji: "🎨",
    color: "#3f8f6a",
    description: "Você é criativ{a}, livre e curios{a} sobre todas as formas de viver. Não se encaixa muito nas regras, prefere um ateliê a um baile e está sempre procurando o que te faz sentir viv{a}.",
  },
  {
    key: COL,
    imagem: imagem(COL),
    name: "Colin",
    sub: "O viajante gentil que quer ser alguém",
    emoji: "🗺️",
    color: "#c98a3b",
    description: "Você é gentil, [sonhadora|sonhador|sonhadore] e doid{a} para conhecer o mundo. Faz amizade com facilidade, quer descobrir o que é seu de verdade e às vezes demora para perceber o que estava bem na sua frente.",
  },
  {
    key: ELO,
    imagem: imagem(ELO),
    name: "Eloise",
    sub: "A rebelde que quer mais do que um casamento",
    emoji: "📚",
    color: "#b5254f",
    description: "Você é inteligente, [questionadora|questionador|questionadore] e não aceita que decidam a sua vida por você. Prefere um bom livro e uma discussão sobre ideias a qualquer baile, e fala o que pensa, doa a quem doer.",
  },
  {
    key: PEN,
    imagem: imagem(PEN),
    name: "Penelope",
    sub: "A observadora com um segredo poderoso",
    emoji: "🪶",
    color: "#7aa83a",
    description: "Você observa tudo de longe e percebe o que ninguém percebe. Subestimad{a} por muita gente, tem um talento enorme com as palavras e uma força escondida que, quando aparece, muda tudo.",
  },
  {
    key: DAN,
    imagem: imagem(DAN),
    name: "Lady Danbury",
    sub: "A sabedoria afiada que ninguém engana",
    emoji: "🦯",
    color: "#c9a227",
    description: "Você é sabedoria, presença e comentários afiados. Ninguém te engana, você dá os melhores conselhos (sem pedir licença) e protege com carinho, do seu jeito exigente, quem você escolheu apoiar.",
  },
];

export const BRIDGERTON_PERGUNTAS: Pergunta[] = [
  q("baile", "Num baile, você estaria…", [
    [DAP, "Dançando com quem fez o coração bater mais forte."],
    [ANT, "De olho nos irmãos para ninguém fazer besteira."],
    [BEN, "Num canto, desenhando os convidados."],
    [COL, "Conversando com todo mundo e rindo alto."],
  ]),
  q("conflito", "Numa discussão, você…", [
    [ANT, "Quer ter a última palavra."],
    [KAT, "Responde à altura, sem medo."],
    [COL, "Tenta acalmar e fazer as pazes."],
    [ELO, "Leva para o campo das ideias e vence no argumento."],
  ]),
  q("sabado", "Seu dia perfeito é…", [
    [KAT, "Cavalgar ou correr ao ar livre cedinho."],
    [BEN, "Pintar ou criar algo sem hora para acabar."],
    [ELO, "Passar a tarde numa livraria."],
    [PEN, "Escrever num lugar tranquilo."],
  ]),
  q("segredo", "Seu jeito de guardar segredos é…", [
    [BEN, "Esquecer, porque eu nem estava prestando atenção."],
    [COL, "Guardar, mas com o coração apertado."],
    [PEN, "Saber de tudo e não contar para ninguém."],
    [DAN, "Usar só quando for para o bem de alguém."],
  ]),
  q("amor", "No amor, você…", [
    [COL, "Demora a perceber quem sempre esteve ali."],
    [ELO, "Só se apaixona por quem respeita a sua liberdade."],
    [PEN, "Ama em silêncio por muito tempo."],
    [DAP, "Sabe o que quer e não aceita menos."],
  ]),
  q("defeito", "Qual é o seu defeito?", [
    [ELO, "Falo o que penso sem filtro."],
    [PEN, "Guardo coisas demais para mim."],
    [DAN, "Me meto na vida de todo mundo."],
    [ANT, "Quero controlar tudo."],
  ]),
  q("familia", "Na sua família, você é…", [
    [PEN, "Quem ninguém nota, mas sabe tudo."],
    [DAN, "A voz da sabedoria que todos temem."],
    [DAP, "O orgulho e o exemplo."],
    [KAT, "Quem se sacrifica pelos irmãos."],
  ]),
  q("conselho", "Que conselho você mais daria?", [
    [DAN, "Pare de esperar e vá atrás do que quer."],
    [ANT, "Pense na responsabilidade antes de tudo."],
    [KAT, "Não deixe ninguém te subestimar."],
    [BEN, "Viva do jeito que te faz feliz."],
  ]),
  q("elogio", "O elogio que mais combina com você:", [
    [DAP, "Você tem uma elegância natural."],
    [COL, "Você é a pessoa mais gentil que eu conheço."],
    [DAN, "Você enxerga as pessoas como ninguém."],
    [BEN, "Você é tão criativ{a}!"],
  ]),
  q("viagem", "Se pudesse viajar, iria…", [
    [ANT, "Para a casa de campo da família."],
    [ELO, "Para uma cidade cheia de livros e pessoas pensando."],
    [KAT, "Para a Índia, para rever lugares queridos."],
    [COL, "Para a Grécia, conhecer tudo que puder."],
  ]),
  q("medo", "Seu maior medo:", [
    [KAT, "Precisar de alguém e não ter ninguém."],
    [PEN, "Que descubram quem eu sou de verdade."],
    [ANT, "Perder alguém que eu amo de repente."],
    [DAP, "Viver uma vida sem amor de verdade."],
  ]),
  q("talento", "Seu talento escondido:", [
    [BEN, "Desenhar qualquer coisa que eu vejo."],
    [DAN, "Arranjar casamentos (e amizades) perfeitos."],
    [DAP, "Convencer qualquer pessoa com um sorriso."],
    [ELO, "Descobrir qualquer mistério."],
  ]),
  q("festa", "Você está organizando uma festa. Ela é…", [
    [COL, "Cheia de amigos, histórias e boa comida."],
    [BEN, "Um sarau de artistas num ateliê bagunçado."],
    [KAT, "Com jogos e competição até de madrugada."],
    [ANT, "Impecável e sem nenhum imprevisto."],
  ]),
  q("rumor", "Um boato sobre você se espalha. Você…", [
    [ELO, "Quer descobrir quem foi, custe o que custar."],
    [DAP, "Muda a história a seu favor com elegância."],
    [ANT, "Fica furios{a} e quer resolver na hora."],
    [DAN, "Dá risada: boato nenhum me abala."],
  ]),
  q("presente", "O presente que você adoraria:", [
    [PEN, "Um caderno de capa bonita e uma pena."],
    [KAT, "Um cavalo (ou uma aventura ao ar livre)."],
    [BEN, "Tintas e pincéis caros."],
    [DAP, "Uma joia delicada e cheia de significado."],
  ]),
  q("frase", "Qual frase é mais você?", [
    [DAN, "A idade traz a vantagem de não ter paciência com bobagem."],
    [ELO, "Eu quero mais do que esperam de mim."],
    [COL, "Quero conhecer o mundo inteiro."],
    [PEN, "Quem observa sabe muito mais do que quem fala."],
  ]),
];

export const BRIDGERTON: TesteDef = {
  id: "bridgerton",
  titulo: "Bridgerton",
  pergunta: "Quem você seria em Bridgerton?",
  descricao: "Daphne, Anthony, Kate, Benedict, Colin, Eloise, Penelope ou Lady Danbury: descubra quem da temporada social tem o seu jeito.",
  emoji: "🐝",
  cor: "#5b7fc7",
  formato: "categorias",
  grupo: "universo",
  usaGenero: true,
  categorias: BRIDGERTON_CATEGORIAS,
  aviso: "Não tem relação com a Netflix, a Shondaland nem com a autora dos livros. Os personagens pertencem aos seus donos.",
  montar: (rand) => montarCategorias(BRIDGERTON_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularCategorias(escolhas, BRIDGERTON_CATEGORIAS.map((c) => c.key));
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
