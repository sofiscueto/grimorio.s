/**
 * Teste "Qual seria o seu lugar no Mundo das Sombras?" (universo de Os Instrumentos Mortais / Caçadores de Sombras).
 * Formato "categorias". Perguntas originais: 12 perguntas × 5 opções, uma de cada lado (cada um aparece 12 vezes).
 * Palavras que mudam com o gênero vêm marcadas como no Meio-Sangue ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const CAC = "cacador", FEI = "feiticeiro", LOB = "lobisomem", VAM = "vampiro", FAD = "fada";

/** Ilustrações já salvas em public/images/testes/cacadores/<key>.png. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/cacadores/${key}.png` : undefined);

/** Uma opção para cada lado, na ordem: Caçador de Sombras, Feiticeiro, Lobisomem, Vampiro, Fada. */
const cinco = (id: string, text: string, ops: [string, string, string, string, string]): Pergunta => ({
  id,
  text,
  options: [CAC, FEI, LOB, VAM, FAD].map((k, i) => ({ label: ops[i], pesos: { [k]: 1 } })),
});

export const CACADORES_CATEGORIAS: Categoria[] = [
  {
    key: CAC,
    imagem: imagem(CAC),
    name: "Caçador de Sombras",
    sub: "Nephilim, guardião do mundo",
    emoji: "",
    color: "#4a7fc1",
    description: "Você nasceu para proteger. Disciplinad{a}, corajos{a} e fiel ao seu parabatai, treina duro, segue um código de honra e não foge de uma luta quando alguém inocente está em perigo.",
  },
  {
    key: FEI,
    imagem: imagem(FEI),
    name: "Feiticeiro",
    sub: "Magia, charme e séculos de história",
    emoji: "",
    color: "#a05cd6",
    description: "Você é brilho, inteligência e um senso de humor que atravessa os séculos. Gosta de festa, de coisas bonitas e de gente interessante, mas por trás do glitter existe uma sabedoria de séculos.",
  },
  {
    key: LOB,
    imagem: imagem(LOB),
    name: "Lobisomem",
    sub: "Matilha, instinto e lealdade",
    emoji: "",
    color: "#a0673a",
    description: "Você sente tudo com o corpo inteiro. [Protetora|Protetor|Protetore] da sua matilha, pé no chão e sem frescura, prefere resolver na hora e de frente, e sua lealdade não tem preço.",
  },
  {
    key: VAM,
    imagem: imagem(VAM),
    name: "Vampiro",
    sub: "Elegância noturna",
    emoji: "",
    color: "#b0263f",
    description: "Você é mistério, elegância e intensidade. Gosta da noite, observa mais do que fala e tem um magnetismo que atrai as pessoas, mesmo quando você só queria ficar no seu canto.",
  },
  {
    key: FAD,
    imagem: imagem(FAD),
    name: "Fada",
    sub: "A Corte Seelie",
    emoji: "",
    color: "#4fa36b",
    description: "Você é encanto e estratégia. Nunca mente, mas sabe muito bem o que dizer e o que calar. Ama a natureza, a beleza e um bom jogo de palavras, e ninguém sabe direito o que você está pensando.",
  },
];

export const CACADORES_PERGUNTAS: Pergunta[] = [
  cinco("noite", "Sexta à noite em Nova York. Onde você está?", [
    "Patrulhando os telhados da cidade.",
    "Dando uma festa no meu loft, com convidados de outro mundo.",
    "Num bar com a minha turma, rindo alto.",
    "Numa boate escura, observando quem entra.",
    "Num parque, à luz da lua, ouvindo a música das árvores.",
  ]),
  cinco("arma", "Qual seria a sua arma?", [
    "Uma lâmina serafim com o nome de um anjo.",
    "Faíscas azuis saindo das minhas mãos.",
    "Minhas garras, e mais nada.",
    "Minha velocidade e minha força.",
    "Uma palavra bem escolhida, na hora certa.",
  ]),
  cinco("defeito", "Qual é o seu defeito, com toda a sinceridade?", [
    "Coloco o dever na frente dos meus sentimentos.",
    "Escondo o que sinto atrás de uma piada.",
    "Perco a paciência rápido.",
    "Me afasto das pessoas para não me machucar.",
    "Faço jogos demais, até com quem gosta de mim.",
  ]),
  cinco("lar", "Como seria a sua casa?", [
    "Um Instituto cheio de armas, livros antigos e treino.",
    "Um apartamento lindo, cheio de cor, gatos e artefatos raros.",
    "Uma delegacia antiga que virou casa da matilha.",
    "Um hotel abandonado, elegante e silencioso.",
    "Um palácio escondido debaixo de um lago.",
  ]),
  cinco("amizade", "O que você mais valoriza num amigo?", [
    "Lealdade até o fim: alguém para lutar do meu lado.",
    "Que me faça rir e me aceite do jeito que sou.",
    "Que esteja lá quando a coisa ficar feia.",
    "Que me veja além do que eu pareço.",
    "Que entenda as entrelinhas sem eu precisar explicar.",
  ]),
  cinco("regra", "Uma regra antiga diz que você não pode ajudar quem precisa. Você…", [
    "Fico dividid{a}, mas penso em como mudar a regra por dentro.",
    "Ajudo e cobro um favor depois. Com charme.",
    "Ajudo. Regra burra não se respeita.",
    "Ajudo em segredo, sem ninguém saber.",
    "Encontro uma brecha nas palavras da regra.",
  ]),
  cinco("medo", "Qual é o seu maior medo?", [
    "Falhar com quem eu jurei proteger.",
    "Viver tanto que perco todo mundo que amo.",
    "Perder o controle e machucar alguém.",
    "Ficar sozinh{a} para sempre.",
    "Ficar pres{a} a uma promessa que não posso quebrar.",
  ]),
  cinco("festa", "Numa festa do Submundo, você…", [
    "Fico de olho em tudo, pront{a} se algo der errado.",
    "Sou quem organizou a festa, claro.",
    "Danço, como e brigo com quem provocar.",
    "Fico perto da parede, com um copo e um ar misterioso.",
    "Ofereço uma fruta encantada para alguém e vejo no que dá.",
  ]),
  cinco("talento", "Qual é o seu maior talento?", [
    "Lutar e proteger.",
    "Resolver problemas que ninguém mais entende.",
    "Sentir o que os outros estão sentindo pelo cheiro, pelo jeito, pelo olhar.",
    "Perceber detalhes que passam despercebidos.",
    "Convencer qualquer pessoa de qualquer coisa.",
  ]),
  cinco("estilo", "Qual é o seu estilo?", [
    "Roupa preta, prática e pronta para a luta.",
    "Cores, brilho e acessórios que ninguém mais usaria.",
    "Jaqueta de couro, jeans e bota.",
    "Clássico, escuro e impecável.",
    "Tecidos leves, flores no cabelo e um toque de mistério.",
  ]),
  cinco("amor", "No amor, você é…", [
    "Intens{a} e [protetora|protetor|protetore], mas demora para se abrir.",
    "Romântic{a}, generos{a} e um pouco dramátic{a}.",
    "Fiel, ciument{a} às vezes, mas muito carinhos{a}.",
    "Devot{a}, mesmo com medo do que sente.",
    "[Encantadora|Encantador|Encantadore], mas difícil de decifrar.",
  ]),
  cinco("legado", "Como você quer ser lembrad{a}?", [
    "Como alguém que protegeu o mundo sem pedir nada em troca.",
    "Como a pessoa mais fabulosa que já existiu.",
    "Como quem nunca abandonou os seus.",
    "Como alguém que escolheu ser bom, mesmo podendo não ser.",
    "Como um mistério que ninguém resolveu.",
  ]),
];

export const CACADORES: TesteDef = {
  id: "cacadores",
  titulo: "Caçadores de Sombras",
  pergunta: "Qual seria o seu lugar no Mundo das Sombras?",
  descricao: "Caçador de Sombras, Feiticeiro, Lobisomem, Vampiro ou Fada: descubra de que lado do Mundo das Sombras você estaria.",
  emoji: "",
  cor: "#5b6fd6",
  formato: "categorias",
  grupo: "universo",
  usaGenero: true,
  categorias: CACADORES_CATEGORIAS,
  aviso: "Não tem relação com Cassandra Clare, a Simon & Schuster nem a Netflix. Os Instrumentos Mortais e o Mundo das Sombras pertencem aos seus donos.",
  montar: (rand) => montarCategorias(CACADORES_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularCategorias(escolhas, CACADORES_CATEGORIAS.map((c) => c.key));
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
