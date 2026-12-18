/**
 * Teste "Qual é o seu estilo DISC?". Formato "eixos".
 * Dois eixos: ritmo (Rápido × Calmo) e foco (Tarefas × Pessoas). Os dois juntos dão os quatro estilos:
 * Dominância (rápido + tarefas), Influência (rápido + pessoas), Estabilidade (calmo + pessoas) e Conformidade (calmo + tarefas).
 * 16 situações originais com 4 opções, uma de cada estilo: cada opção soma 1 ponto para o seu lado de cada eixo.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { embaralhar, type Categoria, type Opcao, type Pergunta, type TesteDef } from "./comum";

const RAP = "rapido", CAL = "calmo", TAR = "tarefas", PES = "pessoas";
const D = "dominancia", I = "influencia", S = "estabilidade", C = "conformidade";

/** Os polos de cada estilo: [ritmo, foco]. */
const POLOS: Record<string, [string, string]> = { [D]: [RAP, TAR], [I]: [RAP, PES], [S]: [CAL, PES], [C]: [CAL, TAR] };
const estiloDe = (ritmo: string, foco: string) => Object.keys(POLOS).find((k) => POLOS[k][0] === ritmo && POLOS[k][1] === foco)!;

export const DISC_EIXOS: [string, string][] = [
  [RAP, CAL],
  [TAR, PES],
];

export const DISC_POLOS: Categoria[] = [
  { key: RAP, sigla: "R", name: "Rápido", emoji: "", color: "#d9581f", description: "Decide rápido, gosta de ação e fala o que pensa." },
  { key: CAL, sigla: "Ca", name: "Calmo", emoji: "", color: "#3a8fb0", description: "Pensa antes de agir, prefere estabilidade e escuta mais do que fala." },
  { key: TAR, sigla: "T", name: "Tarefas", emoji: "", color: "#5a6b8a", description: "Olha primeiro para o resultado, o plano e o jeito certo de fazer." },
  { key: PES, sigla: "P", name: "Pessoas", emoji: "", color: "#3fa86a", description: "Olha primeiro para quem está envolvido e para como todo mundo se sente." },
];

/** Ilustrações já salvas em public/images/testes/disc/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([D, I, S, C]);

const estilo = (key: string, sigla: string, name: string, sub: string, color: string, description: string): Categoria => ({
  key,
  sigla,
  name,
  sub,
  emoji: "",
  color,
  description,
  imagem: IMAGENS.has(key) ? `/images/testes/disc/${key}.webp` : undefined,
});

export const DISC_ESTILOS: Categoria[] = [
  estilo(D, "D", "Dominância", "Direto ao ponto", "#c0392b", "O seu estilo é Dominância: você é diret{a}, decidid{a} e adora um desafio. Toma a frente, resolve rápido e quer ver resultado, mesmo que às vezes atropele quem está mais devagar."),
  estilo(I, "I", "Influência", "Energia que contagia", "#e0a526", "O seu estilo é Influência: você é comunicativ{a}, otimista e anima qualquer grupo. Convence as pessoas, faz amizade fácil e transforma qualquer plano numa aventura."),
  estilo(S, "S", "Estabilidade", "A calma que sustenta o time", "#3fa86a", "O seu estilo é Estabilidade: você é paciente, leal e [acolhedora|acolhedor|acolhedore]. Gosta de harmonia, escuta todo mundo e é o porto seguro do grupo."),
  estilo(C, "C", "Conformidade", "Precisão e qualidade", "#2f6fc0", "O seu estilo é Conformidade: você é analític{a}, caprichos{a} e gosta de fazer tudo do jeito certo. Pesquisa, confere e entrega com qualidade."),
];

/** Uma situação com quatro opções, na ordem: Dominância, Influência, Estabilidade, Conformidade. */
const situacao = (id: string, text: string, ops: [string, string, string, string]): Pergunta => ({
  id,
  text,
  options: [D, I, S, C].map((k, i) => ({ label: ops[i], pesos: { [POLOS[k][0]]: 1, [POLOS[k][1]]: 1 } })),
});

export const DISC_PERGUNTAS: Pergunta[] = [
  situacao("grupo", "O professor pede um trabalho em grupo. Você é quem…", [
    "Assume a liderança e define o plano.",
    "Anima todo mundo e cuida da apresentação.",
    "Ajuda quem estiver com dificuldade.",
    "Revisa tudo para não ter nenhum erro.",
  ]),
  situacao("problema", "Surgiu um problema inesperado. Você…", [
    "Resolve na hora, do jeito mais rápido.",
    "Chama o grupo para pensar junto.",
    "Mantém a calma e acalma os outros.",
    "Analisa a causa antes de fazer qualquer coisa.",
  ]),
  situacao("festa", "Numa comemoração do trabalho, você é quem…", [
    "Decide para onde o grupo vai depois.",
    "Conversa com todo mundo e faz amizades novas.",
    "Fica com os amigos de sempre, num canto tranquilo.",
    "Repara em todos os detalhes da decoração.",
  ]),
  situacao("decisao", "Na hora de tomar uma decisão importante, você…", [
    "Decide rápido e segue em frente.",
    "Segue o que o coração mandar.",
    "Pensa em como a decisão vai afetar os outros.",
    "Pesquisa tudo e faz uma lista de prós e contras.",
  ]),
  situacao("critica", "Recebeu uma crítica. Você…", [
    "Discute se achar que não tem razão.",
    "Fica chatead{a}, mas logo esquece.",
    "Fica pensando se magoou alguém.",
    "Pede exemplos para entender exatamente o que melhorar.",
  ]),
  situacao("viagem", "Numa viagem com amigos, você é quem…", [
    "Escolhe o destino e convence todo mundo.",
    "Garante que vai ter festa e diversão.",
    "Cuida para que todo mundo esteja confortável.",
    "Faz o roteiro, com horários e orçamento.",
  ]),
  situacao("irrita", "O que te tira a paciência no trabalho ou na escola?", [
    "Gente lenta e indecisa.",
    "Ambiente parado e sem graça.",
    "Briga e clima pesado.",
    "Coisa malfeita.",
  ]),
  situacao("elogio", "Qual destes comentários faria o seu dia?", [
    "Você é incrível para resolver as coisas.",
    "Você é a alegria do grupo.",
    "Você é uma pessoa em quem dá para confiar.",
    "Seu trabalho é impecável.",
  ]),
  situacao("mudanca", "Uma mudança grande vai acontecer. Você…", [
    "Fico animad{a}: adoro um desafio novo.",
    "Fico animad{a} com as pessoas novas que vou conhecer.",
    "Fico um pouco insegur{a} e preciso de tempo.",
    "Quero saber cada detalhe antes.",
  ]),
  situacao("conversa", "Numa conversa, você…", [
    "Vai direto ao ponto.",
    "Conta histórias e faz todo mundo rir.",
    "Escuta com atenção.",
    "Faz perguntas para entender tudo.",
  ]),
  situacao("prazo", "Com um prazo apertado, você…", [
    "Assume o controle e manda ver.",
    "Motiva o grupo para todo mundo correr junto.",
    "Faz a sua parte com calma, sem desespero.",
    "Segue o planejamento que fez no começo.",
  ]),
  situacao("conflito", "Dois amigos brigaram. Você…", [
    "Fala para os dois resolverem logo.",
    "Faz uma piada para quebrar o gelo.",
    "Escuta cada um e tenta fazer as pazes.",
    "Analisa quem tem razão, com os fatos.",
  ]),
  situacao("regras", "Como você lida com regras?", [
    "Sigo se fizerem sentido para chegar ao objetivo.",
    "Esqueço de algumas sem querer.",
    "Sigo para manter a paz.",
    "Sigo à risca.",
  ]),
  situacao("medo", "O que você mais quer evitar?", [
    "Perder o controle.",
    "Ser deixad{a} de lado.",
    "Conflitos.",
    "Errar.",
  ]),
  situacao("tempo-livre", "No seu tempo livre, você prefere…", [
    "Um esporte ou competição.",
    "Sair com muita gente.",
    "Ficar em casa com quem ama.",
    "Um hobby que exige capricho.",
  ]),
  situacao("frase", "O que você mais repete no dia a dia?", [
    "Deixa que eu resolvo.",
    "Vai ser divertido!",
    "Estou aqui para o que precisar.",
    "Vamos fazer direito.",
  ]),
];

/** Em cada eixo: o lado mais forte, a % do primeiro polo e a folga (quão perto ficou de virar). */
function eixosDe(escolhas: Opcao[]) {
  return DISC_EIXOS.map(([a, b]) => {
    const pa = escolhas.reduce((s, o) => s + (o.pesos[a] ?? 0), 0);
    const pb = escolhas.reduce((s, o) => s + (o.pesos[b] ?? 0), 0);
    // empate: vence o lado da última resposta
    const ultimo = [...escolhas].reverse().find((o) => (o.pesos[a] ?? 0) > 0 || (o.pesos[b] ?? 0) > 0);
    const polo = pa > pb ? a : pb > pa ? b : ultimo && (ultimo.pesos[a] ?? 0) > 0 ? a : b;
    return { polo, outro: polo === a ? b : a, pctA: Math.round((pa / (pa + pb || 1)) * 100), folga: Math.abs(pa - pb) };
  });
}

export const DISC: TesteDef = {
  id: "disc",
  titulo: "DISC",
  pergunta: "Qual é o seu estilo DISC?",
  descricao: "Dominância, Influência, Estabilidade ou Conformidade: 16 situações para descobrir o seu ritmo, o seu foco e o seu estilo de agir.",
  emoji: "",
  cor: "#c0562b",
  formato: "eixos",
  grupo: "personalidade",
  usaGenero: true,
  categorias: DISC_POLOS,
  especiais: DISC_ESTILOS,
  eixos: DISC_EIXOS,
  polosDe: (resultado) => POLOS[resultado] ?? [],
  aviso: "Não é um teste oficial nem psicológico; é uma versão feita para brincar, inspirada no modelo DISC.",
  montar: (rand) => embaralhar(DISC_PERGUNTAS, rand).map((p) => ({ ...p, options: embaralhar(p.options, rand) })),
  calcular: (escolhas, gender) => {
    const [ritmo, foco] = eixosDe(escolhas);
    const result = estiloDe(ritmo.polo, foco.polo);
    // vizinho: troca o lado do eixo que ficou mais perto de virar
    const second = ritmo.folga <= foco.folga ? estiloDe(ritmo.outro, foco.polo) : estiloDe(ritmo.polo, foco.outro);
    const scores = { [RAP]: ritmo.pctA, [CAL]: 100 - ritmo.pctA, [TAR]: foco.pctA, [PES]: 100 - foco.pctA };
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
