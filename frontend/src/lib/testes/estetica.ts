/**
 * Teste "Qual é a sua estética?". Formato "categorias".
 * Perguntas originais sobre gostos e jeito de ser: 15 perguntas × 4 opções.
 * São 10 estéticas, e as combinações de cada pergunta foram montadas para que cada uma apareça exatamente 6 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const DAR = "dark-academia", LIG = "light-academia", COQ = "coquette", COT = "cottagecore", GRU = "grunge";
const Y2K = "y2k", CLE = "clean-girl", FAI = "fairycore", OLD = "old-money", ALT = "alt";

/** Ilustrações já salvas em public/images/testes/estetica/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/estetica/${key}.webp` : undefined);

const q = (id: string, text: string, ops: [string, string][]): Pergunta => ({
  id,
  text,
  options: ops.map(([k, label]) => ({ label, pesos: { [k]: 1 } })),
});

export const ESTETICA_CATEGORIAS: Categoria[] = [
  {
    key: DAR,
    imagem: imagem(DAR),
    name: "Dark Academia",
    sub: "Livros antigos, velas e mistério",
    emoji: "🕯️",
    color: "#5a3a2a",
    description: "Você ama bibliotecas antigas, poesia, café forte e dias nublados. Tem uma alma intens{a} e curiosa, adora um mistério e se veste como quem saiu de um romance clássico.",
  },
  {
    key: LIG,
    imagem: imagem(LIG),
    name: "Light Academia",
    sub: "Estudo ao sol e otimismo",
    emoji: "📖",
    color: "#d9b878",
    description: "Você ama aprender, mas do jeito leve: livros num parque, museus, tons de bege e muita luz natural. Curios{a} e otimista, acredita que conhecimento e beleza andam juntos.",
  },
  {
    key: COQ,
    imagem: imagem(COQ),
    name: "Coquette",
    sub: "Laços, romance e delicadeza",
    emoji: "🎀",
    color: "#f2a0b8",
    description: "Você é romance, delicadeza e um charme todo seu. Ama laços, tons de rosa, cartas de amor e pequenos detalhes que deixam a vida mais bonita.",
  },
  {
    key: COT,
    imagem: imagem(COT),
    name: "Cottagecore",
    sub: "Vida simples no campo",
    emoji: "🌻",
    color: "#7a9a4a",
    description: "Você sonha com uma casinha no campo, pão caseiro, horta e flores na janela. Calm{a} e [acolhedora|acolhedor|acolhedore], encontra felicidade nas coisas simples e feitas à mão.",
  },
  {
    key: GRU,
    imagem: imagem(GRU),
    name: "Grunge",
    sub: "Flanela, guitarra e atitude",
    emoji: "🎸",
    color: "#5a5a4a",
    description: "Você não liga para regras de moda: flanela, coturno, jeans rasgado e uma boa guitarra distorcida. Autêntic{a} e meio rebelde, prefere ser de verdade a ser perfeit{a}.",
  },
  {
    key: Y2K,
    imagem: imagem(Y2K),
    name: "Y2K",
    sub: "Brilho, cor e anos 2000",
    emoji: "💿",
    color: "#c05ae0",
    description: "Você é brilho, cor e nostalgia dos anos 2000: glitter, óculos coloridos, celular de flip e muito pop. Divertid{a} e sem medo de exagerar, transforma qualquer dia numa festa.",
  },
  {
    key: CLE,
    imagem: imagem(CLE),
    name: "Clean Girl",
    sub: "Simples, cuidado e sem esforço aparente",
    emoji: "🧴",
    color: "#c9b8a0",
    description: "Você gosta do simples bem feito: rotina de cuidados, roupas neutras, cabelo arrumado e aquela aparência de quem acordou pront{a}. Organizad{a} e tranquil{a}, valoriza o bem-estar.",
  },
  {
    key: FAI,
    imagem: imagem(FAI),
    name: "Fairycore",
    sub: "Magia, floresta e brilho de fada",
    emoji: "🧚",
    color: "#8ac0a0",
    description: "Você acredita um pouquinho em magia: ama flores, cogumelos, asas de borboleta e luzinhas na floresta. [Sonhadora|Sonhador|Sonhadore] e sensível, enxerga encanto onde os outros só veem mato.",
  },
  {
    key: OLD,
    imagem: imagem(OLD),
    name: "Old Money",
    sub: "Elegância clássica e discreta",
    emoji: "⛵",
    color: "#2f4f6a",
    description: "Você é elegância discreta: peças clássicas, tons neutros, tênis branco e um ar de quem passa as férias velejando. Não precisa de logo para mostrar bom gosto.",
  },
  {
    key: ALT,
    imagem: imagem(ALT),
    name: "Alt",
    sub: "Do contra, com estilo próprio",
    emoji: "⛓️",
    color: "#3a2a4a",
    description: "Você tem um estilo que não cabe em rótulo: preto, correntes, cabelo colorido, maquiagem marcante. Autêntic{a} e criativ{a}, transforma o diferente em identidade.",
  },
];

export const ESTETICA_PERGUNTAS: Pergunta[] = [
  q("tarde", "Uma tarde perfeita é…", [
    [DAR, "Numa biblioteca antiga num dia de chuva."],
    [COQ, "Num café fofo escrevendo cartas."],
    [COT, "Fazendo pão e cuidando da horta."],
    [FAI, "Passeando numa floresta cheia de flores."],
  ]),
  q("roupa", "A peça que não sai do seu armário:", [
    [LIG, "Uma camisa de linho clara."],
    [COT, "Um vestido florido longo."],
    [GRU, "Uma camisa de flanela."],
    [ALT, "Uma calça cargo preta com correntes."],
  ]),
  q("musica", "O que está tocando nos seus fones?", [
    [COQ, "Uma música romântica antiga."],
    [GRU, "Rock dos anos 90."],
    [Y2K, "Pop dos anos 2000, bem alto."],
    [DAR, "Música clássica ou uma trilha sonora."],
  ]),
  q("quarto", "Seu quarto ideal tem…", [
    [COT, "Plantas, cestos de palha e cortinas de renda."],
    [Y2K, "Luzes de LED coloridas e pôsteres."],
    [CLE, "Tudo branco, bege e organizado."],
    [LIG, "Muita luz e livros empilhados."],
  ]),
  q("bebida", "Qual bebida é a sua cara?", [
    [GRU, "Café preto, sem frescura."],
    [CLE, "Água com limão ou um matcha."],
    [FAI, "Chá de flores."],
    [COQ, "Um milkshake de morango."],
  ]),
  q("fds", "Seu fim de semana ideal:", [
    [Y2K, "Shopping com as amigas e fotos para postar."],
    [FAI, "Piquenique ao ar livre com coroa de flores."],
    [OLD, "Um clube, um barco ou uma casa de praia."],
    [GRU, "Um show pequeno num bar escondido."],
  ]),
  q("acessorio", "O acessório que você mais usa:", [
    [CLE, "Brinco de argola dourado."],
    [OLD, "Relógio clássico."],
    [ALT, "Choker e muitos anéis."],
    [Y2K, "Presilha colorida e óculos de lente cor-de-rosa."],
  ]),
  q("filme", "Que tipo de filme você escolhe?", [
    [FAI, "Uma animação mágica."],
    [ALT, "Um terror cult."],
    [DAR, "Um mistério numa escola antiga."],
    [CLE, "Uma comédia leve."],
  ]),
  q("viagem", "Para onde você viajaria?", [
    [OLD, "Para a costa da Itália, num iate."],
    [DAR, "Para uma cidade universitária na Inglaterra."],
    [LIG, "Para Florença, visitar museus."],
    [FAI, "Para uma floresta encantada na Irlanda."],
  ]),
  q("rede", "Seu perfil nas redes tem…", [
    [ALT, "Fotos em preto e branco e muita atitude."],
    [LIG, "Fotos de livros, café e luz do sol."],
    [COQ, "Laços, flores e filtros rosados."],
    [OLD, "Poucas fotos, todas elegantes."],
  ]),
  q("hobby", "Um hobby que você amaria ter:", [
    [DAR, "Escrever poesia à luz de velas."],
    [LIG, "Pintar aquarelas no parque."],
    [Y2K, "Fazer pulseirinhas de miçanga."],
    [CLE, "Pilates e uma rotina de skincare."],
  ]),
  q("cor", "Qual paleta é mais você?", [
    [COQ, "Rosa-claro, branco e vermelho."],
    [COT, "Verde, creme e marrom."],
    [CLE, "Bege, branco e dourado."],
    [OLD, "Azul-marinho, branco e caramelo."],
  ]),
  q("sapato", "Qual sapato você escolhe?", [
    [COT, "Botinha de couro marrom."],
    [GRU, "Coturno surrado."],
    [OLD, "Mocassim."],
    [DAR, "Sapato oxford."],
  ]),
  q("frase", "Qual frase combina com você?", [
    [GRU, "Eu sou do jeito que eu sou."],
    [Y2K, "Mais é mais."],
    [ALT, "Normal é chato."],
    [COT, "A felicidade está nas coisas simples."],
  ]),
  q("presente", "O presente perfeito:", [
    [FAI, "Um colar de cristal."],
    [ALT, "Um disco de vinil de uma banda alternativa."],
    [LIG, "Um livro clássico com capa linda."],
    [COQ, "Uma caixa de cartas perfumadas."],
  ]),
];

export const ESTETICA: TesteDef = {
  id: "estetica",
  titulo: "Qual sua estética",
  pergunta: "Qual é a sua estética?",
  descricao: "Dark Academia, Light Academia, Coquette, Cottagecore, Grunge, Y2K, Clean Girl, Fairycore, Old Money ou Alt: descubra qual combina com o seu jeito.",
  emoji: "🪞",
  cor: "#c98aa8",
  formato: "categorias",
  grupo: "estetica",
  usaGenero: true,
  categorias: ESTETICA_CATEGORIAS,
  aviso: "As estéticas são estilos da internet, sem dono; os textos foram escritos para o site.",
  montar: (rand) => montarCategorias(ESTETICA_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularCategorias(escolhas, ESTETICA_CATEGORIAS.map((c) => c.key));
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
