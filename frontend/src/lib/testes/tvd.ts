/**
 * Teste "Quem você seria em The Vampire Diaries?". Formato "categorias".
 * Perguntas originais sobre o jeito de ser (não precisa ter visto a série): 28 perguntas × 4 opções.
 * São 14 personagens, e as combinações de cada pergunta foram montadas para que cada um apareça exatamente 8 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const ELE = "elena", STE = "stefan", DAM = "damon", CAR = "caroline", BON = "bonnie", KAT = "katherine", ALA = "alaric", MAT = "matt";
const TYL = "tyler", JER = "jeremy", SIL = "silas", VIC = "vicki", JEN = "jenna", ENZ = "enzo";
const TODOS = [ELE, STE, DAM, CAR, BON, KAT, ALA, MAT, TYL, JER, SIL, VIC, JEN, ENZ];

/** Medalhões em public/images/testes/tvd/<key>.webp. Ao salvar um novo, acrescente aqui. */
const IMAGENS = new Set<string>(TODOS);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/tvd/${key}.webp` : undefined);
/** Recortes dos personagens (sem fundo) em public/images/testes/tvd/personagens/<key>.webp. */
const PERSONAGENS = new Set<string>(TODOS);
const personagem = (key: string) => (PERSONAGENS.has(key) ? `/images/testes/tvd/personagens/${key}.webp` : undefined);

const q = (id: string, text: string, ops: [string, string][]): Pergunta => ({
  id,
  text,
  options: ops.map(([k, label]) => ({ label, pesos: { [k]: 1 } })),
});

export const TVD_CATEGORIAS: Categoria[] = [
  {
    key: ELE,
    imagem: imagem(ELE),
    personagem: personagem(ELE),
    name: "Elena",
    sub: "O coração que coloca todo mundo antes de si",
    emoji: "",
    color: "#a0522d",
    description: "Você sente tudo com intensidade e faria qualquer coisa por quem ama, até se colocar em risco. Escreve, pensa, se preocupa demais, e mesmo assim encontra força nos piores momentos.",
  },
  {
    key: STE,
    imagem: imagem(STE),
    personagem: personagem(STE),
    name: "Stefan",
    sub: "Gentil, leal e em guerra com o próprio lado sombrio",
    emoji: "",
    color: "#3d7a5a",
    description: "Você é gentil, reflexiv{a} e muito leal, sempre tentando fazer o certo. Por dentro, carrega um lado intenso que mantém sob controle com muita disciplina, e isso faz de você alguém profund{a}.",
  },
  {
    key: DAM,
    imagem: imagem(DAM),
    personagem: personagem(DAM),
    name: "Damon",
    sub: "Sarcástico por fora, apaixonado por dentro",
    emoji: "",
    color: "#2a2a3a",
    description: "Você tem resposta afiada para tudo e finge que não liga para nada. Mas quem chega perto descobre alguém que ama com uma intensidade enorme e que faria o impossível pelas poucas pessoas que deixa entrar.",
  },
  {
    key: CAR,
    imagem: imagem(CAR),
    personagem: personagem(CAR),
    name: "Caroline",
    sub: "A organizadora que virou a mais forte",
    emoji: "",
    color: "#e2a83a",
    description: "Você organiza tudo, tem uma lista para cada coisa e um coração enorme. Já foi subestimad{a}, mas descobriu uma força que ninguém imaginava e se tornou a pessoa que segura todo mundo.",
  },
  {
    key: BON,
    imagem: imagem(BON),
    personagem: personagem(BON),
    name: "Bonnie",
    sub: "A amiga que se sacrifica em silêncio",
    emoji: "",
    color: "#8e3fbf",
    description: "Você é a amiga que sempre aparece, mesmo quando ninguém pergunta como você está. Tem uma força interior enorme, uma lealdade sem tamanho e um jeito de resolver o impossível com muita coragem.",
  },
  {
    key: KAT,
    imagem: imagem(KAT),
    personagem: personagem(KAT),
    name: "Katherine",
    sub: "Sobrevivente, esperta e sempre um passo à frente",
    emoji: "",
    color: "#7a1c2e",
    description: "Você é estratégia, charme e instinto de sobrevivência. Confiante e independente, sabe exatamente o que quer e sempre tem um plano B (e um C). Por trás da pose, só quer nunca mais se sentir vulnerável.",
  },
  {
    key: ALA,
    imagem: imagem(ALA),
    personagem: personagem(ALA),
    name: "Alaric",
    sub: "O professor que vira família",
    emoji: "",
    color: "#5a6b8a",
    description: "Você é o adulto responsável do grupo (mesmo quando não queria ser). Sábi{a}, com humor seco e muita paciência, ensina, protege e acaba virando a família de quem precisa de uma.",
  },
  {
    key: MAT,
    imagem: imagem(MAT),
    personagem: personagem(MAT),
    name: "Matt",
    sub: "O humano leal no meio do sobrenatural",
    emoji: "",
    color: "#3a78c2",
    description: "Você é o pé no chão do grupo: simples, honest{a} e [trabalhadora|trabalhador|trabalhadore]. Não tem poder nenhum, mas tem um coração enorme e a coragem de enfrentar tudo sendo só você mesm{a}.",
  },
  {
    key: TYL,
    imagem: imagem(TYL),
    personagem: personagem(TYL),
    name: "Tyler",
    sub: "Esquentado, e aprendendo a domar a própria fera",
    emoji: "",
    color: "#7a5230",
    description: "Você tem pavio curto, orgulho de sobra e uma energia que não cabe em lugar nenhum. Já explodiu mais vezes do que gostaria, mas aprendeu a controlar o próprio gênio, e quem conquista a sua lealdade tem alguém que luta até o fim.",
  },
  {
    key: JER,
    imagem: imagem(JER),
    personagem: personagem(JER),
    name: "Jeremy",
    sub: "O caçador que transformou a dor em coragem",
    emoji: "",
    color: "#4f6b3a",
    description: "Você passou por muita coisa cedo demais e, em vez de quebrar, ficou mais forte. Quiet{a}, artístic{a} e mais corajos{a} do que parece, não gosta de ser tratad{a} como frágil e protege quem ama com unhas e dentes.",
  },
  {
    key: SIL,
    imagem: imagem(SIL),
    personagem: personagem(SIL),
    name: "Silas",
    sub: "Dois mil anos de paciência e um único objetivo",
    emoji: "",
    color: "#34405e",
    description: "Você é determinação em estado puro: quando coloca uma meta na cabeça, nada te desvia. Paciente, persuasiv{a} e sempre um passo à frente, sabe exatamente o que dizer para conseguir o que quer. O desafio é lembrar que as pessoas não são peças do seu plano.",
  },
  {
    key: VIC,
    imagem: imagem(VIC),
    personagem: personagem(VIC),
    name: "Vicki",
    sub: "Rebelde, intensa e cansada de ser ignorada",
    emoji: "",
    color: "#8a3a5e",
    description: "Você é liberdade, intensidade e zero filtro. Vive o agora, não aceita sermão e às vezes escolhe o caminho mais difícil. Por trás da rebeldia, só quer alguém que te veja de verdade e fique.",
  },
  {
    key: JEN,
    imagem: imagem(JEN),
    personagem: personagem(JEN),
    name: "Jenna",
    sub: "A responsável que aprendeu tudo na marra",
    emoji: "",
    color: "#c2703a",
    description: "Você virou o adulto da situação sem manual de instruções, e está se saindo melhor do que acha. Divertid{a}, sincer{a} e meio atrapalhad{a}, improvisa, erra, ri de si mesm{a} e não desiste de cuidar de quem depende de você.",
  },
  {
    key: ENZ,
    imagem: imagem(ENZ),
    personagem: personagem(ENZ),
    name: "Enzo",
    sub: "Charme, ironia e lealdade a quem merece",
    emoji: "",
    color: "#8c6a32",
    description: "Você tem charme, humor irônico e uma lista de histórias que ninguém acredita. Vive com intensidade porque sabe o valor do tempo, e quando escolhe alguém como amig{a}, é para a vida inteira.",
  },
];

export const TVD_PERGUNTAS: Pergunta[] = [
  q("diario", "Como você lida com o que sente?", [
    ["elena", "Escrevo. Colocar no papel me ajuda a entender."],
    ["bonnie", "Guardo para mim e sigo cuidando dos outros."],
    ["stefan", "Remoo em silêncio por muito, muito tempo."],
    ["jeremy", "Desenho. É o jeito que eu tenho de colocar para fora."],
  ]),
  q("ajuda", "Um amigo pede ajuda com algo complicado. Você…", [
    ["stefan", "Ajudo, mesmo que isso me custe caro."],
    ["jenna", "Ajudo, mesmo sem saber direito como. A gente descobre junto."],
    ["caroline", "Monto uma planilha com tudo o que precisa ser feito."],
    ["alaric", "Dou um conselho honesto e de quem já viu muita coisa."],
  ]),
  q("conflito", "Alguém que você ama fez algo imperdoável. E agora?", [
    ["stefan", "Perdoo, mas fico sofrendo calad{a} por muito tempo."],
    ["katherine", "Penso no que eu ganho ficando ou indo embora."],
    ["enzo", "Cobro na mesma moeda. Mas, se a amizade for de verdade, eu volto."],
    ["bonnie", "Me afasto, mesmo que doa. Tenho limites."],
  ]),
  q("medo", "Qual é o seu maior medo?", [
    ["vicki", "Ser invisível para todo mundo."],
    ["caroline", "Ser sempre a segunda opção de alguém."],
    ["matt", "Ficar para trás enquanto todo mundo segue em frente."],
    ["damon", "Descobrir que ninguém escolheria a mim."],
  ]),
  q("festa", "Numa festa, você é quem…", [
    ["damon", "Está no bar, fazendo comentários ácidos."],
    ["alaric", "Está tomando conta de alguém, sem conseguir relaxar."],
    ["vicki", "Dança até o fim e esquece todos os problemas."],
    ["katherine", "Chegou sem convite e virou o centro das atenções."],
  ]),
  q("raiva", "Quando você fica com raiva, o que acontece?", [
    ["caroline", "Fico mais organizad{a} e mais [mandona|mandão|mandone]."],
    ["tyler", "Explodo. Depois me arrependo, mas na hora não seguro."],
    ["katherine", "Sorrio, e planejo."],
    ["elena", "Choro, desabafo, e depois volto a pensar nos outros."],
  ]),
  q("segredo", "Um amigo te conta um segredo pesado. Você…", [
    ["caroline", "Guardo, mas é muito difícil não contar para ninguém."],
    ["matt", "Guardo. Sou tipo um cofre."],
    ["bonnie", "Guardo e tento descobrir como ajudar."],
    ["silas", "Guardo, e uso na hora certa."],
  ]),
  q("frase", "Qual destas frases é a sua cara?", [
    ["matt", "Eu sou a pessoa normal no meio do caos."],
    ["katherine", "Eu sempre escolho a mim mesm{a}."],
    ["silas", "Eu espero o tempo que for preciso."],
    ["bonnie", "Eu sempre acabo me sacrificando pelos outros."],
  ]),
  q("defeito", "Qual é o seu defeito?", [
    ["bonnie", "Me coloco em último lugar."],
    ["elena", "Quero salvar todo mundo e esqueço de mim."],
    ["katherine", "Penso primeiro em mim."],
    ["tyler", "Sou orgulhos{a} e esquentad{a}."],
  ]),
  q("poder", "Se pudesse ter um dom extraordinário, qual escolheria?", [
    ["damon", "Fazer as pessoas esquecerem as besteiras que eu falei."],
    ["silas", "Saber o que todo mundo está pensando."],
    ["bonnie", "Proteger os meus de qualquer mal."],
    ["matt", "Nenhum. Quero só uma vida normal."],
  ]),
  q("plano", "O grupo precisa de um plano. Como você ajuda?", [
    ["enzo", "Vou junto, desde que meu amigo esteja do meu lado."],
    ["stefan", "Me ofereço para a parte mais arriscada."],
    ["alaric", "Pesquiso a história do problema para entender a raiz."],
    ["elena", "Lembro a todos por que estamos fazendo isso."],
  ]),
  q("lugar", "Onde você se sente em paz?", [
    ["jenna", "Na cozinha de casa, mesmo sem saber cozinhar direito."],
    ["damon", "Na estrada, de carro, com a música alta."],
    ["alaric", "Numa sala de aula vazia, depois do expediente."],
    ["stefan", "Num lugar calmo, lendo algo antigo."],
  ]),
  q("sabado", "Sábado à tarde. O que você faz?", [
    ["jeremy", "Jogo videogame, desenho e não falo com ninguém."],
    ["damon", "Durmo até tarde e depois provoco alguém."],
    ["matt", "Trabalho e depois jogo bola com os amigos."],
    ["stefan", "Leio, ou escrevo, ou fico pensando na vida."],
  ]),
  q("grupo", "No seu grupo de amigos, você é quem…", [
    ["alaric", "Tenta tomar conta de todo mundo, quase sempre sem sucesso."],
    ["jenna", "Tenta ser a pessoa responsável, mas acaba sendo a mais divertida."],
    ["elena", "Une todo mundo e é o motivo de muitos dos problemas."],
    ["caroline", "Organiza tudo e não aceita um não."],
  ]),
  q("elogio", "Qual elogio te toca mais?", [
    ["matt", "Você é a pessoa mais confiável que eu conheço."],
    ["caroline", "Você é muito mais forte do que acha."],
    ["jeremy", "Você ficou mais forte depois de tudo o que passou."],
    ["damon", "Por trás de toda essa pose, você tem um bom coração."],
  ]),
  q("amor", "Como você ama?", [
    ["elena", "Com o coração dividido entre o que é seguro e o que é intenso."],
    ["alaric", "Com cuidado. Já perdi gente demais."],
    ["vicki", "Rápido demais, e quase sempre com a pessoa errada."],
    ["katherine", "Com intensidade, mas nunca mais do que a mim mesm{a}."],
  ]),
  q("noite", "Sexta à noite. Onde você está?", [
    ["vicki", "Numa festa que ninguém sabe direito de quem é."],
    ["enzo", "Num bar, contando uma história que ninguém acredita."],
    ["jenna", "Em casa, com uma série, fingindo que vou dormir cedo."],
    ["matt", "Trabalhando no turno da noite."],
  ]),
  q("familia", "Como é a sua relação com a família?", [
    ["jeremy", "Perdi muita gente, e por isso protejo quem sobrou."],
    ["jenna", "Virei responsável por todo mundo sem ter pedido."],
    ["tyler", "Complicada. Cresci tentando provar que não sou igual ao meu pai."],
    ["caroline", "Faço de tudo para deixar todo mundo orgulhoso."],
  ]),
  q("sempre", "Se você vivesse para sempre, o que faria?", [
    ["silas", "Esperaria o tempo que fosse preciso para conseguir o que quero."],
    ["enzo", "Rodaria o mundo, com um bom amigo do lado."],
    ["stefan", "Tentaria compensar os erros do passado."],
    ["vicki", "Aproveitaria cada festa sem pensar no amanhã."],
  ]),
  q("selvagem", "Quando aparece o seu lado mais selvagem?", [
    ["tyler", "Quando alguém mexe comigo. Aí não seguro."],
    ["vicki", "Quando cansei de fingir que está tudo bem."],
    ["silas", "Nunca. Os outros só veem o que eu deixo."],
    ["damon", "Quando machucam alguém que eu amo."],
  ]),
  q("talento", "Qual é o seu talento?", [
    ["jeremy", "Desenhar, e acertar o alvo de primeira."],
    ["silas", "Convencer qualquer pessoa de qualquer coisa."],
    ["jenna", "Improvisar quando ninguém sabe o que fazer."],
    ["bonnie", "Resolver o impossível no último minuto."],
  ]),
  q("erro", "Você errou feio. E agora?", [
    ["tyler", "Assumo, peço desculpa e prometo que vou mudar."],
    ["enzo", "Brindo ao erro e sigo em frente."],
    ["jenna", "Rio de nervoso e tento consertar."],
    ["elena", "Me culpo por semanas."],
  ]),
  q("amigo", "O que você espera de um amigo?", [
    ["enzo", "Lealdade total. Eu daria a vida por um amigo."],
    ["vicki", "Que me aceite do jeito que eu sou, sem sermão."],
    ["jeremy", "Que não me trate como alguém frágil."],
    ["katherine", "Que saiba guardar segredos, principalmente os meus."],
  ]),
  q("rotina", "Como você é na escola ou no trabalho?", [
    ["vicki", "Chego atrasad{a} e saio mais cedo."],
    ["tyler", "Quero ser [a melhor|o melhor|e melhor] em tudo, principalmente no esporte."],
    ["jenna", "Estou sempre correndo atrás do prazo."],
    ["alaric", "Levo a sério, mesmo quando ninguém mais leva."],
  ]),
  q("desejo", "O que você mais quer na vida?", [
    ["silas", "Uma coisa só. E vou conseguir, custe o que custar."],
    ["jeremy", "Paz, depois de tanta perda."],
    ["matt", "Uma vida simples, com as pessoas de que eu gosto."],
    ["caroline", "Tudo. E tudo perfeito."],
  ]),
  q("musica", "Qual trilha sonora combina com você?", [
    ["enzo", "Um jazz antigo num bar escuro."],
    ["tyler", "Rock pesado, no volume máximo."],
    ["stefan", "Algo melancólico, para ouvir sozinh{a}."],
    ["katherine", "Algo que faça todo mundo olhar quando eu entro."],
  ]),
  q("estrada", "Uma viagem de carro sem destino. Você…", [
    ["enzo", "Topo na hora, e escolho a música."],
    ["silas", "Só vou se o destino for o que eu quero."],
    ["damon", "Dirijo, e ninguém mexe no rádio."],
    ["bonnie", "Vou, mas com um mapa e um plano de emergência."],
  ]),
  q("perda", "Como você lida com uma perda?", [
    ["jeremy", "Me fecho por um tempo, e depois transformo em força."],
    ["tyler", "Fico com raiva do mundo inteiro."],
    ["elena", "Sinto tudo de uma vez e me apoio nos amigos."],
    ["alaric", "Tomo algo forte e sigo cuidando dos outros."],
  ]),
];

export const TVD: TesteDef = {
  id: "tvd",
  titulo: "The Vampire Diaries",
  pergunta: "Quem você seria em The Vampire Diaries?",
  descricao: "Elena, Stefan, Damon, Caroline, Bonnie, Katherine, Tyler, Jeremy e mais: descubra quem de Mystic Falls tem o seu jeito.",
  emoji: "🌘",
  cor: "#8b1a2b",
  formato: "categorias",
  grupo: "universo",
  usaGenero: true,
  categorias: TVD_CATEGORIAS,
  aviso: "Não tem relação com a The CW, a Warner Bros. nem com os autores dos livros. Os personagens pertencem aos seus donos.",
  montar: (rand) => montarCategorias(TVD_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularCategorias(escolhas, TVD_CATEGORIAS.map((c) => c.key));
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
