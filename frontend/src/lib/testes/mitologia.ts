/**
 * Teste "Qual criatura mitológica você seria?". Formato "categorias".
 * Perguntas originais sobre o jeito de ser: 15 perguntas × 4 opções.
 * São 10 criaturas, e as combinações de cada pergunta foram montadas para que cada uma apareça exatamente 6 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const FEN = "fenix", DRA = "dragao", GRI = "grifo", PEG = "pegaso", SER = "sereia", UNI = "unicornio", MIN = "minotauro", ESF = "esfinge", KIT = "kitsune", HID = "hidra";

/** Ilustrações já salvas em public/images/testes/mitologia/<key>.png. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/mitologia/${key}.png` : undefined);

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
  q("problema", "Diante de um problema difícil, você…", [
    [DRA, "Enfrenta de frente, com toda a força."],
    [GRI, "Protege primeiro quem está do seu lado."],
    [SER, "Segue a intuição."],
    [MIN, "Insiste até derrubar o problema."],
  ]),
  q("lugar", "Onde você mais gostaria de morar?", [
    [PEG, "No alto das nuvens."],
    [UNI, "Numa floresta encantada."],
    [ESF, "Num templo antigo cheio de segredos."],
    [HID, "Num pântano que ninguém tem coragem de explorar."],
  ]),
  q("defeito", "Qual é o seu defeito, com toda a sinceridade?", [
    [FEN, "Às vezes deixo tudo queimar para começar do zero."],
    [UNI, "Sou ingênu{a} demais."],
    [MIN, "Sou teimos{a} e me fecho."],
    [KIT, "Adoro uma travessura, mesmo quando não devo."],
  ]),
  q("grupo", "No grupo de amigos, você é quem…", [
    [FEN, "Sempre levanta o astral depois de uma fase ruim."],
    [GRI, "Defende todo mundo."],
    [PEG, "Tem as ideias mais criativas."],
    [HID, "Resolve dez coisas ao mesmo tempo."],
  ]),
  q("tesouro", "Qual seria o seu tesouro?", [
    [DRA, "Uma montanha de ouro, só minha."],
    [SER, "Uma pérola rara do fundo do mar."],
    [ESF, "Um livro com todas as respostas do mundo."],
    [KIT, "Uma joia mágica que eu peguei emprestada."],
  ]),
  q("elogio", "O que mais elogiam em você?", [
    [DRA, "A força."],
    [PEG, "A criatividade."],
    [MIN, "A lealdade."],
    [ESF, "A inteligência."],
  ]),
  q("fase-ruim", "Depois de uma fase ruim, você…", [
    [FEN, "Volto mais forte do que antes."],
    [SER, "Mergulho nos meus sentimentos até entender tudo."],
    [UNI, "Cuido de mim com carinho."],
    [HID, "Nem paro: já estou no próximo desafio."],
  ]),
  q("amizade", "O que mais importa numa amizade?", [
    [DRA, "Lealdade total."],
    [GRI, "Proteção mútua."],
    [KIT, "Diversão e cumplicidade."],
    [HID, "Estar junto em todas as batalhas."],
  ]),
  q("frase", "Qual frase combina com você?", [
    [FEN, "Eu sempre recomeço."],
    [PEG, "Deixa eu voar."],
    [ESF, "Responda primeiro a minha pergunta."],
    [KIT, "Nada é o que parece."],
  ]),
  q("noite", "Uma noite perfeita para você é…", [
    [GRI, "Vigiar as estrelas do alto de uma montanha."],
    [SER, "Cantar à beira-mar sob a lua."],
    [UNI, "Passear por uma floresta silenciosa."],
    [MIN, "Ficar em casa, no meu canto."],
  ]),
  q("medo", "Qual é o seu maior medo?", [
    [SER, "Ser incompreendid{a}."],
    [UNI, "Perder a minha bondade."],
    [MIN, "Ficar [presa|preso|prese] para sempre."],
    [ESF, "Encontrar alguém mais espert{a} que eu."],
  ]),
  q("poder", "Qual poder você escolheria?", [
    [DRA, "Cuspir fogo."],
    [PEG, "Voar mais alto que qualquer um."],
    [KIT, "Mudar de forma."],
    [HID, "Nunca ser derrotad{a}."],
  ]),
  q("conflito", "Numa briga, você…", [
    [FEN, "Deixo arder e depois perdoo."],
    [GRI, "Fico do lado de quem é mais fraco."],
    [MIN, "Não recuo nem um passo."],
    [ESF, "Desarmo o outro com uma pergunta certeira."],
  ]),
  q("sonho", "Qual é o seu maior sonho?", [
    [FEN, "Viver muitas vidas numa só."],
    [PEG, "Ser livre de verdade."],
    [KIT, "Viver mil aventuras."],
    [HID, "Ser impossível de parar."],
  ]),
  q("presente", "Qual presente você daria para um amigo?", [
    [DRA, "Algo valioso que eu guardei por anos."],
    [GRI, "Um amuleto de proteção."],
    [SER, "Uma concha que guarda o som do mar."],
    [UNI, "Um chá calmante e um abraço."],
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
