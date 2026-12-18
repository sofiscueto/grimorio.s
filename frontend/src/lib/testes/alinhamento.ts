/**
 * Teste "Qual é o seu alinhamento moral?". Formato "eixos".
 * 16 situações originais do dia a dia, com 3 opções cada: 8 sobre regras (Leal, Neutro, Caótico)
 * e 8 sobre os outros (Bom, Neutro, Mau). Cada opção puxa para um lado do eixo (+1), para o meio (0) ou para o outro lado (-1).
 * Em cada eixo, quem fica perto do meio (até 1/4 das perguntas de diferença) é Neutro. Os dois eixos juntos dão 9 resultados.
 * O "Mau" aqui é de brincadeira: puxar a sardinha para o próprio lado, não maldade de verdade.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { embaralhar, type Categoria, type Opcao, type Pergunta, type TesteDef } from "./comum";

const LEAL = "leal", CAOS = "caotico", BOM = "bom", MAU = "mau", MEIO_ORDEM = "neutro-ordem", MEIO_MORAL = "neutro-moral";
const MEIOS = [MEIO_ORDEM, MEIO_MORAL];

export const ALINHAMENTO_EIXOS: [string, string][] = [
  [LEAL, CAOS],
  [BOM, MAU],
];

/** Os polos e o meio de cada eixo (as barras do resultado). */
export const ALINHAMENTO_POLOS: Categoria[] = [
  { key: LEAL, sigla: "L", name: "Leal", emoji: "📜", color: "#2f6fc0", description: "Confia em regras, promessas e combinados." },
  { key: CAOS, sigla: "C", name: "Caótico", emoji: "🌪️", color: "#d9581f", description: "Confia na liberdade e no próprio instinto." },
  { key: MEIO_ORDEM, sigla: "N", name: "Neutro", emoji: "⚖️", color: "#8a8a9a", description: "Segue as regras quando fazem sentido e quebra quando não fazem." },
  { key: BOM, sigla: "B", name: "Bom", emoji: "🤍", color: "#3fa86a", description: "Pensa nos outros antes de pensar em si." },
  { key: MAU, sigla: "M", name: "Mau", emoji: "😈", color: "#8b1a2b", description: "Pensa primeiro em si (e não pede desculpas por isso)." },
  { key: MEIO_MORAL, sigla: "N", name: "Neutro", emoji: "⚖️", color: "#8a8a9a", description: "Ajuda quando dá, mas não se esquece de si." },
];

/** Ilustrações já salvas em public/images/testes/alinhamento/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>(["leal-bom", "neutro-bom", "caotico-bom", "leal-neutro", "neutro", "caotico-neutro", "leal-mau", "neutro-mau", "caotico-mau"]);

const tipo = (key: string, sigla: string, name: string, sub: string, emoji: string, color: string, description: string): Categoria => ({
  key,
  sigla,
  name,
  sub,
  emoji,
  color,
  description,
  imagem: IMAGENS.has(key) ? `/images/testes/alinhamento/${key}.webp` : undefined,
});

export const ALINHAMENTO_TIPOS: Categoria[] = [
  tipo("leal-bom", "LB", "Leal e Bom", "O herói que segue as regras", "🛡️", "#3a8fd0", "Você faz o bem do jeito certo: cumpre o que promete, respeita os combinados e defende quem precisa. É a pessoa em quem todo mundo confia de olhos fechados."),
  tipo("neutro-bom", "NB", "Neutro e Bom", "Faz o bem do jeito que der", "🌱", "#3fa86a", "Você quer o bem de todo mundo e não se prende a regra nenhuma para isso. Se a regra ajuda, ótimo; se atrapalha, você dá outro jeito de ajudar."),
  tipo("caotico-bom", "CB", "Caótico e Bom", "O rebelde de coração enorme", "🏹", "#2fa89a", "Você tem um coração enorme e pouca paciência para burocracia. Quebra as regras sem pensar duas vezes se for para fazer o certo, e defende os mais fracos do seu jeito."),
  tipo("leal-neutro", "LN", "Leal e Neutro", "A ordem acima de tudo", "📏", "#5a6b8a", "Você acredita que o mundo funciona melhor com regras claras, e as segue mesmo quando não te favorecem. Organizad{a} e confiável, é quem mantém tudo nos trilhos."),
  tipo("neutro", "N", "Neutro", "O equilíbrio no meio de tudo", "☯️", "#8a8a9a", "Você é equilíbrio puro: nem herói nem vilão, nem certinh{a} nem rebelde. Olha cada situação como ela é, não toma partido sem motivo e segue a vida em paz."),
  tipo("caotico-neutro", "CN", "Caótico e Neutro", "Espírito livre", "🦋", "#e0a526", "Você é liberdade acima de tudo: faz o que dá vontade, quando dá vontade. Não quer prejudicar ninguém, só não aceita que ninguém mande em você."),
  tipo("leal-mau", "LM", "Leal e Mau", "O estrategista que usa as regras a seu favor", "♟️", "#6a3fa0", "Você conhece todas as regras, e sabe usá-las a seu favor. Ambicios{a} e organizad{a}, joga o jogo melhor do que ninguém e sempre cumpre a palavra (do jeito que te convém)."),
  tipo("neutro-mau", "NM", "Neutro e Mau", "Primeiro eu, depois eu de novo", "🪙", "#a03a5a", "Você é prátic{a} e pensa primeiro em você. Não segue nem quebra regras por princípio: faz o que te leva mais longe. Pelo menos é sincer{a} sobre isso."),
  tipo("caotico-mau", "CM", "Caótico e Mau", "O caos em pessoa (de brincadeira)", "🔥", "#c0392b", "Você é o caos em pessoa: imprevisível, [provocadora|provocador|provocadore] e sem paciência para regras ou para bom-mocismo. Na vida real, é só a pessoa mais divertida e perigosa do grupo de amigos."),
];

/** Opções de uma situação: a primeira puxa para o primeiro polo do eixo, a do meio é neutra e a última puxa para o outro polo. */
const situacao = (id: string, eixo: string, text: string, [a, meio, b]: [string, string, string]): Pergunta => ({
  id,
  text,
  options: [
    { label: a, pesos: { [eixo]: 1 } },
    { label: meio, pesos: { [eixo]: 0 } },
    { label: b, pesos: { [eixo]: -1 } },
  ],
});

export const ALINHAMENTO_PERGUNTAS: Pergunta[] = [
  // Eixo das regras: Leal (+1), Neutro (0), Caótico (-1)
  situacao("fila", LEAL, "Tem uma fila enorme e você está com pressa. Você…", [
    "Espera a sua vez, como todo mundo.",
    "Espera, mas pergunta se dá para passar na frente.",
    "Dá um jeito de furar sem ninguém perceber.",
  ]),
  situacao("brecha", LEAL, "Num jogo de tabuleiro, você descobre uma brecha nas regras. Você…", [
    "Avisa a todo mundo e decide junto como fica.",
    "Usa só se a partida estiver muito difícil.",
    "Usa na hora e ainda inventa outras.",
  ]),
  situacao("plano", LEAL, "Sua viagem ideal tem…", [
    "Roteiro detalhado, com horário para tudo.",
    "Algumas reservas e o resto no improviso.",
    "Nenhum plano: só a passagem de ida.",
  ]),
  situacao("promessa", LEAL, "Você prometeu ir a um aniversário, mas surgiu um convite melhor. Você…", [
    "Vai ao aniversário: promessa é promessa.",
    "Passa no aniversário e depois vai ao outro.",
    "Vai no que estiver mais divertido.",
  ]),
  situacao("chefe", LEAL, "Seu chefe (ou professor) dá uma ordem que parece sem sentido. Você…", [
    "Cumpre, porque deve ter um motivo.",
    "Pergunta o porquê antes de fazer.",
    "Faz do seu jeito e mostra que funciona.",
  ]),
  situacao("placa", LEAL, "Uma placa diz \"proibido pisar na grama\". Você…", [
    "Não pisa, nem para pegar a bola.",
    "Pisa só se for rapidinho.",
    "Faz um piquenique bem no meio dela.",
  ]),
  situacao("rotina", LEAL, "Se alguém acompanhasse a sua rotina, diria que ela é…", [
    "Igual todos os dias, e eu gosto assim.",
    "Organizada, mas com espaço para surpresas.",
    "Rotina? Cada dia é um dia.",
  ]),
  situacao("grupo", LEAL, "Num grupo, você é quem…", [
    "Cria as regras e garante que sejam cumpridas.",
    "Concorda com as regras que fazem sentido.",
    "Questiona todas as regras.",
  ]),
  // Eixo dos outros: Bom (+1), Neutro (0), Mau (-1)
  situacao("carteira", BOM, "Você acha uma carteira com dinheiro na rua. Você…", [
    "Procura o dono até devolver.",
    "Entrega num lugar de achados e perdidos.",
    "Considera um presente do universo.",
  ]),
  situacao("ultimo", BOM, "Só restou uma fatia de pizza. Você…", [
    "Oferece para os outros primeiro.",
    "Divide ao meio com alguém.",
    "Come rapidinho antes que alguém veja.",
  ]),
  situacao("credito", BOM, "No trabalho em grupo, alguém não fez nada. Na apresentação, você…", [
    "Dá um jeito de incluir a pessoa mesmo assim.",
    "Não fala nada, mas também não protege.",
    "Conta para todo mundo que fez tudo sozinh{a}.",
  ]),
  situacao("favor", BOM, "Um conhecido pede um favor que vai te dar trabalho. Você…", [
    "Faz, sem esperar nada em troca.",
    "Faz, mas lembra que ele te deve uma.",
    "Inventa uma desculpa e foge.",
  ]),
  situacao("fofoca", BOM, "Você descobre uma fofoca sobre alguém de quem não gosta. Você…", [
    "Guarda, porque não é da sua conta.",
    "Conta só para a melhor amiga.",
    "Espalha para o máximo de gente possível.",
  ]),
  situacao("jogo", BOM, "Num jogo com amigos, você está perdendo. Você…", [
    "Ajuda quem está mais atrás ainda.",
    "Joga normal e aceita o resultado.",
    "Faz de tudo para derrubar quem está ganhando.",
  ]),
  situacao("troco", BOM, "O caixa te dá troco a mais. Você…", [
    "Devolve na hora.",
    "Devolve, se perceber antes de sair.",
    "Agradece a sorte e vai embora.",
  ]),
  situacao("poder", BOM, "Se tivesse um superpoder, você usaria para…", [
    "Ajudar quem precisa.",
    "Facilitar a sua vida e, às vezes, a dos outros.",
    "Ficar ric{a} e fazer o mundo saber quem manda.",
  ]),
];

/** Lado de cada eixo: em cada eixo, até 1/4 das perguntas de diferença conta como meio. */
function eixosDe(escolhas: Opcao[]) {
  return ALINHAMENTO_EIXOS.map(([a, b], i) => {
    const doEixo = escolhas.filter((o) => a in o.pesos);
    const n = doEixo.length || 1;
    const soma = doEixo.reduce((s, o) => s + o.pesos[a], 0);
    const faixa = n / 4;
    const polo = soma > faixa ? a : soma < -faixa ? b : MEIOS[i];
    // quanto falta para mudar de lado (para achar o "alinhamento vizinho")
    const folga = polo === MEIOS[i] ? faixa + 0.5 - Math.abs(soma) : Math.abs(soma) - faixa - 0.5;
    const vizinho = polo === MEIOS[i] ? (soma >= 0 ? a : b) : MEIOS[i];
    return { a, b, pctA: Math.round(((soma + n) / (2 * n)) * 100), polo, folga, vizinho };
  });
}


/** Junta os dois polos no id do resultado (ex.: leal + neutro-moral → "leal-neutro"; os dois meios → "neutro"). */
function tipoDe(ordem: string, moral: string) {
  const o = ordem === MEIO_ORDEM ? "neutro" : ordem;
  const m = moral === MEIO_MORAL ? "neutro" : moral;
  return o === "neutro" && m === "neutro" ? "neutro" : `${o}-${m}`;
}

/** O contrário de tipoDe: os dois polos de um resultado. */
function polosDe(key: string): string[] {
  if (key === "neutro") return [MEIO_ORDEM, MEIO_MORAL];
  const [o, m] = key.split("-");
  return [o === "neutro" ? MEIO_ORDEM : o, m === "neutro" ? MEIO_MORAL : m];
}

export const ALINHAMENTO: TesteDef = {
  id: "alinhamento",
  titulo: "Alinhamento moral",
  pergunta: "Qual é o seu alinhamento moral?",
  descricao: "Leal, Neutro ou Caótico; Bom, Neutro ou Mau: 16 situações do dia a dia para descobrir qual dos 9 alinhamentos é o seu.",
  emoji: "⚖️",
  cor: "#5a7fb0",
  formato: "eixos",
  grupo: "personalidade",
  usaGenero: true,
  categorias: ALINHAMENTO_POLOS,
  especiais: ALINHAMENTO_TIPOS,
  eixos: ALINHAMENTO_EIXOS,
  meios: MEIOS,
  polosDe,
  aviso: "Os nove alinhamentos vêm dos jogos de RPG de mesa, onde servem para descrever personagens; aqui é só brincadeira.",
  montar: (rand) => embaralhar(ALINHAMENTO_PERGUNTAS, rand).map((p) => ({ ...p, options: embaralhar(p.options, rand) })),
  calcular: (escolhas, gender) => {
    const [ordem, moral] = eixosDe(escolhas);
    const result = tipoDe(ordem.polo, moral.polo);
    // vizinho: troca o lado do eixo que ficou mais perto de mudar
    const second = ordem.folga <= moral.folga ? tipoDe(ordem.vizinho, moral.polo) : tipoDe(ordem.polo, moral.vizinho);
    const scores = { [LEAL]: ordem.pctA, [CAOS]: 100 - ordem.pctA, [BOM]: moral.pctA, [MAU]: 100 - moral.pctA };
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
