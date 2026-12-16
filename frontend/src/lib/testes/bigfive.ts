/**
 * Teste "Big Five: os cinco grandes traços". Formato "escala".
 * Perguntas: os 50 itens do IPIP-50 (marcadores dos cinco grandes de Goldberg, International Personality Item Pool,
 * domínio público), traduzidos. São 10 por traço, alguns invertidos (concordar tira ponto).
 * Cada traço ganha o próprio nível de 0 a 100% (ver escala-niveis.ts) e o resultado mostra os cinco.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { amostrarPorChave, opcoesEscala, type Categoria, type Pergunta, type TesteDef } from "./comum";
import { calcularNiveis } from "./escala-niveis";

const ABE = "abertura", CON = "conscienciosidade", EXT = "extroversao", AMA = "amabilidade", NEU = "neuroticismo";
const KEYS = [ABE, CON, EXT, AMA, NEU];

/** Ilustrações já salvas em public/images/testes/bigfive/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>(KEYS);

const traco = (key: string, sigla: string, name: string, sub: string, color: string, description: string): Categoria => ({
  key,
  sigla,
  name,
  sub,
  emoji: "",
  color,
  description,
  imagem: IMAGENS.has(key) ? `/images/testes/bigfive/${key}.webp` : undefined,
});

export const BIGFIVE_CATEGORIAS: Categoria[] = [
  traco(ABE, "A", "Abertura", "Curiosidade e imaginação", "#7a5cc8", "O seu traço mais forte é a Abertura: você é curios{a}, criativ{a} e adora ideias novas. Gosta de arte, de viagens, de conversas profundas e de experimentar o que ainda não conhece."),
  traco(CON, "C", "Conscienciosidade", "Organização e responsabilidade", "#2f6fc0", "O seu traço mais forte é a Conscienciosidade: você é organizad{a}, responsável e cumpre o que promete. Planeja, termina o que começa e é a pessoa em quem todo mundo confia para dar conta."),
  traco(EXT, "E", "Extroversão", "Energia e gente por perto", "#e0a526", "O seu traço mais forte é a Extroversão: você ganha energia com as pessoas. Animad{a} e comunicativ{a}, gosta de movimento, de conversa e de estar no meio do grupo."),
  traco(AMA, "Am", "Amabilidade", "Gentileza e cooperação", "#3fa86a", "O seu traço mais forte é a Amabilidade: você é gentil, empátic{a} e gosta de ajudar. Prefere cooperar a competir e faz todo mundo se sentir bem-vindo."),
  traco(NEU, "N", "Neuroticismo", "Sensibilidade emocional", "#c0567a", "O seu traço mais forte é o Neuroticismo, que aqui quer dizer sensibilidade emocional: você sente tudo com intensidade e percebe as coisas antes dos outros. Só lembre de cuidar de você nos dias mais pesados."),
];

const frase = (id: string, text: string, chave: string, sinal: 1 | -1 = 1): Pergunta => ({ id, text, options: opcoesEscala(chave, sinal) });

/** IPIP-50 (marcadores de Goldberg), traduzido. Itens com -1 são invertidos: concordar tira ponto do traço. */
export const BIGFIVE_FRASES: Pergunta[] = [
  frase("e1", "Sou a alegria da festa.", EXT),
  frase("e2", "Não falo muito.", EXT, -1),
  frase("e3", "Me sinto à vontade perto de outras pessoas.", EXT),
  frase("e4", "Fico em segundo plano.", EXT, -1),
  frase("e5", "Puxo conversa.", EXT),
  frase("e6", "Tenho pouco a dizer.", EXT, -1),
  frase("e7", "Converso com muitas pessoas diferentes nas festas.", EXT),
  frase("e8", "Não gosto de chamar atenção para mim.", EXT, -1),
  frase("e9", "Não me incomodo de ser o centro das atenções.", EXT),
  frase("e10", "Fico quiet{a} perto de estranhos.", EXT, -1),
  frase("n1", "Fico estressad{a} com facilidade.", NEU),
  frase("n2", "Fico tranquil{a} a maior parte do tempo.", NEU, -1),
  frase("n3", "Me preocupo com as coisas.", NEU),
  frase("n4", "Raramente me sinto para baixo.", NEU, -1),
  frase("n5", "Me abalo com facilidade.", NEU),
  frase("n6", "Fico chatead{a} com facilidade.", NEU),
  frase("n7", "Meu humor muda muito.", NEU),
  frase("n8", "Tenho mudanças de humor frequentes.", NEU),
  frase("n9", "Me irrito com facilidade.", NEU),
  frase("n10", "Muitas vezes me sinto para baixo.", NEU),
  frase("am1", "Me importo pouco com os outros.", AMA, -1),
  frase("am2", "Me interesso pelas pessoas.", AMA),
  frase("am3", "Ofendo as pessoas.", AMA, -1),
  frase("am4", "Me compadeço do que os outros sentem.", AMA),
  frase("am5", "Não me interesso pelos problemas dos outros.", AMA, -1),
  frase("am6", "Tenho um coração mole.", AMA),
  frase("am7", "Não me interesso de verdade pelos outros.", AMA, -1),
  frase("am8", "Tiro um tempo para os outros.", AMA),
  frase("am9", "Sinto as emoções dos outros.", AMA),
  frase("am10", "Deixo as pessoas à vontade.", AMA),
  frase("c1", "Estou sempre preparad{a}.", CON),
  frase("c2", "Deixo minhas coisas espalhadas.", CON, -1),
  frase("c3", "Presto atenção aos detalhes.", CON),
  frase("c4", "Faço bagunça com as coisas.", CON, -1),
  frase("c5", "Faço as tarefas de casa logo.", CON),
  frase("c6", "Muitas vezes esqueço de guardar as coisas no lugar.", CON, -1),
  frase("c7", "Gosto de ordem.", CON),
  frase("c8", "Fujo das minhas obrigações.", CON, -1),
  frase("c9", "Sigo uma programação.", CON),
  frase("c10", "Sou exigente no meu trabalho.", CON),
  frase("a1", "Tenho um vocabulário rico.", ABE),
  frase("a2", "Tenho dificuldade de entender ideias abstratas.", ABE, -1),
  frase("a3", "Tenho uma imaginação viva.", ABE),
  frase("a4", "Não me interesso por ideias abstratas.", ABE, -1),
  frase("a5", "Tenho ideias excelentes.", ABE),
  frase("a6", "Não tenho uma boa imaginação.", ABE, -1),
  frase("a7", "Entendo as coisas rápido.", ABE),
  frase("a8", "Uso palavras difíceis.", ABE),
  frase("a9", "Passo tempo refletindo sobre as coisas.", ABE),
  frase("a10", "Sou chei{a} de ideias.", ABE),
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
  aviso: "Não é um teste oficial nem psicológico; é uma versão feita para brincar, com os 50 itens públicos do IPIP (International Personality Item Pool), traduzidos.",
  montar: (rand) => amostrarPorChave(BIGFIVE_FRASES, 5, rand),
  calcular: (escolhas, gender) => ({ ...calcularNiveis(escolhas, KEYS, 5), ...(gender ? { extra: { genero: gender } } : {}) }),
};
