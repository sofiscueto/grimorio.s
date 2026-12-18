/**
 * Teste "Qual é a sua inteligência mais forte?", inspirado nas inteligências múltiplas. Formato "escala".
 * 36 frases originais em primeira pessoa, 4 por inteligência.
 * Cada inteligência ganha o próprio nível de 0 a 100% (ver escala-niveis.ts) e o resultado mostra as nove.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { amostrarPorChave, opcoesEscala, type Categoria, type Pergunta, type TesteDef } from "./comum";
import { calcularNiveis } from "./escala-niveis";

const LIN = "linguistica", LOG = "logica", ESP = "espacial", MUS = "musical", COR = "corporal", INT = "interpessoal", INA = "intrapessoal", NAT = "naturalista", EXI = "existencial";
const KEYS = [LIN, LOG, ESP, MUS, COR, INT, INA, NAT, EXI];

/** Ilustrações já salvas em public/images/testes/inteligencias/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>(KEYS);

const tipo = (key: string, name: string, sub: string, color: string, description: string): Categoria => ({
  key,
  name,
  sub,
  emoji: "",
  color,
  description,
  imagem: IMAGENS.has(key) ? `/images/testes/inteligencias/${key}.webp` : undefined,
});

export const INTELIGENCIAS_CATEGORIAS: Categoria[] = [
  tipo(LIN, "Linguística", "Palavras, histórias e conversas", "#c0567a", "A sua inteligência mais forte é a Linguística: você pensa com palavras. Ama ler, escrever, contar histórias e encontra sempre o jeito certo de explicar as coisas."),
  tipo(LOG, "Lógico-matemática", "Números, padrões e raciocínio", "#2f6fc0", "A sua inteligência mais forte é a Lógico-matemática: você ama entender como as coisas funcionam. Resolve problemas, vê padrões e adora um bom desafio de lógica."),
  tipo(ESP, "Espacial", "Imagens, mapas e formas", "#7a5cc8", "A sua inteligência mais forte é a Espacial: você pensa em imagens. Desenha, imagina, se localiza bem e enxerga como as coisas ficariam antes de elas existirem."),
  tipo(MUS, "Musical", "Ritmo, som e melodia", "#e0a526", "A sua inteligência mais forte é a Musical: você sente o mundo pelo som. Guarda melodias, percebe ritmos em tudo e tem uma música para cada momento."),
  tipo(COR, "Corporal", "Movimento e mãos na massa", "#d9581f", "A sua inteligência mais forte é a Corporal: você aprende fazendo. Tem coordenação, energia e jeito com as mãos, seja no esporte, na dança ou consertando alguma coisa."),
  tipo(INT, "Interpessoal", "Entender e unir as pessoas", "#3fa86a", "A sua inteligência mais forte é a Interpessoal: você entende gente. Percebe o que os outros sentem, resolve conflitos e faz qualquer grupo funcionar melhor."),
  tipo(INA, "Intrapessoal", "Conhecer a si mesm{a}", "#5a6b8a", "A sua inteligência mais forte é a Intrapessoal: você se conhece de verdade. Reflete sobre o que sente, sabe o que quer e precisa de momentos só seus para pensar."),
  tipo(NAT, "Naturalista", "Natureza, bichos e plantas", "#2f9a6a", "A sua inteligência mais forte é a Naturalista: você se conecta com a natureza. Repara em plantas, bichos e no céu, e se sente melhor ao ar livre do que em qualquer outro lugar."),
  tipo(EXI, "Existencial", "As grandes perguntas da vida", "#3a5aa0", "A sua inteligência mais forte é a Existencial: você pensa nas grandes perguntas. Quer entender o sentido da vida, o tempo e o universo, e uma noite olhando as estrelas já vira uma conversa sobre tudo."),
];

const frase = (id: string, text: string, chave: string): Pergunta => ({ id, text, options: opcoesEscala(chave) });

export const INTELIGENCIAS_FRASES: Pergunta[] = [
  frase("li1", "Gosto de ler, escrever ou contar histórias.", LIN),
  frase("li2", "Encontro fácil as palavras certas para explicar algo.", LIN),
  frase("li3", "Adoro jogos de palavras, trocadilhos e quebra-cabeças de letras.", LIN),
  frase("li4", "Lembro melhor das coisas quando escrevo sobre elas.", LIN),
  frase("lo1", "Gosto de resolver problemas de lógica e matemática.", LOG),
  frase("lo2", "Preciso entender o porquê das coisas.", LOG),
  frase("lo3", "Percebo padrões e sequências com facilidade.", LOG),
  frase("lo4", "Gosto de organizar as coisas em listas, tabelas ou etapas.", LOG),
  frase("es1", "Penso em imagens com facilidade.", ESP),
  frase("es2", "Gosto de desenhar, montar ou decorar.", ESP),
  frase("es3", "Me localizo bem com mapas, mesmo em lugares novos.", ESP),
  frase("es4", "Consigo imaginar como algo vai ficar antes de estar pronto.", ESP),
  frase("mu1", "Uma música fica na minha cabeça depois de ouvir uma vez.", MUS),
  frase("mu2", "Percebo quando alguém desafina.", MUS),
  frase("mu3", "Batuco, assobio ou cantarolo sem perceber.", MUS),
  frase("mu4", "Tenho uma música para cada momento da vida.", MUS),
  frase("co1", "Aprendo melhor fazendo do que ouvindo.", COR),
  frase("co2", "Tenho facilidade com esportes, dança ou atividades físicas.", COR),
  frase("co3", "Fico inquiet{a} quando passo muito tempo parad{a}.", COR),
  frase("co4", "Gosto de consertar, montar ou criar coisas com as mãos.", COR),
  frase("ip1", "Percebo o que as pessoas estão sentindo sem elas dizerem.", INT),
  frase("ip2", "As pessoas costumam me pedir conselhos.", INT),
  frase("ip3", "Gosto de trabalhar em grupo.", INT),
  frase("ip4", "Sou [boa|bom|boe] em resolver brigas entre amigos.", INT),
  frase("ia1", "Sei bem quais são os meus pontos fortes e fracos.", INA),
  frase("ia2", "Preciso de um tempo sozinh{a} para pensar na vida.", INA),
  frase("ia3", "Gosto de escrever ou refletir sobre o que sinto.", INA),
  frase("ia4", "Sei o que quero para o meu futuro.", INA),
  frase("na1", "Me sinto bem ao ar livre, perto da natureza.", NAT),
  frase("na2", "Reconheço plantas, bichos ou pássaros com facilidade.", NAT),
  frase("na3", "Gosto de cuidar de plantas ou de animais.", NAT),
  frase("na4", "Reparo no céu, no clima e nas estações.", NAT),
  frase("ex1", "Penso muito sobre o sentido da vida.", EXI),
  frase("ex2", "Gosto de conversas sobre o universo, o tempo e a existência.", EXI),
  frase("ex3", "Me pergunto o que existe além do que a gente consegue ver.", EXI),
  frase("ex4", "Olhar o céu à noite me faz pensar no tamanho de tudo.", EXI),
];

export const INTELIGENCIAS: TesteDef = {
  id: "inteligencias",
  titulo: "Inteligências múltiplas",
  pergunta: "Qual é a sua inteligência mais forte?",
  descricao: "Linguística, Lógico-matemática, Espacial, Musical, Corporal, Interpessoal, Intrapessoal, Naturalista ou Existencial: veja quanto você tem de cada uma das nove inteligências.",
  emoji: "",
  cor: "#3a8fb0",
  formato: "escala",
  grupo: "personalidade",
  usaGenero: true,
  categorias: INTELIGENCIAS_CATEGORIAS,
  aviso: "Não é um teste oficial nem psicológico; é uma versão feita para brincar, inspirada na teoria das inteligências múltiplas.",
  montar: (rand) => amostrarPorChave(INTELIGENCIAS_FRASES, 3, rand),
  calcular: (escolhas, gender) => ({ ...calcularNiveis(escolhas, KEYS, 3), ...(gender ? { extra: { genero: gender } } : {}) }),
};
