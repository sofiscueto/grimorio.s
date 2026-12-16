/**
 * Textos do guia de Hogwarts: as casas, as madeiras e os núcleos das varinhas e o significado de cada patrono.
 * Textos originais, escritos para o site (os fatos vêm dos livros; nada copiado de sites oficiais).
 */

import type { House } from "../hogwarts";

export interface GuiaCasa {
  quem: string;
  fortes: string[];
  desafios: string[];
  fundador: string;
  fantasma: string;
  salaComunal: string;
  famosos: string[];
  curiosidade: string;
}

export const GUIA_CASAS: Record<House, GuiaCasa> = {
  grifinoria: {
    quem: "A casa de quem age antes de ter certeza de que vai dar certo. Grifinórios sentem o medo como todo mundo, mas não deixam que ele decida por eles. Defendem quem está sendo injustiçado, falam o que pensam e se jogam de cabeça no que acreditam.",
    fortes: ["Coragem para enfrentar o que assusta", "Senso de justiça e vontade de proteger", "Iniciativa: são os primeiros a se levantar", "Lealdade calorosa com os amigos"],
    desafios: ["Agir no impulso e pensar depois", "Teimosia e orgulho na hora de recuar", "Gostar um pouco demais de um palco e de um desafio"],
    fundador: "Godric Gryffindor, um bruxo duelista que aceitava qualquer aluno de coração valente. A espada dele aparece para quem precisa de verdade.",
    fantasma: "Nick Quase Sem Cabeça (Sir Nicholas de Mimsy-Porpington)",
    salaComunal: "No alto de uma torre, atrás do retrato da Mulher Gorda, que só abre com a senha. Poltronas fofas, lareira acesa e tudo em vermelho e dourado.",
    famosos: ["Harry Potter", "Hermione Granger", "Rony Weasley", "Alvo Dumbledore", "Minerva McGonagall", "Neville Longbottom"],
    curiosidade: "O Chapéu Seletor quase mandou Harry para a Sonserina. Ele pediu para não ir, e o Chapéu respeitou: na Grifinória, a escolha conta tanto quanto o talento.",
  },
  sonserina: {
    quem: "A casa de quem sabe o que quer e tem paciência para conseguir. Sonserinos pensam em estratégia, leem as pessoas e as situações, e não têm vergonha de querer chegar longe. Com os seus, são protetores e muito unidos.",
    fortes: ["Ambição e foco em objetivos claros", "Astúcia para achar o caminho mais inteligente", "Liderança e presença", "Lealdade forte com o próprio grupo"],
    desafios: ["Desconfiar de quem está fora do círculo", "Querer vencer a qualquer custo", "Esconder o que sente para não parecer vulnerável"],
    fundador: "Salazar Slytherin, que falava a língua das cobras e valorizava a astúcia e a determinação. Deixou uma câmara secreta no castelo.",
    fantasma: "O Barão Sangrento",
    salaComunal: "Nas masmorras, debaixo do Lago Negro. A luz entra esverdeada pelas janelas, e às vezes dá para ver a lula gigante passando.",
    famosos: ["Severo Snape", "Draco Malfoy", "Horácio Slughorn", "Merlin", "Regulus Black", "Andrômeda Tonks"],
    curiosidade: "Merlin, o bruxo mais famoso de todos, foi da Sonserina. A casa tem fama de vilã, mas também formou gente que mudou o rumo da história para melhor, como Regulus Black e o próprio Snape.",
  },
  corvinal: {
    quem: "A casa de quem não se contenta com a primeira resposta. Corvinais amam aprender, gostam de ideias diferentes e não ligam muito de parecer estranhos. Para eles, entender como tudo funciona é uma aventura.",
    fortes: ["Inteligência e raciocínio rápido", "Criatividade e originalidade", "Curiosidade que nunca acaba", "Independência de pensamento"],
    desafios: ["Viver mais na cabeça do que no mundo", "Parecer distante ou frio sem querer", "Perfeccionismo e medo de errar"],
    fundador: "Rowena Ravenclaw, conhecida pela sabedoria e pela criatividade. O diadema dela dava mais inteligência a quem o usasse.",
    fantasma: "A Dama Cinzenta, filha de Rowena",
    salaComunal: "No alto da Torre da Corvinal, com vista para as montanhas. A porta não pede senha: faz uma charada, e só entra quem responder bem.",
    famosos: ["Luna Lovegood", "Cho Chang", "Filio Flitwick", "Gilderoy Lockhart", "Sibila Trelawney", "Garrick Olivaras"],
    curiosidade: "A porta da sala comunal aceita mais de uma resposta certa para a mesma charada. O que vale é o raciocínio, não decorar.",
  },
  lufalufa: {
    quem: "A casa de quem é bom de verdade, sem precisar que ninguém veja. Lufa-lufanos são leais, trabalhadores e justos, tratam todo mundo do mesmo jeito e ficam até o fim quando alguém precisa. São a cola que mantém o grupo junto.",
    fortes: ["Lealdade sem condições", "Paciência e esforço constante", "Senso de justiça e de igualdade", "Acolhimento e bom humor"],
    desafios: ["Ser subestimado e aceitar isso calado", "Dificuldade de dizer não", "Evitar conflito mesmo quando ele é necessário"],
    fundador: "Helga Hufflepuff, que aceitava todos os alunos, sem escolher. A taça dela era famosa por ser mágica.",
    fantasma: "O Frei Gorducho",
    salaComunal: "Perto das cozinhas, atrás de uma pilha de barris: é preciso bater no barril certo no ritmo certo. É redonda, cheia de plantas e com janelas na altura da grama.",
    famosos: ["Cedrico Diggory", "Newt Scamander", "Ninfadora Tonks", "Pomona Sprout", "Ernesto Macmillan", "Ana Abbott"],
    curiosidade: "Na Batalha de Hogwarts, os alunos da Lufa-Lufa foram os que mais ficaram para lutar, depois da Grifinória. Ninguém precisou pedir duas vezes.",
  },
};

export interface GuiaMadeira {
  sobre: string;
  quem: string;
}

/** Chave: slug da madeira (ver slug() em hogwarts.ts). */
export const GUIA_MADEIRAS: Record<string, GuiaMadeira> = {
  carvalho: {
    sobre: "Madeira forte e resistente, de árvore que vive séculos. Uma varinha de carvalho é fiel, protetora e difícil de quebrar, como um bom amigo nas horas ruins.",
    quem: "Escolhe gente corajosa e leal, que protege os seus e não foge de uma briga justa. Costuma se dar bem com quem tem intuição para a natureza.",
  },
  azevinho: {
    sobre: "Uma das madeiras mais protetoras, ligada à ideia de afastar o mal. Funciona melhor quando o dono tem uma missão ou atravessa uma fase difícil.",
    quem: "Escolhe pessoas intensas, de sentimentos fortes, que às vezes precisam de ajuda para não se deixar levar pela raiva ou pela impulsividade.",
  },
  salgueiro: {
    sobre: "Madeira flexível e cheia de dons de cura. Dizem que uma varinha de salgueiro gosta de quem ainda não descobriu tudo de que é capaz.",
    quem: "Escolhe gente sensível e cuidadosa, que às vezes duvida de si mesma sem motivo. Combina com quem tem vocação para cuidar dos outros.",
  },
  teixo: {
    sobre: "Madeira rara, ligada à vida longa e à permanência. Tem fama de poderosa e de não aceitar donos fracos ou indecisos.",
    quem: "Escolhe pessoas de vontade forte, que não se dobram fácil e sabem exatamente o que querem. Quem tem uma varinha de teixo raramente passa despercebido.",
  },
  freixo: {
    sobre: "Madeira teimosa e firme, que se apega ao primeiro dono e não gosta de mudar de mãos. Perde força se for passada adiante.",
    quem: "Escolhe gente leal, corajosa e um pouco cabeça-dura, que não abre mão das próprias convicções.",
  },
  cerejeira: {
    sobre: "Madeira rara e muito valorizada. Parece delicada, mas guarda uma força surpreendente, e pede um dono com autocontrole.",
    quem: "Escolhe pessoas que unem delicadeza e intensidade: calmas por fora, muito decididas por dentro.",
  },
  videira: {
    sobre: "Tecnicamente não é uma árvore, mas faz varinhas muito sensíveis, que reagem até antes do dono entrar na sala.",
    quem: "Escolhe gente de sonhos grandes e propósito escondido, que procura algo além do comum e costuma surpreender quem achava que a conhecia.",
  },
  nogueira: {
    sobre: "Madeira de inteligência afiada, ligada à inovação e à invenção. É muito obediente ao dono, para o bem e para o mal.",
    quem: "Escolhe pessoas brilhantes e criativas, que gostam de inventar, resolver problemas e pensar diferente.",
  },
  cedro: {
    sobre: "Madeira firme, de caráter forte. Quem tem uma varinha de cedro é difícil de enganar e mais forte do que parece.",
    quem: "Escolhe gente de caráter sólido, que lê bem as pessoas e é fiel até o fim aos amigos.",
  },
  faia: {
    sobre: "Madeira elegante, de magia refinada. Quando encontra o dono certo, faz feitiços de uma sutileza rara.",
    quem: "Escolhe pessoas de mente aberta, sábias para a idade e com uma tolerância grande pelo que é diferente.",
  },
  espinheiro: {
    sobre: "Madeira cheia de contradições: serve tanto para curar quanto para amaldiçoar. Não é fácil de dominar, mas é muito leal depois disso.",
    quem: "Escolhe gente complexa e intrigante, que vive conflitos internos e tem uma coragem que aparece na hora certa.",
  },
  macieira: {
    sobre: "Madeira afetuosa, que faz varinhas poderosas para quem tem boas intenções. Não funciona bem para magia sombria.",
    quem: "Escolhe pessoas carismáticas e calorosas, com ideais bonitos e facilidade para fazer amigos.",
  },
  pinheiro: {
    sobre: "Madeira de linhas retas e magia criativa. Dizem que é sensível a magia sem palavras e que acompanha donos que vivem muito.",
    quem: "Escolhe gente independente e original, um pouco misteriosa, que gosta de fazer as coisas do próprio jeito.",
  },
  ebano: {
    sobre: "Madeira escura e de aparência marcante, ótima para duelos e transfiguração. Combina com quem tem coragem de ser quem é.",
    quem: "Escolhe pessoas de convicções firmes, que não seguem a multidão e não mudam de lado por pressão.",
  },
  olmo: {
    sobre: "Madeira elegante, de magia precisa e poucos erros. Tem fama de escolher donos com presença e dignidade.",
    quem: "Escolhe gente elegante e cuidadosa, que faz tudo com capricho e sem perder a compostura.",
  },
  abeto: {
    sobre: "Madeira resistente, de árvore que aguenta o inverno. Gosta de donos focados e é ótima para transfiguração.",
    quem: "Escolhe pessoas determinadas, que não se distraem fácil e sabem aguentar tempos difíceis.",
  },
  castanheiro: {
    sobre: "Madeira de personalidade que muda conforme o núcleo. Tem talento especial para herbologia e criaturas mágicas.",
    quem: "Escolhe gente dedicada, com jeito para cuidar de plantas, bichos e tudo o que é vivo.",
  },
  sorveira: {
    sobre: "Madeira muito protetora, ótima para feitiços de defesa. Nunca se soube de um bruxo das trevas importante com varinha de sorveira.",
    quem: "Escolhe pessoas de coração limpo, que protegem os outros sem pensar duas vezes.",
  },
  acacia: {
    sobre: "Madeira rara e caprichosa, que só mostra todo o poder para o dono. Nas mãos de outra pessoa, mal funciona.",
    quem: "Escolhe gente sutil, cujo talento aparece aos poucos e surpreende quem não estava prestando atenção.",
  },
  bordo: {
    sobre: "Madeira de quem não fica parado. Uma varinha de bordo perde o brilho se o dono cair na rotina.",
    quem: "Escolhe gente aventureira, que ama viajar, mudar de ares e conhecer o mundo.",
  },
  choupo: {
    sobre: "Madeira de magia firme e previsível, no melhor sentido. Dizem que acompanha bem quem segue princípios claros.",
    quem: "Escolhe pessoas íntegras e coerentes, que fazem o que dizem e dizem o que pensam.",
  },
  larico: {
    sobre: "Madeira forte e de reação rápida, valorizada por quem gosta de varinhas com personalidade.",
    quem: "Escolhe gente confiante e corajosa, que muitas vezes tem talentos escondidos que nem ela mesma conhece.",
  },
};

export interface GuiaNucleo {
  sobre: string;
  quem: string;
  curiosidade: string;
}

/** Chave: slug do núcleo. */
export const GUIA_NUCLEOS: Record<string, GuiaNucleo> = {
  "pena-de-fenix": {
    sobre: "O núcleo mais raro dos três. Uma varinha com pena de fênix tem a maior variedade de magia, mas também é a mais exigente: demora para criar laço e tem vontade própria.",
    quem: "Combina com gente independente, cheia de iniciativa, que não se contenta com o comum e gosta de traçar o próprio caminho.",
    curiosidade: "As varinhas de Harry e de Voldemort têm penas da mesma fênix, Fawkes. Por isso elas se recusaram a duelar de verdade uma contra a outra.",
  },
  "fibra-de-coracao-de-dragao": {
    sobre: "O núcleo mais poderoso e rápido para aprender. Faz feitiços vistosos, se apega muito ao dono e pode mudar de lealdade se for conquistada por outra pessoa.",
    quem: "Combina com gente intensa e ambiciosa, que quer resultado e não tem medo de magia forte.",
    curiosidade: "É o núcleo que mais pende para as artes das trevas, mas só se o dono quiser: a varinha segue a vontade de quem a usa.",
  },
  "pelo-de-unicornio": {
    sobre: "O núcleo mais fiel e constante. Faz magia firme e confiável, com poucas surpresas, e quase não aceita ser usado para o mal.",
    quem: "Combina com gente leal, calma e de bom coração, que prefere fazer o certo a fazer o vistoso.",
    curiosidade: "Rony usou uma varinha velha com pelo de unicórnio herdada do irmão. Quando o pelo apareceu pela ponta quebrada, ela já não funcionava direito.",
  },
};

/** O que cada patrono diz sobre quem o conjura. Chave: a imagem da forma (ver PATRONO_FORMAS); formas parecidas dividem o texto. */
export const GUIA_PATRONOS: Record<string, string> = {
  abraxano: "Um cavalo alado gigante: força enorme guiada por uma alma gentil. Fala de quem sonha alto e carrega os outros junto.",
  abutre: "Paciência e sobrevivência. Quem conjura um abutre enxerga valor onde os outros desistiram e não se assusta com o lado difícil da vida.",
  aguia: "Visão de longe e voo alto. Ambição, independência e coragem para subir onde ninguém mais vai.",
  albatroz: "Viajante de longas distâncias. Fala de quem é livre, resistente e fiel, capaz de atravessar oceanos e sempre voltar.",
  andorinha: "Mensageira da primavera. Esperança, leveza e um coração que sempre encontra o caminho de casa.",
  baleia: "Profundidade e memória longa. Calma imensa, laços que duram a vida inteira e uma sabedoria que não precisa de palavras.",
  "basset-hound": "Faro, paciência e lealdade tranquila. Fala de quem não desiste de uma pista e acolhe sem pressa.",
  beagle: "Curiosidade alegre e amizade fácil. Quem conjura um beagle está sempre farejando a próxima aventura com os amigos.",
  "beija-flor": "Energia sem fim e coração enorme. Delicadeza e intensidade no mesmo corpo pequeno.",
  bloodhound: "O faro mais fiel de todos. Determinação calma, de quem segue o rastro até encontrar a verdade.",
  bode: "Teimosia boa e independência. Fala de quem escala o próprio caminho, mesmo que seja íngreme, sem pedir licença.",
  borboleta: "Transformação e leveza. Quem conjura uma borboleta já mudou muito e ainda vai mudar mais, sem perder a delicadeza.",
  borzoi: "Elegância e velocidade. Calmo em casa, rápido na hora certa, com uma nobreza discreta.",
  bufalo: "Força que protege o grupo. Firmeza, resistência e um senso forte de comunidade.",
  "bufo-real": "A grande coruja: sabedoria, poder silencioso e olhos que enxergam no escuro.",
  camundongo: "Pequeno, esperto e resistente. Fala de quem passa despercebido, mas encontra saída para tudo.",
  cao: "Fidelidade sem condições. Quem conjura um cão protege os seus e transforma qualquer lugar em casa.",
  cascavel: "Aviso antes do ataque. Fala de quem é justo, se defende bem e deixa claros os próprios limites.",
  castor: "Constrói o próprio caminho. Trabalho duro, criatividade prática e um lar firme para quem ama.",
  cavalo: "Liberdade e energia. Coragem para galopar em frente e um espírito difícil de prender.",
  cervo: "Nobreza e proteção. O cervo defende o grupo de cabeça erguida, com coragem tranquila.",
  "chow-chow": "Lealdade reservada e personalidade forte. Desconfia de estranhos, mas é inteiro com quem escolhe.",
  cisne: "Elegância e fidelidade. Calma por fora, força por dentro e um amor que dura.",
  "cobra-real": "A rainha das serpentes: presença, poder e coragem para enfrentar até quem é perigoso.",
  coelho: "Sensibilidade e rapidez. Atenção a tudo ao redor e um coração gentil.",
  corca: "Gentileza e amor que protege. A corça é delicada, mas não recua quando precisa defender alguém.",
  coruja: "Sabedoria e atenção. Quem conjura uma coruja observa antes de falar e enxerga o que escapa aos outros.",
  "coruja-cinzenta": "Silêncio e profundidade. Fala de quem escuta muito, fala pouco e acerta quase sempre.",
  "coruja-das-neves": "Lealdade e mistério. Uma companhia fiel que atravessa qualquer tempestade.",
  "corujinha-de-orelhas": "Pequena e atenta: curiosidade, astúcia e muito mais coragem do que o tamanho sugere.",
  corvo: "Inteligência e mistério. O corvo resolve enigmas, lembra de tudo e não esquece quem o ajudou.",
  curiango: "Ave da noite, quase invisível de dia. Fala de quem é reservado, criativo e vive melhor longe dos holofotes.",
  deerhound: "Nobreza gentil. Um cão grande de coração manso, rápido quando precisa e calmo no resto do tempo.",
  doninha: "Esperteza e agilidade. Quem conjura uma doninha é curioso, engenhoso e cheio de recursos.",
  dragao: "Poder raríssimo. Força, paixão e uma presença que ninguém consegue ignorar.",
  egua: "Força tranquila e liberdade. A égua cuida do grupo, corre longe e não se deixa domar fácil.",
  elefante: "Memória, sabedoria e cuidado. Quem conjura um elefante protege a família com uma força enorme e gentil.",
  erumpente: "Uma criatura enorme e explosiva: força bruta, mas que só ataca quando provocada.",
  esquilo: "Agito, faro e planejamento. Brincalhão por fora, previdente por dentro.",
  faisao: "Brilho e coragem discreta. Fala de quem gosta de beleza e sabe se esconder ou se mostrar na hora certa.",
  falcao: "Foco e precisão. Rapidez para decidir e um olhar que não perde o alvo.",
  farosutil: "Uma criatura mágica de faro especial, que encontra o que está escondido. Fala de intuição e de quem sempre acha o caminho.",
  fenix: "Renascimento e esperança. Quem conjura uma fênix volta mais forte de cada queda e ilumina quem está em volta.",
  flamingo: "Graça e vida em comunidade. Elegância, equilíbrio e gosto por estar com os amigos.",
  foca: "Brincadeira e adaptação. Leve em terra, ágil no mar, sempre com bom humor.",
  "fox-terrier": "Energia e coragem desproporcionais ao tamanho. Esperto, teimoso e sempre pronto para a ação.",
  galgo: "Velocidade e elegância. Calma em casa e foco absoluto quando é hora de correr atrás do que quer.",
  garanhao: "Força, liberdade e liderança. Um espírito selvagem que protege a manada.",
  garca: "Paciência e precisão. A garça espera o momento certo e não erra quando ele chega.",
  gato: "Independência e observação. Quem conjura um gato faz as coisas no próprio tempo e repara em tudo.",
  "gato-azul-russo": "Sofisticação e calma. Reservado com estranhos, muito carinhoso com quem conquista a confiança.",
  "gato-de-pelo-longo": "Conforto e elegância. Fala de quem aprecia o que é bonito e gosta das coisas do seu jeito.",
  "gato-manx": "Diferente e orgulhoso disso. Brincalhão, leal e com um jeito único que não tenta esconder.",
  "gato-selvagem": "Liberdade e instinto. Independente, desconfiado e impossível de domesticar.",
  "gato-sphynx": "Originalidade e afeto. Quem conjura um sphynx é diferente por fora e muito carinhoso por dentro.",
  gaviao: "Visão aguçada e decisão rápida. Fala de quem vê a oportunidade e age na hora.",
  golfinho: "Alegria e inteligência em grupo. Brincalhão, comunicativo e muito protetor com os amigos.",
  gralha: "Esperteza e comunidade. Fala de quem resolve problemas com criatividade e não esquece um rosto.",
  graniano: "Um cavalo alado veloz: liberdade, rapidez e vontade de voar mais alto.",
  guepardo: "Velocidade e foco. Quem conjura um guepardo vai do zero ao objetivo antes que os outros percebam.",
  hiena: "Inteligência social e humor. Fala de quem sobrevive em grupo e ri até das situações difíceis.",
  hipogrifo: "Orgulho e respeito. O hipogrifo só se aproxima de quem o trata com dignidade, e aí é leal para sempre.",
  husky: "Resistência e alegria. Feito para o frio, para o trabalho em equipe e para correr longe.",
  impala: "Agilidade e atenção. Saltos rápidos, reflexos afiados e uma graça natural.",
  "jack-russell-terrier": "Pequeno, corajoso e cheio de energia. Fala de quem não se intimida e defende os amigos com unhas e dentes.",
  javali: "Coragem teimosa. Quem conjura um javali enfrenta de frente o que vier e protege o seu território.",
  leao: "Presença e liderança. Coragem que inspira os outros e um orgulho bonito de ser quem é.",
  lebre: "Rapidez e inquietude. Uma mente que pula de ideia em ideia e um jeito único de ver o mundo.",
  "lebrel-irlandes": "Gigante gentil. Força enorme a serviço de quem ama, com uma calma que tranquiliza.",
  leoa: "Força que protege a família. Coragem, trabalho em equipe e liderança sem precisar de coroa.",
  leopardo: "Agilidade e foco absoluto. Silencioso, estratégico e certeiro.",
  libelula: "Mudança e leveza. Fala de quem se transforma com graça e enxerga em todas as direções.",
  lince: "Visão aguçada e mistério. O lince percebe o que está escondido e guarda segredos muito bem.",
  lobo: "Lealdade à matilha. Quem conjura um lobo protege os seus acima de tudo e sente as coisas com intensidade.",
  lontra: "Brincadeira e inteligência. Acolhedora, curiosa e cheia de recursos para resolver problemas.",
  "macaco-prego": "Esperteza e engenhosidade. Usa ferramentas, inventa soluções e adora uma travessura.",
  mamute: "Força antiga e memória. Fala de quem carrega tradição, resiste a tudo e protege o grupo.",
  marta: "Agilidade e independência. Curiosa, rápida e muito boa em achar saídas.",
  "martim-pescador": "Precisão e brilho. Espera paciente e mergulha certeiro no momento exato.",
  mastim: "Proteção calma. Um guardião enorme e gentil, que só mostra a força quando precisa.",
  melro: "Voz e criatividade. Fala de quem se expressa bem e enche o ambiente de música.",
  "mocho-galego": "Pequeno e atento: sabedoria prática, coragem e muita personalidade.",
  morcego: "Enxerga onde ninguém vê. Intuição, adaptação e conforto com o desconhecido.",
  occami: "Uma serpente alada que cresce para ocupar o espaço que tem. Fala de quem se adapta e protege o que é seu.",
  ocicat: "Aparência selvagem e coração doméstico. Ativo, sociável e muito leal.",
  orangotango: "Sabedoria tranquila e inteligência. Fala de quem pensa antes de agir e cuida com calma.",
  orca: "Força, inteligência e família. Uma caçadora em grupo, muito leal ao seu bando.",
  orix: "Resistência no deserto. Fala de quem sobrevive a tempos difíceis com elegância e firmeza.",
  ourico: "Delicadeza que sabe se defender. Tímido, gentil e com espinhos na hora certa.",
  pardal: "Simplicidade e comunidade. Pequeno, persistente e feliz em qualquer lugar com os amigos.",
  pavao: "Brilho e autoconfiança. Quem conjura um pavão sabe mostrar o melhor de si sem medo.",
  pega: "Curiosidade e inteligência. Adora o que brilha, reconhece rostos e é muito esperta.",
  pinguim: "Parceria para enfrentar o frio. Lealdade, trabalho em equipe e um humor que aquece.",
  "pisco-de-peito-ruivo": "Alegria e coragem. Pequeno, mas defende o seu território com muita disposição.",
  piton: "Paciência e força silenciosa. Fala de quem espera a hora certa e não solta o que conquistou.",
  "podengo-ibicenco": "Agilidade e independência. Um caçador elegante, de orelhas atentas e espírito livre.",
  "porco-da-terra": "Persistência e faro. Trabalha à noite, cava fundo e encontra o que procura.",
  "porco-espinho": "Gentileza com proteção. Pacífico, mas ninguém mexe com ele duas vezes.",
  raposa: "Esperteza e recursos. Quem conjura uma raposa encontra saídas criativas para qualquer situação.",
  rato: "Sobrevivência e inteligência. Adaptável, rápido e muito mais esperto do que as pessoas acham.",
  rinoceronte: "Força e determinação. Quando decide ir para frente, nada fica no caminho.",
  rottweiler: "Guardião leal. Protetor, confiante e muito carinhoso com a família.",
  runespoor: "Uma serpente de três cabeças: muitas ideias ao mesmo tempo e opiniões fortes sobre todas elas.",
  salamandra: "Adaptação e renovação. Fala de quem se reconstrói depois das dificuldades.",
  "salamandra-de-fogo": "Nasce no fogo e vive enquanto ele queima. Paixão, intensidade e coragem no meio do calor.",
  salmao: "Persistência contra a correnteza. Fala de quem nada contra o fluxo para voltar às suas origens.",
  "sao-bernardo": "Resgate e bondade. Um gigante gentil que aparece justo quando alguém precisa.",
  serpente: "Paciência e estratégia. Quem conjura uma serpente observa, espera e age no momento certo.",
  tartaruga: "Constância que chega lá. Calma, proteção e uma sabedoria sem pressa.",
  "terra-nova": "Gentileza e coragem na água. Um cão de resgate, paciente e protetor.",
  testralio: "Só é visto por quem já conheceu a perda. Fala de quem é profundo, sensível e entende o lado difícil da vida.",
  texugo: "Teimosia boa e coração valente. Leal, trabalhador e muito protetor com os seus.",
  tigre: "Força que não pede licença. Intensidade, coragem e independência.",
  toirao: "Curiosidade e travessura. Brincalhão, ágil e sempre aprontando alguma.",
  toupeira: "Trabalho silencioso e intuição. Fala de quem constrói por baixo dos panos e sente o que não vê.",
  tubarao: "Foco e instinto. Sempre em movimento, decidido e difícil de parar.",
  unicornio: "Pureza e raridade. Bondade, inocência forte e uma magia que poucos chegam perto de ter.",
  urso: "Força tranquila que protege. Calmo, caseiro e feroz quando alguém ameaça os seus.",
  "urso-polar": "Resistência e solidão escolhida. Forte, independente e à vontade onde os outros não aguentariam.",
  westie: "Pequeno e corajoso. Alegre, teimoso e muito confiante.",
};
