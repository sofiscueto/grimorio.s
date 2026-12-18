/**
 * Teste "Qual pedra preciosa é você?" Formato "categorias".
 * Perguntas originais: 12 perguntas × 4 opções, cada pedra aparece 6 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { montarCategorias, type Pergunta, type TesteDef } from "./comum";
import { calcularSimples, fabricaResultado, perguntaSimples as q } from "./simples";

const AME = "ametista", RUB = "rubi", ESM = "esmeralda", SAF = "safira", QUA = "quartzo", ONI = "onix", CIT = "citrino", OPA = "opala";

/** Ilustrações já salvas em public/images/testes/pedra/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>(["ametista", "rubi", "esmeralda", "safira", "quartzo", "onix", "citrino", "opala"]);
const pedra = fabricaResultado("pedra", IMAGENS);

export const PEDRA_CATEGORIAS = [
  pedra(AME, "Ametista", "Intuição e calma", "#8a5cc8", "Você é ametista: intuitiv{a}, seren{a} e com um pé no mundo dos sonhos. Sente as coisas antes de entendê-las e traz calma para quem está agitado. A sua sabedoria é silenciosa, mas todo mundo percebe."),
  pedra(RUB, "Rubi", "Paixão e coragem", "#c0182a", "Você é rubi: apaixonad{a}, corajos{a} e cheio de energia. Vai atrás do que quer, defende quem ama e vive tudo com intensidade. Onde você chega, a temperatura sobe."),
  pedra(ESM, "Esmeralda", "Crescimento e esperança", "#2a9a5a", "Você é esmeralda: equilibrad{a}, generos{a} e sempre em crescimento. Acredita no melhor das pessoas, cuida dos laços que tem e floresce devagar, mas de verdade."),
  pedra(SAF, "Safira", "Sabedoria e lealdade", "#1f4ab0", "Você é safira: leal, sábi{a} e confiável. A sua palavra vale ouro, você pensa antes de falar e é a pessoa a quem todo mundo recorre quando precisa de um conselho honesto."),
  pedra(QUA, "Quartzo rosa", "Amor e gentileza", "#f0a0b8", "Você é quartzo rosa: doce, gentil e cheio de amor para dar. Cuida das pessoas com delicadeza e lembra todo mundo de que também merece carinho, inclusive você."),
  pedra(ONI, "Ônix", "Força e proteção", "#2a2a30", "Você é ônix: forte, discret{a} e [protetora|protetor|protetore]. Aguenta firme quando tudo balança e não deixa nada de ruim chegar perto de quem ama. Por trás da calma, existe uma determinação inquebrável."),
  pedra(CIT, "Citrino", "Alegria e abundância", "#e8a020", "Você é citrino: alegre, criativ{a} e otimista. Atrai coisas boas, transforma ideias em projetos e espalha energia positiva por onde passa. É difícil ficar de mau humor perto de você."),
  pedra(OPA, "Opala", "Mil cores numa só", "#a0d0e0", "Você é opala: múltipl{a}, criativ{a} e imprevisível. Muda de cor conforme a luz, tem mil interesses e nunca é igual a ninguém. As pessoas nunca se cansam de descobrir coisas novas em você."),
];

/** Combinações de cada pergunta montadas para que cada pedra apareça exatamente 6 vezes. */
export const PEDRA_PERGUNTAS: Pergunta[] = [
  q("joia", "Qual joia você usaria todo dia?", [
    [AME, "Um anel com uma pedra roxa."],
    [RUB, "Brincos vermelhos que chamam atenção."],
    [ESM, "Um colar antigo de família."],
    [SAF, "Um relógio clássico."],
  ]),
  q("energia", "Que energia você leva para os lugares?", [
    [QUA, "Carinho."],
    [ONI, "Proteção."],
    [CIT, "Alegria."],
    [OPA, "Surpresa."],
  ]),
  q("decisao", "Como você toma decisões?", [
    [AME, "Pela intuição."],
    [ESM, "Pensando no que vai me fazer crescer."],
    [QUA, "Pensando em quem eu amo."],
    [CIT, "Escolhendo o caminho mais divertido."],
  ]),
  q("amigos", "Quem você é para os seus amigos?", [
    [RUB, "Quem defende."],
    [SAF, "Quem aconselha."],
    [ONI, "Quem segura a barra."],
    [OPA, "Quem sempre surpreende."],
  ]),
  q("medo", "O que você mais teme?", [
    [AME, "Perder a minha paz."],
    [RUB, "Uma vida sem graça."],
    [QUA, "Não ser amad{a}."],
    [ONI, "Não conseguir proteger quem eu amo."],
  ]),
  q("hobby", "Um hobby que é a sua cara:", [
    [ESM, "Cuidar de plantas."],
    [SAF, "Ler clássicos."],
    [CIT, "Inventar receitas."],
    [OPA, "Começar um hobby novo por mês."],
  ]),
  q("lugar", "Um lugar que te recarrega:", [
    [AME, "Um templo silencioso."],
    [SAF, "Uma biblioteca antiga."],
    [QUA, "Um café fofo com flores."],
    [OPA, "Um lugar que eu nunca fui."],
  ]),
  q("conflito", "Como você age num desentendimento com alguém querido?", [
    [RUB, "Defendo meu ponto com paixão."],
    [ESM, "Procuro um jeito de todo mundo sair bem."],
    [ONI, "Fico firme, sem levantar a voz."],
    [CIT, "Tento aliviar com bom humor."],
  ]),
  q("presente", "O que você daria de presente?", [
    [AME, "Um incenso e uma carta."],
    [RUB, "Ingressos para algo emocionante."],
    [CIT, "Algo que faça a pessoa rir."],
    [OPA, "Algo inesperado e esquisito (no bom sentido)."],
  ]),
  q("palavra", "Qual palavra te define?", [
    [ESM, "Crescimento."],
    [SAF, "Lealdade."],
    [QUA, "Ternura."],
    [ONI, "Firmeza."],
  ]),
  q("noite", "Que noite ficaria na sua memória?", [
    [AME, "Lua cheia e silêncio."],
    [ESM, "Jantar com a família."],
    [ONI, "Em casa, segur{a}, com quem eu amo."],
    [OPA, "Uma festa à fantasia."],
  ]),
  q("superpoder", "Se tivesse um dom, seria…", [
    [RUB, "Coragem sem fim."],
    [SAF, "Saber sempre a verdade."],
    [QUA, "Curar corações partidos."],
    [CIT, "Transformar ideias em realidade."],
  ]),
];

export const PEDRA: TesteDef = {
  id: "pedra",
  titulo: "Pedra preciosa",
  pergunta: "Qual pedra preciosa é você?",
  descricao: "Ametista, rubi, esmeralda, safira, quartzo rosa, ônix, citrino ou opala: descubra qual pedra brilha como você.",
  emoji: "",
  cor: "#8a5cc8",
  formato: "categorias",
  grupo: "estetica",
  usaGenero: true,
  categorias: PEDRA_CATEGORIAS,
  aviso: "É só uma brincadeira, sem promessa de poderes das pedras; os textos foram escritos para o site.",
  montar: (rand) => montarCategorias(PEDRA_PERGUNTAS, rand),
  calcular: calcularSimples(PEDRA_CATEGORIAS.map((c) => c.key)),
};
