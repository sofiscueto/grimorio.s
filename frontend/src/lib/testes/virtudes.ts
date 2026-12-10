/**
 * Teste "Qual é a sua maior virtude?" Formato "categorias".
 * Perguntas originais sobre o jeito de ser: 14 perguntas × 4 opções.
 * São 7 virtudes, e as combinações de cada pergunta foram montadas para que cada uma apareça exatamente 8 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const PRU = "prudencia", JUS = "justica", COR = "coragem", TEM = "temperanca", FE = "fe", ESP = "esperanca", BON = "bondade";

/** Ilustrações já salvas em public/images/testes/virtudes/<key>.png. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/virtudes/${key}.png` : undefined);

const q = (id: string, text: string, ops: [string, string][]): Pergunta => ({
  id,
  text,
  options: ops.map(([k, label]) => ({ label, pesos: { [k]: 1 } })),
});

const virtude = (key: string, name: string, sub: string, color: string, description: string): Categoria => ({ key, name, sub, emoji: "", color, description, imagem: imagem(key) });

export const VIRTUDES_CATEGORIAS: Categoria[] = [
  virtude(PRU, "Prudência", "Pensar antes de agir", "#2f6fc0", "A sua maior virtude é a prudência. Você pensa antes de agir, enxerga as consequências antes de todo mundo e é a voz calma que evita muita confusão."),
  virtude(JUS, "Justiça", "Dar a cada um o que é certo", "#c9a227", "A sua maior virtude é a justiça. Você não suporta ver alguém sendo [injustiçada|injustiçado|injustiçade], trata todo mundo de igual para igual e defende o que é certo mesmo quando custa caro."),
  virtude(COR, "Coragem", "Fazer o certo mesmo com medo", "#c0392b", "A sua maior virtude é a coragem. Você sente medo como todo mundo, mas vai mesmo assim: encara os desafios, fala o que precisa ser dito e se coloca na frente de quem precisa."),
  virtude(TEM, "Temperança", "O equilíbrio em tudo", "#3fa89a", "A sua maior virtude é a temperança. Você sabe a medida certa das coisas, controla os impulsos e traz equilíbrio para tudo, até para os dias mais agitados."),
  virtude(FE, "Fé", "Acreditar no que ainda não se vê", "#7a5cc8", "A sua maior virtude é a fé. Você acredita em algo maior, seja em Deus, no universo ou nas pessoas, e essa confiança te dá força para seguir quando o caminho fica difícil."),
  virtude(ESP, "Esperança", "A luz no fim do túnel", "#e0a526", "A sua maior virtude é a esperança. Você sempre acredita que o amanhã pode ser melhor, e esse otimismo contagia quem está ao seu redor nos momentos mais escuros."),
  virtude(BON, "Bondade", "O coração que cuida", "#d4689a", "A sua maior virtude é a bondade. Você é gentil sem esperar nada em troca, percebe quando alguém não está bem e faz o mundo ficar um pouco mais leve por onde passa."),
];

export const VIRTUDES_PERGUNTAS: Pergunta[] = [
  q("amigo", "Um amigo está passando por um momento difícil. Você…", [
    [JUS, "Ajuda a entender o que aconteceu e quem tem razão."],
    [FE, "Diz que tudo acontece por um motivo."],
    [ESP, "Lembra que dias melhores vão chegar."],
    [BON, "Aparece com comida e um abraço."],
  ]),
  q("decisao", "Na hora de tomar uma decisão importante, você…", [
    [PRU, "Pesa todos os prós e contras."],
    [COR, "Escolhe o caminho mais difícil, se for o certo."],
    [TEM, "Espera a cabeça esfriar."],
    [FE, "Confia na intuição e no que sente."],
  ]),
  q("injustica", "Você presencia uma injustiça. Você…", [
    [PRU, "Pensa no melhor jeito de resolver sem piorar."],
    [JUS, "Exige que seja corrigida."],
    [COR, "Intervém na hora, sem medo."],
    [TEM, "Respira e fala com calma, sem perder a razão."],
  ]),
  q("elogio", "O que as pessoas mais elogiam em você?", [
    [TEM, "O equilíbrio."],
    [FE, "A força interior."],
    [ESP, "O otimismo."],
    [BON, "A gentileza."],
  ]),
  q("medo", "Qual é o seu maior medo?", [
    [PRU, "Fazer uma escolha que eu me arrependa."],
    [JUS, "Ser injust{a} com alguém."],
    [COR, "Me acovardar quando mais importar."],
    [BON, "Magoar quem eu amo."],
  ]),
  q("frase", "Qual frase combina com você?", [
    [JUS, "Certo é certo, errado é errado."],
    [COR, "Vai com medo mesmo."],
    [FE, "Eu acredito."],
    [ESP, "Amanhã vai ser melhor."],
  ]),
  q("crise", "Tudo dá errado no mesmo dia. Você…", [
    [PRU, "Organiza as prioridades e resolve uma coisa de cada vez."],
    [TEM, "Não perde a calma."],
    [ESP, "Acha que pelo menos o dia seguinte vai ser bom."],
    [BON, "Ainda ajuda quem está pior que você."],
  ]),
  q("heroi", "Que tipo de herói você seria?", [
    [JUS, "O que pune os vilões."],
    [FE, "O que nunca deixa de acreditar."],
    [ESP, "O que devolve a esperança à cidade."],
    [BON, "O que salva até os inimigos."],
  ]),
  q("grupo", "No grupo de amigos, você é quem…", [
    [PRU, "Pensa no que pode dar errado."],
    [COR, "Topa os desafios primeiro."],
    [TEM, "Acalma as brigas."],
    [ESP, "Anima todo mundo."],
  ]),
  q("dinheiro", "Você ganhou um dinheiro inesperado. Você…", [
    [JUS, "Divide com quem me ajudou."],
    [COR, "Investe num sonho arriscado."],
    [FE, "Agradeço e acredito que veio na hora certa."],
    [BON, "Ajudo alguém que precisa."],
  ]),
  q("defeito", "Qual é o seu defeito, com toda a sinceridade?", [
    [PRU, "Penso demais antes de agir."],
    [TEM, "Às vezes sou contid{a} demais."],
    [ESP, "Acredito demais que tudo vai dar certo."],
    [BON, "Não sei dizer não."],
  ]),
  q("conselho", "Qual conselho você mais dá?", [
    [JUS, "Seja justo com todo mundo."],
    [COR, "Não tenha medo de tentar."],
    [TEM, "Nada em excesso."],
    [FE, "Confie no processo."],
  ]),
  q("simbolo", "Qual símbolo combina mais com você?", [
    [PRU, "Uma coruja."],
    [JUS, "Uma balança."],
    [TEM, "Uma ampulheta."],
    [ESP, "Uma estrela."],
  ]),
  q("legado", "Como você quer ser lembrad{a}?", [
    [PRU, "Como alguém sábi{a}."],
    [COR, "Como alguém [corajosa|corajoso|corajose]."],
    [FE, "Como alguém que nunca desistiu de acreditar."],
    [BON, "Como alguém bom de coração."],
  ]),
];

export const VIRTUDES: TesteDef = {
  id: "virtudes",
  titulo: "Sua maior virtude",
  pergunta: "Qual é a sua maior virtude?",
  descricao: "Prudência, Justiça, Coragem, Temperança, Fé, Esperança ou Bondade: descubra qual virtude brilha mais em você.",
  emoji: "",
  cor: "#c9a227",
  formato: "categorias",
  grupo: "personalidade",
  usaGenero: true,
  categorias: VIRTUDES_CATEGORIAS,
  aviso: "Não é um teste oficial nem psicológico; é só uma brincadeira para descobrir o seu lado mais bonito.",
  montar: (rand) => montarCategorias(VIRTUDES_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularCategorias(escolhas, VIRTUDES_CATEGORIAS.map((c) => c.key));
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
