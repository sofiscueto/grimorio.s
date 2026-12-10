/**
 * Teste "Qual deus nórdico seria o seu patrono?" (mitologia nórdica). Formato "categorias".
 * Perguntas originais sobre o jeito de ser: 15 perguntas × 4 opções.
 * São 10 deuses, e as combinações de cada pergunta foram montadas para que cada um apareça exatamente 6 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const ODI = "odin", THO = "thor", LOK = "loki", FRE = "freya", FRI = "frigg", TYR = "tyr", BAL = "baldr", HEI = "heimdall", HEL = "hel", SKA = "skadi";

/** Ilustrações já salvas em public/images/testes/nordica/<key>.png. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/nordica/${key}.png` : undefined);

const q = (id: string, text: string, ops: [string, string][]): Pergunta => ({
  id,
  text,
  options: ops.map(([k, label]) => ({ label, pesos: { [k]: 1 } })),
});

const deus = (key: string, name: string, sub: string, color: string, description: string): Categoria => ({ key, name, sub, emoji: "", color, description, imagem: imagem(key) });

export const NORDICA_CATEGORIAS: Categoria[] = [
  deus(ODI, "Odin", "O pai de todos, em busca de sabedoria", "#5a6b8a", "Seu patrono é Odin. Você busca conhecimento acima de tudo, pensa sempre vários passos à frente e está dispost{a} a abrir mão de muita coisa para entender o mundo de verdade."),
  deus(THO, "Thor", "O protetor do trovão", "#c0392b", "Seu patrono é Thor. Você é força, coragem e bom humor: defende quem ama sem pensar duas vezes, adora uma boa festa e às vezes age antes de pensar."),
  deus(LOK, "Loki", "O trapaceiro de mil ideias", "#3a8f5a", "Seu patrono é Loki. Você é espert{a}, criativ{a} e adora virar o jogo. Ninguém sabe direito o que você vai aprontar, e é isso que torna você impossível de esquecer."),
  deus(FRE, "Freya", "Amor, magia e independência", "#d4689a", "Seu patrono é Freya. Você é intens{a}, magnétic{a} e dona do próprio caminho. Ama com tudo, luta quando precisa e tem uma magia própria que encanta todo mundo."),
  deus(FRI, "Frigg", "A sabedoria silenciosa do lar", "#7a9ec0", "Seu patrono é Frigg. Você sabe mais do que fala, cuida de todos com um carinho discreto e tem uma intuição que quase nunca erra."),
  deus(TYR, "Tyr", "A coragem da justiça", "#8b5a2b", "Seu patrono é Tyr. Você é honra e coragem: faz o que é justo mesmo quando custa caro, cumpre a palavra e é a pessoa em quem todo mundo confia para decidir."),
  deus(BAL, "Baldr", "A luz que todos amam", "#e0b020", "Seu patrono é Baldr. Você é luz, bondade e otimismo. Todo mundo gosta de estar perto de você, porque você faz qualquer lugar parecer mais claro e mais leve."),
  deus(HEI, "Heimdall", "O guardião que tudo vê", "#2f8fc0", "Seu patrono é Heimdall. Você é atent{a}, paciente e [protetora|protetor|protetore]. Percebe tudo antes de todo mundo e fica de vigia para que ninguém que você ama seja pego de surpresa."),
  deus(HEL, "Hel", "Senhora dos que foram esquecidos", "#4a3a6a", "Seu patrono é Hel. Você não tem medo do lado sombrio da vida. Aceita as coisas como elas são, acolhe quem ninguém quer acolher e tem um mistério que intriga todo mundo."),
  deus(SKA, "Skadi", "A caçadora das montanhas geladas", "#8ab0d0", "Seu patrono é Skadi. Você é independente, determinad{a} e ama a liberdade. Prefere a montanha à cidade, resolve tudo com as próprias mãos e não abaixa a cabeça para ninguém."),
];

export const NORDICA_PERGUNTAS: Pergunta[] = [
  q("lar", "Onde você se sente em casa?", [
    [FRE, "Num jardim cheio de flores e magia."],
    [FRI, "Na minha casa, cercad{a} da família."],
    [HEI, "Num lugar alto, de onde vejo tudo."],
    [SKA, "Nas montanhas cobertas de neve."],
  ]),
  q("conhecimento", "O que você faria para saber um grande segredo?", [
    [ODI, "Qualquer sacrifício: saber vale tudo."],
    [TYR, "Só se fosse por uma causa justa."],
    [BAL, "Nada: prefiro acreditar no melhor."],
    [HEL, "Iria até o fim do mundo, mesmo que fosse escuro."],
  ]),
  q("grupo", "No grupo de amigos, você é quem…", [
    [THO, "Defende todo mundo e puxa a festa."],
    [LOK, "Apronta e faz todo mundo rir."],
    [FRI, "Cuida de todos sem ninguém perceber."],
    [BAL, "Deixa o clima leve só de chegar."],
  ]),
  q("defeito", "Qual é o seu defeito, com toda a sinceridade?", [
    [THO, "Ajo antes de pensar."],
    [FRE, "Sou intens{a} demais."],
    [HEI, "Fico de olho em tudo e não relaxo nunca."],
    [HEL, "Às vezes pareço fri{a} demais."],
  ]),
  q("problema", "Diante de um problema, você…", [
    [ODI, "Estudo todos os lados antes de agir."],
    [LOK, "Invento uma saída que ninguém esperava."],
    [TYR, "Faço o que é certo, mesmo que custe caro."],
    [SKA, "Resolvo sozinh{a}, com as minhas mãos."],
  ]),
  q("elogio", "O que mais elogiam em você?", [
    [LOK, "A criatividade."],
    [TYR, "A honestidade."],
    [BAL, "A bondade."],
    [HEL, "A profundidade."],
  ]),
  q("estacao", "Qual estação combina com você?", [
    [THO, "Verão, com tempestades no fim da tarde."],
    [FRI, "Outono, com a casa quentinha."],
    [HEI, "Primavera, com o arco-íris depois da chuva."],
    [SKA, "Inverno, sem dúvida."],
  ]),
  q("medo", "Qual é o seu maior medo?", [
    [ODI, "Não saber algo importante."],
    [FRE, "Perder a minha liberdade."],
    [HEI, "Ser [pega|pego|pegue] de surpresa."],
    [HEL, "Que eu e os meus sejamos esquecidos."],
  ]),
  q("presente", "Qual presente você daria para um amigo?", [
    [THO, "Um banquete inteiro."],
    [FRI, "Algo feito à mão, pensado só para ele."],
    [BAL, "Um dia inteiro de alegria."],
    [SKA, "Uma aventura ao ar livre."],
  ]),
  q("conflito", "Numa briga entre amigos, você…", [
    [ODI, "Observo e depois dou o conselho certo."],
    [LOK, "Jogo mais lenha na fogueira, só para ver."],
    [FRE, "Defendo quem eu amo, com tudo."],
    [TYR, "Escuto os dois lados e decido o que é justo."],
  ]),
  q("noite", "Uma noite perfeita para você é…", [
    [THO, "Festa com muita comida e música."],
    [BAL, "Uma fogueira com os amigos, contando histórias."],
    [HEL, "Uma noite silenciosa, sob as estrelas."],
    [SKA, "Acampar no frio, longe de tudo."],
  ]),
  q("frase", "Qual frase combina com você?", [
    [ODI, "Conhecimento é poder."],
    [FRE, "Eu sou [dona|dono|done] do meu destino."],
    [TYR, "Palavra dada é palavra cumprida."],
    [HEI, "Eu vejo tudo."],
  ]),
  q("sonho", "Qual é o seu maior sonho?", [
    [LOK, "Ser lembrad{a} como a pessoa mais esperta de todas."],
    [FRI, "Ver a minha família feliz e segura."],
    [TYR, "Um mundo mais justo."],
    [SKA, "Viver livre, do meu jeito."],
  ]),
  q("amizade", "O que mais importa numa amizade?", [
    [LOK, "Diversão, sempre."],
    [FRE, "Paixão e intensidade."],
    [BAL, "Carinho e alegria."],
    [HEL, "Aceitar o outro por inteiro."],
  ]),
  q("papel", "Numa grande batalha, você seria quem…", [
    [ODI, "Comanda a estratégia."],
    [THO, "Vai na linha de frente."],
    [FRI, "Prevê o que vai acontecer."],
    [HEI, "Avisa todo mundo quando o perigo chega."],
  ]),
];

export const NORDICA: TesteDef = {
  id: "nordica",
  titulo: "Mitologia nórdica",
  pergunta: "Qual deus nórdico seria o seu patrono?",
  descricao: "Odin, Thor, Loki, Freya, Frigg, Tyr, Baldr, Heimdall, Hel ou Skadi: descubra qual deus de Asgard olharia por você.",
  emoji: "",
  cor: "#4a6a9a",
  formato: "categorias",
  grupo: "universo",
  usaGenero: true,
  categorias: NORDICA_CATEGORIAS,
  aviso: "Inspirado na mitologia nórdica antiga, não nos filmes da Marvel; é só uma brincadeira.",
  montar: (rand) => montarCategorias(NORDICA_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularCategorias(escolhas, NORDICA_CATEGORIAS.map((c) => c.key));
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
