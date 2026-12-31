/**
 * Teste "Qual é o seu tipo de personalidade?", inspirado nos 4 eixos da tipologia MBTI. Formato "escala".
 * Perguntas: os 32 pares da OEJTS 1.2 (Open Extended Jungian Type Scales, de Eric Jorgenson, Open-Source Psychometrics
 * Project, licença CC BY-NC-SA 4.0), traduzidos e adaptados. São 8 por eixo; cada par tem uma frase de cada polo e
 * cinco pontos entre elas. As perguntas do MBTI® oficial são protegidas e não foram usadas.
 * Os apelidos e descrições dos 16 tipos foram escritos para o site.
 * Palavras que mudam com o gênero vêm marcadas como no Meio-Sangue ({a}), ver genderize.
 */

import { amostrarPorChave, ESCALA, type Categoria, type Opcao, type Pergunta, type TesteDef } from "./comum";
import { VERSAO_RECORTES } from "@/components/testes/Simbolo";

export const MBTI_EIXOS: [string, string][] = [
  ["E", "I"],
  ["S", "N"],
  ["T", "F"],
  ["J", "P"],
];

export const MBTI_POLOS: Categoria[] = [
  { key: "E", name: "Extroversão", emoji: "🎉", color: "#f08a5d", description: "Ganha energia com pessoas, conversa e movimento." },
  { key: "I", name: "Introversão", emoji: "🌙", color: "#6f7bd8", description: "Ganha energia no silêncio, sozinh{a} ou com pouca gente." },
  { key: "S", name: "Sensação", emoji: "🔎", color: "#3aa89a", description: "Confia no concreto, nos fatos e na experiência." },
  { key: "N", name: "Intuição", emoji: "🔮", color: "#a25bd8", description: "Confia em padrões, ideias e possibilidades." },
  { key: "T", name: "Pensamento", emoji: "⚖️", color: "#4a8fe0", description: "Decide pela lógica e pela coerência." },
  { key: "F", name: "Sentimento", emoji: "💗", color: "#e8608a", description: "Decide pelos valores e pelas pessoas envolvidas." },
  { key: "J", name: "Julgamento", emoji: "🗓️", color: "#d9a21b", description: "Gosta de plano, prazo e coisa resolvida." },
  { key: "P", name: "Percepção", emoji: "🧭", color: "#2fa36b", description: "Gosta de improviso e de opções em aberto." },
];

/** Cor por grupo: analistas (NT), diplomatas (NF), sentinelas (SJ) e exploradores (SP). */
const NT = "#8e6cf0", NF = "#2fa36b", SJ = "#2f8fd8", SP = "#e0a526";

/**
 * Tipos que já têm ilustração em public/images/testes/mbti/<tipo>.webp (ex.: "intj"; 1280px, ampliadas em 2026-12-31). Ao salvar uma nova, acrescente aqui.
 * O ?v= no endereço faz o navegador buscar a versão nova em vez da cópia antiga guardada.
 * As atuais são recortes da arte do 16Personalities, só para uso privado entre amigos: se o site ficar público, trocar por desenhos próprios.
 */
const MBTI_IMAGENS = new Set<string>([
  "intj", "intp", "entj", "entp", "infj", "infp", "enfj", "enfp",
  "istj", "isfj", "estj", "esfj", "istp", "isfp", "estp", "esfp",
]);

const tipo = (key: string, name: string, emoji: string, color: string, description: string): Categoria => {
  const img = key.toLowerCase();
  return { key, name: key, sub: name, emoji, color, description, imagem: MBTI_IMAGENS.has(img) ? `/images/testes/mbti/${img}.webp${VERSAO_RECORTES}` : undefined };
};

export const MBTI_TIPOS: Categoria[] = [
  tipo("INTJ", "Mente estratégica", "♟️", NT, "Você enxerga o tabuleiro inteiro e já está três jogadas à frente. Independente e exigente, gosta de transformar ideias em planos que funcionam."),
  tipo("INTP", "Mente curiosa", "🧩", NT, "Você vive desmontando ideias para entender como funcionam. Ama uma boa teoria, uma pergunta difícil e tempo livre para pensar."),
  tipo("ENTJ", "Força de comando", "🚀", NT, "Você vê o objetivo, organiza as pessoas e faz acontecer. Diret{a} e ambicios{a}, não tem medo de decisões grandes."),
  tipo("ENTP", "Turbilhão de ideias", "⚡", NT, "Você adora um debate, uma ideia maluca e um problema que ninguém resolveu. Rápid{a} no raciocínio, se entedia com o óbvio."),
  tipo("INFJ", "Olhar profundo", "🕯️", NF, "Você entende as pessoas por dentro e sonha com um mundo mais justo. Reservad{a}, mas com convicções fortes e muito cuidado com quem ama."),
  tipo("INFP", "Coração idealista", "🌷", NF, "Você é guiad{a} pelos seus valores e por um mundo interior enorme. Sensível e criativ{a}, enxerga beleza onde os outros não olham."),
  tipo("ENFJ", "Farol das pessoas", "🌟", NF, "Você puxa o melhor dos outros e une grupos em volta de um propósito. Calorosamente persuasiv{a}, se importa de verdade com todo mundo."),
  tipo("ENFP", "Fábrica de possibilidades", "🎈", NF, "Você se empolga com gente, ideias e começos. Espontâne{a} e afetuos{a}, transforma qualquer encontro numa aventura."),
  tipo("ISTJ", "Pilar confiável", "🏛️", SJ, "Você cumpre o que promete, segue o que funciona e cuida dos detalhes. Discret{a} e responsável, é o porto firme do grupo."),
  tipo("ISFJ", "Porto seguro", "☕", SJ, "Você lembra do aniversário de todo mundo e cuida sem fazer alarde. Leal, paciente e atent{a} ao que as pessoas precisam."),
  tipo("ESTJ", "Mão firme", "📋", SJ, "Você organiza, decide e coloca as coisas nos trilhos. Prátic{a} e diret{a} ao ponto, gosta de regras claras e trabalho bem feito."),
  tipo("ESFJ", "Abraço do grupo", "🎂", SJ, "Você é quem junta o pessoal, prepara a festa e garante que ninguém fique de fora. Atencios{a} e [acolhedora|acolhedor|acolhedore], vive para os seus."),
  tipo("ISTP", "Mão na massa", "🔧", SP, "Você entende as coisas consertando, testando e fazendo. Calm{a} sob pressão, resolve na prática o que muita gente só discute."),
  tipo("ISFP", "Alma artista", "🎨", SP, "Você sente o mundo pelos sentidos e se expressa do seu jeito. Gentil e livre, vive o presente e respeita o espaço de cada um."),
  tipo("ESTP", "Faísca em movimento", "🏄", SP, "Você vive o agora: age rápido, arrisca e se diverte com o desafio. Ótim{a} em crise, péssim{a} em ficar parad{a}."),
  tipo("ESFP", "Alegria da festa", "🎤", SP, "Você transforma qualquer dia comum num evento. Espontâne{a}, generos{a} e chei{a} de energia, adora fazer os outros rirem."),
];

/**
 * Par da OEJTS: duas frases opostas e cinco pontos entre elas. Marcar perto da frase da direita soma para `poloDireita`.
 * As opções do meio só aparecem como dica (title) nos pontos.
 */
const par = (id: string, esquerda: string, direita: string, poloDireita: string): Pergunta => {
  const eixo = MBTI_EIXOS.find((e) => e.includes(poloDireita))!;
  const sinal = poloDireita === eixo[0] ? 1 : -1;
  const labels = [esquerda, "Mais a da esquerda", "Meio a meio", "Mais a da direita", direita];
  return { id, text: "Qual das duas combina mais com você?", options: ESCALA.map((e, i) => ({ label: labels[i], pesos: { [eixo[0]]: e.value * sinal } })) };
};

/** Os 32 pares da OEJTS 1.2, traduzidos e adaptados: 8 por eixo. */
export const MBTI_FRASES: Pergunta[] = [
  par("jp1", "Faço listas", "Confio na memória", "P"),
  par("tf1", "Sou cétic{a}", "Quero acreditar", "F"),
  par("ei1", "Fico entediad{a} quando passo muito tempo sozinh{a}", "Preciso de tempo sozinh{a}", "I"),
  par("sn1", "Aceito as coisas como elas são", "Fico insatisfeit{a} com o jeito como as coisas são", "N"),
  par("jp2", "Mantenho o quarto arrumado", "Largo as coisas em qualquer lugar", "P"),
  par("tf2", "Ser chamad{a} de robótic{a} é uma ofensa", "Me esforço para pensar de forma lógica, quase como uma máquina", "T"),
  par("ei2", "Chei{a} de energia", "Tranquil{a}", "I"),
  par("sn2", "Prefiro prova de múltipla escolha", "Prefiro prova dissertativa", "N"),
  par("jp3", "Caótic{a}", "Organizad{a}", "J"),
  par("tf3", "Me magoo fácil", "Tenho casca grossa", "T"),
  par("ei3", "Rendo mais em grupo", "Rendo mais sozinh{a}", "I"),
  par("sn3", "Foco no presente", "Foco no futuro", "N"),
  par("jp4", "Planejo com muita antecedência", "Planejo em cima da hora", "P"),
  par("tf4", "Quero o respeito das pessoas", "Quero o carinho das pessoas", "F"),
  par("ei4", "Festas me cansam", "Festas me animam", "E"),
  par("sn4", "Me misturo com todo mundo", "Me destaco", "N"),
  par("jp5", "Deixo as opções em aberto", "Me comprometo logo", "J"),
  par("tf5", "Quero ser [boa|bom|boe] em consertar coisas", "Quero ser [boa|bom|boe] em ajudar pessoas", "F"),
  par("ei5", "Falo mais", "Escuto mais", "I"),
  par("sn5", "Ao contar algo, digo o que aconteceu", "Ao contar algo, digo o que aquilo significou", "N"),
  par("jp6", "Faço as tarefas na hora", "Deixo para depois", "P"),
  par("tf6", "Sigo o coração", "Sigo a razão", "T"),
  par("ei6", "Fico em casa", "Saio para a rua", "E"),
  par("sn6", "Quero ver o quadro geral", "Quero ver os detalhes", "S"),
  par("jp7", "Improviso", "Me preparo", "J"),
  par("tf7", "Minha noção de certo e errado vem da justiça", "Minha noção de certo e errado vem da compaixão", "F"),
  par("ei7", "Tenho dificuldade de gritar bem alto", "Gritar para alguém lá longe é natural para mim", "E"),
  par("sn7", "Teóric{a}", "Confio no que já vi funcionar", "S"),
  par("jp8", "Trabalho duro", "Me divirto muito", "P"),
  par("tf8", "Fico desconfortável com emoções", "Valorizo as emoções", "F"),
  par("ei8", "Gosto de me apresentar na frente das pessoas", "Evito falar em público", "I"),
  par("sn8", "Quero saber quem, o quê e quando", "Quero saber o porquê", "N"),
];

/** % do primeiro polo de cada eixo e a letra escolhida. Empate (50%): vale o sinal das últimas 3 respostas do eixo. */
function eixosDe(escolhas: Opcao[]) {
  return MBTI_EIXOS.map(([a, b]) => {
    const doEixo = escolhas.filter((o) => a in o.pesos);
    const soma = doEixo.reduce((s, o) => s + o.pesos[a], 0);
    const max = 2 * doEixo.length || 1;
    const pctA = Math.round(((soma + max) / (2 * max)) * 100);
    const recent = doEixo.slice(-3).reduce((s, o) => s + o.pesos[a], 0);
    const letra = pctA > 50 ? a : pctA < 50 ? b : recent < 0 ? b : a;
    return { a, b, pctA, letra };
  });
}

export const MBTI: TesteDef = {
  id: "mbti",
  titulo: "MBTI",
  pergunta: "Qual é o seu tipo de personalidade?",
  descricao: "20 pares de frases opostas, sorteados entre 32, 4 eixos e 16 tipos possíveis. Em cada par, marque de que lado você fica.",
  emoji: "🧠",
  cor: "#8e6cf0",
  formato: "escala",
  grupo: "personalidade",
  usaGenero: true,
  categorias: MBTI_POLOS,
  especiais: MBTI_TIPOS,
  eixos: MBTI_EIXOS,
  aviso: "Este não é o teste oficial MBTI®, marca da The Myers-Briggs Company; é uma versão feita para brincar, inspirada nos mesmos quatro eixos. As perguntas vêm da OEJTS (Open Extended Jungian Type Scales, Open-Source Psychometrics Project, CC BY-NC-SA 4.0), traduzidas e adaptadas.",
  montar: (rand) => amostrarPorChave(MBTI_FRASES, 5, rand),
  calcular: (escolhas, gender) => {
    const eixos = eixosDe(escolhas);
    const result = eixos.map((e) => e.letra).join("");
    // Segundo tipo provável: troca a letra do eixo mais equilibrado
    const duvida = eixos.reduce((m, e, i) => (Math.abs(e.pctA - 50) < Math.abs(eixos[m].pctA - 50) ? i : m), 0);
    const second = eixos.map((e, i) => (i === duvida ? (e.letra === e.a ? e.b : e.a) : e.letra)).join("");
    const scores = Object.fromEntries(eixos.flatMap((e) => [[e.a, e.pctA], [e.b, 100 - e.pctA]]));
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
