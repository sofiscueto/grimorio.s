/**
 * Teste "Qual irmão Pevensie você seria?" (universo de Nárnia). Formato "categorias".
 * Perguntas originais: 12 perguntas × 4 opções, cada irmão aparece uma vez por pergunta (12 vezes no total).
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const P = "pedro", S = "susana", E = "edmundo", L = "lucia";

const q = (id: string, text: string, ops: [string, string][]): Pergunta => ({
  id,
  text,
  options: ops.map(([k, label]) => ({ label, pesos: { [k]: 1 } })),
});

export const NARNIA_CATEGORIAS: Categoria[] = [
  {
    key: P,
    name: "Pedro",
    sub: "O líder protetor",
    emoji: "",
    imagem: "/images/testes/narnia/pedro.webp",
    personagem: "/images/testes/narnia/personagens/pedro.webp",
    color: "#c0392b",
    description: "Você assume a frente quando a coisa aperta e se sente responsável por quem está ao seu lado. Gosta de proteger, decidir e carregar o peso pelo grupo (às vezes até demais).",
  },
  {
    key: S,
    name: "Susana",
    sub: "A sensata e prática",
    emoji: "",
    imagem: "/images/testes/narnia/susana.webp",
    personagem: "/images/testes/narnia/personagens/susana.webp",
    color: "#2e86c1",
    description: "Você pensa antes de agir e enxerga os riscos que os outros ignoram. É quem garante que o plano funciona na vida real, com os pés no chão e o coração no lugar.",
  },
  {
    key: E,
    name: "Edmundo",
    sub: "O observador que aprendeu a ser leal",
    emoji: "",
    imagem: "/images/testes/narnia/edmundo.webp",
    personagem: "/images/testes/narnia/personagens/edmundo.webp",
    color: "#2e8b57",
    description: "Você percebe o que ninguém percebe e entende como as pessoas pensam, inclusive as difíceis. Já errou e aprendeu com isso, e hoje a sua lealdade vale ouro.",
  },
  {
    key: L,
    name: "Lúcia",
    sub: "A curiosa de fé destemida",
    emoji: "",
    imagem: "/images/testes/narnia/lucia.webp",
    personagem: "/images/testes/narnia/personagens/lucia.webp",
    color: "#e0a526",
    description: "A curiosidade te move, e você acredita mesmo quando ninguém mais acredita. Encara o desconhecido com o coração aberto e enxerga o lado bom de quase tudo.",
  },
];

export const NARNIA_PERGUNTAS: Pergunta[] = [
  q("passagem", "Você descobre um caminho que não aparece em nenhum mapa. O que faz?", [
    ["lucia", "Vou por ele. Tenho a sensação de que era para eu achar."],
    ["edmundo", "Guardo segredo por um tempo. Quero ver o que ganho com isso."],
    ["pedro", "Chamo os outros e vou na frente."],
    ["susana", "Marco onde estou e só sigo se tiver como voltar."],
  ]),
  q("defeito", "Qual crítica sobre você tem um fundo de verdade?", [
    ["pedro", "Você acha que tudo é responsabilidade sua."],
    ["lucia", "Você acredita em qualquer história."],
    ["susana", "Você cresce rápido demais e esquece de brincar."],
    ["edmundo", "Você guarda rancor e fala o que não devia quando está com raiva."],
  ]),
  q("inverno", "A sua cidade passa por uma crise longa. Qual papel você assume?", [
    ["pedro", "Organizar as pessoas e decidir o que fazer primeiro."],
    ["lucia", "Visitar quem está sozinho e manter o ânimo de todo mundo."],
    ["susana", "Cuidar do básico: comida, remédio, contas."],
    ["edmundo", "Descobrir quem está lucrando com a crise."],
  ]),
  q("leao", "Alguém muito mais sábio que você pede para confiar nele sem explicar nada.", [
    ["lucia", "Confio. Às vezes a gente sente antes de entender."],
    ["edmundo", "Desconfio. Já me enganei antes com quem parecia confiável."],
    ["pedro", "Confio, mas quero saber o que se espera de mim."],
    ["susana", "Peço pelo menos um motivo. Não sou de pular no escuro."],
  ]),
  q("doce", "Alguém te oferece exatamente o que você mais quer, em troca de um favor pequeno e estranho.", [
    ["edmundo", "Confesso que a tentação é grande. E talvez eu aceite."],
    ["lucia", "Pergunto por que a pessoa quer tanto isso."],
    ["susana", "Recuso. Ninguém dá nada de graça."],
    ["pedro", "Recuso e aviso os outros para tomarem cuidado com essa pessoa."],
  ]),
  q("tarde", "Uma tarde de chuva numa casa enorme e desconhecida. O que você faz?", [
    ["lucia", "Exploro cada cômodo, cada armário."],
    ["edmundo", "Reclamo do tédio e provoco quem está perto."],
    ["pedro", "Invento uma brincadeira para o tempo passar para todo mundo."],
    ["susana", "Pego um livro e fico em silêncio perto da janela."],
  ]),
  q("papel", "Qual papel você costuma ter entre irmãos, primos ou amigos?", [
    ["pedro", "Quem apazigua as brigas e assume a culpa se precisar."],
    ["lucia", "Quem acredita nas histórias que ninguém mais acredita."],
    ["susana", "Quem lembra todo mundo de levar casaco e voltar antes de escurecer."],
    ["edmundo", "Quem provoca, mas é o primeiro a notar quando algo está errado."],
  ]),
  q("volta", "Você passou por algo incrível e, de volta à rotina, ninguém acredita. Você…", [
    ["susana", "Com o tempo, começo a achar que exagerei."],
    ["edmundo", "Paro de contar. Quem acreditou, acreditou."],
    ["lucia", "Continuo contando. Eu sei o que vivi."],
    ["pedro", "Fico com saudade e procuro um jeito de voltar."],
  ]),
  q("presente", "Qual destes presentes você escolheria?", [
    ["pedro", "Algo que me ajude a proteger quem eu amo."],
    ["lucia", "Algo que ajude a curar quem está mal."],
    ["susana", "Algo que me ajude a pedir socorro de longe."],
    ["edmundo", "Não preciso de presente. Prefiro receber o perdão de alguém."],
  ]),
  q("titulo", "Que apelido os seus amigos te dariam?", [
    ["pedro", "Quem segura as pontas."],
    ["lucia", "Quem enxerga o lado bom."],
    ["susana", "A voz da razão."],
    ["edmundo", "Quem mais mudou com o tempo."],
  ]),
  q("erro", "Você errou feio com alguém. E agora?", [
    ["edmundo", "Morro de vergonha, mas aprendo de um jeito que não esqueço nunca."],
    ["lucia", "Peço desculpas na hora, de coração."],
    ["pedro", "Assumo a culpa na frente de todo mundo."],
    ["susana", "Penso bem antes, para pedir desculpas do jeito certo."],
  ]),
  q("vespera", "É a véspera de algo muito importante. Como você passa a noite?", [
    ["pedro", "Conversando com cada pessoa do grupo, para ver se estão bem."],
    ["lucia", "Com calma. Tenho fé que vai dar certo."],
    ["susana", "Revisando cada detalhe do plano."],
    ["edmundo", "Sem dormir, pensando no que pode dar errado."],
  ]),
];

export const NARNIA: TesteDef = {
  id: "narnia",
  titulo: "Nárnia",
  pergunta: "Qual irmão Pevensie você seria?",
  descricao: "Pedro, Susana, Edmundo ou Lúcia: 12 perguntas para descobrir com quem você atravessaria o guarda-roupa.",
  emoji: "",
  cor: "#e0a526",
  formato: "categorias",
  grupo: "universo",
  categorias: NARNIA_CATEGORIAS,
  aviso: "Não tem relação com a C.S. Lewis Company nem com os estúdios dos filmes. As Crônicas de Nárnia pertencem aos seus donos.",
  montar: (rand) => montarCategorias(NARNIA_PERGUNTAS, rand),
  calcular: (escolhas) => {
    const { result, second, scores } = calcularCategorias(escolhas, NARNIA_CATEGORIAS.map((c) => c.key));
    return { result, second, scores };
  },
};
