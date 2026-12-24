/**
 * Teste "Quem você seria em Wandinha?". Formato "categorias", equilibrado (ver equilibrado.ts).
 * 16 personagens; perguntas sobre o jeito de quem responde. Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import type { Categoria, TesteDef } from "./comum";
import { calcularEq, montarEq, perguntaEq } from "./equilibrado";

/** Medalhões em public/images/testes/wandinha/<key>.webp e recortes (sem fundo) em .../personagens/<key>.webp. Ao salvar um novo, com as duas imagens, acrescente aqui. */
const IMAGENS = new Set<string>(["agnes", "ajax", "bianca", "enid", "eugene", "feioso", "gomez", "maozinha", "morticia", "thornhill", "tio-chico", "tropeco", "tyler", "wandinha", "weems", "xavier"]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/wandinha/${key}.webp` : undefined);
const personagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/wandinha/personagens/${key}.webp` : undefined);
const c = (key: string, name: string, sub: string, color: string, description: string): Categoria => ({ key, name, sub, emoji: "", color, description, imagem: imagem(key), personagem: personagem(key) });

export const WANDINHA_CATEGORIAS: Categoria[] = [
  c("wandinha", "Wandinha", "Sombria, sincera e brilhante", "#2b2b33", "Você é independente, sarcástic{a} e não liga para aprovação. Fala o que pensa, investiga tudo e prefere o próprio caminho."),
  c("enid", "Enid", "Cor, carinho e lealdade", "#e86fb0", "Você é colorid{a}, expansiv{a} e ama de verdade os amigos. Leva o coração na mão e transforma qualquer quarto num lugar acolhedor."),
  c("xavier", "Xavier", "Artista misterioso", "#5a6f8a", "Você é sensível e criativ{a}, se expressa pela arte e guarda muita coisa para si. Gentil, mas cheio de segredos."),
  c("tyler", "Tyler", "Gentil por fora, segredo por dentro", "#7a5a3a", "Você tem charme e parece tranquil{a}, mas guarda um lado que pouca gente conhece. Sabe ser quem os outros esperam."),
  c("bianca", "Bianca", "Ambição e presença", "#2f8f8a", "Você quer o topo e trabalha para isso. Persuasiv{a}, competitiv{a} e com presença, sabe convencer qualquer um."),
  c("eugene", "Eugene", "Fiel e cheio de coragem", "#d9a21b", "Você é o amigo que fica do lado mesmo com medo. Tem um hobby que ama e uma lealdade que pouca gente iguala."),
  c("ajax", "Ajax", "Calma e bom humor", "#6aa86a", "Você leva a vida sem pressa, é tranquil{a} e um pouco distraíd{a}, mas tem um coração enorme."),
  c("morticia", "Mortícia", "Elegância sombria", "#4a2a4a", "Você é elegante, calm{a} e intens{a}. Fala pouco, ama profundamente e protege a família com classe."),
  c("gomez", "Gomez", "Paixão sem freio", "#a04a2a", "Você é intens{a}, apaixonad{a} e dramátic{a} no melhor sentido. Ama com tudo e vive cada emoção ao máximo."),
  c("feioso", "Feioso", "Travesso e explosivo", "#c0562b", "Você adora uma bagunça, uma pegadinha e uma explosão controlada (ou quase). Irrequiet{a} e divertid{a}."),
  c("tropeco", "Tropeço", "Poucas palavras, muita presença", "#4a4a5a", "Você fala pouco, faz muito e está sempre por perto. Leal e forte, expressa o que sente de outros jeitos, como a música."),
  c("maozinha", "Mãozinha", "Ajuda prática e fiel", "#b07a4a", "Você é ágil, prátic{a} e sempre está pront{a} para ajudar, mesmo sem dizer uma palavra."),
  c("tio-chico", "Tio Chico", "Caos e aventura", "#8a9a3a", "Você é imprevisível, aventureir{a} e divertid{a}. Some, aparece com uma história incrível e deixa tudo mais animado."),
  c("weems", "Diretora Weems", "Diplomacia e controle", "#3a5aa0", "Você organiza, decide e protege o que é seu. Diplomátic{a} e estratégic{a}, sabe lidar com gente difícil."),
  c("thornhill", "Marilyn Thornhill", "Doçura com segundas intenções", "#5a8a3a", "Você é organizad{a}, paciente e sabe ser agradável, mas sempre tem um plano. Ninguém sabe tudo o que você pensa."),
  c("agnes", "Agnes", "Observadora e admiradora", "#8a7aa0", "Você observa tudo sem ser notad{a}, admira intensamente e sabe muito mais do que fala."),
];

export const WANDINHA_PERGUNTAS = [
  perguntaEq("canto", "Seu canto favorito da escola:", [
    ["Uma torre isolada, para escrever em paz.", "wandinha", "tyler"],
    ["O ateliê, cheio de telas.", "xavier", "maozinha"],
    ["A estufa, entre plantas raras.", "thornhill", "bianca"],
    ["Um cantinho tranquilo perto das colmeias.", "eugene", "agnes"],
  ]),
  perguntaEq("primeiro-dia", "No primeiro dia num lugar novo, você…", [
    ["Já fiz três amizades antes do almoço.", "enid", "gomez"],
    ["Observo todo mundo sem ser notad{a}.", "agnes", "ajax"],
    ["Descubro quem manda e me aproximo.", "bianca", "thornhill"],
    ["Chego fazendo barulho, literalmente.", "tio-chico", "feioso"],
  ]),
  perguntaEq("estilo", "Seu estilo:", [
    ["Vestido longo e escuro: elegância sempre.", "morticia", "weems"],
    ["Cores, pelúcia e brilho.", "enid", "gomez"],
    ["Preto e branco, sem exceção.", "wandinha", "tyler"],
    ["Gorro e a primeira roupa que eu achar.", "ajax", "feioso"],
  ]),
  perguntaEq("trabalho", "Num trabalho em grupo, você é quem…", [
    ["organiza tudo e resolve os conflitos.", "weems", "thornhill"],
    ["faz a parte prática sem reclamar.", "maozinha", "morticia"],
    ["apresenta e convence a turma.", "bianca", "wandinha"],
    ["testa a ideia mais explosiva.", "feioso", "tio-chico"],
  ]),
  perguntaEq("amor", "Como você demonstra amor?", [
    ["Com declarações dramáticas e uma dança.", "gomez", "tio-chico"],
    ["Com poucas palavras e um olhar intenso.", "morticia", "eugene"],
    ["Tocando uma música para a pessoa.", "tropeco", "agnes"],
    ["Com abraço apertado e mensagem toda hora.", "enid", "ajax"],
  ]),
  perguntaEq("segredo", "Um segredo seu:", [
    ["Sou bem diferente do que todo mundo pensa.", "tyler", "feioso"],
    ["Às vezes desenho coisas que depois acontecem.", "xavier", "eugene"],
    ["Já segui alguém que admiro por um dia inteiro.", "agnes", "tropeco"],
    ["Minha gentileza às vezes é estratégia.", "thornhill", "bianca"],
  ]),
  perguntaEq("misterio", "Diante de um mistério, você…", [
    ["Investigo sozinh{a} até o fim.", "wandinha", "thornhill"],
    ["Ajudo quem está investigando, mesmo com medo.", "eugene", "tropeco"],
    ["Busco as pistas onde ninguém alcança.", "maozinha", "xavier"],
    ["Penso no que isso pode causar para a escola.", "weems", "bianca"],
  ]),
  perguntaEq("fim-de-semana", "Fim de semana ideal:", [
    ["Uma viagem sem destino.", "tio-chico", "morticia"],
    ["Cochilar, jogar e não fazer nada.", "ajax", "maozinha"],
    ["Um jantar à luz de velas e um pouco de esgrima.", "gomez", "enid"],
    ["Montar uma pegadinha para alguém da família.", "feioso", "tyler"],
  ]),
  perguntaEq("frase", "Qual frase mais combina com você?", [
    ["\"Todo mundo tem um lado escondido.\"", "tyler", "wandinha"],
    ["\"Falo pouco; faço muito.\"", "tropeco", "agnes"],
    ["\"Eu não perco.\"", "bianca", "weems"],
    ["\"Relaxa, vai dar tudo certo.\"", "ajax", "tio-chico"],
  ]),
  perguntaEq("aventura", "O que você leva numa aventura?", [
    ["Fogos de artifício.", "feioso", "ajax"],
    ["Um monte de coisas que eu não deveria levar.", "tio-chico", "gomez"],
    ["Um pote de mel e uma lanterna.", "eugene", "xavier"],
    ["Nada: sou rápid{a} e me viro.", "maozinha", "enid"],
  ]),
  perguntaEq("planta", "Uma planta para o seu quarto:", [
    ["Uma planta carnívora rara.", "thornhill", "weems"],
    ["Rosas sem as pétalas, só os espinhos.", "morticia", "maozinha"],
    ["Uma que eu possa pintar depois.", "xavier", "tropeco"],
    ["Um buquê enorme, para dar de presente.", "gomez", "enid"],
  ]),
  perguntaEq("decepcao", "Quando alguém te decepciona, você…", [
    ["Converso com calma, mas deixo as regras claras.", "weems", "morticia"],
    ["Sorrio, mas não esqueço.", "tyler", "wandinha"],
    ["Me afasto e continuo observando de longe.", "agnes", "xavier"],
    ["Fico em silêncio; a minha cara diz tudo.", "tropeco", "eugene"],
  ]),
];

const KEYS = WANDINHA_CATEGORIAS.map((x) => x.key);

export const WANDINHA: TesteDef = {
  id: "wandinha",
  titulo: "Wandinha",
  pergunta: "Quem você seria em Wandinha?",
  descricao: "Wandinha, Enid, Xavier, Bianca, Mortícia, Mãozinha e mais: descubra quem de Nevermore e da Família Addams tem o seu jeito.",
  emoji: "",
  cor: "#a59ccc",
  formato: "categorias",
  grupo: "universo",
  usaGenero: true,
  categorias: WANDINHA_CATEGORIAS,
  aviso: "Não tem relação com a Netflix nem com os donos da Família Addams. Os personagens pertencem aos seus donos.",
  montar: (rand) => montarEq(WANDINHA_PERGUNTAS, rand),
  calcular: (escolhas, gender) => calcularEq(escolhas, KEYS, gender),
};
