/**
 * Teste "Qual é o seu perfume?" Formato "categorias".
 * Perguntas originais: 12 perguntas × 4 opções, cada família de perfume aparece 8 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { montarCategorias, type Pergunta, type TesteDef } from "./comum";
import { calcularSimples, fabricaResultado, perguntaSimples as q } from "./simples";

const FLO = "floral", CIT = "citrico", MAD = "amadeirado", AMB = "ambar", GOU = "gourmand", AQU = "aquatico";

/** Ilustrações já salvas em public/images/testes/perfume/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>(["floral", "citrico", "amadeirado", "ambar", "gourmand", "aquatico"]);
const perfume = fabricaResultado("perfume", IMAGENS);

export const PERFUME_CATEGORIAS = [
  perfume(FLO, "Floral", "Romance em frasco", "#e88aa8", "O seu perfume é floral: romântico, delicado e cheio de charme. Combina com quem ama coisas bonitas, gestos gentis e um jardim florido. Você deixa um rastro doce por onde passa."),
  perfume(CIT, "Cítrico", "Energia e frescor", "#e8c020", "O seu perfume é cítrico: fresco, vibrante e cheio de energia. Combina com quem acorda animad{a}, ama sol e tem uma alegria que desperta todo mundo em volta."),
  perfume(MAD, "Amadeirado", "Aconchego e firmeza", "#8a5a2b", "O seu perfume é amadeirado: elegante, seguro e aconchegante. Combina com quem tem os pés no chão, ama natureza e passa confiança só de estar presente."),
  perfume(AMB, "Âmbar", "Mistério quente", "#b0562b", "O seu perfume é âmbar (o famoso oriental): quente, envolvente e misterioso. Combina com quem é intens{a}, [sedutora|sedutor|sedutore] e deixa uma lembrança que ninguém esquece."),
  perfume(GOU, "Gourmand", "Doce de dar água na boca", "#c08a5a", "O seu perfume é gourmand: baunilha, caramelo, chocolate. Combina com quem é doce, divertid{a} e aconchegante, um abraço em forma de cheiro."),
  perfume(AQU, "Aquático", "Brisa do mar", "#3aa0c8", "O seu perfume é aquático: leve, limpo e livre como a brisa do mar. Combina com quem é tranquil{a}, aventureir{a} e não gosta de nada pesado demais."),
];

/** Combinações de cada pergunta montadas para que cada família apareça exatamente 8 vezes. */
export const PERFUME_PERGUNTAS: Pergunta[] = [
  q("manha", "Como é a sua manhã?", [
    [MAD, "Café preto e um passeio no parque."],
    [AMB, "Devagar, aproveitando cada minuto."],
    [GOU, "Panqueca com calda."],
    [AQU, "Mergulho logo cedo."],
  ]),
  q("roupa", "Qual roupa te representa?", [
    [FLO, "Vestido leve ou camisa estampada."],
    [CIT, "Branco e amarelo, bem fresquinho."],
    [GOU, "Moletom macio."],
    [AQU, "Linho e chinelo."],
  ]),
  q("lugar", "Um lugar que tem o seu cheiro:", [
    [FLO, "Um jardim na primavera."],
    [CIT, "Uma feira de frutas."],
    [MAD, "Uma cabana na floresta."],
    [AMB, "Um mercado antigo cheio de especiarias."],
  ]),
  q("encontro", "Primeiro encontro. Qual convite te ganha?", [
    [CIT, "Piquenique ao sol."],
    [AMB, "Jantar à luz de velas."],
    [GOU, "Confeitaria e cinema."],
    [AQU, "Passeio de barco."],
  ]),
  q("estacao", "Qual estação é a sua?", [
    [FLO, "Primavera."],
    [MAD, "Outono."],
    [AMB, "Inverno."],
    [AQU, "Verão."],
  ]),
  q("sobremesa", "A sua sobremesa:", [
    [FLO, "Macaron de rosa."],
    [CIT, "Torta de limão."],
    [MAD, "Bolo de nozes."],
    [GOU, "Pudim com muita calda."],
  ]),
  q("jeito", "Como você é?", [
    [CIT, "Animad{a} e espontâne{a}."],
    [MAD, "Calm{a} e confiável."],
    [GOU, "Carinhos{a} e divertid{a}."],
    [AQU, "Livre e leve."],
  ]),
  q("lembrar", "Como você quer ser lembrad{a}?", [
    [FLO, "Pela delicadeza."],
    [MAD, "Pela firmeza."],
    [AMB, "Pelo mistério."],
    [GOU, "Pelo aconchego."],
  ]),
  q("viagem", "Destino dos sonhos:", [
    [FLO, "Provença, no meio da lavanda."],
    [CIT, "Costa italiana, entre limoeiros."],
    [AMB, "Marrakech."],
    [AQU, "Uma ilha grega."],
  ]),
  q("noite", "Qual programa noturno te chama mais?", [
    [CIT, "Rooftop com drinks."],
    [MAD, "Fogueira e violão."],
    [AMB, "Uma festa elegante e misteriosa."],
    [AQU, "Luau na praia."],
  ]),
  q("musica", "Que música toca na sua vida?", [
    [FLO, "Uma balada romântica."],
    [CIT, "Um pop solar."],
    [GOU, "Algo fofo e animado."],
    [AQU, "Um reggae tranquilo."],
  ]),
  q("presente", "Você vai visitar alguém e não quer chegar de mãos vazias. O que leva?", [
    [FLO, "Um buquê."],
    [MAD, "Uma vela de madeira e cedro."],
    [AMB, "Uma joia antiga."],
    [GOU, "Uma caixa de chocolates."],
  ]),
];

export const PERFUME: TesteDef = {
  id: "perfume",
  titulo: "Seu perfume",
  pergunta: "Qual é o seu perfume?",
  descricao: "Floral, cítrico, amadeirado, âmbar, gourmand ou aquático: descubra qual família de perfume tem o seu cheiro.",
  emoji: "",
  cor: "#c08a5a",
  formato: "categorias",
  grupo: "estetica",
  usaGenero: true,
  categorias: PERFUME_CATEGORIAS,
  aviso: "É só uma brincadeira, sem relação com nenhuma marca; os textos foram escritos para o site.",
  montar: (rand) => montarCategorias(PERFUME_PERGUNTAS, rand),
  calcular: calcularSimples(PERFUME_CATEGORIAS.map((c) => c.key)),
};
