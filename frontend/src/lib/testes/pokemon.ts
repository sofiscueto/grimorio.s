/**
 * Teste "Qual seria o seu tipo de Pokémon?" (universo de Pokémon). Formato "categorias".
 * Perguntas originais: 12 perguntas × 4 opções. São 8 tipos, e as combinações de cada pergunta foram montadas
 * para que cada tipo apareça exatamente 6 vezes. Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const FOG = "fogo", AGU = "agua", PLA = "planta", ELE = "eletrico", PSI = "psiquico", FAN = "fantasma", DRA = "dragao", FAD = "fada";

/** Ilustrações já salvas em public/images/testes/pokemon/<key>.png. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/pokemon/${key}.png` : undefined);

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
  q("jornada", "Você vai começar a sua jornada Pokémon. Qual é o primeiro passo?", [
    [FOG, "Desafiar o primeiro ginásio o quanto antes."],
    [AGU, "Seguir o rio e ver aonde ele leva."],
    [PLA, "Conhecer com calma cada rota e cada Pokémon selvagem."],
    [ELE, "Sair correndo sem mapa, que o caminho a gente descobre."],
  ]),
  q("lugar", "Onde você gostaria de treinar?", [
    [PSI, "Numa biblioteca antiga cheia de mistérios."],
    [FAN, "Numa torre abandonada, à meia-noite."],
    [DRA, "No alto de uma montanha, perto das nuvens."],
    [FAD, "Num jardim cheio de flores e luz."],
  ]),
  q("batalha", "Numa batalha, qual é a sua estratégia?", [
    [FOG, "Atacar com tudo desde o primeiro turno."],
    [AGU, "Me adaptar ao que o adversário fizer."],
    [PSI, "Prever cada jogada antes que aconteça."],
    [FAN, "Confundir o adversário até ele não saber o que fazer."],
  ]),
  q("time", "No seu time, você é quem…", [
    [PLA, "Cura e cuida de todo mundo depois da luta."],
    [ELE, "Anima o grupo e acelera tudo."],
    [DRA, "Entra no final para decidir a batalha."],
    [FAD, "Protege os mais fracos."],
  ]),
  q("defeito", "Qual é o seu defeito, com toda a sinceridade?", [
    [FOG, "Pavio curto."],
    [PLA, "Demoro demais para decidir."],
    [PSI, "Penso demais e falo de menos."],
    [DRA, "Orgulho."],
  ]),
  q("hobby", "Qual hobby tem mais a ver com você?", [
    [AGU, "Nadar, surfar ou só ficar perto do mar."],
    [ELE, "Videogame e tecnologia."],
    [FAN, "Filmes de terror e histórias de mistério."],
    [FAD, "Artesanato, doces e coisas fofas."],
  ]),
  q("perigo", "Uma equipe vilã está roubando Pokémon. Você…", [
    [FOG, "Enfrento todos eles na hora."],
    [AGU, "Sigo os vilões em silêncio até descobrir o plano."],
    [PLA, "Cuido dos Pokémon feridos primeiro."],
    [ELE, "Corro para avisar todo mundo e volto com reforços."],
  ]),
  q("sonho", "Qual é o seu maior sonho?", [
    [PSI, "Desvendar os maiores mistérios do mundo."],
    [FAN, "Viver uma vida cheia de histórias estranhas para contar."],
    [DRA, "Ser [a campeã|o campeão|e campeão] da Liga."],
    [FAD, "Ver todo mundo, humanos e Pokémon, vivendo em paz."],
  ]),
  q("amigos", "Como os seus amigos te descrevem?", [
    [FOG, "Intens{a} em tudo."],
    [PLA, "Calm{a} e [acolhedora|acolhedor|acolhedore]."],
    [PSI, "Misterios{a} e muito inteligente."],
    [DRA, "Determinad{a} e um pouco teimos{a}."],
  ]),
  q("clima", "Qual clima você prefere?", [
    [AGU, "Chuva caindo lá fora."],
    [ELE, "Tempestade com raios."],
    [FAN, "Neblina numa noite sem lua."],
    [FAD, "Um dia de sol com arco-íris."],
  ]),
  q("cidade", "Em que cidade você moraria?", [
    [FOG, "Numa cidade perto de um vulcão."],
    [ELE, "Numa cidade grande, cheia de luzes e tecnologia."],
    [PSI, "Numa cidade tranquila, com um observatório."],
    [FAN, "Numa cidade antiga, com um cemitério cheio de lendas."],
  ]),
  q("parceiro", "O que você mais quer do seu Pokémon parceiro?", [
    [AGU, "Que a gente se entenda sem palavras."],
    [PLA, "Que a gente cresça juntos, no nosso tempo."],
    [DRA, "Que a gente fique cada vez mais forte."],
    [FAD, "Que ele seja feliz e se sinta amado."],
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
