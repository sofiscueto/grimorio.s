/**
 * Teste "Qual X-Men você seria?" (universo Marvel). Formato "categorias".
 * Perguntas originais sobre o jeito de ser (não precisa conhecer os filmes): 16 perguntas × 4 opções.
 * São 8 mutantes, e as combinações de cada pergunta foram montadas para que cada um apareça exatamente 8 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const WOL = "wolverine", JEA = "jean", CIC = "ciclope", TEM = "tempestade", VAM = "vampira", NOT = "noturno", PRO = "professor", MAG = "magneto";

/** Ilustrações já salvas em public/images/testes/xmen/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>(["wolverine", "jean", "ciclope", "tempestade", "vampira", "noturno", "professor", "magneto"]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/xmen/${key}.webp` : undefined);
/** Recortes dos personagens em public/images/testes/xmen/personagens/<key>.webp. */
const PERSONAGENS = new Set<string>(["wolverine", "jean", "ciclope", "tempestade", "vampira", "noturno", "professor", "magneto"]);
const personagem = (key: string) => (PERSONAGENS.has(key) ? `/images/testes/xmen/personagens/${key}.webp` : undefined);
/** Sentados ou de lado ficam pequenos no mesmo espaço: aumentam. */
const ESCALA: Record<string, number> = { professor: 1.25, wolverine: 1.15 };

const q = (id: string, text: string, ops: [string, string][]): Pergunta => ({
  id,
  text,
  options: ops.map(([k, label]) => ({ label, pesos: { [k]: 1 } })),
});

export const XMEN_CATEGORIAS: Categoria[] = [
  {
    key: WOL,
    imagem: imagem(WOL),
    personagem: personagem(WOL),
    personagemEscala: ESCALA[WOL],
    name: "Wolverine",
    sub: "O solitário de garras e coração",
    emoji: "",
    color: "#e0a526",
    description: "Você é dur{a} por fora e leal até o osso. Prefere andar sozinh{a}, fala pouco e sem filtro, mas quando alguém que você ama está em perigo, não existe nada que te pare.",
  },
  {
    key: JEA,
    imagem: imagem(JEA),
    personagem: personagem(JEA),
    personagemEscala: ESCALA[JEA],
    name: "Jean Grey",
    sub: "A mente que sente todo mundo",
    emoji: "",
    color: "#c9302c",
    description: "Você é empatia, inteligência e uma força que nem você conhece direito. Sente o que os outros sentem, cuida de todo mundo e vive aprendendo a equilibrar o próprio poder.",
  },
  {
    key: CIC,
    imagem: imagem(CIC),
    personagem: personagem(CIC),
    personagemEscala: ESCALA[CIC],
    name: "Ciclope",
    sub: "O líder que nunca tira os olhos do objetivo",
    emoji: "",
    color: "#2f5fb5",
    description: "Você é responsabilidade, foco e liderança. Séri{a} e organizad{a}, carrega o time nas costas, segue o plano até o fim e leva muito a sério a confiança que colocam em você.",
  },
  {
    key: TEM,
    imagem: imagem(TEM),
    personagem: personagem(TEM),
    personagemEscala: ESCALA[TEM],
    name: "Tempestade",
    sub: "A calma que comanda o céu",
    emoji: "",
    color: "#7a8fb5",
    description: "Você é serenidade, presença e força da natureza. Calm{a} e firme, transmite segurança só de entrar na sala e, quando precisa, mostra uma força que muda o tempo.",
  },
  {
    key: VAM,
    imagem: imagem(VAM),
    personagem: personagem(VAM),
    personagemEscala: ESCALA[VAM],
    name: "Vampira",
    sub: "O coração que quer chegar perto",
    emoji: "",
    color: "#2fa34f",
    description: "Você é forte, divertid{a} e um pouco desconfiad{a}. Já se sentiu diferente demais para se aproximar das pessoas, e por isso valoriza cada abraço e cada amizade de verdade.",
  },
  {
    key: NOT,
    imagem: imagem(NOT),
    personagem: personagem(NOT),
    personagemEscala: ESCALA[NOT],
    name: "Noturno",
    sub: "A gentileza que não liga para aparências",
    emoji: "",
    color: "#3a4fa0",
    description: "Você é bondade, fé e bom humor. Ágil e [brincalhona|brincalhão|brincalhone], já foi julgad{a} pela aparência e escolheu responder com gentileza. Acredita no melhor das pessoas, mesmo quando elas não acreditam em você.",
  },
  {
    key: PRO,
    imagem: imagem(PRO),
    personagem: personagem(PRO),
    personagemEscala: ESCALA[PRO],
    name: "Professor X",
    sub: "O sonho de um mundo para todos",
    emoji: "",
    color: "#8e6cf0",
    description: "Você é sabedoria, paciência e esperança. [Mentora|Mentor|Mentore] nat{a}, enxerga o potencial em todo mundo, acredita no diálogo e dedica a vida a construir um lugar onde todos possam ser quem são.",
  },
  {
    key: MAG,
    imagem: imagem(MAG),
    personagem: personagem(MAG),
    personagemEscala: ESCALA[MAG],
    name: "Magneto",
    sub: "A convicção que não se dobra",
    emoji: "",
    color: "#8b1a2b",
    description: "Você é convicção, força e proteção dos seus. Intens{a} e determinad{a}, não confia em promessas vazias, luta pelo que acredita custe o que custar e nunca deixa alguém mexer com quem você protege.",
  },
];

export const XMEN_PERGUNTAS: Pergunta[] = [
  q("grupo", "Num trabalho em grupo, você é quem…", [
    ["wolverine", "Some, faz a parte difícil sozinh{a} e reaparece no dia da entrega."],
    ["tempestade", "Mantém a calma quando todo mundo começa a brigar."],
    ["jean", "Percebe quem está mal e conversa com essa pessoa."],
    ["ciclope", "Faz o cronograma e cobra cada prazo."],
  ]),
  q("dia-livre", "Um dia livre. O que você faz?", [
    ["ciclope", "Organizo a semana seguinte. Descansar me deixa inquiet{a}."],
    ["magneto", "Leio sobre história, para entender os erros que o mundo repete."],
    ["tempestade", "Fico ao ar livre, cuidando das plantas, em silêncio."],
    ["professor", "Jogo xadrez e converso longamente com alguém."],
  ]),
  q("problema", "Um problema sério aparece. Qual é a sua primeira reação?", [
    ["vampira", "Digo que não é comigo, mas acabo me envolvendo."],
    ["magneto", "Desconfio de quem diz que quer ajudar."],
    ["noturno", "Rezo, faço uma piada nervosa e vou."],
    ["professor", "Escuto todos os lados antes de agir."],
  ]),
  q("frase", "Qual destas frases você diria?", [
    ["vampira", "Queria que as pessoas pudessem chegar perto de mim sem medo."],
    ["magneto", "Ninguém vai proteger a gente além da gente."],
    ["noturno", "Não julgue ninguém pela aparência."],
    ["professor", "Toda pessoa merece uma chance de ser compreendida."],
  ]),
  q("sexta", "Sexta à noite. Onde você está?", [
    ["wolverine", "Num bar qualquer, sozinh{a}, e de mau humor se alguém puxar conversa."],
    ["noturno", "Contando histórias engraçadas para a turma."],
    ["jean", "Num programa calmo com quem eu amo."],
    ["vampira", "Numa festa, mas de luva e a uma distância segura de todo mundo."],
  ]),
  q("motiva", "O que mais te motiva?", [
    ["jean", "Ajudar os outros a entenderem o que sentem."],
    ["magneto", "Garantir que nunca mais façam com a gente o que já fizeram."],
    ["tempestade", "Ser exemplo para os mais novos."],
    ["noturno", "Provar que dá para ser gentil num mundo duro."],
  ]),
  q("defeito", "Qual é o seu defeito?", [
    ["ciclope", "Sou rígid{a} e levo tudo a sério demais."],
    ["magneto", "Não consigo perdoar."],
    ["tempestade", "Pareço distante, mesmo quando estou sentindo muito."],
    ["professor", "Acho que sei o que é melhor para todo mundo."],
  ]),
  q("sonho", "Qual é o seu grande sonho?", [
    ["ciclope", "Construir algo estável e duradouro para a próxima geração."],
    ["magneto", "Um lugar só nosso, onde ninguém precise se esconder."],
    ["tempestade", "Liderar com sabedoria, sem precisar levantar a voz."],
    ["professor", "Um mundo onde todo mundo conviva em paz."],
  ]),
  q("amigo", "Que tipo de amig{a} você é?", [
    ["wolverine", "Ranzinza por fora, [protetora|protetor|protetore] por dentro."],
    ["professor", "Quem sempre tem um bom conselho."],
    ["ciclope", "Quem sempre aparece no horário combinado."],
    ["vampira", "Engraçad{a} e sincer{a}, mas difícil de abraçar."],
  ]),
  q("discussao", "Numa discussão, você…", [
    ["wolverine", "Perco a paciência e saio batendo a porta."],
    ["professor", "Falo baixo e calmo até todo mundo ouvir."],
    ["ciclope", "Lembro as regras que a gente combinou."],
    ["vampira", "Solto uma resposta afiada e mudo de assunto."],
  ]),
  q("irrita", "O que mais te irrita?", [
    ["jean", "Gente que não percebe o mal que faz aos outros."],
    ["magneto", "Gente ingênua que acha que os outros sempre vão ser bons."],
    ["tempestade", "Gente que perde o controle por qualquer coisa."],
    ["noturno", "Gente que zomba de quem é diferente."],
  ]),
  q("regras", "O que você pensa das regras?", [
    ["wolverine", "Regra é coisa dos outros."],
    ["tempestade", "Sigo, mas sei quando chegou a hora de mudá-las."],
    ["jean", "Sigo, mas o coração às vezes fala mais alto."],
    ["ciclope", "Sem regras, vira bagunça."],
  ]),
  q("critica", "Alguém te critica. Você…", [
    ["wolverine", "Dou de ombros. Já ouvi coisa pior."],
    ["tempestade", "Ouço com calma e respondo com firmeza."],
    ["jean", "Tento entender o que a pessoa está sentindo."],
    ["ciclope", "Fico chatead{a}, mas reconheço se tiver razão."],
  ]),
  q("viagem", "Numa viagem, você…", [
    ["wolverine", "Prefere ir de moto, sem roteiro."],
    ["noturno", "Quer conhecer igrejas antigas e o circo da cidade."],
    ["jean", "Organiza tudo para que todo mundo se divirta."],
    ["vampira", "Vai no banco de trás, ouvindo música alta."],
  ]),
  q("elogio", "Qual elogio te toca mais?", [
    ["vampira", "Você não é o que tem medo de ser."],
    ["magneto", "Você é a pessoa mais determinada que eu conheço."],
    ["noturno", "Sua bondade é contagiante."],
    ["professor", "Você muda a vida de quem passa por você."],
  ]),
  q("medo", "Qual é o seu maior medo?", [
    ["wolverine", "Esquecer quem eu sou."],
    ["noturno", "Ser rejeitad{a} pela minha aparência."],
    ["jean", "Perder o controle do que existe dentro de mim."],
    ["vampira", "Nunca poder ficar perto de quem eu amo."],
  ]),
];

export const XMEN: TesteDef = {
  id: "xmen",
  titulo: "Marvel: X-Men",
  pergunta: "Qual X-Men você seria?",
  descricao: "Wolverine, Jean Grey, Ciclope, Tempestade, Vampira, Noturno, Professor X ou Magneto: descubra qual mutante combina com você.",
  emoji: "",
  cor: "#e0b020",
  formato: "categorias",
  grupo: "universo",
  usaGenero: true,
  categorias: XMEN_CATEGORIAS,
  aviso: "Não tem relação com a Marvel nem com a Disney. Os personagens pertencem aos seus donos.",
  montar: (rand) => montarCategorias(XMEN_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularCategorias(escolhas, XMEN_CATEGORIAS.map((c) => c.key));
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
