/**
 * Teste "Qual personagem da Sanrio você seria?". Formato "categorias".
 * Perguntas originais sobre o jeito de ser (não precisa conhecer os personagens): 24 perguntas × 4 opções.
 * São 12 personagens, e as combinações de cada pergunta foram montadas para que cada um apareça exatamente 8 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const KIT = "kitty", MEL = "melody", KUR = "kuromi", CIN = "cinnamoroll", POM = "pompompurin", KER = "keroppi", POC = "pochacco", BAD = "badtz";
const GUD = "gudetama", CHO = "chococat", LAL = "lala", KIK = "kiki";
const TODOS = [KIT, MEL, KUR, CIN, POM, KER, POC, BAD, GUD, CHO, LAL, KIK];

/** Medalhões em public/images/testes/sanrio/<key>.webp. Ao salvar um novo, acrescente aqui. */
const IMAGENS = new Set<string>(TODOS);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/sanrio/${key}.webp` : undefined);
/** Recortes dos personagens (sem fundo) em public/images/testes/sanrio/personagens/<key>.webp. */
const PERSONAGENS = new Set<string>(TODOS);
const personagem = (key: string) => (PERSONAGENS.has(key) ? `/images/testes/sanrio/personagens/${key}.webp` : undefined);

const q = (id: string, text: string, ops: [string, string][]): Pergunta => ({
  id,
  text,
  options: ops.map(([k, label]) => ({ label, pesos: { [k]: 1 } })),
});

export const SANRIO_CATEGORIAS: Categoria[] = [
  {
    key: KIT,
    imagem: imagem(KIT),
    personagem: personagem(KIT),
    name: "Hello Kitty",
    sub: "A amiga gentil de todo mundo",
    emoji: "🎀",
    color: "#e8384f",
    description: "Você é gentileza, carinho e amizade para todo mundo. Adora fazer coisas para os outros, como um bolo ou um presente feito à mão, e tem o dom de deixar qualquer pessoa à vontade.",
  },
  {
    key: MEL,
    imagem: imagem(MEL),
    personagem: personagem(MEL),
    name: "My Melody",
    sub: "Doce, sincera e um pouquinho distraída",
    emoji: "🌸",
    color: "#f28cb8",
    description: "Você é doçura e sinceridade: fala o que sente, confia nas pessoas e leva a vida com leveza. Às vezes é distraíd{a}, mas o seu coração bom conquista todo mundo.",
  },
  {
    key: KUR,
    imagem: imagem(KUR),
    personagem: personagem(KUR),
    name: "Kuromi",
    sub: "Rebelde por fora, fofa por dentro",
    emoji: "💀",
    color: "#5b3f8f",
    description: "Você tem pose de rebelde, gosta de preto e não leva desaforo, mas por dentro é fof{a}, romântic{a} e escreve tudo num diário. Leal com os seus, só não deixa todo mundo ver esse lado.",
  },
  {
    key: CIN,
    imagem: imagem(CIN),
    personagem: personagem(CIN),
    name: "Cinnamoroll",
    sub: "Tímido, fofo e voando nas nuvens",
    emoji: "☁️",
    color: "#7fc4f0",
    description: "Você é tímid{a} no começo, mas quando se solta é a pessoa mais fofa do mundo. Adora um café com doce, uma tarde tranquila com amigos e vive com a cabeça nas nuvens (no bom sentido).",
  },
  {
    key: POM,
    imagem: imagem(POM),
    personagem: personagem(POM),
    name: "Pompompurin",
    sub: "Calmo, preguiçoso e sempre de bom humor",
    emoji: "🍮",
    color: "#e0b030",
    description: "Você é calma e bom humor: ama cochilar, comer bem e ficar de boa. Não se estressa por pouca coisa, é ótim{a} companhia para qualquer programa e transforma qualquer dia num dia tranquilo.",
  },
  {
    key: KER,
    imagem: imagem(KER),
    personagem: personagem(KER),
    name: "Keroppi",
    sub: "Animado, aventureiro e cheio de amigos",
    emoji: "🐸",
    color: "#3fa84a",
    description: "Você é animação e aventura: adora nadar, sair, inventar programas e conhecer gente. Alegre e corajos{a}, é [aquela|aquele|aquele] amig{a} que sempre topa tudo e deixa qualquer passeio mais divertido.",
  },
  {
    key: POC,
    imagem: imagem(POC),
    personagem: personagem(POC),
    name: "Pochacco",
    sub: "Esportista, curioso e sem parar quieto",
    emoji: "🏀",
    color: "#4a7fd0",
    description: "Você é energia, curiosidade e espírito esportivo. Não para quiet{a}, quer experimentar tudo, adora um jogo e encara cada dia como uma chance de descobrir alguma coisa nova.",
  },
  {
    key: BAD,
    imagem: imagem(BAD),
    personagem: personagem(BAD),
    name: "Badtz-Maru",
    sub: "O travesso que quer mandar em tudo",
    emoji: "🐧",
    color: "#2a2a3a",
    description: "Você é travess{a}, sarcástic{a} e tem um jeito meio marrento que todo mundo adora. Sonha grande, quer ser o chefe de tudo e, por trás da cara fechada, é um amor de pessoa.",
  },
  {
    key: GUD,
    imagem: imagem(GUD),
    personagem: personagem(GUD),
    name: "Gudetama",
    sub: "Preguiçoso, sincero e sem pressa de nada",
    emoji: "",
    color: "#f2a93b",
    description: "Você é a preguiça em pessoa, e não tem vergonha disso. Fala o que pensa sem rodeios, não liga para a pressa do mundo e acha que quase tudo pode esperar. No fundo, é sincer{a} como ninguém e diverte todo mundo sem nem tentar.",
  },
  {
    key: CHO,
    imagem: imagem(CHO),
    personagem: personagem(CHO),
    name: "Chococat",
    sub: "Esperto, observador e sempre bem informado",
    emoji: "",
    color: "#6b4f3a",
    description: "Você é inteligência e curiosidade: fica sabendo de tudo antes de todo mundo, adora aprender e tem resposta para quase qualquer pergunta. Às vezes se perde nas próprias ideias, mas está sempre pront{a} para ajudar com o que sabe.",
  },
  {
    key: LAL,
    imagem: imagem(LAL),
    personagem: personagem(LAL),
    name: "Lala",
    sub: "Sonhadora, delicada e cheia de arte",
    emoji: "",
    color: "#e58fc4",
    description: "Você é sensibilidade e imaginação: desenha, escreve, enfeita tudo e faz pedidos para as estrelas. Sente tudo com intensidade, se emociona fácil e enxerga beleza onde ninguém mais vê.",
  },
  {
    key: KIK,
    imagem: imagem(KIK),
    personagem: personagem(KIK),
    name: "Kiki",
    sub: "Curioso, inventivo e de olho nas estrelas",
    emoji: "",
    color: "#6f9be0",
    description: "Você é curiosidade e invenção: quer entender como tudo funciona, tem ideias o tempo todo e sonha em ir cada vez mais longe. Espontâne{a} e um pouco impulsiv{a}, transforma qualquer dúvida numa aventura.",
  },
];

export const SANRIO_PERGUNTAS: Pergunta[] = [
  q("tarde", "Uma tarde livre. O que você faz?", [
    ["kitty", "Chamo amigos para casa e preparo um lanche para todo mundo."],
    ["gudetama", "Nada. Fico deitad{a} olhando para o teto, e está ótimo."],
    ["melody", "Ajudo alguém da família com alguma coisa e depois tomo um chá."],
    ["cinnamoroll", "Fico olhando pela janela, imaginando coisas."],
  ]),
  q("amizade", "Que tipo de amig{a} você é?", [
    ["chococat", "Quem fica sabendo de tudo primeiro e te conta."],
    ["badtz", "Ranzinza, mas apareço quando importa."],
    ["kuromi", "Implicante por fora, fiel por dentro."],
    ["pochacco", "Quem chama para fazer alguma coisa toda hora."],
  ]),
  q("roupa", "Como você se veste num dia comum?", [
    ["lala", "Com tons pastel e algum detalhe de estrela."],
    ["keroppi", "Com roupa confortável para sair andando por aí."],
    ["kuromi", "De preto, mas com um detalhe fofo escondido."],
    ["pompompurin", "Com a primeira coisa que achei. Confortável é o que importa."],
  ]),
  q("elogio", "Qual elogio você mais gosta de ouvir?", [
    ["keroppi", "Você deixa tudo mais divertido."],
    ["cinnamoroll", "Você é tão gentil que nem parece real."],
    ["pochacco", "Você tem uma energia contagiante."],
    ["kiki", "Você tem as ideias mais criativas."],
  ]),
  q("grupo", "No seu grupo de amigos, você é quem…", [
    ["kuromi", "Implica com todo mundo, mas não deixa ninguém de fora."],
    ["chococat", "Sabe responder qualquer pergunta."],
    ["cinnamoroll", "Fala pouco, mas todo mundo adora ter por perto."],
    ["keroppi", "Puxa o grupo para as aventuras."],
  ]),
  q("talento", "Qual é o seu talento?", [
    ["cinnamoroll", "Acalmar qualquer pessoa só de estar perto."],
    ["melody", "Dar bons conselhos, de um jeito doce."],
    ["lala", "Transformar qualquer coisa em arte."],
    ["kitty", "Fazer amizade com todo mundo."],
  ]),
  q("defeito", "Qual é o seu defeito?", [
    ["gudetama", "Desanimo antes mesmo de começar."],
    ["badtz", "Sou do contra e reclamo de tudo."],
    ["pompompurin", "Sou preguiços{a} demais."],
    ["pochacco", "Sou desastrad{a} e não paro quiet{a}."],
  ]),
  q("frase", "Qual destas frases é sua?", [
    ["badtz", "Não pedi a opinião de ninguém."],
    ["keroppi", "Bora ver o que tem ali?"],
    ["kiki", "Tive uma ideia!"],
    ["pompompurin", "Pode ser amanhã?"],
  ]),
  q("comida", "Qual comida tem a sua cara?", [
    ["pompompurin", "Uma sobremesa cremosa, comida bem devagar."],
    ["kitty", "Uma torta feita em casa, para dividir."],
    ["gudetama", "Ovo. Simples e sem esforço."],
    ["badtz", "Qualquer coisa que os outros acham estranha."],
  ]),
  q("sonho", "Qual é o seu sonho?", [
    ["kuromi", "Ser [a líder|o líder|e líder] da minha própria turma."],
    ["kitty", "Ter amigos no mundo inteiro."],
    ["lala", "Que o pedido que fiz para uma estrela se realize."],
    ["badtz", "Mandar em tudo, nem que seja por um dia."],
  ]),
  q("chuva", "Dia de chuva. O que você faz?", [
    ["keroppi", "Saio para pular nas poças."],
    ["melody", "Faço bolo com a minha mãe e ouço música calma."],
    ["pochacco", "Fico agitad{a} porque não posso sair."],
    ["chococat", "Leio sobre algum assunto aleatório até virar especialista."],
  ]),
  q("festa", "Numa festa, você está…", [
    ["pompompurin", "Na mesa de doces, há meia hora."],
    ["kiki", "Fazendo mil perguntas para alguém que acabei de conhecer."],
    ["keroppi", "Organizando uma brincadeira."],
    ["melody", "Ajudando a servir e conversando com os mais velhos."],
  ]),
  q("presente", "Qual presente você daria?", [
    ["pochacco", "Uma bola, ou algo para brincar junto."],
    ["kuromi", "Algo meio sombrio, mas fofo."],
    ["gudetama", "Um travesseiro. Todo mundo precisa de um."],
    ["melody", "Algo que eu fiz à mão, com um bilhete carinhoso."],
  ]),
  q("viagem", "Numa viagem, você…", [
    ["kiki", "Quer ir até o lugar mais longe possível."],
    ["pompompurin", "Quer um hotel com cama boa e café da manhã."],
    ["badtz", "Reclama da viagem inteira, mas adora."],
    ["cinnamoroll", "Fica encantad{a} com o céu e as nuvens."],
  ]),
  q("raiva", "Quando você fica com raiva, você…", [
    ["lala", "Choro um pouquinho e depois passa."],
    ["cinnamoroll", "Fico em silêncio e vou embora."],
    ["kitty", "Respiro fundo e tento conversar."],
    ["kuromi", "Escrevo o nome da pessoa no meu caderno."],
  ]),
  q("fds", "Seu fim de semana ideal é…", [
    ["kitty", "Com muitos amigos e muita gente em volta."],
    ["pochacco", "Correndo, jogando, praticando esporte."],
    ["melody", "Em família, com tudo tranquilo e gostoso."],
    ["chococat", "Numa livraria ou num museu, descobrindo coisas."],
  ]),
  q("manha", "Como é a sua manhã?", [
    ["kitty", "Acordo cedo e já mando bom-dia para todo mundo."],
    ["keroppi", "Pulo da cama pront{a} para sair."],
    ["gudetama", "Desligo o despertador cinco vezes. Levantar para quê?"],
    ["lala", "Fico um tempinho na cama lembrando do sonho que tive."],
  ]),
  q("celular", "O que mais tem no seu celular?", [
    ["melody", "Fotos da família e mensagens carinhosas."],
    ["pompompurin", "Vídeos de comida e um alarme de soneca."],
    ["chococat", "Notícias, curiosidades e mil abas abertas."],
    ["kiki", "Ideias anotadas que um dia vou colocar em prática."],
  ]),
  q("insonia", "Uma noite sem sono. O que você faz?", [
    ["kuromi", "Escrevo no diário tudo o que me irritou no dia."],
    ["cinnamoroll", "Faço um chocolate quente e fico olhando as nuvens passarem na frente da lua."],
    ["gudetama", "Fico deitad{a} no escuro, sem vontade de nada."],
    ["kiki", "Olho as estrelas e imagino como seria viajar até elas."],
  ]),
  q("escola", "Na escola, você era quem…", [
    ["badtz", "Fazia piada na hora errada e ia parar na diretoria."],
    ["pochacco", "Só pensava no recreio e na aula de educação física."],
    ["chococat", "Sabia a resposta antes de o professor terminar a pergunta."],
    ["lala", "Desenhava nas margens do caderno a aula inteira."],
  ]),
  q("problema", "Um amigo está com um problema. Você…", [
    ["kitty", "Levo um docinho e fico do lado até melhorar."],
    ["cinnamoroll", "Escuto em silêncio, com toda a paciência."],
    ["gudetama", "Deito do lado e a gente fica desanimad{a} junto."],
    ["chococat", "Pesquiso tudo sobre o assunto e trago uma solução."],
  ]),
  q("domingo", "Domingo à tarde, você está…", [
    ["pompompurin", "No sofá, com um pudim e uma manta."],
    ["badtz", "Bolando um plano para dominar a segunda-feira."],
    ["lala", "Escrevendo um poema ou pintando alguma coisa."],
    ["kiki", "Desmontando alguma coisa para entender como funciona."],
  ]),
  q("medo", "Qual é o seu maior medo?", [
    ["kuromi", "Que descubram o quanto eu sou fof{a}."],
    ["pochacco", "Ficar parad{a} sem nada para fazer."],
    ["gudetama", "Ter que me esforçar."],
    ["lala", "Ver as pessoas que eu amo tristes."],
  ]),
  q("misterio", "Aparece um mistério para resolver. Você…", [
    ["melody", "Pergunto com educação até alguém contar."],
    ["keroppi", "Chamo a turma e saímos investigando."],
    ["chococat", "Já sei a resposta, só estava esperando alguém perguntar."],
    ["kiki", "Invento uma teoria maluca e saio testando."],
  ]),
];

export const SANRIO: TesteDef = {
  id: "sanrio",
  titulo: "Sanrio",
  pergunta: "Qual personagem da Sanrio você seria?",
  descricao: "Hello Kitty, Kuromi, Cinnamoroll, Gudetama, Chococat, Kiki, Lala e mais: descubra qual personagem da Sanrio tem o seu jeito.",
  emoji: "🎀",
  cor: "#f06292",
  formato: "categorias",
  grupo: "universo",
  usaGenero: true,
  categorias: SANRIO_CATEGORIAS,
  aviso: "Não tem relação com a Sanrio. Os personagens pertencem aos seus donos.",
  montar: (rand) => montarCategorias(SANRIO_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularCategorias(escolhas, SANRIO_CATEGORIAS.map((c) => c.key));
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
