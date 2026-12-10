/**
 * Teste "Qual seria o seu lugar no Mundo das Sombras?" (universo de Os Instrumentos Mortais / Caçadores de Sombras).
 * Formato "categorias". Perguntas originais: 12 perguntas × 5 opções, uma de cada lado (cada um aparece 12 vezes).
 * Palavras que mudam com o gênero vêm marcadas como no Meio-Sangue ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const CAC = "cacador", FEI = "feiticeiro", LOB = "lobisomem", VAM = "vampiro", FAD = "fada";

/** Ilustrações já salvas em public/images/testes/cacadores/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([
  "cacador", "fada", "feiticeiro", "lobisomem", "vampiro",
]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/cacadores/${key}.webp` : undefined);

const q = (id: string, text: string, ops: [string, string][]): Pergunta => ({
  id,
  text,
  options: ops.map(([k, label]) => ({ label, pesos: { [k]: 1 } })),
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
  q("noite", "São duas da manhã e você está acordad{a}. Por quê?", [
    ["cacador", "Terminando algo que prometi entregar, porque não deixo para depois."],
    ["vampiro", "Porque é quando eu funciono melhor. O dia é barulhento demais."],
    ["feiticeiro", "Porque comecei a conversar com alguém interessante e perdi a hora."],
    ["fada", "Porque estou num lugar onde ninguém sabe que estou."],
    ["lobisomem", "Porque um amigo ligou precisando de mim e eu fui."],
  ]),
  q("estilo", "Como as pessoas te descrevem na primeira impressão?", [
    ["cacador", "Séri{a}, focad{a}, meio difícil de chegar perto."],
    ["vampiro", "Elegante e um pouco intimidante."],
    ["feiticeiro", "Divertid{a}, exagerad{a}, impossível de esquecer."],
    ["fada", "[Encantadora|Encantador|Encantadore], mas ninguém sabe muito bem o que você está pensando."],
    ["lobisomem", "Simples, diret{a}, gente como a gente."],
  ]),
  q("arma", "Numa discussão, qual é a sua melhor arma?", [
    ["cacador", "Os fatos. Estudei o assunto antes."],
    ["vampiro", "A calma. Quem perde a cabeça primeiro perde a discussão."],
    ["feiticeiro", "O humor. Desarmo a pessoa fazendo ela rir."],
    ["fada", "As palavras. Digo exatamente a verdade, do jeito que me convém."],
    ["lobisomem", "A sinceridade. Falo o que sinto, alto e claro."],
  ]),
  q("festa", "Numa festa cheia, onde você fica?", [
    ["cacador", "Perto da saída, de olho em tudo."],
    ["vampiro", "Num canto mais escuro, e as pessoas vêm até mim."],
    ["feiticeiro", "No centro, e provavelmente fui eu que dei a festa."],
    ["fada", "Passeando entre os grupos, ouvindo mais do que falando."],
    ["lobisomem", "Com a minha turma de sempre, rindo alto."],
  ]),
  q("defeito", "Qual é o seu pior defeito?", [
    ["cacador", "Acho que o certo é o que eu aprendi, e pronto."],
    ["vampiro", "Seguro tanto o que sinto que pareço frio."],
    ["feiticeiro", "Faço piada de tudo, até do que deveria levar a sério."],
    ["fada", "Guardo rancor com uma memória impressionante."],
    ["lobisomem", "Explodo rápido e me arrependo depois."],
  ]),
  q("legado", "Como você gostaria de ser lembrad{a}?", [
    ["cacador", "Como alguém que cumpriu o próprio dever até o fim."],
    ["vampiro", "Como alguém que nunca perdeu a classe."],
    ["feiticeiro", "Como alguém que viveu muito e aproveitou cada década."],
    ["fada", "Como um mistério que ninguém conseguiu decifrar."],
    ["lobisomem", "Como alguém que nunca abandonou os seus."],
  ]),
  q("lar", "Como é a sua casa ideal?", [
    ["cacador", "Organizada, funcional, com tudo à mão."],
    ["vampiro", "Antiga, silenciosa, com cortinas pesadas."],
    ["feiticeiro", "Cheia de objetos de viagem, cor e bagunça com história."],
    ["fada", "Escondida no meio do verde, difícil de achar."],
    ["lobisomem", "Barulhenta, com sempre alguém chegando para jantar."],
  ]),
  q("talento", "Qual é a coisa que você faz melhor do que quase todo mundo?", [
    ["cacador", "Manter a disciplina quando todo mundo desiste."],
    ["vampiro", "Convencer as pessoas sem levantar a voz."],
    ["feiticeiro", "Achar uma saída criativa para o que parece sem saída."],
    ["fada", "Perceber o que as pessoas querem antes de elas dizerem."],
    ["lobisomem", "Aguentar o tranco. Sou resistente."],
  ]),
  q("amizade", "Como você demonstra que gosta de alguém?", [
    ["cacador", "Protejo essa pessoa sem ela nem saber."],
    ["vampiro", "Deixo ela ver um lado meu que mais ninguém vê."],
    ["feiticeiro", "Abro a minha casa e a minha vida para ela."],
    ["fada", "Dou um presente que tem um significado escondido."],
    ["lobisomem", "Apareço sempre, sem precisar ser chamad{a}."],
  ]),
  q("amor", "O que você mais valoriza num romance?", [
    ["cacador", "Lealdade. Escolher um ao outro mesmo quando é difícil."],
    ["vampiro", "Intensidade. Prefiro pouco e profundo."],
    ["feiticeiro", "Diversão. Se não tiver risada, não tem graça."],
    ["fada", "Mistério. Gosto de não saber tudo de uma vez."],
    ["lobisomem", "Parceria. Alguém que entre de verdade na minha vida."],
  ]),
  q("regra", "Uma regra te parece injusta. O que você faz?", [
    ["cacador", "Cumpro, mas brigo pelos caminhos certos para mudar."],
    ["vampiro", "Encontro um jeito discreto de contornar."],
    ["feiticeiro", "Ignoro com charme e peço desculpas depois."],
    ["fada", "Sigo ao pé da letra, de um jeito que ninguém esperava."],
    ["lobisomem", "Quebro, se for para proteger alguém."],
  ]),
  q("medo", "O que mais te assusta?", [
    ["cacador", "Falhar com a missão que me confiaram."],
    ["vampiro", "Perder o controle de mim."],
    ["feiticeiro", "Ver todo mundo que eu amo ir embora antes de mim."],
    ["fada", "Ficar pres{a} a uma promessa que não posso desfazer."],
    ["lobisomem", "Machucar quem eu amo sem querer."],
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
