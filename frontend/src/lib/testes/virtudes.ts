/**
 * Teste "Qual é a sua maior virtude?" Formato "categorias".
 * Perguntas originais sobre o jeito de ser: 24 perguntas × 4 opções.
 * São 12 virtudes, e as combinações de cada pergunta foram montadas para que cada uma apareça exatamente 8 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const PRU = "prudencia", JUS = "justica", COR = "coragem", TEM = "temperanca", FE = "fe", ESP = "esperanca", BON = "bondade";
const GEN = "generosidade", HUM = "humildade", DIL = "diligencia", GRA = "gratidao", PAC = "paciencia";

/** Ilustrações já salvas em public/images/testes/virtudes/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([PRU, JUS, COR, TEM, FE, ESP, BON, GEN, HUM, DIL, GRA, PAC]);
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
  virtude(GEN, "Generosidade", "Dar sem esperar nada em troca", "#e0b830", "A sua maior virtude é a generosidade. Você divide o que tem, seja tempo, atenção ou o último pedaço do bolo, e se sente mais feliz dando do que recebendo."),
  virtude(HUM, "Humildade", "A grandeza de ser simples", "#a8b0b8", "A sua maior virtude é a humildade. Você não precisa de holofote: reconhece os próprios erros, aprende com qualquer pessoa e trata todo mundo com o mesmo respeito."),
  virtude(DIL, "Diligência", "A luz acesa até o trabalho ficar pronto", "#b8860b", "A sua maior virtude é a diligência. Você se dedica de verdade, termina o que começa e é a pessoa com quem todo mundo pode contar quando algo precisa ser bem feito."),
  virtude(GRA, "Gratidão", "Reconhecer o que há de bom", "#e88aa8", "A sua maior virtude é a gratidão. Você repara nas coisas boas, agradece de coração e faz as pessoas se sentirem valorizadas por cada pequeno gesto."),
  virtude(PAC, "Paciência", "Cada coisa no seu tempo", "#8a7a5a", "A sua maior virtude é a paciência. Você sabe esperar, não perde a calma por pouco e entende que as melhores coisas da vida levam tempo para acontecer."),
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
  q("injustica", "Uma regra injusta prejudica um colega. Como você reage?", [
    ["prudencia", "Penso na melhor forma de agir sem piorar as coisas."],
    ["temperanca", "Respiro fundo antes, para não agir de cabeça quente."],
    ["justica", "Exijo que seja corrigida."],
    ["coragem", "Me meto na hora, mesmo que sobre para mim."],
  ]),
  q("conselho", "Que recado você deixaria para alguém mais novo?", [
    ["justica", "Trate os outros como gostaria de ser tratad{a}."],
    ["fe", "Confia no processo."],
    ["coragem", "Vai com medo mesmo."],
    ["temperanca", "Nada em excesso."],
  ]),
  q("elogio", "Que agradecimento ficaria guardado no seu coração?", [
    ["temperanca", "Você é a pessoa mais equilibrada que eu conheço."],
    ["bondade", "Você tem um coração enorme."],
    ["fe", "A sua convicção me inspira."],
    ["esperanca", "Você sempre me faz acreditar que vai melhorar."],
  ]),
  q("grupo", "Num momento difícil do grupo, você é quem…", [
    ["prudencia", "Pensa nas consequências antes de todo mundo."],
    ["esperanca", "Levanta o ânimo quando tudo parece perdido."],
    ["coragem", "Vai na frente quando ninguém quer ir."],
    ["temperanca", "Acalma os ânimos e evita exageros."],
  ]),
  q("medo", "Do que você mais quer fugir?", [
    ["prudencia", "Tomar uma decisão precipitada."],
    ["bondade", "Ferir alguém sem perceber."],
    ["justica", "Ser cúmplice de algo errado."],
    ["coragem", "Me arrepender de não ter tentado."],
  ]),
  q("defeito", "Até qualidade em excesso atrapalha. Qual é o seu exagero?", [
    ["prudencia", "Penso tanto que às vezes perco a hora."],
    ["bondade", "Não sei dizer não."],
    ["temperanca", "Fujo de qualquer intensidade."],
    ["esperanca", "Às vezes acredito demais e me decepciono."],
  ]),
  q("frase", "Qual destas frases você colaria na geladeira?", [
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
  q("crise", "Deu tudo errado de uma vez só. Você…", [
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
  q("segunda", "Como você encara uma segunda-feira?", [
    [HUM, "Sem reclamar, um passo de cada vez."],
    [DIL, "Com a lista de tarefas pronta desde domingo."],
    [GRA, "Agradecendo por mais uma semana."],
    [PAC, "Devagar, sem pressa: a semana é longa."],
  ]),
  q("aniversario", "No seu aniversário, o que mais importa?", [
    [GEN, "Que a festa seja boa para todo mundo, não só para mim."],
    [DIL, "Ter cumprido as metas que eu tinha para o ano."],
    [GRA, "Agradecer a cada pessoa que veio."],
    [PAC, "Tanto faz a data: as coisas boas chegam no tempo delas."],
  ]),
  q("fila", "Uma fila enorme e lenta. Você…", [
    [GEN, "Deixo quem está com pressa passar na minha frente."],
    [HUM, "Espero a minha vez, como todo mundo."],
    [GRA, "Agradeço por pelo menos ter chegado até aqui."],
    [PAC, "Respiro fundo e espero sem reclamar."],
  ]),
  q("sucesso", "Você conquistou algo importante. Como reage?", [
    [GEN, "Divido o que ganhei com quem me ajudou."],
    [HUM, "Fico feliz, mas não saio contando para todo mundo."],
    [DIL, "Já começo a pensar no próximo objetivo."],
    [PAC, "Lembro de tudo que esperei para chegar aqui."],
  ]),
  q("erro", "Você erra na frente de todo mundo. E agora?", [
    [GEN, "Rio de mim e ajudo quem também errou."],
    [HUM, "Admito o erro, sem desculpas."],
    [DIL, "Treino até não errar mais."],
    [GRA, "Agradeço a quem me corrigiu."],
  ]),
  q("tarde-livre", "Você ganhou uma tarde livre. O que faz?", [
    [HUM, "Algo simples, sem precisar mostrar para ninguém."],
    [DIL, "Adianto aquele projeto que estava parado."],
    [GRA, "Ligo para alguém só para dizer obrigad{a}."],
    [PAC, "Começo um quebra-cabeça de mil peças."],
  ]),
  q("vizinho", "Alguém novo chega para morar no seu prédio. Você…", [
    [GEN, "Levo um bolo de boas-vindas."],
    [DIL, "Ajudo a carregar as caixas até a última."],
    [GRA, "Fico feliz por ter alguém novo por perto e digo isso."],
    [PAC, "Deixo a pessoa se adaptar no tempo dela."],
  ]),
  q("presente", "A sua tia te deu uma blusa horrível. E agora?", [
    [GEN, "Passo adiante para alguém que vai amar."],
    [HUM, "Não reclamo: quem sou eu para julgar um presente?"],
    [GRA, "Valorizo o gesto, que é o que importa de verdade."],
    [PAC, "Guardo: um dia ele vai ter utilidade."],
  ]),
  q("projeto", "Um projeto longo e difícil começa. Você…", [
    [GEN, "Ofereço ajuda a quem está com mais dificuldade."],
    [HUM, "Aceito qualquer função, mesmo a menos importante."],
    [DIL, "Monto um cronograma e cumpro cada etapa."],
    [PAC, "Sei que vai demorar, e tudo bem."],
  ]),
  q("dia-bom", "O que deixa o seu dia melhor?", [
    [GEN, "Ter ajudado alguém sem esperar nada."],
    [HUM, "Coisas simples: um café, uma conversa."],
    [DIL, "Ter riscado tudo da lista."],
    [GRA, "Lembrar de tudo de bom que eu tenho."],
  ]),
];

export const VIRTUDES: TesteDef = {
  id: "virtudes",
  titulo: "Sua maior virtude",
  pergunta: "Qual é a sua maior virtude?",
  descricao: "Prudência, Justiça, Coragem, Fé, Bondade, Paciência, Gratidão e mais cinco: descubra qual virtude brilha mais em você.",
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
