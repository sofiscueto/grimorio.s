/**
 * Teste "Qual irmão Pevensie você seria?" (universo de Nárnia). Formato "categorias".
 * São 4 irmãos. Formato de perfil (ver perfil.ts): 12 perguntas sobre o jeito de quem responde, sem nada da história,
 * e o resultado é o personagem com o perfil mais parecido.
 */

import type { Categoria, Pergunta, TesteDef } from "./comum";
import { calcularPerfil, montarPerfil, pergunta, type Perfil } from "./perfil";

const P = "pedro", S = "susana", E = "edmundo", L = "lucia";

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

/** 12 perguntas sobre o jeito de quem responde, 2 por traço, sem nada da história. */
export const NARNIA_PERGUNTAS: Pergunta[] = [
  pergunta("o1", "ousadia", "Você acha uma passagem secreta numa casa velha. Você…", [
    [-2, "Fecho e não conto para ninguém."],
    [-1, "Chamo alguém antes de entrar."],
    [1, "Entro um pouco para ver."],
    [2, "Entro até o fim."],
  ]),
  pergunta("o2", "ousadia", "Um lago congelado no caminho. Você…", [
    [-2, "Dou a volta, por mais longe que seja."],
    [-1, "Testo o gelo e provavelmente dou a volta."],
    [1, "Atravesso devagar."],
    [2, "Atravesso correndo."],
  ]),
  pergunta("s1", "social", "Num inverno longo, dentro de casa, você…", [
    [-2, "Fico no meu quarto."],
    [-1, "Fico com um irmão ou amigo."],
    [1, "Jogo alguma coisa com a família."],
    [2, "Invento uma festa para todo mundo."],
  ]),
  pergunta("s2", "social", "Com estranhos, você…", [
    [-2, "Fico calad{a}."],
    [-1, "Respondo o que me perguntam."],
    [1, "Puxo conversa."],
    [2, "Faço amizade na hora."],
  ]),
  pergunta("c1", "coracao", "Alguém conta uma história impossível. Você…", [
    [-2, "Peço provas."],
    [-1, "Desconfio, mas escuto."],
    [1, "Acho que pode ser verdade."],
    [2, "Acredito na hora."],
  ]),
  pergunta("c2", "coracao", "Na hora de perdoar, você…", [
    [-2, "Penso se a pessoa merece."],
    [-1, "Perdoo, depois de um tempo."],
    [1, "Perdoo logo."],
    [2, "Já perdoei antes da pessoa pedir."],
  ]),
  pergunta("r1", "ordem", "Antes de uma viagem longa, você…", [
    [-2, "Vou do jeito que estou."],
    [-1, "Pego o básico."],
    [1, "Faço uma lista."],
    [2, "Levo casaco, comida, mapa e uma lista conferida."],
  ]),
  pergunta("r2", "ordem", "Na escola, você era…", [
    [-2, "Quem esquecia a lição."],
    [-1, "Quem fazia na última hora."],
    [1, "Quem fazia em dia."],
    [2, "Quem adiantava a do mês."],
  ]),
  pergunta("b1", "bondade", "Te oferecem algo que você quer muito, em troca de entregar um segredo de alguém. Você…", [
    [-2, "Aceito."],
    [-1, "Fico tentad{a} e penso no assunto."],
    [1, "Recuso."],
    [2, "Recuso e aviso a pessoa."],
  ]),
  pergunta("b2", "bondade", "Sobrou só um cobertor numa noite fria. Você…", [
    [-2, "Fico com ele."],
    [-1, "Divido, se pedirem."],
    [1, "Divido na hora."],
    [2, "Dou para quem está com mais frio."],
  ]),
  pergunta("l1", "lideranca", "Num grupo de irmãos ou amigos, você…", [
    [-2, "Vou com o grupo."],
    [-1, "Dou opinião quando pedem."],
    [1, "Organizo quando precisa."],
    [2, "Lidero."],
  ]),
  pergunta("l2", "lideranca", "Quando a decisão é difícil, você…", [
    [-2, "Deixo outra pessoa decidir."],
    [-1, "Ajudo quem decide."],
    [1, "Decido ouvindo os outros."],
    [2, "Decido e assumo."],
  ]),
];

/** Perfil de cada personagem: [ousadia, social, coração, ordem, bondade, liderança], de -2 a 2 (ver perfil.ts). */
const PERFIS: Record<string, Perfil> = {
  pedro: [1, 1, 0, 1, 2, 2],
  susana: [-1, -1, -2, 2, 1, 1],
  edmundo: [1, -1, -2, -2, -2, -1],
  lucia: [2, 1, 2, -1, 2, -1],
};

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
  montar: (rand) => montarPerfil(NARNIA_PERGUNTAS, rand),
  calcular: (escolhas) => {
    const { result, second, scores } = calcularPerfil(escolhas, PERFIS);
    return { result, second, scores };
  },
};
