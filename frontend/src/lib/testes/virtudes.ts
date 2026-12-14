/**
 * Teste "Qual é a sua maior virtude?" Formato "categorias".
 * Perguntas originais sobre o jeito de ser: 14 perguntas × 4 opções.
 * São 7 virtudes, e as combinações de cada pergunta foram montadas para que cada uma apareça exatamente 8 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const PRU = "prudencia", JUS = "justica", COR = "coragem", TEM = "temperanca", FE = "fe", ESP = "esperanca", BON = "bondade";

/** Ilustrações já salvas em public/images/testes/virtudes/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([PRU, JUS, COR, TEM, FE, ESP, BON]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/virtudes/${key}.webp` : undefined);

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
  q("amigo", "Um amigo fez uma besteira e te conta. Você…", [
    ["justica", "Digo que ele precisa assumir e consertar o que fez."],
    ["bondade", "Acolho primeiro. O sermão pode esperar."],
    ["fe", "Lembro que ele é melhor do que esse erro."],
    ["esperanca", "Digo que amanhã vai parecer menor do que hoje."],
  ]),
  q("dinheiro", "Você recebe um dinheiro inesperado. O que faz?", [
    ["justica", "Pago o que devo antes de qualquer coisa."],
    ["bondade", "Separo uma parte para ajudar alguém."],
    ["coragem", "Invisto naquele projeto que todo mundo acha arriscado."],
    ["fe", "Agradeço e acho que veio na hora certa por um motivo."],
  ]),
  q("decisao", "Uma decisão importante. Como você decide?", [
    ["prudencia", "Pesquiso, comparo e durmo antes de responder."],
    ["fe", "Sigo o que eu acredito, mesmo sem garantias."],
    ["coragem", "Escolho o caminho que me dá mais medo."],
    ["temperanca", "Procuro um meio-termo que não me leve a extremos."],
  ]),
  q("legado", "O que você gostaria de deixar?", [
    ["prudencia", "Boas decisões que protegeram quem eu amo."],
    ["bondade", "Pessoas que se sentiram amadas por mim."],
    ["coragem", "O exemplo de alguém que não recuou."],
    ["fe", "Algo em que as pessoas possam continuar acreditando."],
  ]),
  q("injustica", "Você presencia uma injustiça. O que faz?", [
    ["prudencia", "Penso na melhor forma de agir sem piorar as coisas."],
    ["temperanca", "Respiro fundo antes, para não agir de cabeça quente."],
    ["justica", "Exijo que seja corrigida."],
    ["coragem", "Me meto na hora, mesmo que sobre para mim."],
  ]),
  q("conselho", "Que conselho você costuma dar?", [
    ["justica", "Trate os outros como gostaria de ser tratad{a}."],
    ["fe", "Confia no processo."],
    ["coragem", "Vai com medo mesmo."],
    ["temperanca", "Nada em excesso."],
  ]),
  q("elogio", "Qual elogio te toca?", [
    ["temperanca", "Você é a pessoa mais equilibrada que eu conheço."],
    ["bondade", "Você tem um coração enorme."],
    ["fe", "A sua convicção me inspira."],
    ["esperanca", "Você sempre me faz acreditar que vai melhorar."],
  ]),
  q("grupo", "No seu grupo, você é quem…", [
    ["prudencia", "Pensa nas consequências antes de todo mundo."],
    ["esperanca", "Levanta o ânimo quando tudo parece perdido."],
    ["coragem", "Vai na frente quando ninguém quer ir."],
    ["temperanca", "Acalma os ânimos e evita exageros."],
  ]),
  q("medo", "Qual é o seu medo?", [
    ["prudencia", "Tomar uma decisão precipitada."],
    ["bondade", "Ferir alguém sem perceber."],
    ["justica", "Ser cúmplice de algo errado."],
    ["coragem", "Me arrepender de não ter tentado."],
  ]),
  q("defeito", "Qual é o seu defeito?", [
    ["prudencia", "Penso tanto que às vezes perco a hora."],
    ["bondade", "Não sei dizer não."],
    ["temperanca", "Fujo de qualquer intensidade."],
    ["esperanca", "Às vezes acredito demais e me decepciono."],
  ]),
  q("frase", "Qual destas frases é sua?", [
    ["justica", "O certo é o certo, mesmo que ninguém esteja olhando."],
    ["esperanca", "Amanhã é outro dia."],
    ["coragem", "Se não for agora, quando?"],
    ["fe", "Eu sei no que eu acredito."],
  ]),
  q("simbolo", "Qual destas imagens te representa?", [
    ["prudencia", "Um mapa bem dobrado no bolso."],
    ["esperanca", "Uma janela aberta de manhã."],
    ["justica", "Uma promessa cumprida."],
    ["temperanca", "Uma xícara de chá na temperatura certa."],
  ]),
  q("crise", "Numa crise, você…", [
    ["prudencia", "Analiso tudo com cuidado antes de agir."],
    ["bondade", "Cuido de quem está sofrendo mais."],
    ["temperanca", "Mantenho a calma para não piorar."],
    ["esperanca", "Lembro todo mundo de que isso vai passar."],
  ]),
  q("heroi", "Quem você admira?", [
    ["justica", "Quem luta pelos direitos dos outros."],
    ["bondade", "Quem ajuda sem esperar nada em troca."],
    ["fe", "Quem não abandona o que acredita, mesmo sob pressão."],
    ["esperanca", "Quem recomeça depois de perder tudo."],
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
