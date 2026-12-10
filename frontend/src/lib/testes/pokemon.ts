/**
 * Teste "Qual seria o seu tipo de Pokémon?" (universo de Pokémon). Formato "categorias".
 * Perguntas originais: 12 perguntas × 4 opções. São 8 tipos, e as combinações de cada pergunta foram montadas
 * para que cada tipo apareça exatamente 6 vezes. Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const FOG = "fogo", AGU = "agua", PLA = "planta", ELE = "eletrico", PSI = "psiquico", FAN = "fantasma", DRA = "dragao", FAD = "fada";

/** Ilustrações já salvas em public/images/testes/pokemon/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([
  "agua", "dragao", "eletrico", "fada", "fantasma", "fogo", "planta", "psiquico",
]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/pokemon/${key}.webp` : undefined);

const q = (id: string, text: string, ops: [string, string][]): Pergunta => ({
  id,
  text,
  options: ops.map(([k, label]) => ({ label, pesos: { [k]: 1 } })),
});

export const POKEMON_CATEGORIAS: Categoria[] = [
  {
    key: FOG,
    imagem: imagem(FOG),
    name: "Fogo",
    sub: "Paixão que não apaga",
    emoji: "",
    color: "#f08030",
    description: "Você é energia, coragem e determinação. Intens{a} e competitiv{a}, se joga de cabeça no que ama e aquece todo mundo em volta, mas às vezes esquenta rápido demais.",
  },
  {
    key: AGU,
    imagem: imagem(AGU),
    name: "Água",
    sub: "Calma que se adapta",
    emoji: "",
    color: "#6890f0",
    description: "Você é adaptável, tranquil{a} e profund{a}. Contorna os obstáculos em vez de bater de frente, acalma quem está nervoso e tem muito mais força do que aparenta.",
  },
  {
    key: PLA,
    imagem: imagem(PLA),
    name: "Planta",
    sub: "Paciência que faz crescer",
    emoji: "",
    color: "#78c850",
    description: "Você é paciência, cuidado e conexão com a natureza. Cresce no seu tempo, ajuda os outros a florescer e sabe que as melhores coisas levam tempo.",
  },
  {
    key: ELE,
    imagem: imagem(ELE),
    name: "Elétrico",
    sub: "Faísca de energia",
    emoji: "",
    color: "#e8b923",
    description: "Você é rapidez, criatividade e bom humor. Tem mil ideias por minuto, se anima fácil e contagia o ambiente, mas fica inquiet{a} quando tem que esperar.",
  },
  {
    key: PSI,
    imagem: imagem(PSI),
    name: "Psíquico",
    sub: "Mente que enxerga longe",
    emoji: "",
    color: "#f85888",
    description: "Você vive dentro da sua cabeça, e lá dentro é enorme. Intuitiv{a} e inteligente, percebe o que os outros pensam e entende o mundo de um jeito que nem sempre consegue explicar.",
  },
  {
    key: FAN,
    imagem: imagem(FAN),
    name: "Fantasma",
    sub: "Mistério e travessura",
    emoji: "",
    color: "#705898",
    description: "Você é mistério, humor estranho e uma pitada de travessura. Gosta da noite, do diferente e de surpreender, e quem consegue te conhecer de verdade descobre alguém muito leal.",
  },
  {
    key: DRA,
    imagem: imagem(DRA),
    name: "Dragão",
    sub: "Poder raro",
    emoji: "",
    color: "#6f4fd8",
    description: "Você tem uma força rara e uma ambição do tamanho do céu. Orgulhos{a} e determinad{a}, demora para mostrar todo o seu potencial, mas quando mostra, ninguém esquece.",
  },
  {
    key: FAD,
    imagem: imagem(FAD),
    name: "Fada",
    sub: "Encanto que protege",
    emoji: "",
    color: "#e985a8",
    description: "Você é doçura com força escondida. [Encantadora|Encantador|Encantadore] à primeira vista, cuida de quem ama e enfrenta até os mais poderosos quando alguém precisa de proteção.",
  },
];

// Cada pergunta usa 4 dos 8 tipos; os grupos se repetem duas vezes ao longo das 12 perguntas.
export const POKEMON_PERGUNTAS: Pergunta[] = [
  q("jornada", "Você vai começar algo totalmente novo amanhã. Como passa a noite anterior?", [
    ["fogo", "Ansios{a} de um jeito bom. Quero que amanhã chegue logo."],
    ["eletrico", "Sem conseguir parar quiet{a}, fazendo mil coisas ao mesmo tempo."],
    ["agua", "Tranquil{a}. Seja o que for, eu me adapto."],
    ["planta", "Preparando tudo com calma e indo dormir cedo."],
  ]),
  q("clima", "Qual destas situações te deixa de mau humor?", [
    ["agua", "Gente que complica o que é simples."],
    ["fada", "Grosseria gratuita com quem não fez nada."],
    ["eletrico", "Ficar parad{a} esperando sem poder fazer nada."],
    ["fantasma", "Gente que não entende uma piada mais ácida."],
  ]),
  q("lugar", "Onde você passaria uma tarde inteira sem ver o tempo passar?", [
    ["psiquico", "Num lugar silencioso, com meus próprios pensamentos."],
    ["fada", "Num lugar bonito, com alguém que eu gosto."],
    ["fantasma", "Num lugar antigo, cheio de histórias que ninguém conta."],
    ["dragao", "No alto de algum lugar, olhando tudo lá de cima."],
  ]),
  q("sonho", "Qual destes sonhos parece mais seu?", [
    ["psiquico", "Entender de verdade por que as pessoas são como são."],
    ["fada", "Fazer quem está perto de mim se sentir especial."],
    ["fantasma", "Ser uma lenda que ninguém conhece direito."],
    ["dragao", "Chegar num nível que poucos chegam."],
  ]),
  q("batalha", "Numa competição, qual é o seu estilo?", [
    ["fogo", "Vou com tudo desde o começo."],
    ["fantasma", "Faço o adversário errar sozinho."],
    ["agua", "Me adapto ao que o outro faz."],
    ["psiquico", "Já pensei três jogadas à frente."],
  ]),
  q("parceiro", "O que você procura numa pessoa para dividir a vida?", [
    ["agua", "Alguém fácil de conviver, que não faz drama."],
    ["fada", "Alguém carinhoso, que repara nos detalhes."],
    ["planta", "Alguém que fica, que cria raiz junto comigo."],
    ["dragao", "Alguém que me respeita e que está à minha altura."],
  ]),
  q("time", "Num trabalho em grupo, qual é a sua função?", [
    ["planta", "Cuidar para que ninguém fique sobrecarregado."],
    ["fada", "Manter o clima bom e o grupo unido."],
    ["eletrico", "Fazer as coisas andarem rápido."],
    ["dragao", "Assumir a parte mais difícil sozinh{a}."],
  ]),
  q("amigos", "Como os seus amigos te descrevem?", [
    ["fogo", "Intens{a}: quando gosta, gosta muito."],
    ["dragao", "Orgulhos{a}, mas leal até o fim."],
    ["planta", "Calm{a} e [acolhedora|acolhedor|acolhedore], o porto seguro da turma."],
    ["psiquico", "Na sua, mas parece ler a mente de todo mundo."],
  ]),
  q("defeito", "Qual é o seu ponto fraco?", [
    ["fogo", "Esquento rápido demais."],
    ["dragao", "Demoro a admitir que preciso de ajuda."],
    ["planta", "Me apego demais e sofro para deixar ir."],
    ["psiquico", "Penso tanto que esqueço de agir."],
  ]),
  q("cidade", "Que tipo de cidade combina com você?", [
    ["fogo", "Uma cidade quente, barulhenta e cheia de vida."],
    ["fantasma", "Uma cidade velha, com neblina e ruas tortas."],
    ["eletrico", "Uma cidade grande, que não dorme nunca."],
    ["psiquico", "Uma cidade pequena e silenciosa, onde dá para pensar."],
  ]),
  q("hobby", "Qual destes passatempos tem mais a sua cara?", [
    ["agua", "Qualquer coisa com os amigos, desde que seja tranquilo."],
    ["fada", "Fazer presentes à mão para quem eu gosto."],
    ["eletrico", "Jogos rápidos e competitivos."],
    ["fantasma", "Ler e assistir coisas de mistério e terror."],
  ]),
  q("perigo", "Algo dá muito errado de repente. Qual é a sua reação?", [
    ["fogo", "Enfrento de frente, sem pensar duas vezes."],
    ["eletrico", "Reajo antes de todo mundo, no impulso."],
    ["agua", "Mantenho a calma e procuro uma saída."],
    ["planta", "Protejo primeiro quem está perto de mim."],
  ]),
];

export const POKEMON: TesteDef = {
  id: "pokemon",
  titulo: "Pokémon",
  pergunta: "Qual seria o seu tipo de Pokémon?",
  descricao: "Fogo, Água, Planta, Elétrico, Psíquico, Fantasma, Dragão ou Fada: descubra qual tipo combina com a sua personalidade.",
  emoji: "",
  cor: "#e3350d",
  formato: "categorias",
  grupo: "universo",
  usaGenero: true,
  categorias: POKEMON_CATEGORIAS,
  aviso: "Não tem relação com a Nintendo, a Game Freak nem a The Pokémon Company. Pokémon pertence aos seus donos.",
  montar: (rand) => montarCategorias(POKEMON_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularCategorias(escolhas, POKEMON_CATEGORIAS.map((c) => c.key));
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
