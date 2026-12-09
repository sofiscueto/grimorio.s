/**
 * Teste "Qual fada Winx você seria?" (universo do Clube das Winx). Formato "categorias".
 * Perguntas originais: 12 perguntas × 6 opções, uma de cada fada (cada fada aparece 12 vezes).
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const BLO = "bloom", STE = "stella", FLO = "flora", MUS = "musa", TEC = "tecna", AIS = "aisha";

/** Ilustrações já salvas em public/images/testes/winx/<key>.png. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/winx/${key}.png` : undefined);

/** Uma opção para cada fada, na ordem: Bloom, Stella, Flora, Musa, Tecna, Aisha. */
const seis = (id: string, text: string, ops: [string, string, string, string, string, string]): Pergunta => ({
  id,
  text,
  options: [BLO, STE, FLO, MUS, TEC, AIS].map((k, i) => ({ label: ops[i], pesos: { [k]: 1 } })),
});

export const WINX_CATEGORIAS: Categoria[] = [
  {
    key: BLO,
    imagem: imagem(BLO),
    name: "Bloom",
    sub: "A Chama do Dragão",
    emoji: "",
    color: "#e8553d",
    description: "Você tem um fogo por dentro que não apaga. Corajos{a}, de coração enorme e um pouco impulsiv{a}, é quem puxa o grupo para a frente quando alguém precisa de ajuda.",
  },
  {
    key: STE,
    imagem: imagem(STE),
    name: "Stella",
    sub: "A fada do Sol e da Lua",
    emoji: "",
    color: "#e6b422",
    description: "Você brilha onde chega. Alegre, vaidos{a} no melhor sentido e muito leal, transforma qualquer dia comum num evento e defende os amigos com unhas (bem feitas) e dentes.",
  },
  {
    key: FLO,
    imagem: imagem(FLO),
    name: "Flora",
    sub: "A fada da Natureza",
    emoji: "",
    color: "#5fa84a",
    description: "Você é gentileza que acalma. Sensível, paciente e cuidados{a}, entende plantas, bichos e pessoas, e é quem todo mundo procura quando precisa de colo.",
  },
  {
    key: MUS,
    imagem: imagem(MUS),
    name: "Musa",
    sub: "A fada da Música",
    emoji: "",
    color: "#c0396b",
    description: "Você sente tudo em forma de música. Intens{a}, sincer{a} e de humor afiado, guarda muita emoção por dentro e se expressa melhor pela arte do que pelas palavras.",
  },
  {
    key: TEC,
    imagem: imagem(TEC),
    name: "Tecna",
    sub: "A fada da Tecnologia",
    emoji: "",
    color: "#7d5cc9",
    description: "Você resolve com lógica. Inteligente, organizad{a} e prátic{a}, tem sempre um plano, um dado e uma solução, mesmo quando as emoções confundem todo mundo.",
  },
  {
    key: AIS,
    imagem: imagem(AIS),
    name: "Aisha",
    sub: "A fada das Ondas",
    emoji: "",
    color: "#2a9d8f",
    description: "Você é energia, ritmo e independência. Esportiv{a} e determinad{a}, não gosta de regras sem sentido e se adapta a qualquer situação como a água que controla.",
  },
];

export const WINX_PERGUNTAS: Pergunta[] = [
  seis("sabado", "Como seria o seu sábado ideal?", [
    "Uma aventura que ninguém planejou, com a turma do lado.",
    "Shopping, salão e uma festa à noite.",
    "Cuidar do jardim e fazer um piquenique tranquilo.",
    "Ensaiar com a banda ou ir a um show.",
    "Montar um projeto novo no computador.",
    "Praticar esporte e dançar até cansar.",
  ]),
  seis("quarto", "Como é o seu quarto?", [
    "Bagunçado, mas cheio de coisas que contam a minha história.",
    "Um closet gigante com um quarto em volta.",
    "Cheio de plantas e luz natural.",
    "Instrumentos, fones e pôsteres na parede.",
    "Organizado, com gadgets em todo canto.",
    "Simples, com espaço para treinar e alongar.",
  ]),
  seis("perigo", "Uma bruxa ameaça a escola. Qual é a sua primeira reação?", [
    "Corro para a linha de frente.",
    "Chamo a turma e mando ela sair de perto do meu cabelo.",
    "Tento entender por que ela está fazendo isso.",
    "Fico com raiva e respondo à altura.",
    "Analiso os pontos fracos dela e monto um plano.",
    "Ataco rápido, antes que ela se organize.",
  ]),
  seis("defeito", "Qual é o seu defeito, com toda a sinceridade?", [
    "Ajo por impulso e às vezes me arrependo.",
    "Me preocupo demais com aparência.",
    "Tenho dificuldade de dizer não.",
    "Fico de mau humor e guardo o que sinto.",
    "Às vezes pareço fria demais.",
    "Tenho a cabeça dura e não gosto de receber ordens.",
  ]),
  seis("amizade", "O que você mais valoriza numa amizade?", [
    "Saber que a pessoa estaria do meu lado contra o mundo.",
    "Ter com quem dividir todas as alegrias e fofocas.",
    "Carinho e cuidado no dia a dia.",
    "Sinceridade, mesmo quando dói.",
    "Confiança e respeito pelo meu espaço.",
    "Liberdade para cada um ser quem é.",
  ]),
  seis("materia", "Qual matéria de Alfea você amaria?", [
    "Controle dos próprios poderes.",
    "Feitiços de transformação e estilo.",
    "Herbologia mágica.",
    "Magia do som e da harmonia.",
    "Tecnomagia e lógica de feitiços.",
    "Treino físico e combate.",
  ]),
  seis("presente", "Qual presente te deixaria mais feliz?", [
    "Uma pista sobre um segredo do meu passado.",
    "Um vestido de festa único.",
    "Uma muda de planta rara.",
    "Ingressos para o show do ano.",
    "Um aparelho que ainda nem foi lançado.",
    "Uma viagem para surfar.",
  ]),
  seis("briga", "Dois amigos brigaram. Você…", [
    "Junto os dois e digo que a gente é mais forte unida.",
    "Organizo um programa divertido para fazer as pazes.",
    "Escuto cada um com paciência e ajudo a se entenderem.",
    "Falo a verdade para os dois, sem rodeios.",
    "Mostro, com fatos, que a briga não faz sentido.",
    "Dou espaço. Uma hora eles se resolvem.",
  ]),
  seis("cor", "Qual cor tem mais a ver com você?", [
    "Vermelho e azul, como fogo e céu.",
    "Dourado e laranja, como o sol.",
    "Rosa e verde, como uma flor.",
    "Vermelho escuro e preto, como um palco.",
    "Roxo e verde-limão, como uma tela acesa.",
    "Verde-água e azul, como o mar.",
  ]),
  seis("medo", "Qual é o seu maior medo?", [
    "Perder o controle e machucar quem eu amo.",
    "Ficar sozinh{a} e esquecid{a}.",
    "Ver a natureza destruída.",
    "Perder alguém sem ter dito o que eu sentia.",
    "Não ter resposta para um problema.",
    "Viver uma vida que eu não escolhi.",
  ]),
  seis("missao", "Numa missão em grupo, você fica com qual parte?", [
    "Liderar e encarar o chefão.",
    "Distrair o inimigo com muito brilho.",
    "Cuidar das feridas e acalmar todo mundo.",
    "Manter o moral da equipe lá em cima.",
    "Abrir as portas trancadas e hackear os sistemas.",
    "Ir na frente, correndo, para explorar o caminho.",
  ]),
  seis("transformacao", "Na sua transformação de fada, o que não pode faltar?", [
    "Asas fortes e uma chama ao redor.",
    "Muito brilho e um look impecável.",
    "Pétalas e cores suaves.",
    "Um ritmo marcante, como uma batida.",
    "Linhas geométricas e luzes digitais.",
    "Movimento, como uma onda que gira.",
  ]),
];

export const WINX: TesteDef = {
  id: "winx",
  titulo: "Winx",
  pergunta: "Qual fada Winx você seria?",
  descricao: "Bloom, Stella, Flora, Musa, Tecna ou Aisha: descubra qual fada de Alfea tem mais a ver com você.",
  emoji: "",
  cor: "#e85aa8",
  formato: "categorias",
  grupo: "universo",
  usaGenero: true,
  categorias: WINX_CATEGORIAS,
  aviso: "Não tem relação com a Rainbow nem com a Nickelodeon. O Clube das Winx pertence aos seus donos.",
  montar: (rand) => montarCategorias(WINX_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularCategorias(escolhas, WINX_CATEGORIAS.map((c) => c.key));
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
