/**
 * Teste "Qual irmão Pevensie você seria?" (universo de Nárnia). Formato "categorias".
 * Perguntas originais: 12 perguntas × 4 opções, cada irmão aparece uma vez por pergunta (12 vezes no total).
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const P = "pedro", S = "susana", E = "edmundo", L = "lucia";
const um = (k: string) => ({ [k]: 1 });

export const NARNIA_CATEGORIAS: Categoria[] = [
  {
    key: P,
    name: "Pedro",
    sub: "O líder protetor",
    emoji: "🛡️",
    imagem: "/images/testes/narnia/pedro.png",
    color: "#c0392b",
    description: "Você assume a frente quando a coisa aperta e se sente responsável por quem está ao seu lado. Gosta de proteger, decidir e carregar o peso pelo grupo (às vezes até demais).",
  },
  {
    key: S,
    name: "Susana",
    sub: "A sensata e prática",
    emoji: "🏹",
    imagem: "/images/testes/narnia/susana.png",
    color: "#2e86c1",
    description: "Você pensa antes de agir e enxerga os riscos que os outros ignoram. É quem garante que o plano funciona na vida real, com os pés no chão e o coração no lugar.",
  },
  {
    key: E,
    name: "Edmundo",
    sub: "O observador que aprendeu a ser leal",
    emoji: "🗡️",
    imagem: "/images/testes/narnia/edmundo.png",
    color: "#7d3c98",
    description: "Você percebe o que ninguém percebe e entende como as pessoas pensam, inclusive as difíceis. Já errou e aprendeu com isso, e hoje a sua lealdade vale ouro.",
  },
  {
    key: L,
    name: "Lúcia",
    sub: "A curiosa de fé destemida",
    emoji: "✨",
    imagem: "/images/testes/narnia/lucia.png",
    color: "#e0a526",
    description: "A curiosidade te move, e você acredita mesmo quando ninguém mais acredita. Encara o desconhecido com o coração aberto e enxerga o lado bom de quase tudo.",
  },
];

export const NARNIA_PERGUNTAS: Pergunta[] = [
  {
    id: "passagem",
    text: "Você encontra uma passagem escondida no fundo de um guarda-roupa antigo. O que faz?",
    options: [
      { label: "Entro na hora. Se existe uma passagem, alguém quer que eu a encontre.", pesos: um(L) },
      { label: "Chamo os outros e vou na frente, para garantir que é seguro.", pesos: um(P) },
      { label: "Penso bem: quem mais sabe dessa passagem? E dá para voltar por ela?", pesos: um(S) },
      { label: "Observo em silêncio. Quero entender antes de contar para alguém.", pesos: um(E) },
    ],
  },
  {
    id: "inverno",
    text: "Um inverno que nunca acaba cai sobre o lugar onde você mora. Qual é a sua parte?",
    options: [
      { label: "Organizar a resistência e proteger quem não pode lutar.", pesos: um(P) },
      { label: "Garantir comida, lenha e abrigo para todo mundo aguentar até a primavera.", pesos: um(S) },
      { label: "Descobrir quem está por trás disso e o que essa pessoa quer de verdade.", pesos: um(E) },
      { label: "Manter acesa a esperança de que a primavera vai voltar.", pesos: um(L) },
    ],
  },
  {
    id: "doce",
    text: "Uma figura elegante oferece o seu doce favorito em troca de uma informação \"bobinha\" sobre sua família. Você…",
    options: [
      { label: "Confesso que penso no assunto. Mas aprendi que doce de estranho sempre cobra um preço.", pesos: um(E) },
      { label: "Recuso com educação. Ninguém dá nada de graça.", pesos: um(S) },
      { label: "Recuso e corro para avisar os outros sobre essa figura.", pesos: um(P) },
      { label: "Pergunto por que ela quer tanto saber. Às vezes quem oferece também precisa de ajuda.", pesos: um(L) },
    ],
  },
  {
    id: "papel",
    text: "Qual papel você costuma ter entre irmãos, primos ou amigos?",
    options: [
      { label: "Quem apazigua as brigas e assume a culpa se precisar.", pesos: um(P) },
      { label: "Quem lembra todo mundo de levar casaco e voltar antes de escurecer.", pesos: um(S) },
      { label: "Quem provoca, mas é o primeiro a notar quando algo está errado.", pesos: um(E) },
      { label: "Quem acredita nas histórias que ninguém mais acredita.", pesos: um(L) },
    ],
  },
  {
    id: "presente",
    text: "Um visitante misterioso te dá um presente para a jornada. Qual você gostaria de receber?",
    options: [
      { label: "Uma armadura leve que protege quem estiver atrás de mim.", pesos: um(P) },
      { label: "Um arco que nunca erra o alvo.", pesos: um(S) },
      { label: "Um mapa que mostra onde os inimigos estão.", pesos: um(E) },
      { label: "Um frasquinho de luz que cura qualquer tristeza.", pesos: um(L) },
    ],
  },
  {
    id: "erro",
    text: "Você cometeu um erro grande que prejudicou alguém. E agora?",
    options: [
      { label: "Peço desculpas e passo a provar com atitudes, dia após dia, que mudei.", pesos: um(E) },
      { label: "Assumo a responsabilidade na frente de todos e conserto o que der.", pesos: um(P) },
      { label: "Entendo onde errei para nunca mais repetir.", pesos: um(S) },
      { label: "Peço perdão de coração e confio que dá para recomeçar.", pesos: um(L) },
    ],
  },
  {
    id: "vespera",
    text: "Na véspera de uma batalha, onde você está?",
    options: [
      { label: "Revendo o plano com os capitães até tarde.", pesos: um(P) },
      { label: "Conferindo os suprimentos e garantindo que todos durmam um pouco.", pesos: um(S) },
      { label: "Estudando o acampamento inimigo. Sei como eles pensam.", pesos: um(E) },
      { label: "Andando entre as barracas, animando quem está com medo.", pesos: um(L) },
    ],
  },
  {
    id: "leao",
    text: "Um leão enorme e de olhar gentil aparece na sua frente. Qual é a sua reação?",
    options: [
      { label: "Corro para abraçar o pescoço dele.", pesos: um(L) },
      { label: "Me ajoelho com respeito, mas fico firme no lugar.", pesos: um(P) },
      { label: "Fico imóvel, sem saber se devo me aproximar.", pesos: um(S) },
      { label: "Abaixo a cabeça. Sinto que ele sabe tudo o que eu fiz.", pesos: um(E) },
    ],
  },
  {
    id: "volta",
    text: "Depois de anos de aventura, você volta para casa e ninguém acredita no que viveu. Você…",
    options: [
      { label: "Sigo a vida. Talvez tenha sido uma fase, e tudo bem crescer.", pesos: um(S) },
      { label: "Continuo acreditando. Eu sei o que vivi.", pesos: um(L) },
      { label: "Cuido para que os mais novos não percam a esperança de voltar.", pesos: um(P) },
      { label: "Guardo tudo como uma lição sobre quem eu não quero mais ser.", pesos: um(E) },
    ],
  },
  {
    id: "defeito",
    text: "Qual defeito as pessoas mais apontariam em você?",
    options: [
      { label: "Querer carregar o peso de todo mundo sozinho.", pesos: um(P) },
      { label: "Pensar demais antes de arriscar.", pesos: um(S) },
      { label: "Guardar ressentimento e ter a língua afiada.", pesos: um(E) },
      { label: "Confiar nas pessoas rápido demais.", pesos: um(L) },
    ],
  },
  {
    id: "titulo",
    text: "Se você ganhasse um título num reino encantado, qual combinaria mais?",
    options: [
      { label: "O Escudo do Reino", pesos: um(P) },
      { label: "A Voz da Sensatez", pesos: um(S) },
      { label: "O Olhar da Justiça", pesos: um(E) },
      { label: "O Coração Destemido", pesos: um(L) },
    ],
  },
  {
    id: "tarde",
    text: "Como você passaria uma tarde livre em Nárnia?",
    options: [
      { label: "Tomando chá na casa de um fauno, ouvindo histórias.", pesos: um(L) },
      { label: "Treinando no pátio de um castelo à beira-mar.", pesos: um(P) },
      { label: "Passeando pelos jardins e ajudando a planejar um banquete.", pesos: um(S) },
      { label: "Explorando ruínas antigas atrás de segredos esquecidos.", pesos: um(E) },
    ],
  },
];

export const NARNIA: TesteDef = {
  id: "narnia",
  titulo: "Nárnia",
  pergunta: "Qual irmão Pevensie você seria?",
  descricao: "Pedro, Susana, Edmundo ou Lúcia: 12 perguntas para descobrir com quem você atravessaria o guarda-roupa.",
  emoji: "🦁",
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
