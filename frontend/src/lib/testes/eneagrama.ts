/**
 * Teste "Qual é o seu tipo no Eneagrama?", inspirado nos 9 tipos do Eneagrama. Formato "escala".
 * 36 frases originais em primeira pessoa, 4 por tipo; concordar soma para o tipo da frase, discordar tira.
 * Palavras que mudam com o gênero vêm marcadas como no Meio-Sangue ({a}), ver genderize.
 */

import { amostrarPorChave, opcoesEscala, type Categoria, type Opcao, type Pergunta, type TesteDef } from "./comum";

/** Ilustrações já salvas em public/images/testes/eneagrama/<key>.webp (ex.: "tipo1"). Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>(["tipo1", "tipo2", "tipo3", "tipo4", "tipo5", "tipo6", "tipo7", "tipo8", "tipo9"]);

const tipo = (n: number, sub: string, color: string, description: string): Categoria => {
  const key = `tipo${n}`;
  return { key, name: `Tipo ${n}`, sub, emoji: "", color, description, imagem: IMAGENS.has(key) ? `/images/testes/eneagrama/${key}.webp` : undefined };
};

export const ENEAGRAMA_CATEGORIAS: Categoria[] = [
  tipo(1, "Perfeccionista", "#4a8fe0", "Você quer fazer o certo e fazer bem feito. Étic{a} e organizad{a}, tem um senso forte de justiça e uma voz interna que cobra melhorar sempre."),
  tipo(2, "Ajudante", "#e8608a", "Você se sente bem cuidando dos outros. Generos{a} e caloros{a}, percebe do que as pessoas precisam antes delas e às vezes esquece de cuidar de si."),
  tipo(3, "[Realizadora|Realizador|Realizadore]", "#e0a526", "Você quer chegar lá e chega. Focad{a}, adaptável e chei{a} de energia, sabe se apresentar bem e transforma metas em conquistas."),
  tipo(4, "Individualista", "#8e5bd6", "Você sente tudo com profundidade e quer ser autêntic{a}. Criativ{a} e sensível, busca sentido nas coisas e não tem medo de ser diferente."),
  tipo(5, "[Investigadora|Investigador|Investigadore]", "#3aa89a", "Você quer entender como o mundo funciona. [Observadora|Observador|Observadore] e independente, precisa do seu espaço para pensar e mergulha fundo nos assuntos que ama."),
  tipo(6, "Leal", "#5c6bc0", "Você valoriza segurança, confiança e compromisso. Responsável e atent{a} aos riscos, é quem pensa no plano B e não abandona quem confia em você."),
  tipo(7, "Entusiasta", "#f08a5d", "Você quer viver tudo o que a vida oferece. Animad{a}, curios{a} e chei{a} de ideias, transforma o tédio em aventura e foge do que é pesado demais."),
  tipo(8, "[Desafiadora|Desafiador|Desafiadore]", "#c0392b", "Você é força, decisão e proteção. Diret{a} e confiante, não aceita injustiça, assume o controle quando precisa e defende os seus com tudo."),
  tipo(9, "[Pacificadora|Pacificador|Pacificadore]", "#2fa36b", "Você busca paz, por dentro e por fora. Tranquil{a} e [acolhedora|acolhedor|acolhedore], enxerga os dois lados de qualquer história e une as pessoas."),
];

const frase = (id: string, text: string, n: number): Pergunta => ({ id, text, options: opcoesEscala(`tipo${n}`) });

export const ENEAGRAMA_FRASES: Pergunta[] = [
  frase("1a", "Fico incomodad{a} quando vejo algo feito de qualquer jeito.", 1),
  frase("1b", "Tenho uma voz interna que me cobra fazer sempre o certo.", 1),
  frase("1c", "Prefiro refazer algo do zero a entregar com erro.", 1),
  frase("1d", "Me irrito quando as pessoas quebram regras que fazem sentido.", 1),
  frase("2a", "Percebo do que as pessoas precisam antes delas pedirem.", 2),
  frase("2b", "Me sinto bem quando sou importante na vida de alguém.", 2),
  frase("2c", "Tenho dificuldade de dizer não a quem me pede ajuda.", 2),
  frase("2d", "Às vezes cuido tanto dos outros que esqueço de mim.", 2),
  frase("3a", "Gosto de ter metas claras e de ver resultado.", 3),
  frase("3b", "Me importo com a imagem que as pessoas têm de mim.", 3),
  frase("3c", "Fico inquiet{a} quando sinto que não estou produzindo.", 3),
  frase("3d", "Me adapto rápido para causar boa impressão em qualquer lugar.", 3),
  frase("4a", "Sinto as coisas com mais intensidade do que a maioria das pessoas.", 4),
  frase("4b", "Preciso que o que faço tenha a minha cara.", 4),
  frase("4c", "Às vezes sinto que falta algo que os outros têm.", 4),
  frase("4d", "Me atraio pelo que é profundo, melancólico ou diferente.", 4),
  frase("5a", "Preciso de tempo sozinh{a} para recarregar e pensar.", 5),
  frase("5b", "Gosto de entender um assunto a fundo antes de falar dele.", 5),
  frase("5c", "Observo bastante antes de me envolver.", 5),
  frase("5d", "Guardo minha energia e não gosto que exijam demais de mim.", 5),
  frase("6a", "Costumo pensar no que pode dar errado antes de decidir.", 6),
  frase("6b", "Confiança é a coisa mais importante numa relação para mim.", 6),
  frase("6c", "Me sinto mais segur{a} quando sei com quem posso contar.", 6),
  frase("6d", "Questiono as coisas antes de aceitar.", 6),
  frase("7a", "Tenho sempre um plano novo ou uma ideia de passeio.", 7),
  frase("7b", "Fujo de conversas pesadas e prefiro olhar o lado bom.", 7),
  frase("7c", "Me entedio rápido com rotina.", 7),
  frase("7d", "Quero experimentar tudo o que a vida tem para oferecer.", 7),
  frase("8a", "Falo o que penso, mesmo que incomode.", 8),
  frase("8b", "Não suporto ver alguém sendo injustiçado e ficar quiet{a}.", 8),
  frase("8c", "Gosto de estar no controle das situações.", 8),
  frase("8d", "Mostrar fraqueza é algo difícil para mim.", 8),
  frase("9a", "Prefiro ceder a entrar numa briga.", 9),
  frase("9b", "Consigo enxergar os dois lados de quase qualquer discussão.", 9),
  frase("9c", "As pessoas dizem que eu passo calma.", 9),
  frase("9d", "Às vezes deixo minhas vontades de lado para manter a paz.", 9),
];

const KEYS = ENEAGRAMA_CATEGORIAS.map((c) => c.key);

/** Soma a escala de cada tipo (de -8 a 8), desloca para 0–16 e calcula a parte de cada um. Empate: o respondido por último. */
function calcularEneagrama(escolhas: Opcao[]) {
  const pontos = Object.fromEntries(KEYS.map((k) => [k, 6])) as Record<string, number>;
  escolhas.forEach((o) => {
    for (const [k, v] of Object.entries(o.pesos)) if (k in pontos) pontos[k] += v;
  });
  const last = (k: string) => escolhas.findLastIndex((o) => (o.pesos[k] ?? 0) > 0);
  const ordem = [...KEYS].sort((a, b) => pontos[b] - pontos[a] || last(b) - last(a));
  const total = Object.values(pontos).reduce((a, b) => a + b, 0) || 1;
  const scores = Object.fromEntries(KEYS.map((k) => [k, Math.round((pontos[k] / total) * 100)]));
  return { result: ordem[0], second: ordem[1], scores };
}

export const ENEAGRAMA: TesteDef = {
  id: "eneagrama",
  titulo: "Eneagrama",
  pergunta: "Qual é o seu tipo no Eneagrama?",
  descricao: "Nove tipos, nove jeitos de ver o mundo: descubra o que te move, o que te trava e com qual tipo você mais se parece.",
  emoji: "",
  cor: "#3aa89a",
  formato: "escala",
  grupo: "personalidade",
  usaGenero: true,
  categorias: ENEAGRAMA_CATEGORIAS,
  aviso: "Não é um teste oficial nem psicológico; é uma versão feita para brincar, inspirada nos nove tipos do Eneagrama.",
  montar: (rand) => amostrarPorChave(ENEAGRAMA_FRASES, 3, rand),
  calcular: (escolhas, gender) => ({ ...calcularEneagrama(escolhas), ...(gender ? { extra: { genero: gender } } : {}) }),
};
