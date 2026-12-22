/**
 * Teste "Funções cognitivas": a versão do MBTI que olha para as 8 funções de Jung (Ni, Ne, Si, Se, Ti, Te, Fi, Fe)
 * em vez dos 4 eixos. Formato "escala": frases em primeira pessoa, 6 por função, das quais 4 são sorteadas a cada vez.
 * Frases escritas para o site. O resultado é o tipo cuja ordem de funções (dominante, auxiliar, terciária e inferior)
 * mais combina com a pontuação; as barras mostram cada função.
 * As ilustrações dos 16 tipos são as do teste MBTI; as das funções ficam em public/images/testes/mbti-cognitivo/<função>.webp.
 */

import { amostrarPorChave, opcoesEscala, type Categoria, type Opcao, type Pergunta, type TesteDef } from "./comum";
import { MBTI_TIPOS } from "./mbti";

type Funcao = "Ni" | "Ne" | "Si" | "Se" | "Ti" | "Te" | "Fi" | "Fe";

/** Funções que já têm ilustração. Ao salvar uma nova, acrescente aqui (ex.: "ni"). */
const IMAGENS = new Set<string>(["ni", "ne", "si", "se", "ti", "te", "fi", "fe"]);

const funcao = (key: Funcao, name: string, color: string, description: string): Categoria => {
  const img = key.toLowerCase();
  return { key, name, sigla: key, emoji: "", color, description, imagem: IMAGENS.has(img) ? `/images/testes/mbti-cognitivo/${img}.webp` : undefined };
};

export const FUNCOES: Categoria[] = [
  funcao("Ni", "Intuição introvertida", "#7a5cd6", "Enxerga para onde as coisas vão. Junta pistas em silêncio até a resposta aparecer inteira."),
  funcao("Ne", "Intuição extrovertida", "#c46be0", "Vê possibilidades em tudo. Uma ideia puxa outra e todas parecem valer a pena."),
  funcao("Si", "Sensação introvertida", "#3a8fb0", "Guarda a experiência com detalhes e confia no que já deu certo antes."),
  funcao("Se", "Sensação extrovertida", "#e0763a", "Vive o agora com todos os sentidos e reage rápido ao que acontece."),
  funcao("Ti", "Pensamento introvertido", "#4a7fd0", "Quer entender como tudo funciona por dentro e não aceita contradição."),
  funcao("Te", "Pensamento extrovertido", "#2f9a7a", "Organiza o mundo para dar resultado: metas, prazos e decisões claras."),
  funcao("Fi", "Sentimento introvertido", "#d65c8a", "Sabe o que é certo para si e não abre mão de ser autêntic{a}."),
  funcao("Fe", "Sentimento extrovertido", "#e8a33a", "Sente o clima do grupo e cuida para que todo mundo fique bem."),
];

/** A ordem das funções de cada tipo: dominante, auxiliar, terciária e inferior. */
export const PILHAS: Record<string, [Funcao, Funcao, Funcao, Funcao]> = {
  INTJ: ["Ni", "Te", "Fi", "Se"],
  INFJ: ["Ni", "Fe", "Ti", "Se"],
  ENTJ: ["Te", "Ni", "Se", "Fi"],
  ESTJ: ["Te", "Si", "Ne", "Fi"],
  INTP: ["Ti", "Ne", "Si", "Fe"],
  ISTP: ["Ti", "Se", "Ni", "Fe"],
  ENTP: ["Ne", "Ti", "Fe", "Si"],
  ENFP: ["Ne", "Fi", "Te", "Si"],
  INFP: ["Fi", "Ne", "Si", "Te"],
  ISFP: ["Fi", "Se", "Ni", "Te"],
  ENFJ: ["Fe", "Ni", "Se", "Ti"],
  ESFJ: ["Fe", "Si", "Ne", "Ti"],
  ISTJ: ["Si", "Te", "Fi", "Ne"],
  ISFJ: ["Si", "Fe", "Ti", "Ne"],
  ESTP: ["Se", "Ti", "Fe", "Ni"],
  ESFP: ["Se", "Fi", "Te", "Ni"],
};

const NOMES_ORDEM = ["dominante", "auxiliar", "terciária", "inferior"];

/** Os 16 tipos do MBTI, com a ordem das funções no fim da descrição. */
const TIPOS: Categoria[] = MBTI_TIPOS.map((t) => ({
  ...t,
  description: `${t.description} Ordem das funções: ${PILHAS[t.key].map((fn, i) => `${fn} (${NOMES_ORDEM[i]})`).join(", ").replace(/, ([^,]*)$/, " e $1")}.`,
}));

const f = (id: string, text: string, chave: Funcao): Pergunta => ({ id, text, options: opcoesEscala(chave) });

export const FRASES_COGNITIVAS: Pergunta[] = [
  f("ni1", "Às vezes eu simplesmente sei como algo vai terminar, antes de saber explicar por quê.", "Ni"),
  f("ni2", "Prefiro ir a fundo numa só ideia do que espalhar a atenção em muitas.", "Ni"),
  f("ni3", "Percebo o significado por trás das coisas, como se lesse símbolos.", "Ni"),
  f("ni4", "Sei aonde quero chegar, mesmo sem saber ainda todos os passos.", "Ni"),
  f("ni5", "Passo muito tempo pensando no rumo que as coisas estão tomando.", "Ni"),
  f("ni6", "Minhas melhores ideias aparecem prontas, depois de um tempo quiet{a}.", "Ni"),

  f("ne1", "Uma ideia puxa outra e, quando vejo, já pensei em dez possibilidades.", "Ne"),
  f("ne2", "Fico animad{a} com começos: projeto novo, lugar novo, gente nova.", "Ne"),
  f("ne3", "Vejo ligação entre coisas que parecem não ter nada a ver.", "Ne"),
  f("ne4", "Me entedio quando tudo já está decidido e não sobra nada para inventar.", "Ne"),
  f("ne5", "Adoro brincar de \"e se…?\".", "Ne"),
  f("ne6", "Numa conversa, pulo de um assunto para outro porque tudo se conecta.", "Ne"),

  f("si1", "Lembro com detalhes de como as coisas eram antes.", "Si"),
  f("si2", "Rotina me dá segurança.", "Si"),
  f("si3", "Confio mais no que já deu certo do que numa novidade.", "Si"),
  f("si4", "Comparo o que vivo hoje com coisas parecidas que já vivi.", "Si"),
  f("si5", "Percebo rápido quando meu corpo está cansado, com fome ou desconfortável.", "Si"),
  f("si6", "Coisas com valor sentimental são muito difíceis de jogar fora.", "Si"),

  f("se1", "Noto na hora os detalhes de um lugar: cheiros, cores, quem acabou de entrar.", "Se"),
  f("se2", "Reajo rápido quando algo acontece de surpresa.", "Se"),
  f("se3", "Gosto de experiências intensas: comida boa, música alta, aventura.", "Se"),
  f("se4", "Aprendo fazendo, não lendo o manual.", "Se"),
  f("se5", "Vivo o agora; o futuro eu resolvo quando chegar.", "Se"),
  f("se6", "Me sinto mais viv{a} quando estou em movimento.", "Se"),

  f("ti1", "Preciso entender como algo funciona por dentro antes de aceitar.", "Ti"),
  f("ti2", "Percebo quando um argumento tem uma contradição, mesmo pequena.", "Ti"),
  f("ti3", "Gosto de criar minhas próprias definições e sistemas para as coisas.", "Ti"),
  f("ti4", "Prefiro chegar à resposta certa do que à resposta rápida.", "Ti"),
  f("ti5", "Fico desmontando ideias na cabeça só pelo prazer de entender.", "Ti"),
  f("ti6", "Regras sem lógica me incomodam muito.", "Ti"),

  f("te1", "Gosto de organizar pessoas e tarefas para que as coisas aconteçam.", "Te"),
  f("te2", "Prefiro resultado a explicação bonita.", "Te"),
  f("te3", "Decido rápido, com base em fatos e números.", "Te"),
  f("te4", "Quando vejo algo funcionando mal, já penso em como reorganizar.", "Te"),
  f("te5", "Falo de forma direta, mesmo quando isso soa duro.", "Te"),
  f("te6", "Gosto de metas claras e de prazos.", "Te"),

  f("fi1", "Sei o que é certo para mim, mesmo que ninguém concorde.", "Fi"),
  f("fi2", "Prefiro ser autêntic{a} a ser aceit{a}.", "Fi"),
  f("fi3", "Sinto as coisas muito fundo, mesmo sem demonstrar.", "Fi"),
  f("fi4", "Tenho muita dificuldade de fazer algo que vai contra os meus valores.", "Fi"),
  f("fi5", "Me identifico com personagens que não se encaixam.", "Fi"),
  f("fi6", "Demoro para entender o que sinto, mas quando entendo, é certeza.", "Fi"),

  f("fe1", "Sinto o clima de um lugar assim que entro.", "Fe"),
  f("fe2", "Ajusto meu jeito para que todo mundo se sinta à vontade.", "Fe"),
  f("fe3", "Me incomoda muito quando o grupo está brigado.", "Fe"),
  f("fe4", "Percebo o que os outros estão sentindo, às vezes antes deles.", "Fe"),
  f("fe5", "Cuido para que ninguém fique de fora.", "Fe"),
  f("fe6", "Demonstro o que sinto com facilidade.", "Fe"),
];

/** Pesos da ordem das funções: a dominante conta mais. */
const PESOS_PILHA = [4, 3, 2, 1];

/** % de cada função (0–100): 0 é discordar de todas as frases dela, 100 é concordar totalmente com todas. */
export function porcentagensFuncoes(escolhas: Opcao[]): Record<Funcao, number> {
  const soma: Record<string, number> = {};
  const n: Record<string, number> = {};
  for (const o of escolhas) {
    for (const [k, v] of Object.entries(o.pesos)) {
      soma[k] = (soma[k] ?? 0) + v;
      n[k] = (n[k] ?? 0) + 1;
    }
  }
  return Object.fromEntries(
    FUNCOES.map((c) => [c.key, n[c.key] ? Math.round(((soma[c.key] + 2 * n[c.key]) / (4 * n[c.key])) * 100) : 50])
  ) as Record<Funcao, number>;
}

/**
 * O tipo cuja ordem de funções mais combina: soma a % de cada função da pilha com os pesos 4, 3, 2 e 1.
 * Empate: vale a dominante mais forte.
 */
export function tipoPorFuncoes(pct: Record<Funcao, number>): string[] {
  const nota = (t: string) => PILHAS[t].reduce((s, fn, i) => s + pct[fn] * PESOS_PILHA[i], 0);
  return Object.keys(PILHAS).sort((a, b) => nota(b) - nota(a) || pct[PILHAS[b][0]] - pct[PILHAS[a][0]]);
}

export const MBTI_COGNITIVO: TesteDef = {
  id: "mbti-cognitivo",
  titulo: "Funções cognitivas",
  pergunta: "Quais são as suas funções cognitivas?",
  descricao: "32 frases, sorteadas entre 48, sobre as 8 funções de Jung. O resultado mostra cada função e o tipo cuja ordem de funções mais combina com você.",
  emoji: "",
  cor: "#7a5cd6",
  formato: "escala",
  grupo: "personalidade",
  usaGenero: true,
  categorias: FUNCOES,
  especiais: TIPOS,
  aviso:
    "Não é o teste oficial MBTI®, marca da The Myers-Briggs Company, nem um teste psicológico; é uma versão para brincar, baseada nas funções cognitivas de Carl Jung. As frases foram escritas para o site.",
  montar: (rand) => amostrarPorChave(FRASES_COGNITIVAS, 4, rand),
  calcular: (escolhas, gender) => {
    const scores = porcentagensFuncoes(escolhas);
    const [result] = tipoPorFuncoes(scores);
    // "O mais forte": a função com a maior %
    const second = [...FUNCOES].sort((a, b) => scores[b.key as Funcao] - scores[a.key as Funcao])[0].key;
    return { result, second, scores, extra: { pilha: PILHAS[result].join(","), ...(gender ? { genero: gender } : {}) } };
  },
};

/** Guia das 8 funções (os 16 tipos usam o guia do MBTI, ver guia/testes.ts). */
export const GUIA_FUNCOES: Record<Funcao, { fortes: string[]; desafios: string[]; diaADia: string }> = {
  Ni: {
    fortes: ["Enxerga longe", "Liga pistas soltas numa visão só", "Foco num objetivo"],
    desafios: ["Ignorar detalhes práticos", "Ter certeza demais do próprio palpite"],
    diaADia: "É quem diz \"isso não vai dar certo\" antes de todo mundo e, meses depois, estava cert{a}.",
  },
  Ne: {
    fortes: ["Criatividade sem fim", "Vê saída onde ninguém vê", "Anima qualquer começo"],
    desafios: ["Largar projetos no meio", "Dificuldade de escolher uma ideia só"],
    diaADia: "Começa a conversa num assunto e termina em outros cinco, com três planos novos no caminho.",
  },
  Si: {
    fortes: ["Memória para detalhes", "Constância", "Cuida do que funciona"],
    desafios: ["Resistir a mudanças", "Preocupar-se com o que já deu errado antes"],
    diaADia: "Lembra do pedido de todo mundo no restaurante e tem a mesma rotina boa há anos.",
  },
  Se: {
    fortes: ["Presença total", "Reação rápida", "Talento com o corpo e com as mãos"],
    desafios: ["Agir antes de pensar", "Se entediar com planejamento longo"],
    diaADia: "É a primeira pessoa a pular na piscina e a última a sair da pista de dança.",
  },
  Ti: {
    fortes: ["Raciocínio preciso", "Acha o erro na lógica", "Pensa de forma independente"],
    desafios: ["Parecer distante", "Travar procurando a resposta perfeita"],
    diaADia: "Desmonta o argumento do professor com calma e depois pede desculpa por ter tido razão.",
  },
  Te: {
    fortes: ["Organização", "Decisão rápida", "Faz as coisas acontecerem"],
    desafios: ["Atropelar sentimentos", "Impaciência com quem é mais lento"],
    diaADia: "Abre a planilha, divide as tarefas, marca o prazo e cobra no dia certo.",
  },
  Fi: {
    fortes: ["Autenticidade", "Valores firmes", "Empatia profunda com quem sofre"],
    desafios: ["Guardar o que sente", "Levar críticas para o lado pessoal"],
    diaADia: "Não muda de opinião por pressão do grupo e escreve no diário o que não diz em voz alta.",
  },
  Fe: {
    fortes: ["Lê o clima do grupo", "Une as pessoas", "Cuida sem precisar que peçam"],
    desafios: ["Esquecer de si para agradar", "Sofrer com qualquer briga por perto"],
    diaADia: "Percebe que alguém está quieto demais na festa e vai puxar conversa.",
  },
};
