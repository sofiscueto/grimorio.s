/**
 * Teste "Qual é o seu temperamento?", inspirado nos quatro temperamentos clássicos. Formato "escala".
 * 24 frases originais em primeira pessoa, 6 por temperamento; concordar soma para o temperamento da frase, discordar tira.
 * Palavras que mudam com o gênero vêm marcadas como no Meio-Sangue ({a}), ver genderize.
 */

import { embaralhar, opcoesEscala, type Categoria, type Opcao, type Pergunta, type TesteDef } from "./comum";

const SAN = "sanguineo", COL = "colerico", MEL = "melancolico", FLE = "fleumatico";
const KEYS = [SAN, COL, MEL, FLE];

/** Ilustrações já salvas em public/images/testes/temperamentos/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([
  "colerico", "fleumatico", "melancolico", "sanguineo",
]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/temperamentos/${key}.webp` : undefined);

export const TEMPERAMENTOS_CATEGORIAS: Categoria[] = [
  {
    key: SAN,
    imagem: imagem(SAN),
    name: "Sanguíneo",
    sub: "O ar: alegria e companhia",
    emoji: "",
    color: "#f0a030",
    description: "Você é comunicação, alegria e movimento. Extrovertid{a} e otimista, faz amizade em qualquer fila, anima qualquer grupo e vive o presente, mesmo que às vezes esqueça o que prometeu ontem.",
  },
  {
    key: COL,
    imagem: imagem(COL),
    name: "Colérico",
    sub: "O fogo: decisão e liderança",
    emoji: "",
    color: "#d64545",
    description: "Você é ação, foco e liderança. Decidid{a} e prátic{a}, sabe o que quer, toma a frente quando ninguém toma e não desiste fácil, mesmo que às vezes atropele quem está devagar.",
  },
  {
    key: MEL,
    imagem: imagem(MEL),
    name: "Melancólico",
    sub: "A terra: profundidade e capricho",
    emoji: "",
    color: "#5b6fd6",
    description: "Você é profundidade, sensibilidade e capricho. Analític{a} e perfeccionista, percebe detalhes que ninguém vê, sente tudo com intensidade e faz as coisas com cuidado e beleza.",
  },
  {
    key: FLE,
    imagem: imagem(FLE),
    name: "Fleumático",
    sub: "A água: calma e constância",
    emoji: "",
    color: "#3aa89a",
    description: "Você é calma, equilíbrio e paciência. Tranquil{a} e diplomátic{a}, é quem mantém a paz no grupo, escuta sem julgar e não perde a cabeça, mesmo quando todo mundo já perdeu.",
  },
];

const frase = (id: string, text: string, chave: string): Pergunta => ({ id, text, options: opcoesEscala(chave) });

export const TEMPERAMENTOS_FRASES: Pergunta[] = [
  frase("s1", "Faço amizade com facilidade, até com quem acabei de conhecer.", SAN),
  frase("s2", "Fico [animada|animado|animade] só de pensar num rolê com muita gente.", SAN),
  frase("s3", "Conto histórias com gestos, vozes e muita empolgação.", SAN),
  frase("s4", "Começo muitas coisas e nem sempre termino.", SAN),
  frase("s5", "Esqueço rápido os problemas e sigo em frente.", SAN),
  frase("s6", "Me entedio fácil com rotina.", SAN),
  frase("c1", "Quando ninguém decide, eu decido.", COL),
  frase("c2", "Gosto de desafios e de competir.", COL),
  frase("c3", "Fico impaciente com gente lenta ou indecisa.", COL),
  frase("c4", "Prefiro resolver agora a ficar conversando sobre o problema.", COL),
  frase("c5", "Tenho metas claras e corro atrás delas.", COL),
  frase("c6", "Às vezes falo de um jeito duro sem perceber.", COL),
  frase("m1", "Percebo detalhes que a maioria das pessoas deixa passar.", MEL),
  frase("m2", "Penso muito antes de tomar uma decisão.", MEL),
  frase("m3", "Gosto das coisas bem feitas, organizadas e no lugar.", MEL),
  frase("m4", "Sinto as coisas com profundidade e demoro a esquecer uma mágoa.", MEL),
  frase("m5", "Prefiro poucos amigos próximos a muitos conhecidos.", MEL),
  frase("m6", "Música, arte e livros mexem muito comigo.", MEL),
  frase("f1", "É difícil alguém me tirar do sério.", FLE),
  frase("f2", "Num conflito, sou quem tenta acalmar os dois lados.", FLE),
  frase("f3", "Prefiro uma rotina tranquila e previsível.", FLE),
  frase("f4", "Escuto mais do que falo.", FLE),
  frase("f5", "Às vezes deixo para depois o que poderia fazer agora.", FLE),
  frase("f6", "Me adapto aos planos dos outros sem reclamar.", FLE),
];

function calcularTemperamento(escolhas: Opcao[]) {
  const pontos = Object.fromEntries(KEYS.map((k) => [k, 12])) as Record<string, number>;
  escolhas.forEach((o) => {
    for (const [k, v] of Object.entries(o.pesos)) if (k in pontos) pontos[k] += v;
  });
  const last = (k: string) => escolhas.findLastIndex((o) => (o.pesos[k] ?? 0) > 0);
  const ordem = [...KEYS].sort((a, b) => pontos[b] - pontos[a] || last(b) - last(a));
  const total = Object.values(pontos).reduce((a, b) => a + b, 0) || 1;
  const scores = Object.fromEntries(KEYS.map((k) => [k, Math.round((pontos[k] / total) * 100)]));
  return { result: ordem[0], second: ordem[1], scores };
}

export const TEMPERAMENTOS: TesteDef = {
  id: "temperamentos",
  titulo: "Temperamentos",
  pergunta: "Qual é o seu temperamento?",
  descricao: "Sanguíneo, Colérico, Melancólico ou Fleumático: descubra qual dos quatro temperamentos clássicos mais combina com o seu jeito.",
  emoji: "",
  cor: "#c98a3b",
  formato: "escala",
  grupo: "personalidade",
  usaGenero: true,
  categorias: TEMPERAMENTOS_CATEGORIAS,
  aviso: "Não é um teste oficial nem psicológico; é uma versão feita para brincar, inspirada na teoria antiga dos quatro temperamentos.",
  montar: (rand) => embaralhar(TEMPERAMENTOS_FRASES, rand),
  calcular: (escolhas, gender) => ({ ...calcularTemperamento(escolhas), ...(gender ? { extra: { genero: gender } } : {}) }),
};
