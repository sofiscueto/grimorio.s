/**
 * Teste "Quem você seria em Crepúsculo?" (universo da saga Crepúsculo). Formato "categorias".
 * Perguntas originais: 27 perguntas × 5 opções. São 27 personagens (Cullen, matilha, Volturi, nômades e a família Swan),
 * e as combinações de cada pergunta foram montadas para que cada um apareça exatamente 5 vezes.
 * Palavras que mudam com o gênero vêm marcadas como no Meio-Sangue ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const BEL = "bella", EDW = "edward", JAC = "jacob", ALI = "alice", ROS = "rosalie", CAR = "carlisle";
const REN = "renesmee", ESM = "esme", JAS = "jasper", EMM = "emmett";
const SAM = "sam", SET = "seth", LEA = "leah", QUI = "quil", PAU = "paul", EMB = "embry";
const ARO = "aro", CAI = "caius", MAR = "marcus", JAM = "james", VIC = "victoria", LAU = "laurent";
const JAN = "jane", ALE = "alec";
const CHA = "charlie", REE = "renee", BIL = "billy";

/** Ilustrações já salvas em public/images/testes/crepusculo/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([
  "alec", "alice", "aro", "bella", "billy", "caius", "carlisle", "charlie", "edward", "embry", "emmett", "esme", "jacob", "james", "jane", "jasper", "laurent", "leah", "marcus", "paul", "quil", "renee", "renesmee", "rosalie", "sam", "seth", "victoria",
]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/crepusculo/${key}.webp` : undefined);
/** Recortes dos personagens (PNG sem fundo) em public/images/testes/crepusculo/personagens/<key>.webp. */
const PERSONAGENS = new Set<string>([
  "alec", "alice", "aro", "bella", "billy", "caius", "carlisle", "charlie", "edward", "embry", "emmett", "esme", "jacob", "james", "jane", "jasper", "laurent", "leah", "marcus", "paul", "quil", "renee", "renesmee", "rosalie", "sam", "seth", "victoria",
]);
const personagem = (key: string) => (PERSONAGENS.has(key) ? `/images/testes/crepusculo/personagens/${key}.webp` : undefined);

const q = (id: string, text: string, ops: [string, string][]): Pergunta => ({
  id,
  text,
  options: ops.map(([k, label]) => ({ label, pesos: { [k]: 1 } })),
});

const p = (key: string, name: string, sub: string, color: string, description: string): Categoria => ({
  key,
  name,
  sub,
  emoji: "",
  color,
  description,
  imagem: imagem(key),
  personagem: personagem(key),
});

export const CREPUSCULO_CATEGORIAS: Categoria[] = [
  p(BEL, "Bella Swan", "A humana que escolheu o próprio destino", "#6b7fa8", "Você é [observadora|observador|observadore], reservad{a} e muito mais [corajosa|corajoso|corajose] do que parece. Não liga para ser o centro das atenções, mas quando decide algo, vai até o fim, nem que seja contra o mundo inteiro."),
  p(EDW, "Edward Cullen", "O vampiro que lê mentes", "#8b1a2b", "Você é intens{a}, cult{a} e romântic{a}, com uma alma meio antiga. Pensa demais, se cobra demais e protege quem ama com todas as forças, às vezes até demais."),
  p(JAC, "Jacob Black", "O lobo de La Push", "#a0632b", "Você é calor humano em pessoa. Leal, divertid{a} e impulsiv{a}, faz qualquer um se sentir em casa, ama a sua matilha e não esconde o que sente."),
  p(ALI, "Alice Cullen", "A vampira que vê o futuro", "#c76aa6", "Você é energia, otimismo e estilo. Animad{a} e intuitiv{a}, adora organizar uma festa, dar conselhos de moda e parece sempre saber o que vai acontecer antes de todo mundo."),
  p(ROS, "Rosalie Hale", "A vampira que queria ser humana", "#c9a227", "Você é forte, sincer{a} e não tem medo de dizer o que pensa. Parece fri{a} por fora, mas é ferozmente leal à família e guarda um coração que sonha com uma vida simples."),
  p(CAR, "Carlisle Cullen", "O médico que escolheu a compaixão", "#7a9e8e", "Você é calma, sabedoria e compaixão. Seren{a} e paciente, cuida de todo mundo, acolhe quem não tem para onde ir e acredita que ninguém está condenado a ser o que nasceu."),
  p(REN, "Renesmee Cullen", "A meio-vampira que une dois mundos", "#b5654a", "Você é curiosidade e doçura. Aprende tudo rápido, encanta quem chega perto e tem o dom de unir pessoas que pareciam não ter nada em comum."),
  p(ESM, "Esme Cullen", "O coração da família Cullen", "#c48a5a", "Você é acolhimento puro. [Carinhosa|Carinhoso|Carinhose] e criativ{a}, transforma qualquer lugar num lar e ama sem pedir nada em troca, como se todo mundo fosse da família."),
  p(JAS, "Jasper Hale", "O vampiro que sente o que os outros sentem", "#8a7a4a", "Você é [calma|calmo|calme] por fora e intens{a} por dentro. Sente o clima de qualquer ambiente, pensa como estrategista e luta todos os dias para ser melhor do que o seu passado."),
  p(EMM, "Emmett Cullen", "O irmão mais forte (e mais divertido)", "#4a6a8a", "Você é força e bom humor. Competitiv{a}, [brincalhona|brincalhão|brincalhone] de coração e sempre pront{a} para uma aposta, transforma qualquer briga em diversão e protege a família sem pensar duas vezes."),
  p(SAM, "Sam Uley", "O alfa da matilha", "#5a4a3a", "Você é responsabilidade e liderança. Carrega o peso das decisões difíceis, protege o seu povo acima de tudo e assume a culpa quando algo dá errado."),
  p(SET, "Seth Clearwater", "O lobo mais gentil de La Push", "#c9a66b", "Você é otimismo e gentileza. Faz amizade com todo mundo, até com quem os outros desconfiam, e acredita de verdade que dá para todos se darem bem."),
  p(LEA, "Leah Clearwater", "A única loba da matilha", "#7a8a9a", "Você é forte, rápid{a} e não tem papas na língua. Já se machucou muito e aprendeu a se proteger, mas por trás da armadura existe alguém leal e muito [corajosa|corajoso|corajose]."),
  p(QUI, "Quil Ateara", "O lobo brincalhão e dedicado", "#d08a3a", "Você é leveza e dedicação. Faz piada de tudo, adora crianças e, quando escolhe cuidar de alguém, cuida para sempre."),
  p(PAU, "Paul Lahote", "O lobo de pavio curto", "#8a3a2a", "Você é pura intensidade. Explode rápido, fala o que pensa e não leva desaforo para casa, mas é leal à matilha e se acalma tão rápido quanto esquenta."),
  p(EMB, "Embry Call", "O amigo leal e silencioso", "#6a7a5a", "Você é lealdade sem barulho. Discret{a} e [observadora|observador|observadore], está sempre ao lado dos amigos, fala pouco e aparece quando mais precisam."),
  p(ARO, "Aro", "O líder carismático dos Volturi", "#6a1a2a", "Você é carisma e ambição. Encanta todo mundo com a sua curiosidade, adora conhecer pessoas talentosas e sempre sabe mais do que deixa transparecer."),
  p(CAI, "Caius", "O Volturi das regras", "#3a3a4a", "Você é firmeza e disciplina. Acredita que regras existem para ser cumpridas, não tem paciência para desculpas e mantém tudo sob controle."),
  p(MAR, "Marcus", "O Volturi que enxerga os laços", "#5a5a6a", "Você é profundidade e melancolia. Percebe os laços entre as pessoas antes de todo mundo, fala pouco e carrega uma saudade que ninguém entende direito."),
  p(JAN, "Jane", "A guarda mais temida dos Volturi", "#7a1f2b", "Você é lealdade absoluta e intensidade. Parece frágil, mas ninguém se atreve a te desafiar duas vezes, e quem você escolhe seguir tem você até o fim."),
  p(ALE, "Alec", "O gêmeo silencioso dos Volturi", "#3a2a3a", "Você é calma e eficiência. Fala pouco, faz o que precisa ser feito sem alarde e prefere observar do que ser o centro das atenções."),
  p(JAM, "James", "O rastreador", "#4a3a2a", "Você é foco e competitividade. Ama um desafio, não desiste de uma pista e transforma qualquer coisa num jogo que precisa vencer."),
  p(VIC, "Victoria", "A vampira que ninguém alcança", "#c0451f", "Você é instinto e lealdade intensa. Escapa de qualquer situação, nunca esquece quem ama e vai até o fim pelo que sente."),
  p(LAU, "Laurent", "O diplomata nômade", "#6a5a3a", "Você é jogo de cintura. Elegante e [diplomática|diplomático|diplomátique], sabe conversar com qualquer um, avalia o terreno antes de agir e sempre encontra uma saída."),
  p(CHA, "Charlie Swan", "O chefe de polícia de Forks", "#5a6a7a", "Você é proteção de poucas palavras. Simples, honest{a} e [protetora|protetor|protetore], demonstra amor com atitudes, adora uma pescaria e nunca deixa faltar nada para quem ama."),
  p(REE, "Renée", "O espírito livre", "#e09a5a", "Você é liberdade e entusiasmo. Muda de hobby toda semana, ama o sol e a aventura e vive cada dia como uma novidade, com um coração enorme."),
  p(BIL, "Billy Black", "O guardião das lendas quileutes", "#7a5a3a", "Você é sabedoria e tradição. Guarda as histórias da sua família, dá conselhos certeiros e sabe que o passado ensina a cuidar do futuro."),
];

export const CREPUSCULO_PERGUNTAS: Pergunta[] = [
  q("fds", "Como é um fim de semana bom para você?", [
    ["jacob", "Mexendo em alguma coisa na garagem, com um amigo do lado e música alta."],
    ["charlie", "Sozinh{a} no silêncio, de preferência perto da água, sem conversa."],
    ["carlisle", "Ajudando alguém que precisa. Folga para mim é ser útil."],
    ["renee", "Começando um passatempo novo que eu provavelmente vou largar."],
    ["quil", "Cuidando de uma criança da família e brincando junto."],
  ]),
  q("decide", "Num grupo, como você toma decisões?", [
    ["aro", "Escuto todos com interesse e no fim faço o que eu já queria."],
    ["laurent", "Fico do lado de quem parece que vai ganhar."],
    ["caius", "Sigo a regra. Se tiver punição, que seja exemplar."],
    ["charlie", "Falo pouco, mas quando falo, está decidido."],
    ["marcus", "Deixo os outros decidirem. Já não me importo tanto."],
  ]),
  q("defeito", "Qual é o seu pior defeito?", [
    ["seth", "Confio rápido demais em quem acabei de conhecer."],
    ["aro", "Coleciono pessoas interessantes como se fossem objetos."],
    ["leah", "Machuco com palavras antes que me machuquem."],
    ["laurent", "Penso primeiro em salvar a minha pele."],
    ["paul", "Perco a cabeça por qualquer coisa."],
  ]),
  q("presente", "Que tipo de presente você costuma dar?", [
    ["bella", "Algo simples e prático, e fico sem graça na hora de entregar."],
    ["marcus", "Quase nunca dou presente. Não levo jeito para isso."],
    ["quil", "Algo feito com paciência, pensando na pessoa o tempo todo."],
    ["laurent", "Algo elegante, que causa boa impressão."],
    ["paul", "Algo que eu escolhi no impulso, na última hora."],
  ]),
  q("dom", "Que habilidade você tem e quase ninguém percebe?", [
    ["edward", "Sei o que as pessoas estão pensando só de olhar."],
    ["embry", "Passo despercebid{a} e escuto tudo."],
    ["alice", "Sinto quando uma coisa vai dar errado antes de dar."],
    ["victoria", "Sei a hora exata de sumir de uma situação."],
    ["renesmee", "Aprendo qualquer coisa numa velocidade assustadora."],
  ]),
  q("amizade", "Como você é como amig{a}?", [
    ["alice", "A pessoa que adota você antes mesmo de te conhecer direito."],
    ["embry", "Quiet{a}, mas fiel. Fico até o fim."],
    ["sam", "A pessoa que assume a responsabilidade pelo grupo inteiro."],
    ["aro", "[Encantadora|Encantador|Encantadore], e sempre querendo saber mais sobre você."],
    ["seth", "Sempre de bom humor e do lado de todo mundo."],
  ]),
  q("desafio", "Alguém te desafia publicamente. O que você faz?", [
    ["rosalie", "Respondo com um olhar que encerra a conversa."],
    ["caius", "Faço essa pessoa se arrepender, para servir de exemplo."],
    ["jasper", "Calculo a situação inteira antes de mover um músculo."],
    ["james", "Fico animad{a}. Agora virou um jogo."],
    ["emmett", "Aceito rindo, e já apostando quanto vou ganhar."],
  ]),
  q("mundos", "Você precisa escolher entre duas pessoas que ama e que estão brigando. Você…", [
    ["bella", "Tento ficar com as duas, mesmo que isso me rasgue por dentro."],
    ["sam", "Escolho o que for melhor para o grupo, mesmo que me custe."],
    ["rosalie", "Digo exatamente o que penso dos dois lados."],
    ["leah", "Me afasto de tudo. Não vou sofrer de novo."],
    ["carlisle", "Busco um acordo em que ninguém precise perder."],
  ]),
  q("clima", "Qual destes dias combina com o seu humor mais comum?", [
    ["bella", "Nublado e silencioso. Prefiro passar despercebid{a}."],
    ["marcus", "Cinzento e parado. Nada me empolga muito."],
    ["esme", "Ameno, com cheiro de comida caseira."],
    ["billy", "De chuva leve, perfeito para contar histórias antigas."],
    ["sam", "Pesado, com muita coisa nas costas."],
  ]),
  q("amor", "Como você ama?", [
    ["edward", "Intensamente, e morrendo de medo de fazer mal a quem amo."],
    ["james", "Do jeito que caço objetivos: até o fim."],
    ["jacob", "Abertamente, sem esconder nada, mesmo quando não sou correspondid{a}."],
    ["billy", "Com lealdade de décadas, mesmo depois que a pessoa se foi."],
    ["esme", "Cuidando. Alimentando. Fazendo um lar."],
  ]),
  q("briga", "Dois amigos estão a ponto de brigar feio. Você…", [
    ["jacob", "Entro no meio, esquentad{a}, e talvez piore as coisas."],
    ["seth", "Tento fazer os dois rirem para baixar a tensão."],
    ["carlisle", "Falo com calma e lembro o que os dois têm em comum."],
    ["laurent", "Saio de fininho. Não é problema meu."],
    ["sam", "Dou a palavra final, e os dois obedecem."],
  ]),
  q("morar", "Como seria a sua casa?", [
    ["renesmee", "Cheia de gente que me ama e me mima."],
    ["charlie", "Pequena, prática, com uma poltrona e uma TV."],
    ["esme", "Restaurada por mim, com cada cômodo pensado."],
    ["renee", "Ensolarada, cheia de coisas inacabadas."],
    ["victoria", "Não tenho casa. Estou sempre em movimento."],
  ]),
  q("importa", "O que mais importa para você?", [
    ["quil", "Proteger quem depende de mim, por quanto tempo for."],
    ["renee", "Ser feliz agora. Amanhã a gente vê."],
    ["caius", "Ordem. Sem ela, tudo desmorona."],
    ["billy", "Que as tradições da minha família não se percam."],
    ["marcus", "Já importou muita coisa. Hoje, só a memória de alguém."],
  ]),
  q("papel", "Qual papel você ocupa na sua família ou grupo de amigos?", [
    ["carlisle", "Quem todo mundo procura para um conselho."],
    ["james", "Quem some e volta sem explicar nada."],
    ["emmett", "Quem faz todo mundo rir, mesmo no pior momento."],
    ["billy", "Quem guarda as histórias de todo mundo."],
    ["leah", "Quem fala o que ninguém tem coragem de falar."],
  ]),
  q("festa", "Numa festa, onde você está?", [
    ["edward", "Num canto, observando, querendo ir embora."],
    ["aro", "No centro, como anfitri[ã|ão|ão] de todos."],
    ["alice", "Fui eu que organizei. E está perfeito."],
    ["victoria", "Entrei sem ser convidad{a}. E ninguém viu quando saí."],
    ["emmett", "Desafiando alguém para uma queda de braço."],
  ]),
  q("esporte", "Num jogo entre amigos, como você se comporta?", [
    ["alice", "Já sei quem vai ganhar antes de começar."],
    ["paul", "Brigo com o juiz, com o time e comigo mesm{a}."],
    ["emmett", "Jogo para ganhar, mas ganhar rindo."],
    ["embry", "Faço a minha parte em silêncio. Ninguém me nota, mas eu resolvo."],
    ["quil", "Jogo para divertir quem está assistindo."],
  ]),
  q("irrita", "O que te irrita de verdade?", [
    ["renesmee", "Que me tratem como criança."],
    ["embry", "Gente fazendo fofoca sobre a minha família."],
    ["jasper", "Ambiente com muita gente nervosa ao mesmo tempo."],
    ["charlie", "Ter que falar sobre sentimentos."],
    ["paul", "Ser provocad{a}. Eu sempre caio."],
  ]),
  q("frase", "Qual destas frases é a sua cara?", [
    ["renesmee", "Quero entender tudo, e rápido."],
    ["victoria", "Eu não esqueço."],
    ["jasper", "Sinto o clima de um lugar antes de entrar nele."],
    ["renee", "Já mudei de ideia três vezes hoje, e tudo bem."],
    ["seth", "Todo mundo tem um lado bom."],
  ]),
  q("medo", "O que mais te assusta?", [
    ["bella", "Ser um peso para quem eu amo."],
    ["leah", "Ser trocad{a} de novo."],
    ["rosalie", "Nunca ter a vida que eu imaginei para mim."],
    ["james", "O tédio. Uma vida sem desafio."],
    ["esme", "Perder um filho, de sangue ou de coração."],
  ]),
  q("musica", "Que tipo de música toca na sua cabeça?", [
    ["edward", "Piano clássico, melancólico, de madrugada."],
    ["jasper", "Algo antigo e calmo, de outra época."],
    ["jacob", "Rock alto, com o vidro do carro aberto."],
    ["caius", "Algo solene, quase militar."],
    ["rosalie", "Algo dramático e elegante, que preenche a sala."],
  ]),
  q("lealdade", "Alguém em quem você confia muito te pede algo que você acha errado. O que faz?", [
    ["jane", "Faço, e faço bem feito. Quem eu sigo não erra."],
    ["alec", "Faço sem discutir. Não é minha função questionar."],
    ["aro", "Faço, mas tiro alguma vantagem disso para mim."],
    ["sam", "Recuso, mesmo que custe a minha posição no grupo."],
    ["embry", "Obedeço calad{a}, e penso nisso por semanas."],
  ]),
  q("irmaos", "Como é a sua relação com irmãos, primos ou quem cresceu com você?", [
    ["jane", "Somos inseparáveis. Contra o mundo, sempre juntos."],
    ["alec", "Fico na sombra dessa pessoa. E tudo bem para mim."],
    ["leah", "Brigamos o tempo todo, mas ninguém mexe com a minha família."],
    ["seth", "Sou quem tenta fazer todo mundo se dar bem."],
    ["jasper", "Demorei a me sentir parte da família, mas hoje eu protejo todos."],
  ]),
  q("silencio", "Num lugar cheio e barulhento, você…", [
    ["jane", "Encaro quem está fazendo barulho até a pessoa parar."],
    ["alec", "Me desligo de tudo e fico só observando."],
    ["charlie", "Procuro um canto com TV e fico quiet{a}."],
    ["edward", "Me sinto sufocad{a} com os pensamentos de todo mundo e vou embora."],
    ["caius", "Reclamo da falta de ordem."],
  ]),
  q("aparencia", "As pessoas costumam te subestimar. Por quê?", [
    ["jane", "Porque pareço frágil, e ninguém espera o que eu sou capaz de fazer."],
    ["bella", "Porque sou quiet{a} e desastrad{a}, mas sou mais teimos{a} do que pareço."],
    ["alice", "Porque sou pequen{a} e animad{a}, e esquecem que eu vejo longe."],
    ["victoria", "Porque fujo, e acham que é medo. É estratégia."],
    ["renee", "Porque sou distraíd{a}, mas sei muito bem o que quero da vida."],
  ]),
  q("dor", "Alguém te machuca de propósito. Qual é a sua reação?", [
    ["jane", "Devolvo, e faço questão de que doa mais."],
    ["esme", "Perdoo, mas fico um tempo me recuperando em silêncio."],
    ["paul", "Explodo na hora."],
    ["james", "Agora virou pessoal. E eu não paro até ganhar."],
    ["quil", "Engulo e penso em quem depende de mim antes de reagir."],
  ]),
  q("frieza", "Como os outros te veem quando não te conhecem?", [
    ["alec", "Fri{a} e distante, mas educad{a}."],
    ["jacob", "Simpátic{a} e escancarad{a}, um livro aberto."],
    ["carlisle", "Calm{a} e confiável, alguém a quem pedir ajuda."],
    ["emmett", "[Grandalhona|Grandalhão|Grandalhone] e [brincalhona|brincalhão|brincalhone], impossível de levar a sério."],
    ["laurent", "Elegante, mas difícil de saber de que lado está."],
  ]),
  q("ordem", "O que você faria se pudesse mandar por um dia?", [
    ["alec", "Faria o que me pedissem, com perfeição. Mandar não é comigo."],
    ["renesmee", "Juntaria todo mundo que eu amo num lugar só."],
    ["billy", "Contaria as histórias antigas para os mais novos não esquecerem."],
    ["marcus", "Nada. Deixaria tudo do jeito que está."],
    ["rosalie", "Faria tudo do meu jeito, e todo mundo ia ver que eu tinha razão."],
  ]),
];

export const CREPUSCULO: TesteDef = {
  id: "crepusculo",
  titulo: "Crepúsculo",
  pergunta: "Quem você seria em Crepúsculo?",
  descricao: "Os Cullen, a matilha de La Push, os Volturi, os nômades e a família Swan: descubra com quem você mais se parece entre 25 personagens de Forks.",
  emoji: "",
  cor: "#8b1a2b",
  formato: "categorias",
  grupo: "universo",
  usaGenero: true,
  categorias: CREPUSCULO_CATEGORIAS,
  aviso: "Não tem relação com Stephenie Meyer nem com os estúdios dos filmes. Crepúsculo pertence aos seus donos.",
  montar: (rand) => montarCategorias(CREPUSCULO_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularCategorias(escolhas, CREPUSCULO_CATEGORIAS.map((c) => c.key));
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
