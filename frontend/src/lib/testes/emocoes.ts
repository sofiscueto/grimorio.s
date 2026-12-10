/**
 * Teste "Qual emoção comanda a sua cabeça?" (universo de Divertidamente). Formato "categorias".
 * Perguntas originais: 12 perguntas × 4 opções. São 8 emoções, e as combinações de cada pergunta foram montadas
 * para que cada emoção apareça exatamente 6 vezes. Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const ALE = "alegria", TRI = "tristeza", RAI = "raiva", MED = "medo", NOJ = "nojinho", ANS = "ansiedade", INV = "inveja", TED = "tedio";

/** Ilustrações já salvas em public/images/testes/emocoes/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([
  "alegria", "ansiedade", "inveja", "medo", "nojinho", "raiva", "tedio", "tristeza",
]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/emocoes/${key}.webp` : undefined);
/** Recortes dos personagens (sem fundo) em public/images/testes/emocoes/personagens/<key>.webp. */
const PERSONAGENS = new Set<string>(["alegria", "ansiedade", "inveja", "medo", "nojinho", "raiva", "tedio", "tristeza"]);
const personagem = (key: string) => (PERSONAGENS.has(key) ? `/images/testes/emocoes/personagens/${key}.webp` : undefined);

const q = (id: string, text: string, ops: [string, string][]): Pergunta => ({
  id,
  text,
  options: ops.map(([k, label]) => ({ label, pesos: { [k]: 1 } })),
});

export const EMOCOES_CATEGORIAS: Categoria[] = [
  {
    key: ALE,
    imagem: imagem(ALE),
    personagem: personagem(ALE),
    name: "Alegria",
    sub: "A luz que puxa todo mundo para cima",
    emoji: "",
    color: "#f5c518",
    description: "Você vê o lado bom de tudo e faz de tudo para que as pessoas sorriam. Otimista e chei{a} de energia, aprendeu que nem todo dia é feliz, e que tudo bem.",
  },
  {
    key: TRI,
    imagem: imagem(TRI),
    personagem: personagem(TRI),
    name: "Tristeza",
    sub: "A empatia que acolhe",
    emoji: "",
    color: "#4a7fd6",
    description: "Você sente fundo e entende a dor dos outros como ninguém. Sensível e [acolhedora|acolhedor|acolhedore], sabe ficar junto em silêncio, e é muitas vezes quem faz o grupo se sentir compreendido.",
  },
  {
    key: RAI,
    imagem: imagem(RAI),
    personagem: personagem(RAI),
    name: "Raiva",
    sub: "O senso de justiça em chamas",
    emoji: "",
    color: "#d63a2f",
    description: "Você não aguenta injustiça e fala o que pensa na hora. Intens{a} e diret{a}, defende quem ama e o que é certo, mas precisa contar até dez de vez em quando.",
  },
  {
    key: MED,
    imagem: imagem(MED),
    personagem: personagem(MED),
    name: "Medo",
    sub: "O cuidado que protege",
    emoji: "",
    color: "#8e5bd6",
    description: "Você pensa no que pode dar errado para que nada dê. Cautelos{a} e prevenid{a}, lê os termos de uso, confere a porta duas vezes e mantém todo mundo em segurança.",
  },
  {
    key: NOJ,
    imagem: imagem(NOJ),
    personagem: personagem(NOJ),
    name: "Nojinho",
    sub: "O bom gosto que filtra o mundo",
    emoji: "",
    color: "#4fbf6a",
    description: "Você tem padrões, e não tem vergonha deles. Sincer{a}, estilos{a} e de opinião forte, sabe o que presta e o que não presta, e protege você de micos, comidas estranhas e gente tóxica.",
  },
  {
    key: ANS,
    imagem: imagem(ANS),
    personagem: personagem(ANS),
    name: "Ansiedade",
    sub: "O plano para todos os futuros",
    emoji: "",
    color: "#f08a30",
    description: "Você está sempre um passo à frente, pensando em tudo que pode acontecer. Dedicad{a} e [trabalhadora|trabalhador|trabalhadore], quer dar o melhor de si, mas precisa lembrar de respirar e viver o agora.",
  },
  {
    key: INV,
    imagem: imagem(INV),
    personagem: personagem(INV),
    name: "Inveja",
    sub: "A admiração que quer crescer",
    emoji: "",
    color: "#2fb5a8",
    description: "Você repara no que os outros têm de incrível e sonha alto. [Admiradora|Admirador|Admiradore] e ambicios{a}, transforma o \"queria ser assim\" em motivação, desde que não esqueça de admirar a si mesm{a}.",
  },
  {
    key: TED,
    imagem: imagem(TED),
    personagem: personagem(TED),
    name: "Tédio",
    sub: "A calma que não se impressiona",
    emoji: "",
    color: "#5a4a8a",
    description: "Você é tranquil{a}, irônic{a} e difícil de impressionar. Economiza energia para o que vale a pena e, por trás do \"tanto faz\", guarda opiniões bem certeiras.",
  },
];

export const EMOCOES_PERGUNTAS: Pergunta[] = [
  q("acordar", "O despertador toca na segunda-feira. O que passa pela sua cabeça?", [
    ["alegria", "Bora! Hoje pode acontecer alguma coisa boa."],
    ["medo", "Será que esqueci de alguma coisa importante?"],
    ["tristeza", "Mais cinco minutos. Talvez mais uma hora."],
    ["raiva", "Quem inventou a segunda-feira?"],
  ]),
  q("transito", "Você está parad{a} num trânsito enorme. Você…", [
    ["raiva", "Buzino, xingo, e não adianta nada."],
    ["tedio", "Olho o celular, e nada me interessa."],
    ["medo", "Penso em todos os compromissos que vou perder."],
    ["inveja", "Fico olhando para a faixa do lado, que sempre anda mais rápido."],
  ]),
  q("festa", "Chega um convite para uma festa. O que você pensa?", [
    ["nojinho", "Depende de quem vai e de onde vai ser."],
    ["tedio", "Festa é tudo igual. Mas tanto faz, eu vou."],
    ["ansiedade", "Que roupa? Quem vai estar lá? E se eu não souber o que dizer?"],
    ["inveja", "Quero ver como as outras pessoas vão estar."],
  ]),
  q("mensagem", "Alguém responde a sua mensagem com um simples ok. Você…", [
    ["nojinho", "Ok com ponto? Que falta de educação."],
    ["tedio", "Respondo também com ok. Pronto."],
    ["ansiedade", "Releio a conversa inteira cinco vezes procurando o que eu fiz."],
    ["inveja", "Penso que com outras pessoas ela conversa bem mais."],
  ]),
  q("prova", "Véspera de uma prova importante. Como você está?", [
    ["alegria", "Confiante. Vai dar tudo certo."],
    ["ansiedade", "Revisando tudo pela décima vez, sem conseguir dormir."],
    ["tristeza", "Desanimad{a}, achando que não vou passar."],
    ["nojinho", "Irritad{a} com o material mal feito que deram para estudar."],
  ]),
  q("futuro", "Quando você pensa no futuro, o que sente?", [
    ["tristeza", "Uma saudade do que ainda nem aconteceu."],
    ["tedio", "Nada demais. Vai ser igual a agora."],
    ["medo", "Penso em tudo que pode dar errado."],
    ["ansiedade", "Preciso planejar tudo agora, já."],
  ]),
  q("injustica", "Você vê uma injustiça na sua frente. Como reage?", [
    ["raiva", "Falo na hora, alto e sem filtro."],
    ["tedio", "Suspiro. O mundo é assim mesmo."],
    ["medo", "Quero ajudar, mas tenho receio de me meter."],
    ["inveja", "Penso que comigo isso nunca aconteceria."],
  ]),
  q("frase", "Qual destas frases você diria?", [
    ["alegria", "Olha o lado bom!"],
    ["ansiedade", "E se…?"],
    ["tristeza", "Tudo bem não estar bem."],
    ["nojinho", "Eca. Não."],
  ]),
  q("comida", "Alguém te oferece uma comida que você nunca provou. Você…", [
    ["alegria", "Provo animad{a}, e aposto que vou gostar."],
    ["inveja", "Queria ter tido a ideia de trazer isso."],
    ["raiva", "Provo, e reclamo se tiver alguma coisa errada."],
    ["nojinho", "Cheiro, olho, analiso e talvez prove um pedacinho."],
  ]),
  q("presente", "Você ganha um presente de que não gostou. O que faz?", [
    ["alegria", "Agradeço de verdade. A intenção é o que conta."],
    ["inveja", "Reparo que o presente do outro foi melhor."],
    ["raiva", "Fico chatead{a}. A pessoa não me conhece?"],
    ["nojinho", "Faço uma careta que não consigo esconder."],
  ]),
  q("chuva", "Um domingo inteiro de chuva. Você…", [
    ["tristeza", "Fico olhando pela janela, pensando na vida."],
    ["tedio", "Fico rolando a tela sem ver nada de interessante."],
    ["medo", "Fico de olho nos trovões."],
    ["ansiedade", "Tento ser produtiv{a} e me sinto culpad{a} quando não consigo."],
  ]),
  q("filme", "No meio de um filme, qual é a sua reação mais comum?", [
    ["alegria", "Rio alto das partes engraçadas."],
    ["medo", "Cubro o rosto nas cenas tensas."],
    ["tristeza", "Choro, mesmo nos filmes que não são tristes."],
    ["raiva", "Brigo com o personagem que tomou uma decisão burra."],
  ]),
];

export const EMOCOES: TesteDef = {
  id: "emocoes",
  titulo: "Emoções",
  pergunta: "Qual emoção comanda a sua cabeça?",
  descricao: "Alegria, Tristeza, Raiva, Medo, Nojinho, Ansiedade, Inveja ou Tédio: descubra quem fica no painel de controle da sua mente.",
  emoji: "",
  cor: "#f5c518",
  formato: "categorias",
  grupo: "personalidade",
  usaGenero: true,
  categorias: EMOCOES_CATEGORIAS,
  aviso: "Não tem relação com a Disney nem com a Pixar. Divertidamente pertence aos seus donos.",
  montar: (rand) => montarCategorias(EMOCOES_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularCategorias(escolhas, EMOCOES_CATEGORIAS.map((c) => c.key));
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
