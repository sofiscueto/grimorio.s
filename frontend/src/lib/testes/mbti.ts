/**
 * Teste "Qual é o seu tipo de personalidade?", inspirado nos 4 eixos da tipologia MBTI. Formato "escala".
 * 40 afirmações originais em primeira pessoa: 10 por eixo, 5 para cada polo. Concordar com uma frase do
 * primeiro polo (E, S, T, J) soma pontos no eixo; concordar com uma do segundo polo (I, N, F, P) tira (sinal trocado).
 * Os apelidos e descrições dos 16 tipos foram escritos para o site.
 * Palavras que mudam com o gênero vêm marcadas como no Meio-Sangue ({a}), ver genderize.
 */

import { embaralhar, opcoesEscala, type Categoria, type Opcao, type Pergunta, type TesteDef } from "./comum";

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
 * Tipos que já têm ilustração em public/images/testes/mbti/<tipo>.png (ex.: "intj"). Ao salvar uma nova, acrescente aqui.
 * As atuais são recortes da arte do 16Personalities, só para uso privado entre amigos: se o site ficar público, trocar por desenhos próprios.
 */
const MBTI_IMAGENS = new Set<string>([
  "intj", "intp", "entj", "entp", "infj", "infp", "enfj", "enfp",
  "istj", "isfj", "estj", "esfj", "istp", "isfp", "estp", "esfp",
]);

const tipo = (key: string, name: string, emoji: string, color: string, description: string): Categoria => {
  const img = key.toLowerCase();
  return { key, name: key, sub: name, emoji, color, description, imagem: MBTI_IMAGENS.has(img) ? `/images/testes/mbti/${img}.png` : undefined };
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
  tipo("ISTJ", "Pilar confiável", "🏛️", SJ, "Você cumpre o que promete, segue o que funciona e cuida dos detalhes. Discret{a} e responsável, é o porto firme da turma."),
  tipo("ISFJ", "Porto seguro", "☕", SJ, "Você lembra do aniversário de todo mundo e cuida sem fazer alarde. Leal, paciente e atent{a} ao que as pessoas precisam."),
  tipo("ESTJ", "Mão firme", "📋", SJ, "Você organiza, decide e coloca as coisas nos trilhos. Prátic{a} e diret{a} ao ponto, gosta de regras claras e trabalho bem feito."),
  tipo("ESFJ", "Abraço da turma", "🎂", SJ, "Você é quem junta o pessoal, prepara a festa e garante que ninguém fique de fora. Atencios{a} e [acolhedora|acolhedor|acolhedore], vive para os seus."),
  tipo("ISTP", "Mão na massa", "🔧", SP, "Você entende as coisas consertando, testando e fazendo. Calm{a} sob pressão, resolve na prática o que muita gente só discute."),
  tipo("ISFP", "Alma artista", "🎨", SP, "Você sente o mundo pelos sentidos e se expressa do seu jeito. Gentil e livre, vive o presente e respeita o espaço de cada um."),
  tipo("ESTP", "Faísca em movimento", "🏄", SP, "Você vive o agora: age rápido, arrisca e se diverte com o desafio. Ótim{a} em crise, péssim{a} em ficar parad{a}."),
  tipo("ESFP", "Alegria da festa", "🎤", SP, "Você transforma qualquer dia comum num evento. Espontâne{a}, generos{a} e chei{a} de energia, adora fazer os outros rirem."),
];

/** Frase que soma para o primeiro polo do eixo (sinal 1) ou para o segundo (sinal -1). */
const frase = (id: string, text: string, polo: string): Pergunta => {
  const eixo = MBTI_EIXOS.find((e) => e.includes(polo))!;
  return { id, text, options: opcoesEscala(eixo[0], polo === eixo[0] ? 1 : -1) };
};

export const MBTI_FRASES: Pergunta[] = [
  // E × I
  frase("e1", "Fico animad{a} depois de passar a tarde com muita gente.", "E"),
  frase("e2", "Penso melhor falando em voz alta com alguém.", "E"),
  frase("e3", "Puxo conversa com desconhecidos sem esforço.", "E"),
  frase("e4", "Um fim de semana sem programa com outras pessoas me deixa entediad{a}.", "E"),
  frase("e5", "Num grupo novo, costumo ser quem quebra o gelo.", "E"),
  frase("i1", "Depois de uma festa, preciso de um tempo sozinh{a} para recarregar.", "I"),
  frase("i2", "Prefiro uma conversa profunda com uma pessoa a um papo rápido com várias.", "I"),
  frase("i3", "Numa reunião, penso bastante antes de falar.", "I"),
  frase("i4", "Um dia inteiro em casa, sem ver ninguém, me parece ótimo.", "I"),
  frase("i5", "Demoro um pouco para me abrir com gente nova.", "I"),
  // S × N
  frase("s1", "Confio mais no que já foi testado do que em ideias novas.", "S"),
  frase("s2", "Presto atenção em detalhes que os outros deixam passar.", "S"),
  frase("s3", "Prefiro instruções claras, passo a passo.", "S"),
  frase("s4", "Gosto de falar de coisas concretas: o que aconteceu, com quem, quando.", "S"),
  frase("s5", "Aprendo melhor fazendo do que lendo a teoria.", "S"),
  frase("n1", "Vivo imaginando possibilidades e cenários para o futuro.", "N"),
  frase("n2", "Me interesso mais pelo significado das coisas do que pelos fatos em si.", "N"),
  frase("n3", "Às vezes me perco nos pensamentos e esqueço o que está à minha volta.", "N"),
  frase("n4", "Gosto de achar ligações entre assuntos que parecem não ter nada a ver.", "N"),
  frase("n5", "Fico entediad{a} quando preciso repetir uma tarefa sempre do mesmo jeito.", "N"),
  // T × F
  frase("t1", "Numa decisão difícil, a lógica pesa mais do que os sentimentos.", "T"),
  frase("t2", "Prefiro ouvir uma verdade dura a um elogio vazio.", "T"),
  frase("t3", "Consigo criticar uma ideia sem sentir que estou criticando a pessoa.", "T"),
  frase("t4", "Gosto de discutir só pelo prazer de testar os argumentos.", "T"),
  frase("t5", "Para mim, ser justo com todos importa mais do que agradar.", "T"),
  frase("f1", "Antes de decidir, penso em como cada pessoa envolvida vai se sentir.", "F"),
  frase("f2", "Fico mal por dias quando magoo alguém.", "F"),
  frase("f3", "Percebo rápido quando o clima de um lugar muda.", "F"),
  frase("f4", "Prefiro manter a paz a ganhar uma discussão.", "F"),
  frase("f5", "Meus valores pessoais guiam a maior parte das minhas escolhas.", "F"),
  // J × P
  frase("j1", "Gosto de ter o dia planejado antes de começar.", "J"),
  frase("j2", "Termino as tarefas bem antes do prazo.", "J"),
  frase("j3", "Listas e agendas me deixam tranquil{a}.", "J"),
  frase("j4", "Fico incomodad{a} quando os planos mudam em cima da hora.", "J"),
  frase("j5", "Gosto de decidir logo e seguir em frente.", "J"),
  frase("p1", "Prefiro deixar as opções em aberto até o último momento.", "P"),
  frase("p2", "Trabalho melhor com o prazo chegando.", "P"),
  frase("p3", "Gosto de viajar sem roteiro definido.", "P"),
  frase("p4", "Mudo de planos com facilidade se aparece algo mais interessante.", "P"),
  frase("p5", "Meu quarto ou minha mesa costumam viver numa bagunça organizada.", "P"),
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
  descricao: "40 frases em primeira pessoa, 4 eixos e 16 tipos possíveis. Marque o quanto cada frase tem a ver com você.",
  emoji: "🧠",
  cor: "#8e6cf0",
  formato: "escala",
  grupo: "personalidade",
  usaGenero: true,
  categorias: MBTI_POLOS,
  especiais: MBTI_TIPOS,
  eixos: MBTI_EIXOS,
  aviso: "Este não é o teste oficial MBTI®, marca da The Myers-Briggs Company; é uma versão feita para brincar, inspirada nos mesmos quatro eixos.",
  montar: (rand) => embaralhar(MBTI_FRASES, rand),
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
