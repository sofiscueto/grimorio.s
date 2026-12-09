/**
 * Teste "De qual distrito você seria?" (universo de Jogos Vorazes). Formato "categorias".
 * Perguntas originais: 12 perguntas × 4 opções. São 12 distritos, então cada pergunta traz 4 deles,
 * combinados de modo que cada distrito apareça 4 vezes no total.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const D = (n: number) => `d${n}`;
const um = (n: number) => ({ [D(n)]: 1 });

const distrito = (n: number, sub: string, emoji: string, color: string, description: string): Categoria => ({
  key: D(n),
  imagem: `/images/testes/vorazes/d${n}.png`,
  name: `Distrito ${n}`,
  sub,
  emoji,
  color,
  description,
});

export const VORAZES_CATEGORIAS: Categoria[] = [
  distrito(1, "Luxo", "💎", "#c9a227", "Você gosta do que é bonito, raro e bem feito. Tem presença, sabe se apresentar e não tem vergonha de querer brilhar."),
  distrito(2, "Pedreiras e Pacificadores", "🛡️", "#8a8f98", "Você é disciplina e força. Treina, se prepara e leva a sério os compromissos, e quem está do seu lado sabe que pode contar com você."),
  distrito(3, "Tecnologia", "⚙️", "#3a8fd9", "Você resolve com a cabeça. Gosta de entender como as coisas funcionam e encontra soluções engenhosas onde ninguém olhou."),
  distrito(4, "Pesca", "🐟", "#2aa198", "Você tem o charme e a paciência do mar. Lê as situações como quem lê a maré e se adapta com facilidade."),
  distrito(5, "Energia", "⚡", "#e8b520", "Você é pura energia: raciocínio rápido, mil ideias por minuto e um ritmo difícil de acompanhar. Prefere a esperteza à força."),
  distrito(6, "Transporte", "🚆", "#7a5cc9", "Você está sempre em movimento. Conhece os caminhos, gosta de pontualidade e é a pessoa que leva todo mundo aonde precisa."),
  distrito(7, "Madeira", "🌲", "#3f9d4a", "Você é resistência e franqueza. Tem força, fala o que pensa, se sente em casa na natureza e não leva desaforo para casa."),
  distrito(8, "Tecidos", "🧵", "#d0457a", "Você cria com as mãos e com o coração. Com atenção aos detalhes, transforma o simples em algo que ninguém esquece."),
  distrito(9, "Grãos", "🌾", "#d9a24a", "Você é quem garante que nada falte. Com os pés no chão e mãos generosas, valoriza o pão de cada dia e quem ajuda a fazê-lo."),
  distrito(10, "Pecuária", "🐄", "#a0673a", "Você tem paciência para cuidar e firmeza para conduzir. Leal aos seus, se sente em casa no campo aberto."),
  distrito(11, "Agricultura", "🍎", "#c0392b", "Você conhece o valor do trabalho e da comunidade. Canta na colheita, divide o que tem e guarda uma força silenciosa."),
  distrito(12, "Carvão", "⛏️", "#5c5f66", "Você sobrevive ao que vier. Aguenta firme, protege os seus, se vira com o que tem e acende uma faísca quando todo mundo já desistiu."),
];

export const VORAZES_PERGUNTAS: Pergunta[] = [
  {
    id: "trabalho",
    text: "Como seria o seu trabalho dos sonhos?",
    options: [
      { label: "Criar joias e objetos de luxo para gente importante.", pesos: um(1) },
      { label: "Passar o dia no mar, entre redes e barcos.", pesos: um(4) },
      { label: "Trabalhar ao ar livre, no meio da floresta.", pesos: um(7) },
      { label: "Cuidar de um rebanho num pasto sem fim.", pesos: um(10) },
    ],
  },
  {
    id: "folga",
    text: "Num dia de folga, você…",
    options: [
      { label: "Treina. Disciplina não tira folga.", pesos: um(2) },
      { label: "Faz mil coisas ao mesmo tempo, com música alta.", pesos: um(5) },
      { label: "Costura, desenha ou customiza alguma roupa.", pesos: um(8) },
      { label: "Colhe frutas e divide com os vizinhos.", pesos: um(11) },
    ],
  },
  {
    id: "habilidade",
    text: "Qual habilidade você acha mais útil numa arena?",
    options: [
      { label: "Montar armadilhas com fios e peças eletrônicas.", pesos: um(3) },
      { label: "Conhecer todas as rotas e se deslocar rápido.", pesos: um(6) },
      { label: "Saber o que dá para comer na natureza.", pesos: um(9) },
      { label: "Aguentar frio, fome e escuro sem reclamar.", pesos: um(12) },
    ],
  },
  {
    id: "entrevista",
    text: "Na entrevista antes dos jogos, você aparece…",
    options: [
      { label: "Brilhando, com a roupa mais cara que existe.", pesos: um(1) },
      { label: "Com cara de quem veio para vencer.", pesos: um(2) },
      { label: "Explicando com empolgação um plano engenhoso.", pesos: um(3) },
      { label: "Sorrindo e encantando a plateia.", pesos: um(4) },
    ],
  },
  {
    id: "mochila",
    text: "O que você leva na mochila?",
    options: [
      { label: "Uma lanterna e baterias de sobra.", pesos: um(5) },
      { label: "Um mapa com todos os caminhos marcados.", pesos: um(6) },
      { label: "Um machado pequeno.", pesos: um(7) },
      { label: "Linha, agulha e tecido para remendar o que rasgar.", pesos: um(8) },
    ],
  },
  {
    id: "cheiro",
    text: "Qual cheiro te lembra casa?",
    options: [
      { label: "Pão saindo do forno.", pesos: um(9) },
      { label: "Leite fresco e feno.", pesos: um(10) },
      { label: "Fruta madura no pomar.", pesos: um(11) },
      { label: "Fumaça de lareira e ar gelado.", pesos: um(12) },
    ],
  },
  {
    id: "regras",
    text: "Como você lida com regras?",
    options: [
      { label: "Sigo, porque elas costumam me favorecer.", pesos: um(1) },
      { label: "Sigo os horários à risca; atraso me tira do sério.", pesos: um(6) },
      { label: "Obedeço por fora e questiono por dentro.", pesos: um(11) },
      { label: "Prefiro improvisar, como quem lê a maré.", pesos: um(4) },
    ],
  },
  {
    id: "estrategia",
    text: "Na arena, a sua estratégia é…",
    options: [
      { label: "Atacar primeiro, com força.", pesos: um(2) },
      { label: "Me esconder nas árvores e esperar.", pesos: um(7) },
      { label: "Sobreviver um dia de cada vez, protegendo quem eu amo.", pesos: um(12) },
      { label: "Garantir comida e água antes de qualquer coisa.", pesos: um(9) },
    ],
  },
  {
    id: "rebeliao",
    text: "Como você ajudaria a rebelião?",
    options: [
      { label: "Invadindo as transmissões da Capital.", pesos: um(3) },
      { label: "Escondendo mensagens secretas nas roupas.", pesos: um(8) },
      { label: "Cortando a energia da cidade inteira.", pesos: um(5) },
      { label: "Escondendo fugitivos no meio do rebanho.", pesos: um(10) },
    ],
  },
  {
    id: "palavra",
    text: "Qual palavra te define?",
    options: [
      { label: "Elegância", pesos: um(1) },
      { label: "Disciplina", pesos: um(2) },
      { label: "Resistência", pesos: um(7) },
      { label: "Criatividade", pesos: um(8) },
    ],
  },
  {
    id: "patrocinador",
    text: "Qual seria o presente ideal de um patrocinador?",
    options: [
      { label: "Um aparelho que detecta movimento.", pesos: um(3) },
      { label: "Um tridente leve e afiado.", pesos: um(4) },
      { label: "Um saco de pães quentinhos.", pesos: um(9) },
      { label: "Uma corda forte, das que se usam para laçar.", pesos: um(10) },
    ],
  },
  {
    id: "noite",
    text: "Como você passa uma noite fria?",
    options: [
      { label: "Ligando todos os aquecedores possíveis.", pesos: um(5) },
      { label: "Num trem noturno, viajando para longe.", pesos: um(6) },
      { label: "Cantando com a família depois da colheita.", pesos: um(11) },
      { label: "Em volta do fogo, contando histórias baixinho.", pesos: um(12) },
    ],
  },
];

export const VORAZES: TesteDef = {
  id: "vorazes",
  titulo: "Jogos Vorazes",
  pergunta: "De qual distrito você seria?",
  descricao: "Do luxo do Distrito 1 às minas do Distrito 12: 12 perguntas para descobrir de onde você viria em Panem.",
  emoji: "🏹",
  cor: "#c0392b",
  formato: "categorias",
  grupo: "universo",
  categorias: VORAZES_CATEGORIAS,
  aviso: "Não tem relação com Suzanne Collins, a Scholastic ou a Lionsgate. Jogos Vorazes pertence aos seus donos.",
  montar: (rand) => montarCategorias(VORAZES_PERGUNTAS, rand),
  calcular: (escolhas) => {
    const { result, second, scores } = calcularCategorias(escolhas, VORAZES_CATEGORIAS.map((c) => c.key));
    return { result, second, scores };
  },
};
