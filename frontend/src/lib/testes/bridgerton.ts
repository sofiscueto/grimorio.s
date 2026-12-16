/**
 * Teste "Quem você seria em Bridgerton?" (universo da série e de Rainha Charlotte). Formato "categorias".
 * São 55 personagens. Cada um tem 4 respostas, uma em cada tema (reação, papel no grupo, frase e objeto do medalhão).
 * As 44 perguntas são 11 por tema, com 5 opções cada, montadas para que cada personagem apareça exatamente 4 vezes
 * (uma por tema) e nunca duas vezes ao lado do mesmo personagem. Não precisa ter visto a série nem lido os livros. Palavras que mudam com o gênero vêm marcadas
 * ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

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

/** [reação, papel no grupo ("você é quem…"), frase, objeto do medalhão] */
type Respostas = [string, string, string, string];
type Personagem = Categoria & { respostas: Respostas };

const p = (key: string, name: string, sub: string, color: string, description: string, respostas: Respostas): Personagem => ({
  key,
  imagem: imagem(key),
  personagem: personagem(key),
  name,
  sub,
  emoji: "",
  color,
  description,
  respostas,
});

const PERSONAGENS: Personagem[] = [
  // Os Bridgerton
  p("daphne", "Daphne Bridgerton", "A joia da temporada", "#8fb3e0",
    "Você é doce, elegante e sabe exatamente o que quer do coração. Parece delicad{a}, mas tem uma vontade de ferro e não aceita menos do que um amor de verdade.",
    ["Sorrio, ergo o queixo e transformo a situação a meu favor.", "Encanta o salão inteiro sem fazer esforço.", "Eu mereço um amor de verdade, e não vou aceitar menos.", "Um par de luvas brancas e um broche de diamante."]),
  p("simon", "Simon Basset", "O duque que jurou nunca se casar", "#3d4a6b",
    "Você é intens{a}, reservad{a} e chei{a} de camadas. Parece frio por fora, mas quando confia em alguém se entrega por inteiro e luta contra as próprias feridas para ser melhor.",
    ["Fico sério, observo de longe e saio antes que me vejam.", "Chega sem avisar e faz todo mundo cochichar.", "Eu não faço promessas que não posso cumprir.", "Uma colher de prata e um par de luvas de boxe."]),
  p("anthony", "Anthony Bridgerton", "O mais velho que carrega o peso da família", "#2f4f7a",
    "Você sente que precisa cuidar de todo mundo e leva as responsabilidades muito a sério. [Controladora|Controlador|Controladore] às vezes, mas por puro medo de perder alguém. Quando baixa a guarda, ama com tudo.",
    ["Assumo o comando e resolvo antes que vire problema.", "Toma as decisões difíceis pela família.", "Alguém precisa ser responsável, e esse alguém sou eu.", "Um anel de sinete e uma abelha de ouro."]),
  p("kate", "Kate Sharma", "A irmã que nunca perde uma disputa", "#6b3f7a",
    "Você é independente, competitiv{a} e não leva desaforo para casa. Cuida de todo mundo antes de si e, quando alguém te desafia, responde à altura e ainda ganha o jogo.",
    ["Encaro de frente e respondo à altura.", "Ganha todas as partidas de croquet e não pede desculpa.", "Eu não preciso que ninguém me salve.", "Uma bola de croquet preta e um galho de jasmim."]),
  p("benedict", "Benedict Bridgerton", "O artista que não cabe nas regras", "#8a7a4a",
    "Você é criativ{a}, livre e curios{a} por tudo que foge do comum. Prefere um ateliê a um baile, se apaixona por ideias e procura sempre o que faz você se sentir viv{a}.",
    ["Escapo para o jardim e procuro algo mais interessante.", "Sabe onde está a festa mais divertida da cidade.", "A vida é curta demais para ser só o que esperam de mim.", "Um bloco de desenho e um pedaço de carvão."]),
  p("colin", "Colin Bridgerton", "O viajante de coração gentil", "#4f8a6b",
    "Você é gentil, sociável e sonha com o mundo inteiro. Faz amizade com qualquer um, demora a perceber o que sente, mas quando percebe, não deixa escapar.",
    ["Puxo conversa e, em cinco minutos, já virou um grande amigo.", "Conta as melhores histórias de viagem.", "Ainda tenho tanto do mundo para conhecer.", "Um diário de viagem e um mapa dobrado."]),
  p("eloise", "Eloise Bridgerton", "A mente inquieta que questiona tudo", "#a35f4f",
    "Você é inteligente, sincer{a} e não aceita que decidam a sua vida. Lê tudo, discute ideias com qualquer um e prefere uma boa conversa a mil bailes.",
    ["Reviro os olhos e começo a investigar quem está por trás disso.", "Discorda da regra e explica por quê.", "Por que eu deveria querer só um casamento?", "Uma pilha de livros e um panfleto escondido."]),
  p("francesca", "Francesca Bridgerton", "A calma que fala pela música", "#9ab0c9",
    "Você é tranquil{a}, discret{a} e sente tudo profundamente. Não gosta de barulho nem de holofote, prefere poucas pessoas e muito silêncio, e encontra o amor nas coisas simples.",
    ["Fico quiet{a}, respiro fundo e espero o barulho passar.", "Prefere um canto tranquilo a ser o centro das atenções.", "O silêncio também diz muita coisa.", "Uma partitura de piano e uma flor seca."]),
  p("gregory", "Gregory Bridgerton", "O caçula que não para quieto", "#c9a64f",
    "Você é energia pura, [brincalhona|brincalhão|brincalhone] de coração e sempre arranja uma aventura. Provoca os irmãos, faz bagunça e deixa qualquer casa mais viva.",
    ["Dou risada e invento uma brincadeira na hora.", "Arma a travessura e sai correndo.", "Ninguém precisa saber que fui eu.", "Um estilingue e um bolso cheio de doces."]),
  p("hyacinth", "Hyacinth Bridgerton", "A caçula com resposta para tudo", "#e0a0b8",
    "Você é espert{a}, diret{a} e não tem medo de falar o que pensa. Sabe tudo o que acontece na casa e conquista qualquer um com uma resposta afiada.",
    ["Pergunto o que todo mundo está pensando e ninguém tem coragem de dizer.", "Sabe todos os segredos da casa antes dos adultos.", "Eu só disse o que é verdade.", "Um jogo de cartas e uma fita cor-de-rosa."]),
  p("violet", "Violet Bridgerton", "A mãe que segura a família inteira", "#8b7bb5",
    "Você é carinho, sabedoria e paciência infinita. Conhece cada pessoa da sua vida de cor, dá o conselho certo na hora certa e lembra a todo mundo que o amor vale a pena.",
    ["Sirvo um chá, sorrio e, discretamente, já sei como resolver.", "Junta todo mundo na mesa e cuida de cada um.", "O amor é a única coisa que vale a pena.", "Um retrato de família e um ramo de lilases."]),

  // Os Featherington
  p("penelope", "Penelope Featherington", "A observadora que escreve como ninguém", "#6aa86a",
    "Você fica num canto, percebe tudo e escreve como ninguém. Parece tímid{a}, mas guarda uma força enorme e, quando aparece de verdade, surpreende todo mundo.",
    ["Fico no meu canto e anoto tudo mentalmente.", "Percebe tudo o que os outros deixam escapar.", "Ninguém imagina do que eu sou capaz.", "Uma pena de escrever e um vidro de tinta."]),
  p("portia", "Portia Featherington", "A estrategista da família", "#d97a2f",
    "Você é prátic{a}, astut{a} e faz qualquer coisa pela sua família. Exagera no estilo e nos planos, mas por trás de tanto drama existe alguém que nunca desiste.",
    ["Já penso em três planos para virar o jogo.", "Tem sempre um plano, e outro plano para o caso do primeiro falhar.", "Uma mãe faz o que precisa ser feito.", "Um leque laranja e um colar chamativo."]),
  p("prudence", "Prudence Featherington", "A primogênita que quer ser notada", "#e5a83a",
    "Você gosta de ser vist{a}, tem opinião sobre tudo e não aceita ficar em segundo plano. Às vezes é dramátic{a}, mas sabe exatamente o que quer.",
    ["Arrumo o cabelo e me coloco bem no meio do salão.", "Faz questão de ser a primeira a dançar.", "Eu sou a mais velha, então sou a primeira.", "Uma tiara de penas e um espelho de mão."]),
  p("philippa", "Philippa Featherington", "A irmã sem filtro", "#f0c04f",
    "Você é engraçad{a} sem querer, sincer{a} demais e muito leal a quem ama. Fala o que pensa, ri das próprias gafes e acha graça nas coisas mais simples.",
    ["Falo a primeira coisa que vem à cabeça, e todo mundo ri.", "Solta a frase mais inesperada da conversa.", "Eu disse isso em voz alta?", "Uma fita amarela e um pratinho de doces."]),
  p("archibald", "Archibald Featherington", "O lorde que aposta alto demais", "#8a5a3a",
    "Você adora um risco e confia que a sorte vai virar. Tem charme de sobra e boas intenções, mas precisa aprender que nem todo jogo vale a aposta.",
    ["Aposto que vai dar tudo certo e sigo em frente.", "Sempre acha que a próxima rodada vai ser a da sorte.", "Confie em mim, desta vez eu ganho.", "Um baralho gasto e uma ficha de jogo."]),
  p("jack-featherington", "Jack Featherington", "O primo charmoso cheio de histórias", "#b5763a",
    "Você é carismátic{a}, tem lábia e sabe vender qualquer ideia. Chega com um sorriso e uma promessa, e todo mundo quer acreditar em você.",
    ["Conto uma história tão boa que ninguém lembra do problema.", "Convence qualquer um de qualquer coisa.", "Tenho uma oportunidade imperdível para você.", "Um rubi brilhante e uma bengala elegante."]),
  p("finch", "Albion Finch", "O pretendente simples e de bom coração", "#c9b36a",
    "Você é simples no melhor sentido: gentil, honest{a} e sem joguinhos. Não liga para pose, gosta das coisas como são e trata todo mundo com carinho.",
    ["Fico do lado de quem está sem graça e puxo um assunto leve.", "Gosta de todo mundo do jeito que é.", "Não precisa ser complicado para ser bom.", "Um lenço bordado e um livro de curiosidades."]),
  p("dankworth", "Harry Dankworth", "O cavalheiro de poucas palavras", "#a88a5a",
    "Você é calm{a}, paciente e não precisa de palavras para mostrar que se importa. Prefere ouvir a falar e é a pessoa mais tranquila de qualquer sala.",
    ["Fico em silêncio e espero tudo se acalmar.", "Ouve tudo e quase não fala.", "Hum. Concordo.", "Um relógio de bolso e uma xícara de chá."]),
  p("marina", "Marina Thompson", "A prima que chega e vira o jogo", "#5f8fa8",
    "Você é [decidida|decidido|decidide], [corajosa|corajoso|corajose] e faz o que precisa para proteger o próprio futuro. Sabe que a vida nem sempre é justa e encontra força onde ninguém imagina.",
    ["Guardo meu segredo e penso no próximo passo.", "Chega de repente e todo mundo quer saber mais.", "Eu vou escolher o meu próprio destino.", "Uma carta amassada e um vestido de seda azul."]),

  p("edwina", "Edwina Sharma", "A irmã caçula que descobre a própria voz", "#e5b8d0",
    "Você é doce, romântic{a} e acredita em contos de fadas, mas aprende rápido a se defender. Quando descobre o que merece, não aceita menos e sai mais forte do que entrou.",
    ["Sorrio com doçura, mas guardo tudo e penso muito antes de reagir.", "Acredita no amor de conto de fadas.", "Eu mereço ser a primeira escolha de alguém.", "Uma tiara de flores e um bilhete de amor."]),

  // A corte
  p("queen-charlotte", "Rainha Charlotte", "A soberana que dita as regras da temporada", "#6a3fa0",
    "Você é presença, autoridade e muito estilo. Gosta das coisas do seu jeito, se entedia fácil e não deixa ninguém esquecer quem manda. Por trás da coroa, ama com intensidade.",
    ["Levanto uma sobrancelha e espero que me expliquem.", "Decide quem brilha e quem fica de fora.", "Eu sou a rainha. Isso deveria bastar.", "Uma coroa de pérolas e uma peruca enorme."]),
  p("king-george", "Rei George", "O rei que olhava para as estrelas", "#3a5a9a",
    "Você é sensível, curios{a} e apaixonad{a} pelo céu e pela terra. Pensa diferente, sente tudo com intensidade e ama de um jeito que atravessa a vida inteira.",
    ["Olho para o céu e procuro uma resposta nas estrelas.", "Conhece o nome de cada estrela e de cada planta do jardim.", "Você é a minha estrela.", "Um telescópio de latão e um vaso de plantas."]),
  p("brimsley", "Brimsley", "O braço direito da rainha", "#5a5a7a",
    "Você é eficiente, discret{a} e muito leal. Antecipa o que os outros precisam antes de pedirem, segura a pose em qualquer situação e guarda um coração mais romântico do que parece.",
    ["Mantenho a postura e resolvo tudo sem ninguém perceber.", "Antecipa o pedido antes de alguém abrir a boca.", "Como desejar, Majestade.", "Uma bandeja de prata e um lenço impecável."]),
  p("danbury", "Lady Danbury", "A dama mais respeitada da alta sociedade", "#8a2f4f",
    "Você dá os melhores conselhos sem pedir licença e protege, do seu jeito exigente, quem escolheu apoiar. Sábi{a} e [afiada|afiado|afiade], ninguém ousa te subestimar.",
    ["Bato a bengala no chão e todo mundo se cala.", "Dá o conselho que ninguém pediu, mas todo mundo precisava.", "Eu não tenho tempo para tolices.", "Uma bengala e um turbante elegante."]),

  // Os Mondrich
  p("will-mondrich", "Will Mondrich", "O lutador que construiu o próprio caminho", "#6b4f3a",
    "Você é forte, leal e trabalhou muito por cada conquista. Protege a família acima de tudo e não esquece de onde veio, mesmo quando o mundo muda à sua volta.",
    ["Fico firme, sem dar um passo para trás.", "Defende os amigos em qualquer luta.", "Ninguém me deu nada de graça.", "Um par de luvas de boxe e a chave de um clube."]),
  p("alice-mondrich", "Alice Mondrich", "A esposa que aprendeu a brilhar", "#b5577a",
    "Você é caloros{a}, espirituos{a} e se adapta a qualquer mundo sem perder a essência. Ri alto, cuida dos seus e entra em qualquer salão de cabeça erguida.",
    ["Dou risada e encaro o salão como se sempre tivesse estado nele.", "Faz qualquer pessoa se sentir em casa.", "Não vou mudar quem eu sou por causa de um título.", "Um chapéu enfeitado e uma bandeja de bolinhos."]),
  p("nicholas-mondrich", "Nicholas Mondrich", "O jovem herdeiro de um novo mundo", "#4f6b8a",
    "Você é curios{a}, educad{a} e aprende rápido. Está crescendo entre dois mundos e leva o melhor de cada um, com o jeito leve de quem ainda vê tudo pela primeira vez.",
    ["Observo tudo com atenção e faço mil perguntas depois.", "Aprende as regras novas mais rápido do que os adultos.", "Por que é assim? Quero entender.", "Um livro de etiqueta e um pião de madeira."]),

  // A temporada social
  p("cressida", "Cressida Cowper", "A rival que nunca sai de cena", "#c9c0e0",
    "Você é ambicios{a}, impecável e sabe que a aparência abre portas. Às vezes parece fria, mas está só tentando sobreviver num mundo que não perdoa um erro.",
    ["Sorrio com elegância e já preparo a resposta afiada.", "Sabe qual vestido vai ser o assunto da noite.", "Ninguém vai me ofuscar.", "Uma tiara cintilante e um leque de renda."]),
  p("theo", "Theo Sharpe", "O idealista que acredita em mudança", "#5a6a4f",
    "Você é idealista, inteligente e quer um mundo mais justo. Não liga para títulos, acredita no poder das palavras e não tem medo de discordar de quem manda.",
    ["Questiono por que as coisas precisam ser assim.", "Traz o assunto sério para a conversa.", "As palavras podem mudar o mundo.", "Um panfleto impresso e uma prensa de tipos."]),
  p("prince-friedrich", "Príncipe Friedrich", "O pretendente real de boas maneiras", "#4a6a9a",
    "Você é educad{a}, gentil e de boas intenções. Tem um charme sem exageros, sabe se comportar em qualquer lugar e trata as pessoas com respeito.",
    ["Mantenho a compostura e ofereço o braço para ajudar.", "Leva flores e um presente para todo mundo.", "Seria uma honra.", "Uma faixa azul e uma caixa de bombons finos."]),
  p("lord-berbrooke", "Lorde Berbrooke", "O pretendente que não sabe ouvir um não", "#8a7a5a",
    "Você é insistente e muito segur{a} de si, às vezes até demais. Tem energia de sobra e precisa aprender que ouvir os outros também é uma virtude.",
    ["Falo mais alto e insisto até alguém ceder.", "Tem certeza de tudo, mesmo quando está errad{a}.", "Eu sei o que é melhor.", "Uma espingarda de caça e um cachorro de caça."]),
  p("siena", "Siena Rosso", "A cantora que não se curva a ninguém", "#a02f3f",
    "Você é talentos{a}, independente e sabe o próprio valor. Não aceita migalhas, escolhe a si mesm{a} quando precisa e brilha num palco só seu.",
    ["Viro as costas com classe e sigo o meu caminho.", "Sobe ao palco e prende o olhar de todo mundo.", "Eu não sou um segredo de ninguém.", "Uma partitura de ópera e uma rosa vermelha."]),
  p("lady-tilley", "Lady Tilley Arnold", "A anfitriã que vive do próprio jeito", "#b58a5a",
    "Você é livre, segur{a} e faz as próprias regras. Gosta de boas conversas, de gente interessante e não deve explicação a ninguém sobre a sua vida.",
    ["Sirvo um vinho e transformo o problema numa boa conversa.", "Recebe as pessoas mais interessantes da cidade em casa.", "Eu escolho como vivo.", "Uma taça de cristal e a chave de uma casa de campo."]),
  p("lord-debling", "Lorde Debling", "O naturalista de olhos no horizonte", "#5a8a5a",
    "Você é honest{a}, tranquil{a} e apaixonad{a} pela natureza. Sabe o que quer da vida, fala com franqueza e prefere uma expedição a um salão cheio.",
    ["Vou lá para fora observar os pássaros até tudo passar.", "Sabe o nome de cada pássaro do parque.", "Prefiro a verdade a um elogio vazio.", "Uma luneta de campo e um caderno de pássaros."]),
  p("michaela-stirling", "Michaela Stirling", "A prima que chega como um furacão", "#c94f3a",
    "Você é ousad{a}, engraçad{a} e não tem medo de nada. Chega fazendo barulho, diz o que pensa e deixa a vida de todo mundo um pouco mais divertida.",
    ["Dou uma gargalhada e faço a coisa mais inesperada possível.", "Chega atrasad{a} e vira o centro da festa.", "A vida é curta demais para ser comportada.", "Um broche escocês e uma garrafa de uísque."]),
  p("john-stirling", "John Stirling", "O conde gentil que ama em silêncio", "#4f6a5a",
    "Você é tranquil{a}, carinhos{a} e entende os outros sem precisar de muitas palavras. Gosta das coisas calmas, respeita o espaço de quem ama e torna tudo mais leve.",
    ["Fico ao lado de quem amo e espero tudo se acalmar.", "Entende o silêncio de quem está ao seu lado.", "Não precisamos dizer nada.", "Um xale de xadrez e um bilhete escrito à mão."]),
  p("marcus-anderson", "Marcus Anderson", "O charmoso que chega para mexer com tudo", "#7a4f8a",
    "Você é charmos{a}, confiante e tem um sorriso que desarma qualquer um. Viveu muita coisa, sabe aproveitar a vida e tem mais profundidade do que deixa transparecer.",
    ["Faço um elogio e todo mundo esquece o que estava errado.", "Faz qualquer pessoa se sentir especial.", "Nunca é tarde para recomeçar.", "Um anel de ouro e um ramo de flores do campo."]),

  // A história de Sophie
  p("sophie", "Sophie Baek", "A moça misteriosa do baile de máscaras", "#c0d0e8",
    "Você é gentil, forte e sonha com uma vida que ainda não chegou. Trabalha duro, não reclama e guarda um brilho que ninguém consegue apagar.",
    ["Saio antes da meia-noite e deixo todo mundo curioso.", "Ajuda a todos sem que ninguém perceba.", "Um dia, a minha vida vai ser minha.", "Uma máscara prateada e uma luva perdida."]),
  p("araminta", "Araminta Gun", "A madrasta que controla tudo", "#4a3a5a",
    "Você é exigente, ambicios{a} e não aceita nada abaixo do impecável. Planeja cada passo da família e não perdoa quem atrapalha os seus planos.",
    ["Mantenho a cara de paisagem e já penso em como sair por cima.", "Controla cada detalhe da casa.", "As aparências são tudo.", "Um leque escuro e um colar de pérolas negras."]),
  p("rosamund", "Rosamund Li", "A filha que quer o melhor partido", "#d97aa0",
    "Você é vaidos{a}, competitiv{a} e não esconde que quer brilhar. Sabe o que deseja e vai atrás, mesmo que precise passar por cima de alguém no caminho.",
    ["Ajeito o vestido e faço questão de ser vist{a} primeiro.", "Já sabe quem é o melhor partido da noite.", "Eu nasci para ser admirad{a}.", "Um espelho dourado e um laço de cetim."]),
  p("posy", "Posy Li", "A irmã de coração mole", "#f0b8c9",
    "Você é doce, sincer{a} e tem um coração enorme. Às vezes se sente deixad{a} de lado, mas trata todo mundo com carinho e nunca perde a bondade.",
    ["Fico do lado de quem está sozinho e ofereço um sorriso.", "Defende quem ninguém está defendendo.", "Bondade nunca é demais.", "Um ramo de margaridas e um bordado inacabado."]),
  p("mrs-crabtree", "Sra. Crabtree", "O acolhimento de uma casa de campo", "#a8865a",
    "Você é [acolhedora|acolhedor|acolhedore] sem precisar dizer nada: cuida da casa, da comida e de quem chega cansado. Prátic{a} e carinhos{a}, faz qualquer lugar parecer um lar.",
    ["Coloco a chaleira no fogo e digo que tudo vai ficar bem.", "Faz todo mundo comer antes de qualquer conversa séria.", "Primeiro um chá, depois a gente resolve.", "Uma chaleira de cobre e um pão quentinho."]),
  p("mr-crabtree", "Sr. Crabtree", "O guardião silencioso da casa de campo", "#7a6a4a",
    "Você é prátic{a}, confiável e resolve tudo com as próprias mãos. Fala pouco, trabalha muito e está sempre lá quando alguém precisa de ajuda.",
    ["Arregaço as mangas e conserto o que estiver quebrado.", "Resolve o problema enquanto os outros ainda estão discutindo.", "Deixa comigo.", "Uma caixa de ferramentas e uma lanterna."]),

  // Os bastidores
  p("alfie", "Alfie", "O criado que faz a mágica acontecer", "#c98a4a",
    "Você é engenhos{a}, generos{a} e sempre dá um jeito. Quando alguém que você ama precisa de uma chance, você arranja o que for preciso, sem pedir nada em troca.",
    ["Dou um jeito, arranjo o que falta e ninguém precisa saber como.", "Consegue o impossível para quem merece.", "Deixa comigo, até a meia-noite está tudo pronto.", "As rédeas de uma carruagem e um vestido emprestado."]),
  p("footman-john", "John", "O lacaio que guarda segredos", "#5a6a7a",
    "Você é leal, discret{a} e muito mais [corajosa|corajoso|corajose] do que parece. Cumpre o seu papel com cuidado, mas quando alguém precisa de ajuda, entra no plano sem pensar duas vezes.",
    ["Fico de olho na porta e aviso se alguém estiver chegando.", "Ajuda em segredo e nunca conta para ninguém.", "Eu não vi nada, e nunca vou ter visto.", "Uma libré bem passada e um bilhete escondido no bolso."]),
  p("hazel", "Hazel", "A moça do interior na cidade grande", "#8a9a5a",
    "Você é simples, sincer{a} e [trabalhadora|trabalhador|trabalhadore]. Chega a lugares novos de olhos arregalados, aprende rápido e não perde o jeito verdadeiro de quem veio do campo.",
    ["Arregalo os olhos, mas respiro fundo e dou conta.", "Se adapta a qualquer lugar novo sem perder o jeito.", "Lá no campo a gente resolve assim.", "Uma trouxa de viagem e um ramo de flores do campo."]),
  p("irma", "Irma Gibbons", "O coração da cozinha dos Penwood", "#6a5a4a",
    "Você é puro cuidado em forma de comida: firme por fora, carinhos{a} por dentro. Protege quem ama como se fosse da família e está sempre lá quando o mundo parece injusto.",
    ["Coloco um prato quente na mesa e um abraço por cima.", "Cuida de todo mundo como se fosse mãe.", "Enquanto eu estiver aqui, ninguém passa fome nem fica sozinho.", "Uma colher de pau e um avental de cozinha."]),
  p("celia", "Celia", "A criada que mantém a casa Bridgerton em pé", "#e0a87a",
    "Você é dedicad{a}, simpátic{a} e sabe de tudo o que acontece numa casa cheia. Trabalha com bom humor, ajuda quem precisa e torna qualquer rotina mais leve.",
    ["Já estou com a bandeja na mão antes de alguém chamar.", "Sabe de tudo o que acontece nos corredores da casa.", "Pode deixar que eu cuido disso.", "Uma touca branca e uma bandeja de chá."]),
  p("varley", "Sra. Varley", "A governanta que já viu de tudo", "#6a6a6a",
    "Você é prátic{a}, impassível e já viu de tudo nesta vida. Responde a qualquer crise com uma cara séria e uma solução pronta, sem perder a pose.",
    ["Nem levanto a sobrancelha. Já vi coisa pior.", "Resolve a crise com a cara mais séria do mundo.", "Isso não é nada, senhora.", "Um molho de chaves e uma vela acesa."]),
  p("mrs-wilson", "Sra. Wilson", "O coração organizado de uma casa cheia", "#9a8a7a",
    "Você é organizad{a}, maternal e mantém tudo funcionando sem ninguém perceber. Conhece os gostos de cada um e faz uma casa cheia parecer tranquila.",
    ["Organizo tudo em silêncio e ninguém percebe que houve um problema.", "Sabe onde está cada coisa da casa.", "Tudo no seu devido lugar.", "Um livro de contas e um avental bem passado."]),
  p("humboldt", "Humboldt", "O mordomo que mantém a ordem", "#4a4a5a",
    "Você é compost{a}, discret{a} e impecável. Mantém a calma em qualquer situação, segue as regras com orgulho e é o ponto de equilíbrio de qualquer casa.",
    ["Anuncio a situação com toda a calma do mundo.", "Anuncia todo mundo que chega, sem errar nenhum nome.", "A senhora deseja mais alguma coisa?", "Um sino de prata e uma bandeja de cartões."]),
  p("jeffries", "Jeffries", "O mordomo leal de uma casa ducal", "#5a4a3a",
    "Você é leal, paciente e guarda os segredos da casa como ninguém. Viu muita coisa acontecer e continua firme, cuidando de tudo com dedicação.",
    ["Fecho as portas e garanto que nada saia daqui.", "Guarda os segredos da casa há anos.", "Esta casa não comenta assuntos de família.", "Uma chave antiga e um candelabro de prata."]),
  p("mrs-colson", "Sra. Colson", "A governanta de olhar firme e coração mole", "#8a7a6a",
    "Você é firme, cuidados{a} e conhece cada canto da casa. Exige tudo bem-feito, mas cuida de quem mora ali como se fosse da família.",
    ["Arregaço as mangas e coloco ordem na bagunça.", "Faz a casa funcionar como um relógio.", "Uma casa bem cuidada é uma casa feliz.", "Um espanador e um jarro de flores frescas."]),
  p("rose", "Rose", "A ajudante de mãos rápidas", "#c97a7a",
    "Você é ágil, cuidados{a} e sempre sabe como deixar alguém pronto a tempo. Trabalha com carinho e acredita que todo mundo merece se sentir bonito.",
    ["Pego a escova e resolvo o penteado em dois minutos.", "Deixa todo mundo pronto a tempo para o baile.", "Não se mexa, falta só um grampo.", "Um laço de cabelo e uma caixa de alfinetes."]),
];

/** 11 perguntas por tema, na mesma ordem das respostas de cada personagem. */
const TEMAS: { id: string; perguntas: string[] }[] = [
  {
    id: "reacao",
    perguntas: [
      "Seu nome aparece na coluna de fofocas da semana. Você…",
      "Chega um convite para o baile mais disputado da temporada. Você…",
      "Alguém pisa no seu pé no meio da dança. Você…",
      "Surge um boato sobre a sua família. Você…",
      "Você recebe um bilhete secreto sem assinatura. Você…",
      "A rainha entra no salão e olha direto para você. Você…",
      "Começa a chover no meio do piquenique no parque. Você…",
      "Alguém comete uma gafe enorme na mesa de jantar. Você…",
      "Você descobre um segredo que não era para saber. Você…",
      "O baile está chato e a noite mal começou. Você…",
      "Você perde a luva no meio do baile. Você…",
    ],
  },
  {
    id: "papel",
    perguntas: [
      "Na temporada social, você é quem…",
      "Entre os seus amigos, você é quem…",
      "Numa casa cheia de gente, você é quem…",
      "No salão de baile, você é quem…",
      "Na hora do chá, você é quem…",
      "Numa viagem para o campo, você é quem…",
      "Quando a família se reúne, você é quem…",
      "Na preparação para um baile, você é quem…",
      "Quando estoura um escândalo, você é quem…",
      "Numa noite de jogos, você é quem…",
      "Num passeio pelo parque, você é quem…",
    ],
  },
  {
    id: "frase",
    perguntas: [
      "Qual destas frases é a sua cara?",
      "O que você diria no meio de um baile?",
      "Qual seria o seu lema?",
      "Que frase estaria bordada no seu lenço?",
      "O que você escreveria numa carta para o seu eu do futuro?",
      "Qual frase te define em uma linha?",
      "O que você diria a quem te subestima?",
      "Qual frase seus amigos mais ouvem de você?",
      "Que frase você deixaria escrita no seu diário?",
      "Qual destas frases você diria sem pensar duas vezes?",
      "O que você diria ao entrar no salão?",
    ],
  },
  {
    id: "objeto",
    perguntas: [
      "Qual destes objetos estaria no seu medalhão?",
      "O que você levaria a um baile?",
      "O que estaria na sua penteadeira?",
      "Que presente você adoraria ganhar?",
      "Qual destes objetos representa você?",
      "O que teria em cima da sua escrivaninha?",
      "O que você guardaria numa caixinha de lembranças?",
      "Qual destes objetos estaria no seu retrato oficial?",
      "O que você levaria numa viagem para o campo?",
      "Qual destes objetos você nunca deixaria para trás?",
      "O que você esconderia na sua bolsinha de baile?",
    ],
  },
];

/** Deslocamento por tema: no tema t, o personagem i vai para a pergunta (i + DESLOCA[t] × bloco) mod 11. */
const DESLOCA = [0, 1, 2, 3];
const POR_PERGUNTA = 11;

export const BRIDGERTON_PERGUNTAS: Pergunta[] = TEMAS.flatMap((tema, t) =>
  tema.perguntas.map((text, j) => ({
    id: `${tema.id}-${j + 1}`,
    text,
    options: PERSONAGENS.filter((_, i) => (i + DESLOCA[t] * Math.floor(i / POR_PERGUNTA)) % POR_PERGUNTA === j).map((c) => ({
      label: c.respostas[t],
      pesos: { [c.key]: 1 },
    })),
  })),
);

export const BRIDGERTON_CATEGORIAS: Categoria[] = PERSONAGENS.map((c) => {
  const cat: Partial<Personagem> = { ...c };
  delete cat.respostas;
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
  montar: (rand) => montarCategorias(BRIDGERTON_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularCategorias(escolhas, BRIDGERTON_CATEGORIAS.map((c) => c.key));
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
