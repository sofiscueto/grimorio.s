/**
 * Teste "Qual povo da Terra-média seria o seu?" (universo de O Senhor dos Anéis). Formato "categorias".
 * Perguntas originais: 12 perguntas × 5 opções, uma de cada povo (cada povo aparece 12 vezes).
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const HOB = "hobbit", ELF = "elfo", ANA = "anao", HOM = "homem", MAG = "mago";

/** Ilustrações já salvas em public/images/testes/terra-media/<key>.png. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/terra-media/${key}.png` : undefined);

/** Uma opção para cada povo, na ordem: Hobbit, Elfo, Anão, Homem, Mago. */
const cinco = (id: string, text: string, [hob, elf, ana, hom, mag]: [string, string, string, string, string]): Pergunta => ({
  id,
  text,
  options: [
    { label: hob, pesos: { [HOB]: 1 } },
    { label: elf, pesos: { [ELF]: 1 } },
    { label: ana, pesos: { [ANA]: 1 } },
    { label: hom, pesos: { [HOM]: 1 } },
    { label: mag, pesos: { [MAG]: 1 } },
  ],
});

export const TERRA_MEDIA_CATEGORIAS: Categoria[] = [
  {
    key: HOB,
    imagem: imagem(HOB),
    name: "Hobbit",
    sub: "O coração do Condado",
    emoji: "",
    color: "#6aa84f",
    description: "Você ama o simples: comida boa, casa quentinha e gente querida por perto. Parece pacato, mas guarda uma coragem que só aparece quando alguém precisa, e aí ninguém segura.",
  },
  {
    key: ELF,
    imagem: imagem(ELF),
    name: "Elfo",
    sub: "Beleza, memória e sabedoria",
    emoji: "",
    color: "#6fa8dc",
    description: "Você enxerga longe, sente o mundo com profundidade e tem um senso de beleza que encanta. Pensa no longo prazo, guarda memórias com carinho e prefere a calma ao barulho.",
  },
  {
    key: ANA,
    imagem: imagem(ANA),
    name: "Anão",
    sub: "Força, ofício e lealdade",
    emoji: "",
    color: "#c27c3a",
    description: "Você é teimosia boa, trabalho bem feito e lealdade de pedra. Valoriza a tradição, fala o que pensa e não abandona um amigo nem no fundo da mina.",
  },
  {
    key: HOM,
    imagem: imagem(HOM),
    name: "Homem",
    sub: "Coragem e escolha",
    emoji: "",
    color: "#c0504d",
    description: "Você vive com intensidade, sabe que o tempo é curto e por isso faz cada escolha valer. Pode errar, mas sempre se levanta, e é nos momentos difíceis que mostra quem é.",
  },
  {
    key: MAG,
    imagem: imagem(MAG),
    name: "Mago",
    sub: "O guia que vê além",
    emoji: "",
    color: "#8e7cc3",
    description: "Você é quem orienta, aconselha e aparece na hora certa. Curios{a}, paciente e um pouco misterios{a}, prefere acender a coragem dos outros a resolver tudo sozinh{a}.",
  },
];

export const TERRA_MEDIA_PERGUNTAS: Pergunta[] = [
  cinco("manha", "Como seria a sua manhã perfeita?", [
    "Café da manhã, depois o segundo café da manhã, e um cochilo no jardim.",
    "Caminhar sozinh{a} pela floresta enquanto o sol nasce.",
    "Acordar cedo para terminar uma peça que estou forjando.",
    "Treinar e depois cavalgar até a cidade vizinha.",
    "Ler um livro antigo e fumar cachimbo olhando o horizonte.",
  ]),
  cinco("viagem", "Alguém bate à sua porta e convida para uma aventura perigosa. Você…", [
    "Recusa, depois passa a noite pensando e sai correndo atrás do grupo.",
    "Aceita, se a causa for justa e antiga como as estrelas.",
    "Pergunta se tem ouro, honra ou um lar a ser recuperado no fim.",
    "Aceita na hora: se alguém precisa, eu vou.",
    "Já sabia que iam bater. Fui eu que mandei.",
  ]),
  cinco("presente", "Qual presente você gostaria de ganhar?", [
    "Um pote de cogumelos fresquinhos.",
    "Uma capa que me esconde entre as folhas.",
    "Um machado feito pelos melhores ferreiros da montanha.",
    "Uma espada que já pertenceu ao meu avô.",
    "Fogos de artifício que eu mesm{a} possa soltar.",
  ]),
  cinco("medo", "Qual é o seu maior medo?", [
    "Nunca mais voltar para casa.",
    "Ver o mundo perder a beleza que eu conheci.",
    "Perder o que meus antepassados construíram.",
    "Fraquejar na hora em que mais precisam de mim.",
    "Ver alguém escolher o caminho errado sem que eu possa ajudar.",
  ]),
  cinco("lugar", "Onde você moraria?", [
    "Numa toca redondinha com despensa cheia.",
    "Numa cidade entre as árvores, cheia de luz e música.",
    "Em salões de pedra escavados dentro de uma montanha.",
    "Numa cidade de pedra branca, com muralhas e torres.",
    "Em lugar nenhum por muito tempo. Viver na estrada é meu lar.",
  ]),
  cinco("conflito", "Dois amigos estão brigando feio. O que você faz?", [
    "Ofereço comida. Barriga cheia acalma qualquer um.",
    "Espero o calor passar e depois falo com calma e sabedoria.",
    "Digo na cara quem está errado, sem rodeio.",
    "Me coloco no meio e assumo a responsabilidade de resolver.",
    "Conto uma história que faz os dois perceberem o próprio erro.",
  ]),
  cinco("tesouro", "Você encontra um anel misterioso que dá poder. O que faz?", [
    "Guardo no bolso e prometo nunca usar. (Mas talvez uma vez…)",
    "Não toco. Conheço bem o que o poder faz com quem o carrega.",
    "Desconfio. Joias assim sempre trazem maldição.",
    "Penso em como ele poderia proteger meu povo, e isso me assusta.",
    "Estudo a história dele antes de qualquer coisa.",
  ]),
  cinco("talento", "Qual é o seu talento?", [
    "Passar despercebido e ser mais resistente do que pareço.",
    "Ver e ouvir coisas que os outros não percebem.",
    "Construir coisas que duram séculos.",
    "Liderar pessoas quando tudo parece perdido.",
    "Dar o conselho certo, na hora certa.",
  ]),
  cinco("festa", "Numa festa, você é quem…", [
    "Come de tudo, dança em cima da mesa e conta piada.",
    "Canta uma canção tão bonita que todo mundo fica em silêncio.",
    "Desafia todo mundo numa competição de quem come e bebe mais.",
    "Faz um brinde emocionado a quem não está mais aqui.",
    "Chega atrasado, mas com fogos de artifício.",
  ]),
  cinco("defeito", "Qual é o seu defeito, com toda a sinceridade?", [
    "Sou meio preguiços{a} e muito apegad{a} ao conforto.",
    "Posso parecer distante e um pouco orgulhos{a}.",
    "Tenho a cabeça dura e guardo rancor.",
    "Às vezes o orgulho fala mais alto que a razão.",
    "Guardo segredos demais, até de quem confia em mim.",
  ]),
  cinco("arma", "Se tivesse que lutar, qual seria a sua arma?", [
    "Uma pequena espada que brilha quando o perigo chega.",
    "Um arco, com flechas que nunca erram o alvo.",
    "Um machado de guerra pesado.",
    "Uma espada e um escudo com o brasão da minha família.",
    "Um cajado e algumas palavras antigas.",
  ]),
  cinco("fim", "No fim da jornada, o que você quer?", [
    "Voltar para casa e contar a história à beira da lareira.",
    "Navegar para o oeste, rumo a um lugar de paz.",
    "Ver meu povo de volta ao seu reino, com orgulho.",
    "Que a minha família viva num mundo mais seguro.",
    "Saber que a nova geração está pronta para seguir sozinha.",
  ]),
];

export const TERRA_MEDIA: TesteDef = {
  id: "terra-media",
  titulo: "Senhor dos Anéis",
  pergunta: "Qual povo da Terra-média seria o seu?",
  descricao: "Hobbit, Elfo, Anão, Homem ou Mago: descubra a que povo você pertenceria se morasse na Terra-média.",
  emoji: "",
  cor: "#c9a227",
  formato: "categorias",
  grupo: "universo",
  usaGenero: true,
  categorias: TERRA_MEDIA_CATEGORIAS,
  aviso: "Não tem relação com o espólio de J.R.R. Tolkien, a Middle-earth Enterprises nem a Warner Bros. A Terra-média pertence aos seus donos.",
  montar: (rand) => montarCategorias(TERRA_MEDIA_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularCategorias(escolhas, TERRA_MEDIA_CATEGORIAS.map((c) => c.key));
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
