/**
 * Teste "Qual personagem da Sanrio você seria?". Formato "categorias".
 * Perguntas originais sobre o jeito de ser (não precisa conhecer os personagens): 16 perguntas × 4 opções.
 * São 8 personagens, e as combinações de cada pergunta foram montadas para que cada um apareça exatamente 8 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const KIT = "kitty", MEL = "melody", KUR = "kuromi", CIN = "cinnamoroll", POM = "pompompurin", KER = "keroppi", POC = "pochacco", BAD = "badtz";

/** Ilustrações já salvas em public/images/testes/sanrio/<key>.png (desenhos próprios, não os oficiais). Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/sanrio/${key}.png` : undefined);

const q = (id: string, text: string, ops: [string, string][]): Pergunta => ({
  id,
  text,
  options: ops.map(([k, label]) => ({ label, pesos: { [k]: 1 } })),
});

export const SANRIO_CATEGORIAS: Categoria[] = [
  {
    key: KIT,
    imagem: imagem(KIT),
    name: "Hello Kitty",
    sub: "A amiga gentil de todo mundo",
    emoji: "🎀",
    color: "#e8384f",
    description: "Você é gentileza, carinho e amizade para todo mundo. Adora fazer coisas para os outros, como um bolo ou um presente feito à mão, e tem o dom de deixar qualquer pessoa à vontade.",
  },
  {
    key: MEL,
    imagem: imagem(MEL),
    name: "My Melody",
    sub: "Doce, sincera e um pouquinho distraída",
    emoji: "🌸",
    color: "#f28cb8",
    description: "Você é doçura e sinceridade: fala o que sente, confia nas pessoas e leva a vida com leveza. Às vezes é distraíd{a}, mas o seu coração bom conquista todo mundo.",
  },
  {
    key: KUR,
    imagem: imagem(KUR),
    name: "Kuromi",
    sub: "Rebelde por fora, fofa por dentro",
    emoji: "💀",
    color: "#5b3f8f",
    description: "Você tem pose de rebelde, gosta de preto e não leva desaforo, mas por dentro é fof{a}, romântic{a} e escreve tudo num diário. Leal com os seus, só não deixa todo mundo ver esse lado.",
  },
  {
    key: CIN,
    imagem: imagem(CIN),
    name: "Cinnamoroll",
    sub: "Tímido, fofo e voando nas nuvens",
    emoji: "☁️",
    color: "#7fc4f0",
    description: "Você é tímid{a} no começo, mas quando se solta é a pessoa mais fofa do mundo. Adora um café com doce, uma tarde tranquila com amigos e vive com a cabeça nas nuvens (no bom sentido).",
  },
  {
    key: POM,
    imagem: imagem(POM),
    name: "Pompompurin",
    sub: "Calmo, preguiçoso e sempre de bom humor",
    emoji: "🍮",
    color: "#e0b030",
    description: "Você é calma e bom humor: ama cochilar, comer bem e ficar de boa. Não se estressa por pouca coisa, é ótim{a} companhia para qualquer programa e transforma qualquer dia num dia tranquilo.",
  },
  {
    key: KER,
    imagem: imagem(KER),
    name: "Keroppi",
    sub: "Animado, aventureiro e cheio de amigos",
    emoji: "🐸",
    color: "#3fa84a",
    description: "Você é animação e aventura: adora nadar, sair, inventar programas e conhecer gente. Alegre e corajos{a}, é [aquela|aquele|aquele] amig{a} que sempre topa tudo e deixa qualquer passeio mais divertido.",
  },
  {
    key: POC,
    imagem: imagem(POC),
    name: "Pochacco",
    sub: "Esportista, curioso e sem parar quieto",
    emoji: "🏀",
    color: "#4a7fd0",
    description: "Você é energia, curiosidade e espírito esportivo. Não para quiet{a}, quer experimentar tudo, adora um jogo e encara cada dia como uma chance de descobrir alguma coisa nova.",
  },
  {
    key: BAD,
    imagem: imagem(BAD),
    name: "Badtz-Maru",
    sub: "O travesso que quer mandar em tudo",
    emoji: "🐧",
    color: "#2a2a3a",
    description: "Você é travess{a}, sarcástic{a} e tem um jeito meio marrento que todo mundo adora. Sonha grande, quer ser o chefe de tudo e, por trás da cara fechada, é um amor de pessoa.",
  },
];

export const SANRIO_PERGUNTAS: Pergunta[] = [
  q("tarde", "Uma tarde perfeita seria…", [
    [KIT, "Fazer biscoitos com os amigos."],
    [MEL, "Tomar chá no jardim."],
    [CIN, "Ir a um café fofo e comer um doce."],
    [POM, "Cochilar no sofá."],
  ]),
  q("roupa", "Seu estilo de roupa é…", [
    [MEL, "Tons pastel e detalhes de renda."],
    [KUR, "Preto, com um toque de rosa."],
    [POM, "O mais confortável possível."],
    [KER, "Prático, para qualquer aventura."],
  ]),
  q("grupo", "No grupo de amigos, você é…", [
    [KUR, "Quem implica com todo mundo, mas ama todos."],
    [CIN, "Quem é tímid{a} no começo e depois vira a pessoa mais engraçada."],
    [KER, "Quem inventa os passeios."],
    [POC, "Quem chama todo mundo para jogar."],
  ]),
  q("defeito", "Seu defeito é…", [
    [CIN, "Fico com vergonha de tudo."],
    [POM, "Sou preguiços{a} demais."],
    [POC, "Não consigo ficar parad{a}."],
    [BAD, "Sou meio marrent{a}."],
  ]),
  q("comida", "Qual comida combina com você?", [
    [POM, "Pudim, com certeza."],
    [KER, "Um lanche no meio da trilha."],
    [BAD, "Qualquer coisa, desde que seja eu que escolha."],
    [KIT, "Torta de maçã caseira."],
  ]),
  q("chuva", "Num dia de chuva, você…", [
    [KER, "Pula nas poças de propósito."],
    [POC, "Fica impaciente esperando para sair."],
    [KIT, "Faz um chocolate quente para todo mundo."],
    [MEL, "Olha a chuva pela janela, sonhando."],
  ]),
  q("presente", "O presente que você mais gostaria:", [
    [POC, "Uma bola nova."],
    [BAD, "Uma coroa (de brincadeira ou não)."],
    [MEL, "Um laço lindo para o cabelo."],
    [KUR, "Um diário com cadeado."],
  ]),
  q("raiva", "Quando fica com raiva, você…", [
    [BAD, "Faz cara feia e cruza os braços."],
    [KIT, "Respira fundo e tenta conversar."],
    [KUR, "Planeja uma pequena vingança."],
    [CIN, "Se esconde e espera passar."],
  ]),
  q("fds", "No fim de semana, você…", [
    [KIT, "Visita a família."],
    [MEL, "Faz piquenique com a melhor amiga."],
    [KER, "Vai nadar ou fazer uma trilha."],
    [POC, "Joga basquete até cansar."],
  ]),
  q("amizade", "O que mais importa numa amizade?", [
    [MEL, "Sinceridade."],
    [KUR, "Lealdade acima de tudo."],
    [POC, "Ter alguém para todas as aventuras."],
    [BAD, "Alguém que aguente o meu jeito."],
  ]),
  q("sonho", "Qual seu sonho?", [
    [KUR, "Ser famos{a} e admirad{a} (e mostrar para todo mundo)."],
    [CIN, "Ter o meu próprio cantinho fofo."],
    [BAD, "Ser o chefe de tudo."],
    [KIT, "Ter amigos no mundo inteiro."],
  ]),
  q("talento", "Seu talento escondido:", [
    [CIN, "Fazer todo mundo sorrir sem dizer nada."],
    [POM, "Dormir em qualquer lugar."],
    [KIT, "Fazer presentes à mão."],
    [MEL, "Ser gentil com quem ninguém é."],
  ]),
  q("festa", "Numa festa, você…", [
    [POM, "Fica perto da mesa de doces."],
    [KER, "Inventa uma brincadeira para todo mundo."],
    [MEL, "Ajuda a anfitriã a arrumar tudo."],
    [KUR, "Chega fazendo uma entrada dramática."],
  ]),
  q("elogio", "Qual elogio é mais seu?", [
    [KER, "Você é muito divertid{a}!"],
    [POC, "Você tem energia para dar e vender."],
    [KUR, "Você é diferente de todo mundo."],
    [CIN, "Você é muito fof{a}."],
  ]),
  q("viagem", "Numa viagem, você leva…", [
    [POC, "Tênis e uma bola."],
    [BAD, "Nada: compro lá e reclamo do preço."],
    [CIN, "Um travesseiro macio."],
    [POM, "Lanches para a viagem inteira."],
  ]),
  q("frase", "Qual frase combina com você?", [
    [BAD, "Eu faço o que eu quero."],
    [KIT, "Um amigo nunca é demais."],
    [POM, "Sem pressa, a vida é boa."],
    [KER, "Bora, que hoje tem aventura!"],
  ]),
];

export const SANRIO: TesteDef = {
  id: "sanrio",
  titulo: "Sanrio",
  pergunta: "Qual personagem da Sanrio você seria?",
  descricao: "Hello Kitty, My Melody, Kuromi, Cinnamoroll, Pompompurin, Keroppi, Pochacco ou Badtz-Maru: descubra qual tem o seu jeito.",
  emoji: "🎀",
  cor: "#f06292",
  formato: "categorias",
  grupo: "universo",
  usaGenero: true,
  categorias: SANRIO_CATEGORIAS,
  aviso: "Não tem relação com a Sanrio. Os personagens pertencem aos seus donos.",
  montar: (rand) => montarCategorias(SANRIO_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularCategorias(escolhas, SANRIO_CATEGORIAS.map((c) => c.key));
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
