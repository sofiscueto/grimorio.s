/**
 * Teste "Qual criatura mitológica você seria?". Formato "categorias".
 * Perguntas originais sobre o jeito de ser: 15 perguntas × 4 opções.
 * São 10 criaturas, e as combinações de cada pergunta foram montadas para que cada uma apareça exatamente 6 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const FEN = "fenix", DRA = "dragao", GRI = "grifo", PEG = "pegaso", SER = "sereia", UNI = "unicornio", MIN = "minotauro", ESF = "esfinge", KIT = "kitsune", HID = "hidra";

/** Ilustrações já salvas em public/images/testes/mitologia/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([FEN, DRA, GRI, PEG, SER, UNI, MIN, ESF, KIT, HID]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/mitologia/${key}.webp` : undefined);

const q = (id: string, text: string, ops: [string, string][]): Pergunta => ({
  id,
  text,
  options: ops.map(([k, label]) => ({ label, pesos: { [k]: 1 } })),
});

const criatura = (key: string, name: string, sub: string, color: string, description: string): Categoria => ({ key, name, sub, emoji: "", color, description, imagem: imagem(key) });

export const MITOLOGIA_CATEGORIAS: Categoria[] = [
  criatura(FEN, "Fênix", "Renasce das próprias cinzas", "#e0582b", "Você já caiu e se levantou mais vezes do que conta. Resiliente e esperanços{a}, transforma cada fim num recomeço e ilumina quem está por perto com a sua vontade de seguir em frente."),
  criatura(DRA, "Dragão", "Poder, orgulho e um tesouro guardado", "#c0392b", "Você é intens{a}, [poderosa|poderoso|poderose] e um pouco orgulhos{a}. Guarda com unhas e dentes o que é seu, inclusive as pessoas que ama, e quando se irrita todo mundo fica sabendo."),
  criatura(GRI, "Grifo", "O guardião nobre e leal", "#c9a227", "Você é coragem e lealdade. Metade águia, metade leão, tem a visão de longe e a força de perto: protege o que é valioso e nunca abandona quem confia em você."),
  criatura(PEG, "Pégaso", "Liberdade e inspiração", "#7ab0e0", "Você é [sonhadora|sonhador|sonhadore] e livre. Precisa de espaço para voar, inspira os outros com as suas ideias e tem uma leveza que faz todo mundo acreditar que dá para chegar mais alto."),
  criatura(SER, "Sereia", "O mistério que encanta", "#2fa39a", "Você é charme, emoção e mistério. Profund{a} como o mar, encanta sem esforço, sente tudo com intensidade e tem um mundo inteiro dentro de si que pouca gente conhece."),
  criatura(UNI, "Unicórnio", "A bondade rara que cura", "#c78ad6", "Você é rar{a} e de coração puro. Gentil e sensível, acredita no melhor das pessoas e tem um jeito de cuidar que faz qualquer ferida doer menos."),
  criatura(MIN, "Minotauro", "A força que vive no labirinto", "#8b5a2b", "Você é forte, teimos{a} e muito mais profund{a} do que parece. Às vezes se fecha no próprio labirinto, mas quem consegue chegar até você descobre uma lealdade sem tamanho."),
  criatura(ESF, "Esfinge", "A guardiã dos enigmas", "#d4a017", "Você é sabedoria e mistério. Pensa antes de falar, adora uma boa pergunta e não deixa ninguém passar sem provar que merece a sua confiança."),
  criatura(KIT, "Kitsune", "A raposa esperta de muitas caudas", "#e08a30", "Você é espert{a}, travess{a} e muito adaptável. Muda de estratégia num piscar de olhos, adora uma brincadeira e é ferozmente leal a quem conquista o seu coração."),
  criatura(HID, "Hidra", "Corta uma cabeça, nascem duas", "#3a8f5a", "Você não desiste nunca. Cada problema te deixa mais forte, você dá conta de mil coisas ao mesmo tempo e quanto mais tentam te derrubar, mais você cresce."),
];

export const MITOLOGIA_PERGUNTAS: Pergunta[] = [
  q("problema", "Um problema sério aparece. Qual é a sua primeira reação?", [
    ["dragao", "Defendo o que é meu antes de qualquer outra coisa."],
    ["minotauro", "Fico com raiva, e a raiva me dá força para enfrentar."],
    ["grifo", "Protejo quem está perto, depois penso no resto."],
    ["sereia", "Uso a conversa: convenço quem precisa ser convencido."],
  ]),
  q("noite", "Uma noite sem sono. No que você pensa?", [
    ["grifo", "Se todo mundo que eu amo está seguro."],
    ["minotauro", "Em como as pessoas me entendem errado."],
    ["sereia", "Em alguém que eu não deveria estar pensando."],
    ["unicornio", "Em como o mundo poderia ser mais bonito."],
  ]),
  q("lugar", "Onde você se sente livre?", [
    ["pegaso", "No alto, com o vento no rosto."],
    ["hidra", "Em qualquer lugar onde eu possa fazer mil coisas ao mesmo tempo."],
    ["unicornio", "Num lugar intocado, que pouca gente conhece."],
    ["esfinge", "Numa biblioteca silenciosa, cheia de perguntas."],
  ]),
  q("sonho", "Qual é o seu sonho?", [
    ["fenix", "Recomeçar quantas vezes for preciso e sair cada vez melhor."],
    ["hidra", "Ser capaz de fazer tudo, sem depender de ninguém."],
    ["pegaso", "Inspirar alguém a criar algo bonito."],
    ["kitsune", "Viver mil vidas diferentes numa só."],
  ]),
  q("defeito", "Qual é o seu defeito?", [
    ["fenix", "Às vezes, preciso queimar tudo para recomeçar."],
    ["kitsune", "Minto por diversão, só para ver no que dá."],
    ["unicornio", "Sou idealista e me decepciono fácil."],
    ["minotauro", "Fico pres{a} nos meus próprios pensamentos."],
  ]),
  q("poder", "Se pudesse ter um dom, qual seria?", [
    ["dragao", "Ser impossível de vencer."],
    ["hidra", "Estar em vários lugares ao mesmo tempo."],
    ["pegaso", "Chegar a qualquer lugar num instante."],
    ["kitsune", "Virar quem eu quisesse, quando quisesse."],
  ]),
  q("grupo", "No seu grupo, você é quem…", [
    ["fenix", "Já caiu muitas vezes e sempre levantou."],
    ["hidra", "Faz várias coisas ao mesmo tempo e não desiste nunca."],
    ["grifo", "Protege todo mundo e é quem mais tem lealdade."],
    ["pegaso", "Traz as ideias mais criativas."],
  ]),
  q("frase", "Qual destas frases é a sua cara?", [
    ["fenix", "Isso também vai passar."],
    ["kitsune", "Por que fazer do jeito óbvio?"],
    ["pegaso", "Deixa eu ir, eu volto."],
    ["esfinge", "Responda primeiro a minha pergunta."],
  ]),
  q("tesouro", "O que você guarda com mais cuidado?", [
    ["dragao", "Tudo o que eu conquistei."],
    ["kitsune", "Meus segredos."],
    ["sereia", "Minhas memórias mais bonitas."],
    ["esfinge", "O que eu sei e ninguém mais sabe."],
  ]),
  q("medo", "Qual é o seu medo?", [
    ["sereia", "Ser amad{a} só pela aparência."],
    ["esfinge", "Encontrar alguém mais esperto que eu."],
    ["unicornio", "Perder a minha inocência."],
    ["minotauro", "Ficar pres{a} num lugar sem saída."],
  ]),
  q("elogio", "Qual elogio te toca?", [
    ["dragao", "Você é imponente."],
    ["esfinge", "Você é a pessoa mais sábia que eu conheço."],
    ["pegaso", "Você me inspira."],
    ["minotauro", "Por trás dessa força, você tem um bom coração."],
  ]),
  q("conflito", "Numa briga, você…", [
    ["fenix", "Perco tudo, e depois volto mais forte."],
    ["esfinge", "Faço uma pergunta que desmonta a pessoa."],
    ["grifo", "Fico entre os dois para ninguém se machucar."],
    ["minotauro", "Avanço sem pensar."],
  ]),
  q("fase-ruim", "Numa fase ruim, você…", [
    ["fenix", "Sei que vou sair dela renovad{a}."],
    ["hidra", "Para cada problema que resolvo, surgem dois, mas eu sigo."],
    ["sereia", "Me escondo e só volto quando estou pront{a}."],
    ["unicornio", "Procuro algo bonito para me apegar."],
  ]),
  q("presente", "Que presente você daria?", [
    ["dragao", "Algo raro e valioso."],
    ["unicornio", "Algo puro e simples, com muito carinho."],
    ["grifo", "Algo que proteja a pessoa."],
    ["sereia", "Uma música que eu escolhi para ela."],
  ]),
  q("amizade", "Como você é como amig{a}?", [
    ["dragao", "[Protetora|Protetor|Protetore] do que é meu, e meus amigos são meus."],
    ["hidra", "Impossível de se livrar."],
    ["grifo", "Leal até o fim."],
    ["kitsune", "Divertid{a}, chei{a} de surpresas."],
  ]),
];

export const MITOLOGIA: TesteDef = {
  id: "mitologia",
  titulo: "Criatura mitológica",
  pergunta: "Qual criatura mitológica você seria?",
  descricao: "Fênix, Dragão, Grifo, Pégaso, Sereia, Unicórnio, Minotauro, Esfinge, Kitsune ou Hidra: descubra qual criatura das lendas tem a sua alma.",
  emoji: "",
  cor: "#c9702b",
  formato: "categorias",
  grupo: "universo",
  usaGenero: true,
  categorias: MITOLOGIA_CATEGORIAS,
  aviso: "Inspirado em mitos e lendas de vários povos; é só uma brincadeira.",
  montar: (rand) => montarCategorias(MITOLOGIA_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularCategorias(escolhas, MITOLOGIA_CATEGORIAS.map((c) => c.key));
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
