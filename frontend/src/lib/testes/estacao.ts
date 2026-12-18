/**
 * Teste "Qual estação do ano é você?" Formato "categorias".
 * Perguntas originais: 12 perguntas × 4 opções, uma de cada estação (cada uma aparece 12 vezes).
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { montarCategorias, type Pergunta, type TesteDef } from "./comum";
import { calcularSimples, fabricaResultado, perguntaSimples as q } from "./simples";

const PRI = "primavera", VER = "verao", OUT = "outono", INV = "inverno";

/** Ilustrações já salvas em public/images/testes/estacao/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([PRI, VER, OUT, INV]);
const estacao = fabricaResultado("estacao", IMAGENS);

export const ESTACAO_CATEGORIAS = [
  estacao(PRI, "Primavera", "Tudo florescendo", "#e88aa8", "Você é primavera: recomeço, esperança e leveza. Tem um jeito doce de ver o mundo, gosta de cores, de flores na janela e de começar projetos novos. Por onde passa, alguma coisa floresce."),
  estacao(VER, "Verão", "Sol, sal e risada alta", "#f0a020", "Você é verão: energia, calor humano e vontade de aproveitar cada minuto. Ama praia, festa, dia comprido e gente por perto. A sua alegria é contagiante e deixa qualquer lugar mais iluminado."),
  estacao(OUT, "Outono", "Chá quente e folhas caindo", "#c0602b", "Você é outono: nostálgic{a}, reflexiv{a} e aconchegante. Ama tons quentes, livros, cafés e conversas sem pressa. Sabe que deixar ir também é uma forma de crescer."),
  estacao(INV, "Inverno", "Silêncio, cobertor e profundidade", "#5a8ac0", "Você é inverno: calm{a}, profund{a} e um pouco misterios{a}. Gosta de ficar em casa, de silêncio e de poucas pessoas, mas muito próximas. Por fora pode parecer fri{a}; por dentro é lareira acesa."),
];

export const ESTACAO_PERGUNTAS: Pergunta[] = [
  q("manha", "Domingo, sem despertador. Como começa o seu dia?", [
    [PRI, "Janela aberta, passarinho cantando e flores na mesa."],
    [VER, "Acordar cedo e ir direto para a praia."],
    [OUT, "Café passado e um livro, sem pressa."],
    [INV, "Ficar debaixo do cobertor o máximo possível."],
  ]),
  q("bebida", "Você entrou num café. O que pede?", [
    [PRI, "Limonada com hortelã."],
    [VER, "Água de coco geladinha."],
    [OUT, "Chai com canela."],
    [INV, "Chocolate quente bem grosso."],
  ]),
  q("roupa", "A sua roupa favorita:", [
    [PRI, "Vestido ou camisa florida, tons pastel."],
    [VER, "Regata, short e chinelo."],
    [OUT, "Suéter cor de caramelo e bota."],
    [INV, "Casaco enorme e cachecol."],
  ]),
  q("programa", "Um programa perfeito de fim de semana:", [
    [PRI, "Piquenique no parque."],
    [VER, "Churrasco com piscina."],
    [OUT, "Feira de antiguidades e um café."],
    [INV, "Maratona de filmes em casa."],
  ]),
  q("humor", "Como você está na maior parte do tempo?", [
    [PRI, "Otimista e chei{a} de planos."],
    [VER, "Animad{a} e pront{a} para qualquer coisa."],
    [OUT, "Pensativ{a} e um pouco nostálgic{a}."],
    [INV, "Calm{a} e na minha."],
  ]),
  q("cheiro", "Qual cheiro te faz feliz?", [
    [PRI, "Grama recém-cortada."],
    [VER, "Protetor solar."],
    [OUT, "Bolo de maçã saindo do forno."],
    [INV, "Lenha queimando."],
  ]),
  q("viagem", "Para onde você viajaria agora?", [
    [PRI, "Campos de flores na Holanda."],
    [VER, "Uma ilha no Caribe."],
    [OUT, "Uma cidadezinha antiga cheia de árvores."],
    [INV, "Uma cabana na neve."],
  ]),
  q("amigos", "Como os amigos te descrevem?", [
    [PRI, "Doce e esperanços{a}."],
    [VER, "A alegria em pessoa."],
    [OUT, "Aconchegante e sábi{a}."],
    [INV, "Misterios{a} e profund{a}."],
  ]),
  q("musica", "Que tipo de música toca na sua cabeça?", [
    [PRI, "Algo leve, com violão."],
    [VER, "Algo para dançar."],
    [OUT, "Um indie melancólico."],
    [INV, "Piano instrumental."],
  ]),
  q("cor", "Qual paleta de cores é a sua?", [
    [PRI, "Rosa, lilás e verde-claro."],
    [VER, "Amarelo, laranja e azul-turquesa."],
    [OUT, "Marrom, vinho e mostarda."],
    [INV, "Branco, cinza e azul-marinho."],
  ]),
  q("mudanca", "Cidade nova, vida nova. Como você reage?", [
    [PRI, "Vejo como um recomeço."],
    [VER, "Me jogo de cabeça."],
    [OUT, "Sinto saudade do que ficou, mas sigo."],
    [INV, "Preciso de um tempo para me recolher primeiro."],
  ]),
  q("noite", "Sábado à noite, sem nenhum compromisso. O que você faria?", [
    [PRI, "Jantar no jardim com luzinhas."],
    [VER, "Luau na praia."],
    [OUT, "Sopa, vinho e conversa boa."],
    [INV, "Lareira, chá e silêncio."],
  ]),
];

export const ESTACAO: TesteDef = {
  id: "estacao",
  titulo: "Estação do ano",
  pergunta: "Qual estação do ano é você?",
  descricao: "Primavera, verão, outono ou inverno: descubra qual estação combina com o seu clima por dentro.",
  emoji: "",
  cor: "#c0802b",
  formato: "categorias",
  grupo: "estetica",
  usaGenero: true,
  categorias: ESTACAO_CATEGORIAS,
  aviso: "É só uma brincadeira; os textos foram escritos para o site.",
  montar: (rand) => montarCategorias(ESTACAO_PERGUNTAS, rand),
  calcular: calcularSimples(ESTACAO_CATEGORIAS.map((c) => c.key)),
};
