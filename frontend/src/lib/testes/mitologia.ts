/**
 * Teste "Qual criatura mitológica você seria?". Formato "categorias".
 * Perguntas originais sobre o jeito de ser: 30 perguntas × 4 opções.
 * São 20 criaturas, e as combinações de cada pergunta foram montadas para que cada uma apareça exatamente 6 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const FEN = "fenix", DRA = "dragao", GRI = "grifo", PEG = "pegaso", SER = "sereia", UNI = "unicornio", MIN = "minotauro", ESF = "esfinge", KIT = "kitsune", HID = "hidra";
const CEN = "centauro", VAL = "valquiria", KEL = "kelpie", HIP = "hipogrifo", CER = "cerbero", SAL = "serpente", QUI = "quimera", LEV = "leviata", ROC = "roc", BAN = "banshee";

/** Ilustrações já salvas em public/images/testes/mitologia/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([FEN, DRA, GRI, PEG, SER, UNI, MIN, ESF, KIT, HID, CEN, VAL, KEL, HIP, CER, SAL, QUI, LEV, ROC, BAN]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/mitologia/${key}.webp` : undefined);

const q = (id: string, text: string, ops: [string, string][]): Pergunta => ({
  id,
  text,
  options: ops.map(([k, label]) => ({ label, pesos: { [k]: 1 } })),
});

const criatura = (key: string, name: string, sub: string, color: string, description: string): Categoria => ({ key, name, sub, emoji: "", color, description, imagem: imagem(key) });

export const MITOLOGIA_CATEGORIAS: Categoria[] = [
  criatura(FEN, "Fênix", "Renasce das próprias cinzas", "#e0582b", "Você já caiu e se levantou mais vezes do que conta. Resiliente e esperanços{a}, transforma cada fim num recomeço e ilumina quem está por perto com a sua vontade de seguir em frente."),
  criatura(DRA, "Dragão", "Poder, orgulho e um tesouro guardado", "#c0392b", "Você é intens{a}, [poderosa|poderoso|poderose] e um pouco orgulhos{a}. Guarda com unhas e dentes o que é seu, inclusive as pessoas que ama, e quando se irrita todo mundo fica sabendo."),
  criatura(GRI, "Grifo", "O guardião nobre e leal", "#c9a227", "Você é coragem e lealdade. Metade águia, metade leão, tem a visão de longe e a força de perto: protege o que é valioso e nunca abandona quem confia em você."),
  criatura(PEG, "Pégaso", "Liberdade e inspiração", "#7ab0e0", "Você é [sonhadora|sonhador|sonhadore] e livre. Precisa de espaço para voar, inspira os outros com as suas ideias e tem uma leveza que faz todo mundo acreditar que dá para chegar mais alto."),
  criatura(SER, "Sereia", "O mistério que encanta", "#2fa39a", "Você é charme, emoção e mistério. Profund{a} como o mar, encanta sem esforço, sente tudo com intensidade e tem um mundo inteiro dentro de si que pouca gente conhece."),
  criatura(UNI, "Unicórnio", "A bondade rara que cura", "#c78ad6", "Você é rar{a} e de coração puro. Gentil e sensível, acredita no melhor das pessoas e tem um jeito de cuidar que faz qualquer ferida doer menos."),
  criatura(MIN, "Minotauro", "A força que vive no labirinto", "#8b5a2b", "Você é forte, teimos{a} e muito mais profund{a} do que parece. Às vezes se fecha no próprio labirinto, mas quem consegue chegar até você descobre uma lealdade sem tamanho."),
  criatura(ESF, "Esfinge", "A guardiã dos enigmas", "#d4a017", "Você é sabedoria e mistério. Pensa antes de falar, adora uma boa pergunta e não deixa ninguém passar sem provar que merece a sua confiança."),
  criatura(KIT, "Kitsune", "A raposa esperta de muitas caudas", "#e08a30", "Você é espert{a}, travess{a} e muito adaptável. Muda de estratégia num piscar de olhos, adora uma brincadeira e é ferozmente leal a quem conquista o seu coração."),
  criatura(HID, "Hidra", "Corta uma cabeça, nascem duas", "#3a8f5a", "Você não desiste nunca. Cada problema te deixa mais forte, você dá conta de mil coisas ao mesmo tempo e quanto mais tentam te derrubar, mais você cresce."),
  criatura(CEN, "Centauro", "Metade instinto, metade sabedoria", "#a0703a", "Você junta o selvagem e o sábio. Livre e [observadora|observador|observadore], aprende com a natureza, ensina com paciência e é a pessoa que todo mundo procura quando precisa de um bom conselho."),
  criatura(VAL, "Valquíria", "A guerreira que escolhe os bravos", "#8fa3b8", "Você é coragem com honra. Luta pelo que é justo, não foge de uma batalha e reconhece de longe quem tem valor de verdade. Quem tem você ao lado nunca luta sozinho."),
  criatura(KEL, "Kelpie", "O cavalo d'água encantador e indomável", "#2f6f7f", "Você é charme e perigo na mesma medida. Encanta quem chega perto, ninguém consegue te domar e por trás da calma da superfície existe uma correnteza que pouca gente aguenta."),
  criatura(HIP, "Hipogrifo", "O orgulho que exige respeito", "#b08a5a", "Você é nobre e orgulhos{a}. Trata todo mundo com educação e espera o mesmo de volta: quem te respeita ganha uma lealdade enorme, quem te desrespeita dificilmente tem segunda chance."),
  criatura(CER, "Cérbero", "O guardião dos portões", "#7a3a2a", "Você é proteção em estado puro. Desconfiad{a} com quem não conhece e feroz com quem ameaça os seus, fica de guarda mesmo quando ninguém agradece, e ninguém passa sem a sua permissão."),
  criatura(SAL, "Serpente Alada", "A paciência que observa tudo", "#4caf7a", "Você é paciência e estratégia. Observa em silêncio, guarda segredos como ninguém e espera o momento certo para agir. Quando age, é sempre no ponto exato."),
  criatura(QUI, "Quimera", "Tudo ao mesmo tempo", "#d9822b", "Você é um pouco de tudo: leão, cabra e serpente na mesma pessoa. Intens{a}, imprevisível e chei{a} de facetas, muda de humor e de interesse sem aviso, e é exatamente isso que te faz únic{a}."),
  criatura(LEV, "Leviatã", "A força imensa das profundezas", "#1f4f8f", "Você é calma por fora e tempestade por dentro. Tem uma força enorme que quase nunca precisa mostrar, gosta da própria companhia e é profund{a} como o fundo do oceano."),
  criatura(ROC, "Roc", "A ave gigante que vê tudo do alto", "#b07a3a", "Você pensa grande. Enxerga o todo enquanto os outros olham o detalhe, sonha alto e vai longe, e a sua ambição faz qualquer horizonte parecer pequeno."),
  criatura(BAN, "Banshee", "A alma que pressente", "#9ab0c8", "Você é sensível e intuitiv{a}. Sente as coisas antes de elas acontecerem, carrega as memórias de quem já passou pela sua vida e tem uma melancolia bonita que poucos entendem."),
];

export const MITOLOGIA_PERGUNTAS: Pergunta[] = [
  q("problema", "Um problema sério aparece. Qual é a sua primeira reação?", [
    ["dragao", "Defendo o que é meu antes de qualquer outra coisa."],
    ["minotauro", "Fico com raiva, e a raiva me dá força para enfrentar."],
    ["grifo", "Protejo quem está perto, depois penso no resto."],
    ["sereia", "Uso a conversa: convenço quem precisa ser convencido."],
  ]),
  q("noite", "Uma noite sem sono. No que você pensa?", [
    ["grifo", "Se todo mundo que eu amo está seguro."],
    ["minotauro", "Em como as pessoas me entendem errado."],
    ["sereia", "Em alguém que eu não deveria estar pensando."],
    ["unicornio", "Em como o mundo poderia ser mais bonito."],
  ]),
  q("lugar", "Onde você se sente livre?", [
    ["pegaso", "No alto, com o vento no rosto."],
    ["hidra", "Em qualquer lugar onde eu possa fazer mil coisas ao mesmo tempo."],
    ["unicornio", "Num lugar intocado, que pouca gente conhece."],
    ["esfinge", "Numa biblioteca silenciosa, cheia de perguntas."],
  ]),
  q("sonho", "O que você pediria a uma estrela cadente?", [
    ["fenix", "Recomeçar quantas vezes for preciso e sair cada vez melhor."],
    ["hidra", "Ser capaz de fazer tudo, sem depender de ninguém."],
    ["pegaso", "Inspirar alguém a criar algo bonito."],
    ["kitsune", "Viver mil vidas diferentes numa só."],
  ]),
  q("defeito", "Qual é o seu lado mais difícil?", [
    ["fenix", "Às vezes, preciso queimar tudo para recomeçar."],
    ["kitsune", "Minto por diversão, só para ver no que dá."],
    ["unicornio", "Sou idealista e me decepciono fácil."],
    ["minotauro", "Fico pres{a} nos meus próprios pensamentos."],
  ]),
  q("poder", "Se pudesse ter um dom, qual seria?", [
    ["dragao", "Ser impossível de vencer."],
    ["hidra", "Estar em vários lugares ao mesmo tempo."],
    ["pegaso", "Chegar a qualquer lugar num instante."],
    ["kitsune", "Virar quem eu quisesse, quando quisesse."],
  ]),
  q("grupo", "No seu grupo, você é quem…", [
    ["fenix", "Já caiu muitas vezes e sempre levantou."],
    ["hidra", "Faz várias coisas ao mesmo tempo e não desiste nunca."],
    ["grifo", "Protege todo mundo e é quem mais tem lealdade."],
    ["pegaso", "Traz as ideias mais criativas."],
  ]),
  q("frase", "Qual destas frases é a sua cara?", [
    ["fenix", "Isso também vai passar."],
    ["kitsune", "Por que fazer do jeito óbvio?"],
    ["pegaso", "Deixa eu ir, eu volto."],
    ["esfinge", "Responda primeiro a minha pergunta."],
  ]),
  q("tesouro", "O que você guarda com mais cuidado?", [
    ["dragao", "Tudo o que eu conquistei."],
    ["kitsune", "Meus segredos."],
    ["sereia", "Minhas memórias mais bonitas."],
    ["esfinge", "O que eu sei e ninguém mais sabe."],
  ]),
  q("medo", "O que te faria perder o sono?", [
    ["sereia", "Ser amad{a} só pela aparência."],
    ["esfinge", "Encontrar alguém mais esperto que eu."],
    ["unicornio", "Perder a minha inocência."],
    ["minotauro", "Ficar pres{a} num lugar sem saída."],
  ]),
  q("elogio", "Qual elogio te toca?", [
    ["dragao", "Você é imponente."],
    ["esfinge", "Você é a pessoa mais sábia que eu conheço."],
    ["pegaso", "Você me inspira."],
    ["minotauro", "Por trás dessa força, você tem um bom coração."],
  ]),
  q("conflito", "No meio de um conflito, você…", [
    ["fenix", "Perco tudo, e depois volto mais forte."],
    ["esfinge", "Faço uma pergunta que desmonta a pessoa."],
    ["grifo", "Fico entre os dois para ninguém se machucar."],
    ["minotauro", "Avanço sem pensar."],
  ]),
  q("fase-ruim", "Numa fase ruim, você…", [
    ["fenix", "Sei que vou sair dela renovad{a}."],
    ["hidra", "Para cada problema que resolvo, surgem dois, mas eu sigo."],
    ["sereia", "Me escondo e só volto quando estou pront{a}."],
    ["unicornio", "Procuro algo bonito para me apegar."],
  ]),
  q("presente", "Que presente você daria?", [
    ["dragao", "Algo raro e valioso."],
    ["unicornio", "Algo puro e simples, com muito carinho."],
    ["grifo", "Algo que proteja a pessoa."],
    ["sereia", "Uma música que eu escolhi para ela."],
  ]),
  q("amizade", "Como você é como amig{a}?", [
    ["dragao", "[Protetora|Protetor|Protetore] do que é meu, e meus amigos são meus."],
    ["hidra", "Impossível de se livrar."],
    ["grifo", "Leal até o fim."],
    ["kitsune", "Divertid{a}, chei{a} de surpresas."],
  ]),
  q("manha", "Como é a sua manhã ideal?", [
    [CEN, "Uma caminhada no mato, pensando na vida."],
    [VAL, "Treino puxado antes de todo mundo acordar."],
    [KEL, "Um mergulho gelado, sem avisar ninguém."],
    [HIP, "Tudo no meu ritmo, e ai de quem me apressar."],
  ]),
  q("porta", "Alguém bate na sua porta tarde da noite. Você…", [
    [CER, "Só abro depois de saber exatamente quem é."],
    [SAL, "Observo pela janela, em silêncio, antes de decidir."],
    [QUI, "Abro de uma vez, pront{a} para o que vier."],
    [LEV, "Nem me mexo: quem precisa de mim sabe o caminho."],
  ]),
  q("viagem", "Numa viagem, o que você mais gosta de fazer?", [
    [ROC, "Subir no ponto mais alto para ver tudo lá de cima."],
    [BAN, "Visitar lugares antigos, cheios de histórias."],
    [CEN, "Me perder na natureza e aprender com quem mora ali."],
    [CER, "Cuidar para que ninguém do grupo se perca."],
  ]),
  q("objetivo", "Quando você quer muito uma coisa, você…", [
    [VAL, "Luto por ela com honra, sem atalho."],
    [SAL, "Espero o momento certo, por mais que demore."],
    [ROC, "Miro alto, bem mais alto do que pediram."],
    [KEL, "Encanto quem estiver no caminho até conseguir."],
  ]),
  q("ofensa", "Alguém te tratou com grosseria. O que acontece?", [
    [HIP, "Acabou: respeito perdido não volta fácil."],
    [QUI, "Depende do dia: posso rir, chorar ou explodir."],
    [BAN, "Não falo nada, mas sinto por dias."],
    [LEV, "Fico calm{a} por fora, com uma tempestade por dentro."],
  ]),
  q("conselho", "Alguém pede um conselho seu. Você…", [
    [CEN, "Conto o que aprendi e deixo a pessoa decidir."],
    [SAL, "Faço as perguntas certas até ela achar a resposta sozinha."],
    [BAN, "Digo o que sinto que vai acontecer, e quase sempre acerto."],
    [HIP, "Falo com franqueza, mesmo que doa."],
  ]),
  q("lideranca", "Se você liderasse um grupo, estaria…", [
    [VAL, "Na linha de frente, sempre."],
    [CER, "Vigiando a entrada para nada de ruim chegar."],
    [LEV, "No fundo, calm{a}, e ninguém ousaria me desafiar."],
    [ROC, "Lá na frente, enxergando o caminho antes de todo mundo."],
  ]),
  q("esconderijo", "Qual seria o seu esconderijo?", [
    [KEL, "Um lago escuro e fundo, que ninguém tem coragem de atravessar."],
    [QUI, "Uma caverna no alto de um vulcão."],
    [CEN, "Uma clareira na floresta, debaixo das estrelas."],
    [SAL, "Ruínas antigas cobertas de musgo."],
  ]),
  q("lealdade", "O que é lealdade para você?", [
    [HIP, "Respeito dos dois lados, sempre."],
    [CER, "Ficar de guarda, mesmo quando ninguém agradece."],
    [BAN, "Lembrar de quem já foi, mesmo depois que se vai."],
    [VAL, "Lutar ao lado de alguém até o fim."],
  ]),
  q("clima", "Qual clima é a sua cara?", [
    [LEV, "Mar revolto em dia de tempestade."],
    [ROC, "Céu aberto, com vento forte lá em cima."],
    [KEL, "Neblina na beira d'água."],
    [QUI, "Calor de rachar e, de repente, um temporal."],
  ]),
  q("raiva", "Quando você fica com raiva…", [
    [CEN, "Respiro fundo e tento entender antes de agir."],
    [KEL, "Sorrio, e é aí que deviam ter medo."],
    [CER, "Rosno primeiro, para avisar."],
    [QUI, "Viro outra pessoa, e cada vez uma diferente."],
  ]),
  q("admirar", "Que qualidade te conquista numa pessoa?", [
    [VAL, "Coragem de fazer o certo."],
    [HIP, "Educação e respeito."],
    [SAL, "Paciência e inteligência."],
    [LEV, "Força tranquila, sem precisar provar nada."],
  ]),
  q("historia", "Que tipo de história você gostaria de viver?", [
    [ROC, "Uma jornada até o lugar mais longe do mapa."],
    [BAN, "Um mistério antigo, cheio de segredos e assombrações."],
    [CEN, "Uma vida simples, ensinando o que sei a quem chega."],
    [VAL, "Uma lenda de batalha que vão contar por séculos."],
  ]),
  q("desconhecido", "Como você trata quem acabou de conhecer?", [
    [KEL, "Encanto logo de cara, mas ninguém me conhece de verdade."],
    [HIP, "Com educação, e espero o mesmo de volta."],
    [CER, "Com desconfiança, até provar que é de confiança."],
    [SAL, "Observo bastante antes de mostrar qualquer coisa."],
  ]),
  q("emocao", "O que mais te emociona?", [
    [QUI, "Sentir tudo ao mesmo tempo, sem ordem nenhuma."],
    [LEV, "O silêncio do fundo do mar."],
    [ROC, "A vista do alto de uma montanha."],
    [BAN, "Uma música antiga que me lembra alguém."],
  ]),
];

export const MITOLOGIA: TesteDef = {
  id: "mitologia",
  titulo: "Criatura mitológica",
  pergunta: "Qual criatura mitológica você seria?",
  descricao: "Fênix, Dragão, Valquíria, Kitsune, Cérbero, Leviatã e mais 14 criaturas: descubra qual das lendas tem a sua alma.",
  emoji: "",
  cor: "#c9702b",
  formato: "categorias",
  grupo: "universo",
  usaGenero: true,
  categorias: MITOLOGIA_CATEGORIAS,
  aviso: "Inspirado em mitos e lendas de vários povos; é só uma brincadeira.",
  montar: (rand) => montarCategorias(MITOLOGIA_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularCategorias(escolhas, MITOLOGIA_CATEGORIAS.map((c) => c.key));
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
