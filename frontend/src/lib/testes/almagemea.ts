/**
 * Teste "Quem seria a sua alma gêmea fictícia?" Formato "categorias".
 * Perguntas originais sobre o que você procura num amor (não precisa conhecer os personagens): 12 perguntas × 5 opções.
 * São 10 personagens de universos do site; cada um aparece exatamente 6 vezes.
 * As ilustrações vêm dos testes de cada universo (TVD, Originals, Crepúsculo, Stranger Things, Bridgerton);
 * só o Percy tem pasta própria (public/images/testes/almagemea/percy.webp).
 */

import { montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";
import { calcularSimples, perguntaSimples as q } from "./simples";
import { TVD_CATEGORIAS } from "./tvd";
import { ORIGINALS_CATEGORIAS } from "./originals";
import { CREPUSCULO_CATEGORIAS } from "./crepusculo";
import { STRANGER_CATEGORIAS } from "./stranger";
import { BRIDGERTON_CATEGORIAS } from "./bridgerton";

const DAM = "damon", STE = "stefan", KLA = "klaus", EDW = "edward", JAC = "jacob";
const PER = "percy", STV = "steve", ANT = "anthony", COL = "colin", EDD = "eddie";

/** Ilustrações próprias deste teste (quem não está em outro teste). Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([]);

/** Reaproveita a ilustração e o recorte do personagem no teste do universo dele. */
const visual = (lista: Categoria[], key: string) => {
  const c = lista.find((x) => x.key === key);
  return { imagem: c?.imagem, personagem: c?.personagem, personagemEscala: c?.personagemEscala };
};

const alma = (key: string, name: string, sub: string, color: string, description: string, de?: Categoria[]): Categoria => ({
  key,
  name,
  sub,
  emoji: "",
  color,
  description,
  ...(de ? visual(de, key) : { imagem: IMAGENS.has(key) ? `/images/testes/almagemea/${key}.webp` : undefined }),
});

export const ALMAGEMEA_CATEGORIAS = [
  alma(DAM, "Damon Salvatore", "The Vampire Diaries", "#3a3a5a", "A sua alma gêmea é o Damon: sarcástico, encrenqueiro e com uma resposta afiada para tudo, mas que ama com uma intensidade que assusta. Com ele, você teria provocação, viagens de carro sem destino e alguém disposto a tudo por você.", TVD_CATEGORIAS),
  alma(STE, "Stefan Salvatore", "The Vampire Diaries", "#5a7a5a", "A sua alma gêmea é o Stefan: gentil, profundo, com um olhar que entende tudo. Ele escreve diários, luta contra o próprio lado sombrio e te ofereceria calma, lealdade e conversas que duram a noite inteira.", TVD_CATEGORIAS),
  alma(KLA, "Klaus Mikaelson", "The Originals", "#7a1c2e", "A sua alma gêmea é o Klaus: perigoso, artista e poderoso, mas doce só com você. Ele pintaria quadros sobre você e queimaria o mundo para te proteger. Um amor intenso, dramático e eterno.", ORIGINALS_CATEGORIAS),
  alma(EDW, "Edward Cullen", "Crepúsculo", "#8a9ab0", "A sua alma gêmea é o Edward: misterioso, antiquado e devoto. Ele tocaria piano só para você, protegeria você de tudo (às vezes até demais) e prometeria a eternidade.", CREPUSCULO_CATEGORIAS),
  alma(JAC, "Jacob Black", "Crepúsculo", "#b0562b", "A sua alma gêmea é o Jacob: caloroso, leal e com um abraço de urso. Ele é o amigo que sempre esteve ali, consertaria a sua moto e esperaria por você o tempo que fosse preciso.", CREPUSCULO_CATEGORIAS),
  alma(PER, "Percy Jackson", "Meio-Sangue", "#2f7ac0", "A sua alma gêmea é o Percy: leal até o fim, meio desligado e cheio de piada na hora errada. Com ele, você teria aventura, praia, comida azul e alguém que atravessaria qualquer abismo por você."),
  alma(STV, "Steve Harrington", "Stranger Things", "#c9a227", "A sua alma gêmea é o Steve: o popular que virou babá de todo mundo. Ele cuida de você, te dá carona para tudo, lembra do seu lanche favorito e fica do seu lado mesmo quando o mundo vira de cabeça para baixo.", STRANGER_CATEGORIAS),
  alma(ANT, "Anthony Bridgerton", "Bridgerton", "#2a3a6a", "A sua alma gêmea é o Anthony: responsável, orgulhoso e protetor da família. A história de vocês começaria com faísca e discussão e terminaria em devoção total.", BRIDGERTON_CATEGORIAS),
  alma(COL, "Colin Bridgerton", "Bridgerton", "#4a8a7a", "A sua alma gêmea é o Colin: viajante, escritor e romântico. Ele te enxergaria antes de todo mundo, te mandaria cartas de lugares distantes e escreveria sobre você em todas as páginas.", BRIDGERTON_CATEGORIAS),
  alma(EDD, "Eddie Munson", "Stranger Things", "#6a2a3a", "A sua alma gêmea é o Eddie: o esquisito de coração mole, que não liga para o que os outros pensam. Com ele, você teria RPG até de madrugada, música alta e alguém que deixou de fugir por sua causa.", STRANGER_CATEGORIAS),
];

/** Combinações de cada pergunta montadas para que cada personagem apareça exatamente 6 vezes. */
export const ALMAGEMEA_PERGUNTAS: Pergunta[] = [
  q("conquista", "O que te conquista primeiro?", [
    [DAM, "Um sorriso debochado e uma resposta afiada."],
    [STE, "Gentileza e um olhar que entende tudo."],
    [KLA, "Alguém poderoso que só é doce com você."],
    [JAC, "Calor humano e um abraço de urso."],
    [ANT, "Alguém responsável, que carrega o mundo nas costas."],
  ]),
  q("encontro", "Um encontro dos sonhos:", [
    [STE, "Ler junto, em silêncio, num lugar antigo."],
    [KLA, "Uma galeria cheia de quadros pintados por quem te levou."],
    [EDW, "Ouvir alguém tocar piano só para você."],
    [PER, "Um dia de praia, com mergulho e risada."],
    [COL, "Uma viagem para um lugar que nenhum dos dois conhece."],
  ]),
  q("ouvir", "O que você mais quer ouvir?", [
    [KLA, "\"Eu queimaria o mundo por você.\""],
    [EDW, "\"Eu passaria a eternidade com você.\""],
    [JAC, "\"Eu estou aqui, sempre estive.\""],
    [STV, "\"Pode deixar que eu cuido de você.\""],
    [EDD, "\"Você é a pessoa mais legal que eu conheço.\""],
  ]),
  q("defeito", "Qual defeito você perdoaria?", [
    [EDW, "Ser protetor demais."],
    [JAC, "Ser impulsivo e cabeça quente."],
    [PER, "Ser meio desligado e fazer piada na hora errada."],
    [ANT, "Ser orgulhoso e mandão com a família."],
    [DAM, "Ser sarcástico e encrenqueiro."],
  ]),
  q("presente", "Que presente você quer ganhar?", [
    [JAC, "Algo feito à mão, como uma pulseira."],
    [PER, "Uma concha trazida do mar, com uma história."],
    [STV, "Carona garantida sempre que precisar."],
    [COL, "Uma carta enviada de algum lugar distante."],
    [STE, "Um diário com páginas escritas para você."],
  ]),
  q("relacao", "Como seria a relação de vocês?", [
    [PER, "Leve, cheia de aventura e lealdade."],
    [STV, "Cheia de cuidado e de lanche no carro."],
    [ANT, "Começou com faísca e virou devoção."],
    [EDD, "Barulhenta, criativa e fora do padrão."],
    [KLA, "Intensa, perigosa e eterna."],
  ]),
  q("onde", "Onde vocês se conheceriam?", [
    [STV, "Na fila da sorveteria do shopping."],
    [ANT, "Num baile, discutindo."],
    [COL, "Numa viagem de navio."],
    [DAM, "Num bar, às duas da manhã."],
    [EDW, "Na aula de biologia."],
  ]),
  q("ficar", "O que faria você ficar?", [
    [ANT, "Ver alguém que protege a família com unhas e dentes."],
    [COL, "Alguém que te enxergou antes de todo mundo."],
    [EDD, "Alguém que não liga para o que os outros pensam."],
    [STE, "Alguém que luta contra o próprio lado sombrio."],
    [JAC, "Alguém que aceita esperar por você."],
  ]),
  q("sabado", "Qual é o programa de sábado?", [
    [COL, "Escrever junto num café."],
    [EDD, "Jogar RPG até de madrugada."],
    [DAM, "Viagem de carro sem destino, com música alta."],
    [KLA, "Jantar elegante e conversa sobre arte."],
    [PER, "Nadar no mar e comer comida azul."],
  ]),
  q("tipo", "Qual é o seu tipo?", [
    [EDD, "O esquisito de coração mole."],
    [DAM, "O encrenqueiro que ama demais."],
    [STE, "O mocinho que guarda tudo."],
    [EDW, "O misterioso à moda antiga."],
    [STV, "O popular que virou babá de todo mundo."],
  ]),
  q("quimica", "Qual é a química de vocês?", [
    [DAM, "Provocação."],
    [STE, "Calmaria."],
    [KLA, "Perigo."],
    [EDW, "Devoção."],
    [JAC, "Calor."],
  ]),
  q("declaracao", "Qual declaração é a sua cara?", [
    [PER, "\"Eu atravessaria qualquer abismo por você.\""],
    [STV, "\"Fico com você, mesmo com tudo de cabeça para baixo.\""],
    [ANT, "\"Você é a ruína da minha vida, e eu te amo.\""],
    [COL, "\"Escrevi sobre você em todas as páginas.\""],
    [EDD, "\"Eu não fujo mais. Por você, eu fico.\""],
  ]),
];

export const ALMAGEMEA: TesteDef = {
  id: "almagemea",
  titulo: "Alma gêmea fictícia",
  pergunta: "Quem seria a sua alma gêmea fictícia?",
  descricao: "Damon, Stefan, Klaus, Edward, Jacob, Percy, Steve, Anthony, Colin ou Eddie: descubra qual personagem dos universos do site é o seu par.",
  emoji: "",
  cor: "#b3365a",
  formato: "categorias",
  grupo: "emocoes",
  categorias: ALMAGEMEA_CATEGORIAS,
  aviso: "Teste só para diversão, não é diagnóstico. Não tem relação com os autores, estúdios ou canais das séries e livros; os personagens pertencem aos seus donos.",
  montar: (rand) => montarCategorias(ALMAGEMEA_PERGUNTAS, rand),
  calcular: calcularSimples(ALMAGEMEA_CATEGORIAS.map((c) => c.key)),
};
