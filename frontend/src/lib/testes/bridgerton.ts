/**
 * Teste "Quem você seria em Bridgerton?". Formato "categorias".
 * Perguntas originais sobre o jeito de ser (não precisa ter visto a série nem lido os livros): 16 perguntas × 4 opções.
 * São 8 personagens, e as combinações de cada pergunta foram montadas para que cada um apareça exatamente 8 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const DAP = "daphne", ANT = "anthony", KAT = "kate", BEN = "benedict", COL = "colin", ELO = "eloise", PEN = "penelope", DAN = "danbury";

/** Ilustrações já salvas em public/images/testes/bridgerton/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/bridgerton/${key}.webp` : undefined);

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
  q("baile", "Numa festa importante, você…", [
    ["daphne", "Cumprimento todo mundo direitinho e torço para alguém especial aparecer."],
    ["colin", "Converso com todo mundo e conto histórias de viagem."],
    ["anthony", "Fico de olho em tudo e em todos da família."],
    ["benedict", "Saio cedo para algum lugar mais interessante."],
  ]),
  q("viagem", "Qual viagem você faria?", [
    ["anthony", "Nenhuma longa. Tenho responsabilidades aqui."],
    ["colin", "Uma volta ao mundo, sem data para voltar."],
    ["eloise", "Uma viagem para estudar algo que me disseram que não é para mim."],
    ["kate", "Uma aventura difícil, de preferência a cavalo."],
  ]),
  q("conflito", "Numa discussão, você…", [
    ["anthony", "Tenho a palavra final. Ou acho que tenho."],
    ["eloise", "Argumento até a pessoa desistir."],
    ["kate", "Não cedo um milímetro, por pura teimosia."],
    ["colin", "Tento desarmar com charme e um sorriso."],
  ]),
  q("rumor", "Uma fofoca sobre você se espalha. Como você reage?", [
    ["eloise", "Faço questão de descobrir quem começou."],
    ["danbury", "Rio. Na minha idade, fofoca é elogio."],
    ["daphne", "Fico arrasad{a}, mas mantenho a postura em público."],
    ["anthony", "Resolvo o assunto antes que chegue na família."],
  ]),
  q("sabado", "Um sábado livre. O que você faz?", [
    ["kate", "Saio cedo para cavalgar ou caminhar no mato."],
    ["penelope", "Leio, escrevo, e observo as pessoas da janela."],
    ["benedict", "Pinto, desenho, ou vou a uma festa diferente."],
    ["eloise", "Leio sobre política e discuto com alguém."],
  ]),
  q("talento", "Qual é o seu talento escondido?", [
    ["benedict", "Ver beleza onde os outros não veem."],
    ["eloise", "Questionar tudo que todo mundo aceita."],
    ["danbury", "Saber exatamente o que alguém precisa ouvir."],
    ["daphne", "Fazer todo mundo se sentir bem-vindo."],
  ]),
  q("segredo", "Você tem um segredo. Qual?", [
    ["benedict", "Não sei bem quem sou nem o que quero."],
    ["danbury", "Já armei mais casamentos do que vocês imaginam."],
    ["colin", "Escrevo um diário com tudo o que vivi."],
    ["penelope", "Sei muito mais sobre todo mundo do que deixo parecer."],
  ]),
  q("frase", "Qual destas frases é sua?", [
    ["danbury", "Nunca subestime uma pessoa que observa em silêncio."],
    ["penelope", "Ninguém me nota. E isso é uma vantagem."],
    ["eloise", "Por que eu teria que fazer igual a todo mundo?"],
    ["colin", "Já vi o mundo e ainda quero ver mais."],
  ]),
  q("amor", "Como você é no amor?", [
    ["colin", "Demoro a perceber o que está na minha frente."],
    ["daphne", "Romântic{a}, sonho com algo de conto de fadas."],
    ["eloise", "Desconfiad{a}. Prefiro a minha independência."],
    ["penelope", "Gosto em silêncio por anos."],
  ]),
  q("medo", "Qual é o seu maior medo?", [
    ["kate", "Me tornar um peso para quem eu amo."],
    ["daphne", "Não ter a família que eu sonhei."],
    ["penelope", "Ser descobert{a}."],
    ["anthony", "Perder alguém da família, como já aconteceu."],
  ]),
  q("defeito", "Qual é o seu defeito?", [
    ["eloise", "Sou do contra só por ser."],
    ["anthony", "Quero controlar tudo e todos."],
    ["penelope", "Às vezes passo do limite com as palavras."],
    ["danbury", "Me intrometo na vida de todo mundo."],
  ]),
  q("festa", "Numa festa, você está…", [
    ["colin", "Contando uma história e fazendo todo mundo rir."],
    ["anthony", "Fazendo um discurso, ou recusando dançar."],
    ["benedict", "Num canto mais animado, longe do protocolo."],
    ["kate", "Desafiando alguém num jogo qualquer."],
  ]),
  q("familia", "Qual é o seu papel na família?", [
    ["penelope", "Quem é esquecid{a}, mas sabe de tudo."],
    ["kate", "Quem protege os mais novos e assume tudo."],
    ["danbury", "Quem dá a última palavra nos conselhos."],
    ["daphne", "Quem faz a família ter orgulho."],
  ]),
  q("presente", "Que presente você daria?", [
    ["penelope", "Um livro com uma dedicatória cheia de significado."],
    ["daphne", "Algo bonito e delicado, com laço."],
    ["kate", "Algo útil e prático, porque eu sou assim."],
    ["benedict", "Um desenho que eu fiz."],
  ]),
  q("conselho", "Que conselho você costuma dar?", [
    ["danbury", "Tenha paciência. As coisas acontecem quando têm que acontecer."],
    ["benedict", "Faça o que te deixa feliz, não o que esperam de você."],
    ["anthony", "Pense com a cabeça, não com o coração."],
    ["kate", "Não deixe ninguém te dizer quem você é."],
  ]),
  q("elogio", "Qual elogio você gostaria de ouvir?", [
    ["daphne", "Você é a pessoa mais doce que eu conheço."],
    ["benedict", "Você tem alma de artista."],
    ["colin", "Você é a melhor companhia do mundo."],
    ["danbury", "Você é a pessoa mais sábia desta sala."],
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
