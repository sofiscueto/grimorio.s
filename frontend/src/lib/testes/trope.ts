/**
 * Teste "Qual é o seu trope romântico?" Formato "categorias".
 * Perguntas originais: 12 perguntas × 4 opções, cada trope aparece 6 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { montarCategorias, type Pergunta, type TesteDef } from "./comum";
import { calcularSimples, fabricaResultado, perguntaSimples as q } from "./simples";

const INI = "inimigos", AMI = "amigos", GRU = "grumpy", SLO = "slowburn";
const FAK = "fakedating", SEG = "segundachance", PRO = "proibido", PRI = "primeiravista";

/** Ilustrações já salvas em public/images/testes/trope/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>(["inimigos", "amigos", "grumpy", "slowburn", "fakedating", "segundachance", "proibido", "primeiravista"]);
const trope = fabricaResultado("trope", IMAGENS);

export const TROPE_CATEGORIAS = [
  trope(INI, "Enemies to lovers", "De inimigos a amantes", "#c0392b", "O seu trope é enemies to lovers: a história começa com faísca, provocação e uma vontade enorme de ganhar a discussão, até que um dia a raiva vira outra coisa. Você ama tensão, respostas afiadas e um amor que precisou ser conquistado."),
  trope(AMI, "Friends to lovers", "De amigos a amantes", "#e0a526", "O seu trope é friends to lovers: o amor que estava do lado o tempo todo. Piadas internas, anos de história e aquele momento em que tudo muda de lugar. Para você, o melhor romance começa numa amizade."),
  trope(GRU, "Grumpy x Sunshine", "O mau humor e o raio de sol", "#f0b030", "O seu trope é grumpy x sunshine: uma pessoa fechada e uma pessoa que é pura luz, e o mau humor derretendo aos pouquinhos. Seja você o sol ou a nuvem, ama ver alguém que só sorri para uma pessoa no mundo."),
  trope(SLO, "Slow burn", "Fogo baixo, chama eterna", "#b0562b", "O seu trope é slow burn: mãos quase se encostando por trezentas páginas, olhares demorados e um primeiro beijo só no último capítulo. Você acredita que o que é bom vale a espera."),
  trope(FAK, "Fake dating", "Namoro de mentira", "#e0708a", "O seu trope é fake dating: um namoro combinado só para os outros acreditarem, com regras, contrato e tudo, até alguém quebrar a regra número um. Você ama quando o fingimento vira a coisa mais verdadeira da história."),
  trope(SEG, "Second chance", "Segunda chance", "#7a8ac8", "O seu trope é second chance: duas pessoas que se perderam e se reencontram anos depois, mais maduras. Você acredita que o tempo certo existe e que alguns amores só esperam a hora de voltar."),
  trope(PRO, "Amor proibido", "Ninguém pode saber", "#6a2a7a", "O seu trope é amor proibido: famílias rivais, regras, segredos e encontros escondidos. Para você, o romance mais bonito é aquele que vale arriscar tudo."),
  trope(PRI, "Amor à primeira vista", "Quando é, a gente sabe", "#d6297a", "O seu trope é amor à primeira vista: um olhar no meio da multidão e pronto, sem dúvida nenhuma. Você é romântic{a} de coração e acredita que o destino faz o trabalho sozinho."),
];

/** Combinações de cada pergunta montadas para que cada trope apareça exatamente 6 vezes. */
export const TROPE_PERGUNTAS: Pergunta[] = [
  q("comeco", "Como começa a sua história de amor ideal?", [
    [INI, "Com uma discussão com um desconhecido muito irritante."],
    [AMI, "Já nos conhecemos há anos, só que agora é diferente."],
    [GRU, "Eu chego sorrindo e a outra pessoa de cara fechada (ou o contrário)."],
    [SLO, "Nem percebemos que foi um começo."],
  ]),
  q("livro", "Qual enredo te prende num livro?", [
    [FAK, "Um namoro de mentira que vira de verdade."],
    [SEG, "Duas pessoas que se reencontram anos depois."],
    [PRO, "Um amor que ninguém pode descobrir."],
    [PRI, "Um olhar no meio da multidão e pronto."],
  ]),
  q("suspiro", "Qual frase te faz suspirar?", [
    [INI, "\"Eu te odeio… eu acho.\""],
    [GRU, "\"Ninguém mais me faz sorrir, só você.\""],
    [FAK, "\"É só para os outros acreditarem.\""],
    [PRO, "\"Se descobrirem, estamos perdidos.\""],
  ]),
  q("apaixona", "Como você se apaixona?", [
    [AMI, "Devagar, por quem já faz parte da minha vida."],
    [SLO, "Muito, muito devagar, e de repente é tudo."],
    [SEG, "De novo, pela mesma pessoa."],
    [PRI, "Num instante, sem aviso."],
  ]),
  q("cena", "Qual cena você reassiste mil vezes?", [
    [INI, "A briga que termina num quase beijo."],
    [AMI, "O melhor amigo percebendo tudo no casamento de outra pessoa."],
    [FAK, "O casal fingindo no almoço de família."],
    [SEG, "O reencontro na estação depois de anos."],
  ]),
  q("tensao", "Que tipo de tensão você ama?", [
    [GRU, "Mau humor derretendo aos poucos."],
    [SLO, "Mãos quase se encostando por trezentas páginas."],
    [PRO, "Olhares escondidos num salão cheio."],
    [PRI, "Nenhuma: certeza imediata."],
  ]),
  q("lema", "O seu lema no amor:", [
    [INI, "Quem desdenha quer comprar."],
    [SLO, "O que é bom demora."],
    [FAK, "Finge até virar verdade."],
    [PRI, "Quando é, a gente sabe."],
  ]),
  q("papel", "Quem você seria na história?", [
    [AMI, "Quem sempre esteve ali do lado."],
    [GRU, "O raio de sol que derrete a pessoa mais fechada (ou a própria nuvem)."],
    [SEG, "Quem foi embora e voltou."],
    [PRO, "Quem não deveria estar ali."],
  ]),
  q("obstaculo", "Que obstáculo deixa a história melhor?", [
    [INI, "Orgulho dos dois lados."],
    [AMI, "Medo de perder a amizade."],
    [PRO, "Famílias que não aceitam."],
    [PRI, "Nenhum: é destino."],
  ]),
  q("final", "Qual final você quer?", [
    [GRU, "A pessoa ranzinza admitindo que se derreteu."],
    [SLO, "O primeiro beijo no último capítulo."],
    [FAK, "O contrato rasgado."],
    [SEG, "Uma segunda chance que dá certo."],
  ]),
  q("comedia", "Numa comédia romântica, você…", [
    [INI, "Seria rival no trabalho de quem acabaria amando."],
    [GRU, "Seria o mau humor ou o sol da dupla."],
    [SEG, "Voltaria para a cidade natal e daria de cara com o ex."],
    [PRI, "Esbarraria em alguém e derrubaria o café."],
  ]),
  q("carta", "Que carta de amor você escreveria?", [
    [AMI, "Uma lembrando cada momento que passamos como amigos."],
    [SLO, "Uma que levei anos para ter coragem de mandar."],
    [FAK, "Uma escrita \"só de brincadeira\"."],
    [PRO, "Uma escondida dentro de um livro, em código."],
  ]),
];

export const TROPE: TesteDef = {
  id: "trope",
  titulo: "Trope romântico",
  pergunta: "Qual é o seu trope romântico?",
  descricao: "Enemies to lovers, friends to lovers, grumpy x sunshine, slow burn e mais quatro: qual história de amor tem a sua cara?",
  emoji: "",
  cor: "#d6297a",
  formato: "categorias",
  grupo: "emocoes",
  usaGenero: true,
  categorias: TROPE_CATEGORIAS,
  aviso: "Teste só para diversão, não é diagnóstico. Os tropes são clichês de livros e filmes, sem dono; os textos foram escritos para o site.",
  montar: (rand) => montarCategorias(TROPE_PERGUNTAS, rand),
  calcular: calcularSimples(TROPE_CATEGORIAS.map((c) => c.key)),
};
