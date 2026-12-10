/**
 * Numerologia pitagórica.
 * - Caminho de vida: reduz dia, mês e ano separadamente, soma e reduz de novo até 1–9 (mantendo 11, 22 e 33, os números mestres).
 * - Expressão: todas as letras do nome completo de nascimento pela tabela pitagórica (A, J, S = 1 … I, R = 9).
 * - Alma: só as vogais (A, E, I, O, U). Personalidade: só as consoantes (o Y conta como consoante).
 * Acentos e cedilha são ignorados (Á = A, Ç = C). Os textos dos números foram escritos para o site.
 */

import type { DataNascimento } from "./data";

export const MESTRES = [11, 22, 33];

/** Soma os dígitos até sobrar 1–9, parando nos números mestres. */
export function reduzir(n: number): number {
  while (n > 9 && !MESTRES.includes(n)) n = String(n).split("").reduce((s, d) => s + Number(d), 0);
  return n;
}

export function caminhoDeVida(d: DataNascimento): { numero: number; conta: string } {
  const [dia, mes, ano] = [reduzir(d.dia), reduzir(d.mes), reduzir(d.ano)];
  const soma = dia + mes + ano;
  const numero = reduzir(soma);
  return { numero, conta: `${dia} (dia) + ${mes} (mês) + ${ano} (ano) = ${soma}${numero !== soma ? ` → ${numero}` : ""}` };
}

const VALOR: Record<string, number> = Object.fromEntries("ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((l, i) => [l, (i % 9) + 1]));
const VOGAIS = new Set(["A", "E", "I", "O", "U"]);

/** Letras do nome, sem acento, em maiúsculas. */
const letras = (nome: string) => nome.normalize("NFD").replace(/[̀-ͯ]/g, "").toUpperCase().replace(/[^A-Z]/g, "").split("");

const somar = (ls: string[]) => reduzir(ls.reduce((s, l) => s + VALOR[l], 0));

export interface NumerosDoNome {
  expressao: number;
  alma: number;
  personalidade: number;
}

/** Os três números do nome, ou null se o nome não tiver letras. */
export function numerosDoNome(nome: string | null | undefined): NumerosDoNome | null {
  const ls = letras(nome ?? "");
  if (!ls.length) return null;
  return {
    expressao: somar(ls),
    alma: somar(ls.filter((l) => VOGAIS.has(l))),
    personalidade: somar(ls.filter((l) => !VOGAIS.has(l))),
  };
}

/** O que cada posição do mapa numerológico quer dizer. */
export const POSICOES = {
  caminho: { titulo: "Caminho de vida", texto: "O caminho que você veio percorrer: o tema principal da sua vida." },
  expressao: { titulo: "Expressão", texto: "Seus talentos naturais e o jeito como você se expressa no mundo." },
  alma: { titulo: "Alma", texto: "O que o seu coração deseja de verdade, mesmo quando você não diz." },
  personalidade: { titulo: "Personalidade", texto: "A primeira impressão: como as pessoas te veem antes de te conhecer." },
} as const;

export type Posicao = keyof typeof POSICOES;

export interface SignificadoNumero {
  numero: number;
  titulo: string;
  palavras: string[];
  texto: string;
  cor: string;
}

/** Os 12 números possíveis (1–9 e os mestres 11, 22 e 33). */
export const NUMEROS: SignificadoNumero[] = [
  { numero: 1, titulo: "O Pioneiro", palavras: ["Iniciativa", "Independência", "Liderança"], cor: "#d9482b", texto: "Abre caminhos onde não tinha nenhum. Gosta de começar, decidir e fazer do próprio jeito, e aprende a liderar sem precisar fazer tudo sozinho." },
  { numero: 2, titulo: "O Parceiro", palavras: ["Sensibilidade", "Cooperação", "Diplomacia"], cor: "#e0608a", texto: "Une pessoas e percebe o que ninguém fala. Brilha em dupla, em equipe e em tudo que pede delicadeza, e aprende a não se apagar para agradar." },
  { numero: 3, titulo: "O Comunicador", palavras: ["Criatividade", "Alegria", "Expressão"], cor: "#e0a526", texto: "Fala, cria, faz rir e deixa tudo mais colorido. Tem talento para a arte e para as palavras, e aprende a terminar o que começa." },
  { numero: 4, titulo: "O Construtor", palavras: ["Estabilidade", "Disciplina", "Trabalho"], cor: "#8a6a2a", texto: "Constrói tijolo por tijolo, com paciência e método. É a base firme de qualquer projeto, e aprende que nem tudo precisa estar sob controle." },
  { numero: 5, titulo: "O Aventureiro", palavras: ["Liberdade", "Mudança", "Curiosidade"], cor: "#2f8fb0", texto: "Precisa de movimento, novidade e experiências. Se adapta a tudo e não suporta rotina, e aprende a encontrar liberdade também dentro dos compromissos." },
  { numero: 6, titulo: "O Cuidador", palavras: ["Amor", "Responsabilidade", "Harmonia"], cor: "#3fa86a", texto: "Cuida da família, dos amigos e de quem mais precisar. Tem senso de justiça e um coração enorme, e aprende a cuidar de si com o mesmo carinho." },
  { numero: 7, titulo: "O Sábio", palavras: ["Reflexão", "Mistério", "Conhecimento"], cor: "#6a5cb0", texto: "Busca entender o porquê de tudo. Intuitivo e observador, precisa de silêncio para pensar, e aprende a deixar algumas pessoas chegarem perto." },
  { numero: 8, titulo: "O Realizador", palavras: ["Ambição", "Poder", "Conquista"], cor: "#2f4f6a", texto: "Transforma objetivos em resultados. Tem talento para liderar, negociar e prosperar, e aprende que sucesso também se mede em equilíbrio." },
  { numero: 9, titulo: "O Humanitário", palavras: ["Compaixão", "Generosidade", "Sabedoria"], cor: "#a03a5a", texto: "Pensa no mundo inteiro e quer deixar tudo um pouco melhor. Generoso e sensível, sabe encerrar ciclos, e aprende a pedir ajuda também." },
  { numero: 11, titulo: "O Inspirador", palavras: ["Intuição", "Inspiração", "Sensibilidade"], cor: "#7a5cc8", texto: "Número mestre. Tem uma intuição fora do comum e inspira quem está perto só por existir. Sente tudo muito, e aprende a transformar sensibilidade em força." },
  { numero: 22, titulo: "O Mestre Construtor", palavras: ["Visão", "Realização", "Propósito"], cor: "#c9a227", texto: "Número mestre. Junta sonho grande e mão na massa: imagina algo enorme e tem a capacidade de construir. Aprende a não carregar o mundo sozinho." },
  { numero: 33, titulo: "O Mestre do Amor", palavras: ["Compaixão", "Cura", "Ensino"], cor: "#e0457b", texto: "Número mestre. Cuida, ensina e cura com o próprio exemplo. Tem um amor enorme pelos outros e aprende a colocar limites sem culpa." },
];

export const significadoDe = (n: number) => NUMEROS.find((x) => x.numero === n);
