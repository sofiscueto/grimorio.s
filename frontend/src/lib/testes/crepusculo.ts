/**
 * Teste "Quem você seria em Crepúsculo?" (universo da saga Crepúsculo). Formato "categorias".
 * Perguntas originais: 20 perguntas × 5 opções. São 25 personagens (Cullen, matilha, Volturi, nômades e a família Swan),
 * e as combinações de cada pergunta foram montadas para que cada um apareça exatamente 4 vezes.
 * Palavras que mudam com o gênero vêm marcadas como no Meio-Sangue ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const BEL = "bella", EDW = "edward", JAC = "jacob", ALI = "alice", ROS = "rosalie", CAR = "carlisle";
const REN = "renesmee", ESM = "esme", JAS = "jasper", EMM = "emmett";
const SAM = "sam", SET = "seth", LEA = "leah", QUI = "quil", PAU = "paul", EMB = "embry";
const ARO = "aro", CAI = "caius", MAR = "marcus", JAM = "james", VIC = "victoria", LAU = "laurent";
const CHA = "charlie", REE = "renee", BIL = "billy";

/** Ilustrações já salvas em public/images/testes/crepusculo/<key>.png. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([
  "bella", "edward", "jacob", "alice", "rosalie", "carlisle", "renesmee", "esme", "jasper", "emmett",
  "sam", "seth", "leah", "quil", "paul", "embry",
]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/crepusculo/${key}.png` : undefined);
/** Recortes dos personagens (PNG sem fundo) em public/images/testes/crepusculo/personagens/<key>.png. */
const PERSONAGENS = new Set<string>([]);
const personagem = (key: string) => (PERSONAGENS.has(key) ? `/images/testes/crepusculo/personagens/${key}.png` : undefined);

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
  p(JAM, "James", "O rastreador", "#4a3a2a", "Você é foco e competitividade. Ama um desafio, não desiste de uma pista e transforma qualquer coisa num jogo que precisa vencer."),
  p(VIC, "Victoria", "A vampira que ninguém alcança", "#c0451f", "Você é instinto e lealdade intensa. Escapa de qualquer situação, nunca esquece quem ama e vai até o fim pelo que sente."),
  p(LAU, "Laurent", "O diplomata nômade", "#6a5a3a", "Você é jogo de cintura. Elegante e [diplomática|diplomático|diplomátique], sabe conversar com qualquer um, avalia o terreno antes de agir e sempre encontra uma saída."),
  p(CHA, "Charlie Swan", "O chefe de polícia de Forks", "#5a6a7a", "Você é proteção de poucas palavras. Simples, honest{a} e [protetora|protetor|protetore], demonstra amor com atitudes, adora uma pescaria e nunca deixa faltar nada para quem ama."),
  p(REE, "Renée", "O espírito livre", "#e09a5a", "Você é liberdade e entusiasmo. Muda de hobby toda semana, ama o sol e a aventura e vive cada dia como uma novidade, com um coração enorme."),
  p(BIL, "Billy Black", "O guardião das lendas quileutes", "#7a5a3a", "Você é sabedoria e tradição. Guarda as histórias da sua família, dá conselhos certeiros e sabe que o passado ensina a cuidar do futuro."),
];

export const CREPUSCULO_PERGUNTAS: Pergunta[] = [
  q("fds", "Como seria o seu fim de semana ideal?", [
    [JAC, "Andando de moto pela praia de La Push."],
    [CAR, "Lendo sobre medicina e história, com uma xícara de chá."],
    [QUI, "Brincando na areia com as crianças da família."],
    [CHA, "Pescando num lago, em silêncio."],
    [REE, "Inventando um hobby novo (de novo)."],
  ]),
  q("defeito", "Qual é o seu defeito, com toda a sinceridade?", [
    [SET, "Confio em todo mundo, até em quem não devia."],
    [LEA, "Fico amarg{a} quando me magoam."],
    [PAU, "Perco a cabeça muito rápido."],
    [ARO, "Quero as pessoas mais interessantes sempre ao meu redor."],
    [LAU, "Mudo de lado conforme o vento."],
  ]),
  q("dom", "Se pudesse ter um dom, qual seria?", [
    [EDW, "Ler o pensamento das pessoas."],
    [ALI, "Ver o futuro."],
    [REN, "Mostrar as minhas lembranças só com um toque."],
    [EMB, "Correr pela floresta sem ninguém me ver."],
    [VIC, "Escapar de qualquer armadilha."],
  ]),
  q("desafio", "Diante de um desafio, você…", [
    [ROS, "Encara de cabeça erguida e sem pedir ajuda."],
    [JAS, "Monta uma estratégia, como num campo de batalha."],
    [EMM, "Fica animad{a}: finalmente um pouco de ação!"],
    [CAI, "Exige que as regras sejam cumpridas à risca."],
    [JAM, "Transforma tudo numa caçada e não desiste até vencer."],
  ]),
  q("clima", "Qual clima tem mais a ver com você?", [
    [BEL, "Céu nublado e chuva fina."],
    [ESM, "Uma tarde ensolarada no jardim."],
    [SAM, "Vento forte antes da tempestade."],
    [MAR, "Um entardecer cinza e silencioso."],
    [BIL, "Uma fogueira à noite, com histórias antigas."],
  ]),
  q("briga", "Vampiros e lobos estão prestes a brigar. Você…", [
    [JAC, "Vai para a linha de frente com a matilha."],
    [CAR, "Propõe um acordo de paz."],
    [SAM, "Organiza todo mundo e assume a responsabilidade."],
    [SET, "Tenta fazer amizade com os dois lados."],
    [LAU, "Fica de longe, esperando para ver quem ganha."],
  ]),
  q("importa", "O que mais importa para você?", [
    [QUI, "Cuidar de quem é pequeno e precisa de mim."],
    [CAI, "Ordem e regras."],
    [MAR, "Os laços que unem as pessoas."],
    [REE, "Liberdade para viver cada dia de um jeito."],
    [BIL, "As tradições da minha família."],
  ]),
  q("festa", "Numa festa, você é quem…", [
    [EDW, "Fica num canto observando todo mundo."],
    [ALI, "Organizou tudo, da decoração à lista."],
    [EMM, "Desafia todo mundo para uma queda de braço."],
    [ARO, "Conversa com todos e lembra de cada detalhe."],
    [VIC, "Chega sem ser [notada|notado|notade] e sai antes do fim."],
  ]),
  q("irrita", "Quando alguém te irrita, você…", [
    [REN, "Fica curios{a} para entender por que a pessoa fez aquilo."],
    [JAS, "Respira e tenta acalmar o clima ao redor."],
    [PAU, "Explode na hora."],
    [EMB, "Fica em silêncio e deixa passar."],
    [CHA, "Resmunga baixinho e muda de assunto."],
  ]),
  q("medo", "Qual é o seu maior medo?", [
    [BEL, "Envelhecer enquanto quem eu amo fica igual."],
    [ROS, "Nunca ter a vida que eu queria."],
    [ESM, "Que a minha família se desfaça."],
    [LEA, "Que os outros sintam pena de mim."],
    [JAM, "Uma vida sem nenhum desafio."],
  ]),
  q("musica", "Qual trilha sonora combina com você?", [
    [EDW, "Música clássica no piano."],
    [JAC, "Rock alto no rádio do carro."],
    [ROS, "Algo elegante, de outra época."],
    [JAS, "Uma canção antiga, do século retrasado."],
    [CAI, "Algo grandioso e solene, de órgão."],
  ]),
  q("amizade", "O que você mais valoriza numa amizade?", [
    [ALI, "Entusiasmo e companhia para tudo."],
    [SAM, "Responsabilidade: quem promete, cumpre."],
    [SET, "Que todo mundo seja bem-vindo."],
    [EMB, "Lealdade silenciosa, sem precisar falar."],
    [ARO, "Gente interessante e com talentos raros."],
  ]),
  q("morar", "Onde você gostaria de morar?", [
    [REN, "Num chalé na floresta, perto de quem me ama."],
    [ESM, "Numa casa antiga que eu mesm{a} restaurei."],
    [VIC, "Em lugar nenhum por muito tempo."],
    [CHA, "Na mesma cidadezinha de sempre, onde todo mundo me conhece."],
    [REE, "Numa cidade ensolarada, perto da praia."],
  ]),
  q("presente", "Qual presente você daria?", [
    [BEL, "Uma carta escrita à mão."],
    [QUI, "Um brinquedo feito por mim."],
    [PAU, "Algo prático, sem frescura."],
    [MAR, "Algo antigo, cheio de história."],
    [LAU, "Algo elegante, que abra portas."],
  ]),
  q("papel", "Qual é o seu papel no grupo?", [
    [CAR, "Cuido de todo mundo e dou os conselhos."],
    [EMM, "Animo e topo qualquer brincadeira."],
    [LEA, "Digo as verdades que ninguém quer ouvir."],
    [JAM, "Fico de olho em tudo e sigo qualquer pista."],
    [BIL, "Guardo as histórias e a memória do grupo."],
  ]),
  q("mundos", "Se tivesse que escolher entre dois mundos, você…", [
    [BEL, "Escolheria o que o meu coração mandar, sem medo."],
    [ROS, "Escolheria a vida comum, se pudesse."],
    [CAR, "Tentaria unir os dois."],
    [SAM, "Escolheria o que for melhor para o meu povo."],
    [LEA, "Seguiria o meu próprio caminho, nem que fosse sozinh{a}."],
  ]),
  q("esporte", "Qual esporte você toparia?", [
    [ALI, "Beisebol durante uma tempestade."],
    [EMM, "Luta livre, para mostrar força."],
    [QUI, "Qualquer um que dê para jogar com as crianças."],
    [PAU, "Qualquer um com bastante contato."],
    [EMB, "Corrida longa pela trilha."],
  ]),
  q("decide", "Como você toma decisões?", [
    [ARO, "Penso no que vou ganhar com isso."],
    [CAI, "Sigo a regra, sem exceção."],
    [MAR, "Observo as pessoas e o que as une antes de decidir."],
    [LAU, "Escolho o lado que me deixa mais segur{a}."],
    [CHA, "Do jeito mais simples e honesto."],
  ]),
  q("frase", "Qual frase combina com você?", [
    [REN, "Sou metade de dois mundos e inteir{a} em cada um."],
    [JAS, "Eu sinto o que você sente."],
    [SET, "Somos todos amigos aqui!"],
    [VIC, "Ninguém me alcança."],
    [REE, "A vida é curta demais para um hobby só."],
  ]),
  q("amor", "Como você demonstra amor?", [
    [EDW, "Protegendo, às vezes até demais."],
    [JAC, "Estando sempre por perto, com um sorriso."],
    [ESM, "Cuidando da casa e de quem mora nela."],
    [JAM, "Com uma atenção total, quase obsessiva."],
    [BIL, "Contando histórias e passando o que aprendi."],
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
