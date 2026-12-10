/**
 * Teste "Qual deus nórdico seria o seu patrono?" (mitologia nórdica). Formato "categorias".
 * Perguntas originais sobre o jeito de ser: 15 perguntas × 4 opções.
 * São 10 deuses, e as combinações de cada pergunta foram montadas para que cada um apareça exatamente 6 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const ODI = "odin", THO = "thor", LOK = "loki", FRE = "freya", FRI = "frigg", TYR = "tyr", BAL = "baldr", HEI = "heimdall", HEL = "hel", SKA = "skadi";

/** Ilustrações já salvas em public/images/testes/nordica/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/nordica/${key}.webp` : undefined);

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
  q("lar", "Como é a sua casa ideal?", [
    ["freya", "Bonita, cheia de coisas de que eu gosto, e com espaço para receber."],
    ["skadi", "Isolada, no frio, longe de tudo."],
    ["frigg", "Aconchegante, onde todo mundo da família se encontra."],
    ["heimdall", "Num lugar alto, de onde eu vejo quem chega."],
  ]),
  q("conflito", "Numa briga, você…", [
    ["odin", "Penso três jogadas à frente antes de responder."],
    ["tyr", "Defendo o que é justo, mesmo que eu perca algo com isso."],
    ["loki", "Mudo de lado no meio, só para ver o que acontece."],
    ["freya", "Luto com paixão, e não perdoo fácil."],
  ]),
  q("conhecimento", "O que você faria para aprender algo muito importante?", [
    ["odin", "Abriria mão de algo valioso. Saber vale o preço."],
    ["hel", "Iria até lugares de onde os outros fogem."],
    ["tyr", "Tudo, desde que eu não precise quebrar a minha palavra."],
    ["baldr", "Perguntaria com gentileza a quem sabe."],
  ]),
  q("amizade", "Como você é como amig{a}?", [
    ["loki", "Divertid{a} e imprevisível. Nunca é chato do meu lado."],
    ["hel", "Poucas pessoas chegam perto, mas quem chega fica."],
    ["freya", "Generos{a} e intens{a}."],
    ["baldr", "Quem todo mundo gosta, e ninguém sabe bem por quê."],
  ]),
  q("grupo", "No seu grupo, você é quem…", [
    ["thor", "Resolve na força e protege todo mundo."],
    ["baldr", "Mantém a paz e é querid{a} por todos."],
    ["loki", "Causa os problemas e depois ajuda a resolver."],
    ["frigg", "Sabe o que vai acontecer, mas nem sempre conta."],
  ]),
  q("frase", "Qual destas frases é sua?", [
    ["odin", "Sabedoria custa caro."],
    ["heimdall", "Eu vejo tudo."],
    ["freya", "Eu escolho quem fica do meu lado."],
    ["tyr", "Minha palavra vale mais que qualquer coisa."],
  ]),
  q("defeito", "Qual é o seu defeito?", [
    ["thor", "Esquento rápido e penso depois."],
    ["hel", "Pareço fri{a} demais."],
    ["freya", "Sou vaidos{a} e possessiv{a}."],
    ["heimdall", "Desconfio de tudo e de todos."],
  ]),
  q("presente", "Que presente você daria?", [
    ["thor", "Algo resistente, que dure para sempre."],
    ["skadi", "Uma aventura ao ar livre."],
    ["frigg", "Algo feito à mão, com amor."],
    ["baldr", "Um abraço e um dia ensolarado juntos."],
  ]),
  q("problema", "Um problema grande aparece. Você…", [
    ["odin", "Viajo, observo e pergunto até entender tudo."],
    ["skadi", "Resolvo por conta própria, do meu jeito."],
    ["loki", "Encontro um atalho que ninguém pensou."],
    ["tyr", "Faço o sacrifício que ninguém mais quer fazer."],
  ]),
  q("noite", "Uma noite livre. O que você faz?", [
    ["thor", "Saio para comer e beber com os amigos."],
    ["skadi", "Caminho sozinh{a} no frio."],
    ["baldr", "Fico em casa, tranquil{a}, com quem eu amo."],
    ["hel", "Leio algo sombrio à luz de vela."],
  ]),
  q("elogio", "Qual elogio te toca?", [
    ["loki", "Você é a pessoa mais esperta que eu conheço."],
    ["hel", "Você não tem medo do que os outros têm."],
    ["tyr", "Você é a pessoa mais honrada que eu conheço."],
    ["baldr", "Você ilumina qualquer lugar."],
  ]),
  q("sonho", "Qual é o seu sonho?", [
    ["loki", "Que me aceitem como sou, com bagunça e tudo."],
    ["skadi", "Viver longe, livre, sem ninguém me dizer o que fazer."],
    ["frigg", "Proteger os meus de qualquer destino ruim."],
    ["tyr", "Viver num mundo justo."],
  ]),
  q("estacao", "Qual época do ano combina com você?", [
    ["thor", "O verão com tempestade de fim de tarde."],
    ["skadi", "O inverno mais rigoroso."],
    ["frigg", "O outono, com cheiro de comida em casa."],
    ["heimdall", "Qualquer uma. Estou sempre atent{a}."],
  ]),
  q("papel", "Qual é o seu papel na família?", [
    ["odin", "Quem decide os rumos, mesmo que ninguém concorde."],
    ["heimdall", "Quem fica de guarda e avisa do perigo."],
    ["thor", "Quem defende todo mundo."],
    ["frigg", "Quem segura a família unida."],
  ]),
  q("medo", "Qual é o seu medo?", [
    ["odin", "Não conseguir impedir o fim, mesmo sabendo que ele vem."],
    ["hel", "Ser julgad{a} pela minha aparência."],
    ["freya", "Perder quem eu amo para sempre."],
    ["heimdall", "Piscar e perder o momento mais importante."],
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
