/**
 * Teste "Quem você seria em The Vampire Diaries?". Formato "categorias".
 * São 14 personagens.
 * Formato de perfil (ver perfil.ts): 18 perguntas sobre o jeito de quem responde, sem nada da história, e o resultado é o personagem
 * com o perfil mais parecido.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import type { Categoria, Pergunta, TesteDef } from "./comum";
import { calcularPerfil, montarPerfil, pergunta, type Perfil } from "./perfil";

const ELE = "elena", STE = "stefan", DAM = "damon", CAR = "caroline", BON = "bonnie", KAT = "katherine", ALA = "alaric", MAT = "matt";
const TYL = "tyler", JER = "jeremy", SIL = "silas", VIC = "vicki", JEN = "jenna", ENZ = "enzo";
const TODOS = [ELE, STE, DAM, CAR, BON, KAT, ALA, MAT, TYL, JER, SIL, VIC, JEN, ENZ];

/** Medalhões em public/images/testes/tvd/<key>.webp. Ao salvar um novo, acrescente aqui. */
const IMAGENS = new Set<string>(TODOS);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/tvd/${key}.webp` : undefined);
/** Recortes dos personagens (sem fundo) em public/images/testes/tvd/personagens/<key>.webp. */
const PERSONAGENS = new Set<string>(TODOS);
const personagem = (key: string) => (PERSONAGENS.has(key) ? `/images/testes/tvd/personagens/${key}.webp` : undefined);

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

/** 18 perguntas sobre o jeito de quem responde, 3 por traço, sem nada da história. */
export const TVD_PERGUNTAS: Pergunta[] = [
  pergunta("o1", "ousadia", "Uma festa no meio da floresta, sem sinal de celular. Você…", [
    [-2, "Não vou. Nada de bom acontece na floresta à noite."],
    [-1, "Vou, mas volto cedo."],
    [1, "Vou e fico até o fim."],
    [2, "Sou eu que dou a ideia de entrar mais fundo na mata."],
  ]),
  pergunta("o2", "ousadia", "Você descobre um segredo perigoso sobre a sua cidade. Você…", [
    [-2, "Finjo que não vi nada."],
    [-1, "Conto para alguém de confiança e espero."],
    [1, "Investigo, com cuidado."],
    [2, "Vou atrás da verdade, custe o que custar."],
  ]),
  pergunta("o3", "ousadia", "Alguém propõe uma viagem de carro sem destino, agora. Você…", [
    [-2, "Agora? Nem pensar."],
    [-1, "Só se for para um lugar perto."],
    [1, "Topo, depois de pegar umas coisas."],
    [2, "Já estou no carro."],
  ]),
  pergunta("s1", "social", "Baile da escola. Você…", [
    [-2, "Não vou."],
    [-1, "Vou, cumprimento os amigos e saio cedo."],
    [1, "Danço e converso com todo mundo."],
    [2, "Estou na comissão que organizou."],
  ]),
  pergunta("s2", "social", "Seu lugar preferido para passar a tarde é…", [
    [-2, "Meu quarto, com a porta fechada."],
    [-1, "Um canto tranquilo, com uma pessoa só."],
    [1, "O bar da cidade, com os amigos."],
    [2, "Onde estiver mais cheio."],
  ]),
  pergunta("s3", "social", "Num grupo novo, você…", [
    [-2, "Fico quiet{a} até alguém puxar assunto."],
    [-1, "Converso com quem está do lado."],
    [1, "Me apresento para várias pessoas."],
    [2, "Em uma hora já conheço todo mundo."],
  ]),
  pergunta("c1", "coracao", "Seu diário, se você tivesse um, seria…", [
    [-2, "Uma lista de fatos e tarefas."],
    [-1, "Curto e objetivo."],
    [1, "Cheio de pensamentos sobre o que eu sinto."],
    [2, "Páginas e páginas de emoção."],
  ]),
  pergunta("c2", "coracao", "Alguém te magoou. Você…", [
    [-2, "Corto o laço e sigo a vida."],
    [-1, "Penso com calma antes de reagir."],
    [1, "Fico mal por dias."],
    [2, "Sinto tudo de uma vez, e todo mundo percebe."],
  ]),
  pergunta("c3", "coracao", "Na hora de escolher entre duas pessoas, você vai…", [
    [-2, "Pela lógica: quem faz mais sentido para a minha vida."],
    [-1, "Pela cabeça, ouvindo um pouco o coração."],
    [1, "Pelo coração, ouvindo um pouco a cabeça."],
    [2, "Pelo coração, sem pensar duas vezes."],
  ]),
  pergunta("r1", "ordem", "A festa da cidade é em uma semana. Você…", [
    [-2, "Lembro no dia."],
    [-1, "Vejo a roupa na véspera."],
    [1, "Já sei o que vou vestir e com quem vou."],
    [2, "Estou com uma lista de tarefas para a organização."],
  ]),
  pergunta("r2", "ordem", "Uma prova importante amanhã. Você…", [
    [-2, "Vou no que eu lembrar."],
    [-1, "Estudo à noite, correndo."],
    [1, "Já revisei durante a semana."],
    [2, "Estudo há um mês, com resumo e cronograma."],
  ]),
  pergunta("r3", "ordem", "Seu jeito de resolver problemas é…", [
    [-2, "No impulso."],
    [-1, "Improvisando com o que tenho."],
    [1, "Pensando antes no que fazer."],
    [2, "Com plano detalhado e cada passo previsto."],
  ]),
  pergunta("b1", "bondade", "Um amigo está em apuros por culpa dele mesmo. Você…", [
    [-2, "Deixo ele aprender sozinho."],
    [-1, "Ajudo, mas cobro depois."],
    [1, "Ajudo sem cobrar nada."],
    [2, "Me coloco no lugar dele, se for preciso."],
  ]),
  pergunta("b2", "bondade", "Você tem a chance de se salvar, mas deixaria alguém para trás. Você…", [
    [-2, "Me salvo."],
    [-1, "Me salvo e volto para buscar depois."],
    [1, "Tento salvar os dois."],
    [2, "Fico para que a outra pessoa saia."],
  ]),
  pergunta("b3", "bondade", "Alguém novo na escola está sozinho no almoço. Você…", [
    [-2, "Não é comigo."],
    [-1, "Dou um oi de longe."],
    [1, "Chamo para sentar com a gente."],
    [2, "Passo o dia apresentando a escola inteira."],
  ]),
  pergunta("l1", "lideranca", "O grupo precisa de um plano. Você…", [
    [-2, "Espero alguém montar."],
    [-1, "Dou uma ideia para quem está organizando."],
    [1, "Proponho um plano e ouço os outros."],
    [2, "Monto o plano e distribuo as tarefas."],
  ]),
  pergunta("l2", "lideranca", "Se alguém discorda de você numa decisão importante, você…", [
    [-2, "Cedo na hora."],
    [-1, "Explico, mas aceito o que decidirem."],
    [1, "Insisto até chegar num acordo."],
    [2, "Faço do meu jeito."],
  ]),
  pergunta("l3", "lideranca", "Na hora do perigo, você é quem…", [
    [-2, "Segue as instruções."],
    [-1, "Cobre quem está na frente."],
    [1, "Vai na frente junto com alguém."],
    [2, "Diz o que cada um tem que fazer."],
  ]),
];

/** Perfil de cada personagem: [ousadia, social, coração, ordem, bondade, liderança], de -2 a 2 (ver perfil.ts). */
const PERFIS: Record<string, Perfil> = {
  elena: [1, 0, 2, 0, 2, 0],
  stefan: [0, -1, 1, 1, 2, 0],
  damon: [2, 0, 1, -2, -1, 1],
  caroline: [0, 2, 1, 2, 1, 2],
  bonnie: [1, -1, 1, 0, 2, -1],
  katherine: [2, 0, -2, 1, -2, 1],
  alaric: [0, -1, -2, 1, 1, 2],
  matt: [-1, 0, 0, 0, 2, -2],
  tyler: [2, 1, 2, -2, -1, 0],
  jeremy: [1, -2, 1, -1, 1, -1],
  silas: [1, -1, -2, 2, -2, 2],
  vicki: [2, 1, 1, -2, -1, -2],
  jenna: [1, 2, 1, -2, 1, 0],
  enzo: [2, 1, -1, -2, 0, -1],
};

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
  montar: (rand) => montarPerfil(TVD_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularPerfil(escolhas, PERFIS);
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
