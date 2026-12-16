/**
 * Teste "Quem você seria em Bridgerton?" (universo da série e de Rainha Charlotte). Formato "categorias".
 * São 55 personagens, cada um com um perfil em seis traços (ver perfil.ts). As 18 perguntas são sobre o jeito de quem
 * responde, sem nada da história, e o resultado é o personagem de perfil mais parecido. Não precisa ter visto a série
 * nem lido os livros. Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import type { Categoria, Pergunta, TesteDef } from "./comum";
import { calcularPerfil, montarPerfil, pergunta, type Perfil } from "./perfil";

/** Medalhões em public/images/testes/bridgerton/<key>.webp. Ao salvar um novo, acrescente aqui. */
const IMAGENS = new Set<string>([
  "daphne", "simon", "anthony", "kate", "benedict", "colin", "eloise", "francesca", "gregory", "hyacinth", "violet",
  "penelope", "portia", "prudence", "philippa", "archibald", "jack-featherington", "finch", "dankworth", "marina",
  "edwina", "queen-charlotte", "king-george", "brimsley", "danbury", "will-mondrich", "alice-mondrich",
  "nicholas-mondrich", "cressida", "theo", "prince-friedrich", "lord-berbrooke", "siena", "lady-tilley", "lord-debling",
  "michaela-stirling", "john-stirling", "marcus-anderson", "sophie", "araminta",
  "rosamund", "posy", "mrs-crabtree", "mr-crabtree", "alfie", "footman-john", "hazel", "irma", "celia",
  "varley", "mrs-wilson", "humboldt", "jeffries", "mrs-colson", "rose",
]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/bridgerton/${key}.webp` : undefined);

/** Recortes dos personagens (sem fundo) em public/images/testes/bridgerton/personagens/<key>.webp. */
const COM_RECORTE = new Set<string>([
  "alfie", "alice-mondrich", "anthony", "araminta", "archibald", "benedict", "brimsley", "celia", "colin", "cressida",
  "danbury", "dankworth", "daphne", "edwina", "eloise", "finch", "footman-john", "francesca", "gregory", "hazel",
  "humboldt", "hyacinth", "irma", "jack-featherington", "jeffries", "john-stirling", "kate", "king-george",
  "lady-tilley", "lord-berbrooke", "lord-debling", "marcus-anderson", "marina", "michaela-stirling", "mr-crabtree",
  "mrs-colson", "mrs-crabtree", "mrs-wilson", "nicholas-mondrich", "penelope", "philippa", "portia", "posy",
  "prince-friedrich", "prudence", "queen-charlotte", "rosamund", "rose", "siena", "simon", "sophie", "theo", "varley",
  "violet", "will-mondrich",
]);
const personagem = (key: string) => (COM_RECORTE.has(key) ? `/images/testes/bridgerton/personagens/${key}.webp` : undefined);

type Personagem = Categoria & { perfil: Perfil };

/** O último argumento é o perfil: [ousadia, social, coração, ordem, bondade, liderança], de -2 a 2 (ver perfil.ts). */

const p = (key: string, name: string, sub: string, color: string, description: string, perfil: Perfil): Personagem => ({
  key,
  imagem: imagem(key),
  personagem: personagem(key),
  name,
  sub,
  emoji: "",
  color,
  description,
  perfil,
});

const PERSONAGENS: Personagem[] = [
  // Os Bridgerton
  p("daphne", "Daphne Bridgerton", "A joia da temporada", "#8fb3e0",
    "Você é doce, elegante e sabe exatamente o que quer do coração. Parece delicad{a}, mas tem uma vontade de ferro e não aceita menos do que um amor de verdade.",
    [1, 1, 2, 1, 1, 1]),
  p("simon", "Simon Basset", "O duque que jurou nunca se casar", "#3d4a6b",
    "Você é intens{a}, reservad{a} e chei{a} de camadas. Parece frio por fora, mas quando confia em alguém se entrega por inteiro e luta contra as próprias feridas para ser melhor.",
    [1, -1, 0, 1, 0, 1]),
  p("anthony", "Anthony Bridgerton", "O mais velho que carrega o peso da família", "#2f4f7a",
    "Você sente que precisa cuidar de todo mundo e leva as responsabilidades muito a sério. [Controladora|Controlador|Controladore] às vezes, mas por puro medo de perder alguém. Quando baixa a guarda, ama com tudo.",
    [1, 0, -1, 2, 1, 2]),
  p("kate", "Kate Sharma", "A irmã que nunca perde uma disputa", "#6b3f7a",
    "Você é independente, competitiv{a} e não leva desaforo para casa. Cuida de todo mundo antes de si e, quando alguém te desafia, responde à altura e ainda ganha o jogo.",
    [2, 0, -1, 1, 2, 2]),
  p("benedict", "Benedict Bridgerton", "O artista que não cabe nas regras", "#8a7a4a",
    "Você é criativ{a}, livre e curios{a} por tudo que foge do comum. Prefere um ateliê a um baile, se apaixona por ideias e procura sempre o que faz você se sentir viv{a}.",
    [2, 1, 1, -2, 0, 0]),
  p("colin", "Colin Bridgerton", "O viajante de coração gentil", "#4f8a6b",
    "Você é gentil, sociável e sonha com o mundo inteiro. Faz amizade com qualquer um, demora a perceber o que sente, mas quando percebe, não deixa escapar.",
    [1, 2, 1, -1, 1, -1]),
  p("eloise", "Eloise Bridgerton", "A mente inquieta que questiona tudo", "#a35f4f",
    "Você é inteligente, sincer{a} e não aceita que decidam a sua vida. Lê tudo, discute ideias com qualquer um e prefere uma boa conversa a mil bailes.",
    [2, 1, -2, -1, 1, 1]),
  p("francesca", "Francesca Bridgerton", "A calma que fala pela música", "#9ab0c9",
    "Você é tranquil{a}, discret{a} e sente tudo profundamente. Não gosta de barulho nem de holofote, prefere poucas pessoas e muito silêncio, e encontra o amor nas coisas simples.",
    [-1, -2, 1, 1, 1, -1]),
  p("gregory", "Gregory Bridgerton", "O caçula que não para quieto", "#c9a64f",
    "Você é energia pura, [brincalhona|brincalhão|brincalhone] de coração e sempre arranja uma aventura. Provoca os irmãos, faz bagunça e deixa qualquer casa mais viva.",
    [2, 1, 0, -2, 0, -1]),
  p("hyacinth", "Hyacinth Bridgerton", "A caçula com resposta para tudo", "#e0a0b8",
    "Você é espert{a}, diret{a} e não tem medo de falar o que pensa. Sabe tudo o que acontece na casa e conquista qualquer um com uma resposta afiada.",
    [1, 2, -1, -1, 0, 1]),
  p("violet", "Violet Bridgerton", "A mãe que segura a família inteira", "#8b7bb5",
    "Você é carinho, sabedoria e paciência infinita. Conhece cada pessoa da sua vida de cor, dá o conselho certo na hora certa e lembra a todo mundo que o amor vale a pena.",
    [0, 1, 2, 1, 2, 1]),

  // Os Featherington
  p("penelope", "Penelope Featherington", "A observadora que escreve como ninguém", "#6aa86a",
    "Você fica num canto, percebe tudo e escreve como ninguém. Parece tímid{a}, mas guarda uma força enorme e, quando aparece de verdade, surpreende todo mundo.",
    [0, -2, 1, 1, 1, 0]),
  p("portia", "Portia Featherington", "A estrategista da família", "#d97a2f",
    "Você é prátic{a}, astut{a} e faz qualquer coisa pela sua família. Exagera no estilo e nos planos, mas por trás de tanto drama existe alguém que nunca desiste.",
    [1, 1, -1, 2, -1, 2]),
  p("prudence", "Prudence Featherington", "A primogênita que quer ser notada", "#e5a83a",
    "Você gosta de ser vist{a}, tem opinião sobre tudo e não aceita ficar em segundo plano. Às vezes é dramátic{a}, mas sabe exatamente o que quer.",
    [1, 2, 0, 0, -1, 1]),
  p("philippa", "Philippa Featherington", "A irmã sem filtro", "#f0c04f",
    "Você é engraçad{a} sem querer, sincer{a} demais e muito leal a quem ama. Fala o que pensa, ri das próprias gafes e acha graça nas coisas mais simples.",
    [0, 2, 1, -2, 1, -1]),
  p("archibald", "Archibald Featherington", "O lorde que aposta alto demais", "#8a5a3a",
    "Você adora um risco e confia que a sorte vai virar. Tem charme de sobra e boas intenções, mas precisa aprender que nem todo jogo vale a aposta.",
    [2, 1, 0, -2, -1, 0]),
  p("jack-featherington", "Jack Featherington", "O primo charmoso cheio de histórias", "#b5763a",
    "Você é carismátic{a}, tem lábia e sabe vender qualquer ideia. Chega com um sorriso e uma promessa, e todo mundo quer acreditar em você.",
    [2, 2, -1, -1, -2, 1]),
  p("finch", "Albion Finch", "O pretendente simples e de bom coração", "#c9b36a",
    "Você é simples no melhor sentido: gentil, honest{a} e sem joguinhos. Não liga para pose, gosta das coisas como são e trata todo mundo com carinho.",
    [-1, 1, 1, 0, 2, -2]),
  p("dankworth", "Harry Dankworth", "O cavalheiro de poucas palavras", "#a88a5a",
    "Você é calm{a}, paciente e não precisa de palavras para mostrar que se importa. Prefere ouvir a falar e é a pessoa mais tranquila de qualquer sala.",
    [-2, -1, 0, 0, 1, -2]),
  p("marina", "Marina Thompson", "A prima que chega e vira o jogo", "#5f8fa8",
    "Você é [decidida|decidido|decidide], [corajosa|corajoso|corajose] e faz o que precisa para proteger o próprio futuro. Sabe que a vida nem sempre é justa e encontra força onde ninguém imagina.",
    [2, 0, 1, 0, -1, 0]),

  p("edwina", "Edwina Sharma", "A irmã caçula que descobre a própria voz", "#e5b8d0",
    "Você é doce, romântic{a} e acredita em contos de fadas, mas aprende rápido a se defender. Quando descobre o que merece, não aceita menos e sai mais forte do que entrou.",
    [0, 1, 2, 0, 1, -1]),

  // A corte
  p("queen-charlotte", "Rainha Charlotte", "A soberana que dita as regras da temporada", "#6a3fa0",
    "Você é presença, autoridade e muito estilo. Gosta das coisas do seu jeito, se entedia fácil e não deixa ninguém esquecer quem manda. Por trás da coroa, ama com intensidade.",
    [1, 1, 1, 2, -1, 2]),
  p("king-george", "Rei George", "O rei que olhava para as estrelas", "#3a5a9a",
    "Você é sensível, curios{a} e apaixonad{a} pelo céu e pela terra. Pensa diferente, sente tudo com intensidade e ama de um jeito que atravessa a vida inteira.",
    [0, -1, 2, 0, 1, 0]),
  p("brimsley", "Brimsley", "O braço direito da rainha", "#5a5a7a",
    "Você é eficiente, discret{a} e muito leal. Antecipa o que os outros precisam antes de pedirem, segura a pose em qualquer situação e guarda um coração mais romântico do que parece.",
    [-1, -1, 1, 2, 1, -1]),
  p("danbury", "Lady Danbury", "A dama mais respeitada da alta sociedade", "#8a2f4f",
    "Você dá os melhores conselhos sem pedir licença e protege, do seu jeito exigente, quem escolheu apoiar. Sábi{a} e [afiada|afiado|afiade], ninguém ousa te subestimar.",
    [1, 1, -2, 1, 1, 2]),

  // Os Mondrich
  p("will-mondrich", "Will Mondrich", "O lutador que construiu o próprio caminho", "#6b4f3a",
    "Você é forte, leal e trabalhou muito por cada conquista. Protege a família acima de tudo e não esquece de onde veio, mesmo quando o mundo muda à sua volta.",
    [1, 0, 0, 1, 2, 1]),
  p("alice-mondrich", "Alice Mondrich", "A esposa que aprendeu a brilhar", "#b5577a",
    "Você é caloros{a}, espirituos{a} e se adapta a qualquer mundo sem perder a essência. Ri alto, cuida dos seus e entra em qualquer salão de cabeça erguida.",
    [1, 2, 1, 0, 1, 0]),
  p("nicholas-mondrich", "Nicholas Mondrich", "O jovem herdeiro de um novo mundo", "#4f6b8a",
    "Você é curios{a}, educad{a} e aprende rápido. Está crescendo entre dois mundos e leva o melhor de cada um, com o jeito leve de quem ainda vê tudo pela primeira vez.",
    [0, 0, 0, 1, 1, -1]),

  // A temporada social
  p("cressida", "Cressida Cowper", "A rival que nunca sai de cena", "#c9c0e0",
    "Você é ambicios{a}, impecável e sabe que a aparência abre portas. Às vezes parece fria, mas está só tentando sobreviver num mundo que não perdoa um erro.",
    [1, 1, -2, 2, -2, 1]),
  p("theo", "Theo Sharpe", "O idealista que acredita em mudança", "#5a6a4f",
    "Você é idealista, inteligente e quer um mundo mais justo. Não liga para títulos, acredita no poder das palavras e não tem medo de discordar de quem manda.",
    [2, 0, -1, -1, 2, 1]),
  p("prince-friedrich", "Príncipe Friedrich", "O pretendente real de boas maneiras", "#4a6a9a",
    "Você é educad{a}, gentil e de boas intenções. Tem um charme sem exageros, sabe se comportar em qualquer lugar e trata as pessoas com respeito.",
    [-1, 1, 1, 1, 1, 0]),
  p("lord-berbrooke", "Lorde Berbrooke", "O pretendente que não sabe ouvir um não", "#8a7a5a",
    "Você é insistente e muito segur{a} de si, às vezes até demais. Tem energia de sobra e precisa aprender que ouvir os outros também é uma virtude.",
    [1, 1, -1, -1, -2, 2]),
  p("siena", "Siena Rosso", "A cantora que não se curva a ninguém", "#a02f3f",
    "Você é talentos{a}, independente e sabe o próprio valor. Não aceita migalhas, escolhe a si mesm{a} quando precisa e brilha num palco só seu.",
    [1, 0, 1, -1, 0, 1]),
  p("lady-tilley", "Lady Tilley Arnold", "A anfitriã que vive do próprio jeito", "#b58a5a",
    "Você é livre, segur{a} e faz as próprias regras. Gosta de boas conversas, de gente interessante e não deve explicação a ninguém sobre a sua vida.",
    [2, 1, 0, -1, 0, 1]),
  p("lord-debling", "Lorde Debling", "O naturalista de olhos no horizonte", "#5a8a5a",
    "Você é honest{a}, tranquil{a} e apaixonad{a} pela natureza. Sabe o que quer da vida, fala com franqueza e prefere uma expedição a um salão cheio.",
    [-1, -1, -2, 1, 1, 0]),
  p("michaela-stirling", "Michaela Stirling", "A prima que chega como um furacão", "#c94f3a",
    "Você é ousad{a}, engraçad{a} e não tem medo de nada. Chega fazendo barulho, diz o que pensa e deixa a vida de todo mundo um pouco mais divertida.",
    [2, 2, 1, -2, 0, 1]),
  p("john-stirling", "John Stirling", "O conde gentil que ama em silêncio", "#4f6a5a",
    "Você é tranquil{a}, carinhos{a} e entende os outros sem precisar de muitas palavras. Gosta das coisas calmas, respeita o espaço de quem ama e torna tudo mais leve.",
    [-1, -1, 1, 0, 2, -1]),
  p("marcus-anderson", "Marcus Anderson", "O charmoso que chega para mexer com tudo", "#7a4f8a",
    "Você é charmos{a}, confiante e tem um sorriso que desarma qualquer um. Viveu muita coisa, sabe aproveitar a vida e tem mais profundidade do que deixa transparecer.",
    [1, 2, 1, 0, 0, 0]),

  // A história de Sophie
  p("sophie", "Sophie Baek", "A moça misteriosa do baile de máscaras", "#c0d0e8",
    "Você é gentil, forte e sonha com uma vida que ainda não chegou. Trabalha duro, não reclama e guarda um brilho que ninguém consegue apagar.",
    [1, -1, 1, 1, 2, 0]),
  p("araminta", "Araminta Gun", "A madrasta que controla tudo", "#4a3a5a",
    "Você é exigente, ambicios{a} e não aceita nada abaixo do impecável. Planeja cada passo da família e não perdoa quem atrapalha os seus planos.",
    [0, 0, -2, 2, -2, 2]),
  p("rosamund", "Rosamund Li", "A filha que quer o melhor partido", "#d97aa0",
    "Você é vaidos{a}, competitiv{a} e não esconde que quer brilhar. Sabe o que deseja e vai atrás, mesmo que precise passar por cima de alguém no caminho.",
    [1, 1, -1, 1, -2, 0]),
  p("posy", "Posy Li", "A irmã de coração mole", "#f0b8c9",
    "Você é doce, sincer{a} e tem um coração enorme. Às vezes se sente deixad{a} de lado, mas trata todo mundo com carinho e nunca perde a bondade.",
    [-1, 0, 1, -1, 2, -1]),
  p("mrs-crabtree", "Sra. Crabtree", "O acolhimento de uma casa de campo", "#a8865a",
    "Você é [acolhedora|acolhedor|acolhedore] sem precisar dizer nada: cuida da casa, da comida e de quem chega cansado. Prátic{a} e carinhos{a}, faz qualquer lugar parecer um lar.",
    [-1, 0, 1, 1, 2, 0]),
  p("mr-crabtree", "Sr. Crabtree", "O guardião silencioso da casa de campo", "#7a6a4a",
    "Você é prátic{a}, confiável e resolve tudo com as próprias mãos. Fala pouco, trabalha muito e está sempre lá quando alguém precisa de ajuda.",
    [0, -2, -1, 1, 1, -1]),

  // Os bastidores
  p("alfie", "Alfie", "O criado que faz a mágica acontecer", "#c98a4a",
    "Você é engenhos{a}, generos{a} e sempre dá um jeito. Quando alguém que você ama precisa de uma chance, você arranja o que for preciso, sem pedir nada em troca.",
    [2, 1, 0, -1, 2, -1]),
  p("footman-john", "John", "O lacaio que guarda segredos", "#5a6a7a",
    "Você é leal, discret{a} e muito mais [corajosa|corajoso|corajose] do que parece. Cumpre o seu papel com cuidado, mas quando alguém precisa de ajuda, entra no plano sem pensar duas vezes.",
    [1, -1, 0, 1, 1, -2]),
  p("hazel", "Hazel", "A moça do interior na cidade grande", "#8a9a5a",
    "Você é simples, sincer{a} e [trabalhadora|trabalhador|trabalhadore]. Chega a lugares novos de olhos arregalados, aprende rápido e não perde o jeito verdadeiro de quem veio do campo.",
    [0, 1, 0, 0, 1, -1]),
  p("irma", "Irma Gibbons", "O coração da cozinha dos Penwood", "#6a5a4a",
    "Você é puro cuidado em forma de comida: firme por fora, carinhos{a} por dentro. Protege quem ama como se fosse da família e está sempre lá quando o mundo parece injusto.",
    [-1, 0, 1, 2, 2, 1]),
  p("celia", "Celia", "A criada que mantém a casa Bridgerton em pé", "#e0a87a",
    "Você é dedicad{a}, simpátic{a} e sabe de tudo o que acontece numa casa cheia. Trabalha com bom humor, ajuda quem precisa e torna qualquer rotina mais leve.",
    [0, 2, 0, 1, 1, -1]),
  p("varley", "Sra. Varley", "A governanta que já viu de tudo", "#6a6a6a",
    "Você é prátic{a}, impassível e já viu de tudo nesta vida. Responde a qualquer crise com uma cara séria e uma solução pronta, sem perder a pose.",
    [-1, -1, -2, 2, 0, 0]),
  p("mrs-wilson", "Sra. Wilson", "O coração organizado de uma casa cheia", "#9a8a7a",
    "Você é organizad{a}, maternal e mantém tudo funcionando sem ninguém perceber. Conhece os gostos de cada um e faz uma casa cheia parecer tranquila.",
    [-1, 0, 0, 2, 1, 1]),
  p("humboldt", "Humboldt", "O mordomo que mantém a ordem", "#4a4a5a",
    "Você é compost{a}, discret{a} e impecável. Mantém a calma em qualquer situação, segue as regras com orgulho e é o ponto de equilíbrio de qualquer casa.",
    [-2, -1, -1, 2, 0, 0]),
  p("jeffries", "Jeffries", "O mordomo leal de uma casa ducal", "#5a4a3a",
    "Você é leal, paciente e guarda os segredos da casa como ninguém. Viu muita coisa acontecer e continua firme, cuidando de tudo com dedicação.",
    [-1, -2, 0, 2, 1, 0]),
  p("mrs-colson", "Sra. Colson", "A governanta de olhar firme e coração mole", "#8a7a6a",
    "Você é firme, cuidados{a} e conhece cada canto da casa. Exige tudo bem-feito, mas cuida de quem mora ali como se fosse da família.",
    [0, 0, 0, 2, 1, 2]),
  p("rose", "Rose", "A ajudante de mãos rápidas", "#c97a7a",
    "Você é ágil, cuidados{a} e sempre sabe como deixar alguém pronto a tempo. Trabalha com carinho e acredita que todo mundo merece se sentir bonito.",
    [0, 1, 0, 1, 1, -2]),
];

/** 18 perguntas sobre o jeito de quem responde, 3 por traço, sem nada da história. */
export const BRIDGERTON_PERGUNTAS: Pergunta[] = [
  pergunta("o1", "ousadia", "Um cavalheiro que você mal conhece te tira para dançar a valsa mais difícil da noite. Você…", [
    [-2, "Agradeço e recuso com educação."],
    [-1, "Aceito, mas peço para ficarmos no canto do salão."],
    [1, "Aceito e tento acompanhar o ritmo."],
    [2, "Aceito e peço para a orquestra tocar mais rápido."],
  ]),
  pergunta("o2", "ousadia", "Chega um convite misterioso para um baile de máscaras, sem remetente. Você…", [
    [-2, "Guardo na gaveta e não vou."],
    [-1, "Vou se alguém de confiança for comigo."],
    [1, "Vou, curios{a} para saber quem mandou."],
    [2, "Vou sozinh{a} e com a máscara mais chamativa."],
  ]),
  pergunta("o3", "ousadia", "Começa uma corrida de cavalos improvisada no parque. Você…", [
    [-2, "Assisto bem de longe, sentad{a} na sombra."],
    [-1, "Torço da cerca, sem tirar os olhos."],
    [1, "Aposto um lenço em quem vai ganhar."],
    [2, "Peço um cavalo emprestado e entro na corrida."],
  ]),
  pergunta("s1", "social", "Qual é a sua noite perfeita durante a temporada?", [
    [-2, "Um livro, uma lareira e ninguém batendo na porta."],
    [-1, "Um jantar pequeno com duas ou três pessoas."],
    [1, "Um sarau com amigos e música."],
    [2, "O baile mais cheio de Londres."],
  ]),
  pergunta("s2", "social", "Você chega a um salão onde não conhece quase ninguém. Você…", [
    [-2, "Procuro um canto tranquilo perto da janela."],
    [-1, "Espero alguém vir falar comigo."],
    [1, "Me apresento para quem estiver por perto."],
    [2, "Antes do primeiro brinde já conheço metade do salão."],
  ]),
  pergunta("s3", "social", "Depois de uma semana cheia de compromissos, você quer…", [
    [-2, "Um dia inteiro sem ver ninguém."],
    [-1, "Um passeio calmo com uma pessoa querida."],
    [1, "Um chá com as amigas para contar tudo."],
    [2, "Mais um evento, de preferência hoje à noite."],
  ]),
  pergunta("c1", "coracao", "Dois pretendentes: um encaixa em tudo que faz sentido, o outro faz o seu coração disparar. Você…", [
    [-2, "Escolho o que faz sentido, sem pensar duas vezes."],
    [-1, "Penso bastante, mas pendo para o que faz sentido."],
    [1, "Penso bastante, mas pendo para o coração."],
    [2, "Escolho o coração, e o resto a gente resolve."],
  ]),
  pergunta("c2", "coracao", "Alguém te escreve uma carta de amor cheia de exageros. Você…", [
    [-2, "Corrijo mentalmente os erros de gramática."],
    [-1, "Acho gentil, mas não me impressiono."],
    [1, "Fico com o rosto quente e releio escondid{a}."],
    [2, "Guardo para sempre e choro a cada leitura."],
  ]),
  pergunta("c3", "coracao", "Na hora de dar um conselho, você costuma…", [
    [-2, "Apontar o caminho mais prático, mesmo que doa."],
    [-1, "Pensar nos prós e contras com a pessoa."],
    [1, "Perguntar primeiro como ela está se sentindo."],
    [2, "Abraçar, chorar junto e só depois falar."],
  ]),
  pergunta("r1", "ordem", "Faltam três dias para o maior baile do ano. Você…", [
    [-2, "Nem lembro qual vestido ou casaco vou usar."],
    [-1, "Decido tudo na véspera."],
    [1, "Já separei a roupa e os acessórios."],
    [2, "Tenho a roupa, o cartão de dança e o horário da carruagem anotados."],
  ]),
  pergunta("r2", "ordem", "Como fica a sua escrivaninha?", [
    [-2, "Cartas, livros e fitas por todo lado."],
    [-1, "Uma bagunça organizada."],
    [1, "Tudo em ordem, com algumas exceções."],
    [2, "Cada pena, papel e envelope no seu lugar."],
  ]),
  pergunta("r3", "ordem", "Uma viagem para o campo é marcada de última hora. Você…", [
    [-2, "Adoro, saio sem nem fazer a mala."],
    [-1, "Jogo umas coisas na mala e vou."],
    [1, "Peço uma hora para me organizar."],
    [2, "Só vou depois de planejar onde parar e o que levar."],
  ]),
  pergunta("b1", "bondade", "Uma moça tímida está sozinha no baile. Você…", [
    [-2, "Não é problema meu."],
    [-1, "Sorrio para ela de longe."],
    [1, "Vou até ela e puxo assunto."],
    [2, "Apresento a moça para todo mundo que eu conheço."],
  ]),
  pergunta("b2", "bondade", "Você descobre um boato que pode arruinar a reputação de alguém. Você…", [
    [-2, "Uso a informação se um dia for útil."],
    [-1, "Guardo para mim e não faço nada."],
    [1, "Aviso a pessoa discretamente."],
    [2, "Desminto em voz alta para todo o salão."],
  ]),
  pergunta("b3", "bondade", "Sobrou o último doce da bandeja. Você…", [
    [-2, "Pego antes que alguém veja."],
    [-1, "Pego, mas ofereço um pedaço."],
    [1, "Ofereço para quem está do lado."],
    [2, "Guardo para alguém que ainda não comeu."],
  ]),
  pergunta("l1", "lideranca", "A família precisa decidir onde passar o verão. Você…", [
    [-2, "Vou para onde decidirem."],
    [-1, "Dou uma sugestão, se perguntarem."],
    [1, "Defendo a minha ideia com bons argumentos."],
    [2, "Já reservei a casa e aviso todo mundo."],
  ]),
  pergunta("l2", "lideranca", "Quem organiza o piquenique de domingo?", [
    [-2, "Eu só apareço."],
    [-1, "Eu ajudo levando alguma coisa."],
    [1, "Eu combino o lugar e o horário."],
    [2, "Eu: cardápio, lugar, convidados e até o tempo, se pudesse."],
  ]),
  pergunta("l3", "lideranca", "Numa conversa em grupo, você costuma…", [
    [-2, "Ouvir mais do que falar."],
    [-1, "Falar quando alguém me chama."],
    [1, "Puxar os assuntos de vez em quando."],
    [2, "Conduzir a conversa do começo ao fim."],
  ]),
];

const PERFIS = Object.fromEntries(PERSONAGENS.map((c) => [c.key, c.perfil])) as Record<string, Perfil>;

export const BRIDGERTON_CATEGORIAS: Categoria[] = PERSONAGENS.map((c) => {
  const cat: Partial<Personagem> = { ...c };
  delete cat.perfil;
  return cat as Categoria;
});

export const BRIDGERTON: TesteDef = {
  id: "bridgerton",
  titulo: "Bridgerton",
  pergunta: "Quem você seria em Bridgerton?",
  descricao: "Cinquenta e cinco personagens, dos irmãos Bridgerton e das Featherington à Rainha Charlotte e aos bastidores das grandes casas: descubra quem da temporada social tem o seu jeito.",
  emoji: "",
  cor: "#5b7fc7",
  formato: "categorias",
  grupo: "universo",
  usaGenero: true,
  categorias: BRIDGERTON_CATEGORIAS,
  aviso: "Não tem relação com a Netflix, a Shondaland nem com a autora dos livros. Os personagens pertencem aos seus donos.",
  montar: (rand) => montarPerfil(BRIDGERTON_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularPerfil(escolhas, PERFIS);
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
