/**
 * Teste "Qual X-Men você seria?" (universo Marvel). Formato "categorias".
 * Perguntas originais sobre o jeito de ser (não precisa conhecer os filmes): 16 perguntas × 4 opções.
 * São 8 mutantes, e as combinações de cada pergunta foram montadas para que cada um apareça exatamente 8 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const WOL = "wolverine", JEA = "jean", CIC = "ciclope", TEM = "tempestade", VAM = "vampira", NOT = "noturno", PRO = "professor", MAG = "magneto";

/** Ilustrações já salvas em public/images/testes/xmen/<key>.png. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>(["wolverine", "jean", "ciclope", "tempestade", "vampira", "noturno", "professor", "magneto"]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/xmen/${key}.png` : undefined);
/** Recortes dos personagens em public/images/testes/xmen/personagens/<key>.png. */
const PERSONAGENS = new Set<string>(["wolverine", "jean", "ciclope", "tempestade", "vampira", "noturno", "professor", "magneto"]);
const personagem = (key: string) => (PERSONAGENS.has(key) ? `/images/testes/xmen/personagens/${key}.png` : undefined);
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
  q("grupo", "Num trabalho em grupo, você…", [
    [WOL, "Prefiro fazer a minha parte sozinh{a}."],
    [JEA, "Percebo quem está [perdida|perdido|perdide] e ajudo."],
    [CIC, "Monto o cronograma e cobro todo mundo."],
    [TEM, "Mantenho a calma quando o grupo entra em pânico."],
  ]),
  q("problema", "Seu jeito de resolver um problema é…", [
    [VAM, "Encarar de frente, mesmo com medo."],
    [NOT, "Procurar o lado bom e seguir com fé."],
    [PRO, "Conversar até todo mundo se entender."],
    [MAG, "Fazer o que for preciso, do meu jeito."],
  ]),
  q("sexta", "Numa sexta à noite livre, você…", [
    [WOL, "Vou para um bar tranquilo, sozinh{a}."],
    [JEA, "Encontro os amigos para conversar."],
    [VAM, "Topo qualquer programa, desde que seja com a minha turma."],
    [NOT, "Vejo um filme antigo e como pipoca."],
  ]),
  q("defeito", "Qual é o seu defeito, com toda a sinceridade?", [
    [CIC, "Sou rígid{a} demais com regras e planos."],
    [TEM, "Guardo o que sinto até ficar pesado."],
    [PRO, "Acho que sei o que é melhor para todo mundo."],
    [MAG, "Não sei perdoar."],
  ]),
  q("amigo", "Um amigo está passando por um momento difícil. Você…", [
    [WOL, "Não falo muito, mas fico do lado e resolvo o que der."],
    [CIC, "Monto um plano para ajudar."],
    [VAM, "Conto que também já passei por isso."],
    [PRO, "Ajudo a pessoa a enxergar a própria força."],
  ]),
  q("irrita", "O que mais te irrita?", [
    [JEA, "Gente que não se importa com os outros."],
    [TEM, "Gritaria e confusão."],
    [NOT, "Julgar alguém pela aparência."],
    [MAG, "Injustiça contra quem é diferente."],
  ]),
  q("critica", "Como você reage a uma crítica?", [
    [WOL, "Dou de ombros. Já ouvi coisa pior."],
    [JEA, "Penso se magoei alguém sem querer."],
    [CIC, "Anoto e tento melhorar."],
    [TEM, "Escuto com calma e decido o que guardar."],
  ]),
  q("elogio", "O que as pessoas mais elogiam em você?", [
    [VAM, "A coragem."],
    [NOT, "A gentileza."],
    [PRO, "Os conselhos."],
    [MAG, "A determinação."],
  ]),
  q("medo", "Qual é o seu maior medo?", [
    [WOL, "Perder mais alguém."],
    [JEA, "Não conseguir controlar o que sinto."],
    [VAM, "Nunca conseguir chegar perto de ninguém."],
    [NOT, "Ser rejeitad{a} por ser diferente."],
  ]),
  q("dia-livre", "Você ganhou um dia inteiro sem compromissos. O que faz?", [
    [CIC, "Organizo a casa e as metas da semana."],
    [TEM, "Cuido das plantas e fico ao ar livre."],
    [PRO, "Leio, jogo xadrez e penso na vida."],
    [MAG, "Trabalho num projeto pessoal importante."],
  ]),
  q("discussao", "Numa discussão, você…", [
    [WOL, "Falo pouco, mas o que falo é definitivo."],
    [CIC, "Uso argumentos e fatos."],
    [VAM, "Falo o que penso, com sotaque e tudo."],
    [PRO, "Tento entender o outro lado antes de responder."],
  ]),
  q("motiva", "O que te motiva a levantar da cama?", [
    [JEA, "As pessoas que eu amo."],
    [TEM, "A sensação de que o mundo é lindo, apesar de tudo."],
    [NOT, "A fé de que hoje pode ser melhor."],
    [MAG, "Os meus objetivos."],
  ]),
  q("regras", "Como você lida com regras?", [
    [WOL, "Regra é para os outros."],
    [JEA, "Sigo as que protegem as pessoas."],
    [CIC, "Sigo e faço seguir."],
    [TEM, "Respeito, mas não deixo que me prendam."],
  ]),
  q("frase", "Qual frase combina com você?", [
    [VAM, "Ninguém chega perto, mas eu chego em todo mundo."],
    [NOT, "Não julgue ninguém pela aparência."],
    [PRO, "Todo mundo merece um lugar."],
    [MAG, "Eu protejo os meus."],
  ]),
  q("viagem", "Numa viagem com amigos, você é quem…", [
    [WOL, "Vai junto, mas some para dar uma volta sozinh{a}."],
    [JEA, "Garante que todo mundo está bem."],
    [VAM, "Topa qualquer aventura."],
    [NOT, "Faz todo mundo rir no caminho."],
  ]),
  q("sonho", "Qual é o seu maior sonho?", [
    [CIC, "Liderar um time de que eu me orgulhe."],
    [TEM, "Viver em paz e em harmonia com a natureza."],
    [PRO, "Um mundo onde todo mundo possa ser quem é."],
    [MAG, "Que ninguém nunca mais machuque os meus."],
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
