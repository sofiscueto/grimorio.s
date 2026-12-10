/**
 * Teste "Big Five: os cinco grandes traços". Formato "escala".
 * 30 frases originais em primeira pessoa, 6 por traço (2 delas invertidas: concordar tira ponto).
 * Cada traço ganha o próprio nível de 0 a 100% (ver escala-niveis.ts) e o resultado mostra os cinco.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { embaralhar, opcoesEscala, type Categoria, type Pergunta, type TesteDef } from "./comum";
import { calcularNiveis } from "./escala-niveis";

const ABE = "abertura", CON = "conscienciosidade", EXT = "extroversao", AMA = "amabilidade", NEU = "neuroticismo";
const KEYS = [ABE, CON, EXT, AMA, NEU];

/** Ilustrações já salvas em public/images/testes/bigfive/<key>.png. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([]);

const traco = (key: string, sigla: string, name: string, sub: string, color: string, description: string): Categoria => ({
  key,
  sigla,
  name,
  sub,
  emoji: "",
  color,
  description,
  imagem: IMAGENS.has(key) ? `/images/testes/bigfive/${key}.png` : undefined,
});

export const BIGFIVE_CATEGORIAS: Categoria[] = [
  traco(ABE, "A", "Abertura", "Curiosidade e imaginação", "#7a5cc8", "O seu traço mais forte é a Abertura: você é curios{a}, criativ{a} e adora ideias novas. Gosta de arte, de viagens, de conversas profundas e de experimentar o que ainda não conhece."),
  traco(CON, "C", "Conscienciosidade", "Organização e responsabilidade", "#2f6fc0", "O seu traço mais forte é a Conscienciosidade: você é organizad{a}, responsável e cumpre o que promete. Planeja, termina o que começa e é a pessoa em quem todo mundo confia para dar conta."),
  traco(EXT, "E", "Extroversão", "Energia e gente por perto", "#e0a526", "O seu traço mais forte é a Extroversão: você ganha energia com as pessoas. Animad{a} e comunicativ{a}, gosta de movimento, de conversa e de estar no meio da turma."),
  traco(AMA, "Am", "Amabilidade", "Gentileza e cooperação", "#3fa86a", "O seu traço mais forte é a Amabilidade: você é gentil, empátic{a} e gosta de ajudar. Prefere cooperar a competir e faz todo mundo se sentir bem-vindo."),
  traco(NEU, "N", "Neuroticismo", "Sensibilidade emocional", "#c0567a", "O seu traço mais forte é o Neuroticismo, que aqui quer dizer sensibilidade emocional: você sente tudo com intensidade e percebe as coisas antes dos outros. Só lembre de cuidar de você nos dias mais pesados."),
];

const frase = (id: string, text: string, chave: string, sinal: 1 | -1 = 1): Pergunta => ({ id, text, options: opcoesEscala(chave, sinal) });

export const BIGFIVE_FRASES: Pergunta[] = [
  frase("a1", "Adoro experimentar coisas que nunca fiz.", ABE),
  frase("a2", "Fico horas pensando em ideias, teorias e \"e se…\".", ABE),
  frase("a3", "Arte, música e histórias mexem muito comigo.", ABE),
  frase("a4", "Gosto de conhecer lugares e culturas diferentes.", ABE),
  frase("a5", "Prefiro fazer as coisas sempre do mesmo jeito.", ABE, -1),
  frase("a6", "Conversas sobre assuntos abstratos me entediam.", ABE, -1),
  frase("c1", "Termino o que começo, mesmo quando fica chato.", CON),
  frase("c2", "Gosto de planejar as coisas com antecedência.", CON),
  frase("c3", "Meu quarto (ou minha mesa) costuma estar organizado.", CON),
  frase("c4", "Cumpro prazos sem precisar que me cobrem.", CON),
  frase("c5", "Deixo muita coisa para a última hora.", CON, -1),
  frase("c6", "Esqueço compromissos com frequência.", CON, -1),
  frase("e1", "Fico [animada|animado|animade] em lugares cheios de gente.", EXT),
  frase("e2", "Puxo conversa com quem acabei de conhecer.", EXT),
  frase("e3", "Gosto de ser o centro das atenções de vez em quando.", EXT),
  frase("e4", "Depois de um dia com muita gente, me sinto com mais energia.", EXT),
  frase("e5", "Prefiro ficar em casa a sair com muita gente.", EXT, -1),
  frase("e6", "Num grupo novo, costumo ficar mais quiet{a}.", EXT, -1),
  frase("m1", "Me preocupo com como os outros estão se sentindo.", AMA),
  frase("m2", "Gosto de ajudar, mesmo sem ganhar nada em troca.", AMA),
  frase("m3", "Confio nas pessoas até que me deem motivo para não confiar.", AMA),
  frase("m4", "Evito brigas sempre que dá.", AMA),
  frase("m5", "Às vezes falo de um jeito duro e magoo sem querer.", AMA, -1),
  frase("m6", "Gosto de ganhar uma discussão, mesmo sem ter razão.", AMA, -1),
  frase("n1", "Fico preocupad{a} com coisas que talvez nem aconteçam.", NEU),
  frase("n2", "Meu humor muda bastante ao longo do dia.", NEU),
  frase("n3", "Pequenos problemas às vezes me tiram o sono.", NEU),
  frase("n4", "Fico estressad{a} com facilidade.", NEU),
  frase("n5", "Quase sempre me sinto calm{a} e tranquil{a}.", NEU, -1),
  frase("n6", "Lido bem com pressão.", NEU, -1),
];

export const BIGFIVE: TesteDef = {
  id: "bigfive",
  titulo: "Big Five",
  pergunta: "Como são os seus cinco grandes traços?",
  descricao: "Abertura, Conscienciosidade, Extroversão, Amabilidade e Neuroticismo: veja quanto você tem de cada um dos cinco grandes traços de personalidade.",
  emoji: "",
  cor: "#5a7fd0",
  formato: "escala",
  grupo: "personalidade",
  usaGenero: true,
  categorias: BIGFIVE_CATEGORIAS,
  aviso: "Não é um teste oficial nem psicológico; é uma versão feita para brincar, inspirada no modelo dos cinco grandes traços.",
  montar: (rand) => embaralhar(BIGFIVE_FRASES, rand),
  calcular: (escolhas, gender) => ({ ...calcularNiveis(escolhas, KEYS, 6), ...(gender ? { extra: { genero: gender } } : {}) }),
};
