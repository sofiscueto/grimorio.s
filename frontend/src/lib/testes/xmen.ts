/**
 * Teste "Qual X-Men você seria?" (universo Marvel). Formato "categorias".
 * São 8 mutantes. Formato de perfil (ver perfil.ts): 12 perguntas sobre o jeito de quem responde, sem nada da história,
 * e o resultado é o personagem com o perfil mais parecido.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import type { Categoria, Pergunta, TesteDef } from "./comum";
import { calcularPerfil, montarPerfil, pergunta, type Perfil } from "./perfil";

const WOL = "wolverine", JEA = "jean", CIC = "ciclope", TEM = "tempestade", VAM = "vampira", NOT = "noturno", PRO = "professor", MAG = "magneto";

/** Ilustrações já salvas em public/images/testes/xmen/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>(["wolverine", "jean", "ciclope", "tempestade", "vampira", "noturno", "professor", "magneto"]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/xmen/${key}.webp` : undefined);
/** Recortes dos personagens em public/images/testes/xmen/personagens/<key>.webp. */
const PERSONAGENS = new Set<string>(["wolverine", "jean", "ciclope", "tempestade", "vampira", "noturno", "professor", "magneto"]);
const personagem = (key: string) => (PERSONAGENS.has(key) ? `/images/testes/xmen/personagens/${key}.webp` : undefined);
/** Sentados ou de lado ficam pequenos no mesmo espaço: aumentam. */
const ESCALA: Record<string, number> = { professor: 1.25, wolverine: 1.15 };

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

/** 12 perguntas sobre o jeito de quem responde, 2 por traço, sem nada da história. */
export const XMEN_PERGUNTAS: Pergunta[] = [
  pergunta("o1", "ousadia", "Você descobre que tem um talento raro que ninguém mais tem. Você…", [
    [-2, "Escondo de todo mundo."],
    [-1, "Conto só para quem confio."],
    [1, "Testo aos poucos o que consigo fazer."],
    [2, "Uso na hora, e que vejam."],
  ]),
  pergunta("o2", "ousadia", "Uma situação perigosa e alguém precisa ir primeiro. Você…", [
    [-2, "Fico atrás e cubro de longe."],
    [-1, "Vou, mas no meio do grupo."],
    [1, "Vou entre os primeiros."],
    [2, "Já fui."],
  ]),
  pergunta("s1", "social", "Seu lugar preferido numa escola grande seria…", [
    [-2, "Um canto onde ninguém me ache."],
    [-1, "A biblioteca, com uma pessoa."],
    [1, "O pátio, com um grupo."],
    [2, "Onde estiver todo mundo."],
  ]),
  pergunta("s2", "social", "Alguém novo chega. Você…", [
    [-2, "Observo de longe por semanas."],
    [-1, "Espero a pessoa vir falar."],
    [1, "Vou me apresentar."],
    [2, "Apresento a pessoa para todo mundo."],
  ]),
  pergunta("c1", "coracao", "Diante de uma injustiça, o que fala mais alto?", [
    [-2, "A estratégia: o que funciona."],
    [-1, "A razão, com um pouco de raiva."],
    [1, "A emoção, com um pouco de cálculo."],
    [2, "O que eu sinto, na hora."],
  ]),
  pergunta("c2", "coracao", "Quando você sente muito, você…", [
    [-2, "Guardo tudo trancado."],
    [-1, "Penso sozinh{a} antes de falar."],
    [1, "Desabafo com alguém."],
    [2, "Transborda, não tem jeito."],
  ]),
  pergunta("r1", "ordem", "Treino, para você, é…", [
    [-2, "Desnecessário. Eu aprendo na prática."],
    [-1, "Quando dá tempo."],
    [1, "Parte da semana."],
    [2, "Todo dia, no mesmo horário, sem falta."],
  ]),
  pergunta("r2", "ordem", "Regras da casa onde você mora:", [
    [-2, "Ignoro quase todas."],
    [-1, "Sigo as que fazem sentido."],
    [1, "Sigo quase todas."],
    [2, "Fui eu que escrevi."],
  ]),
  pergunta("b1", "bondade", "Alguém que já te tratou mal pede ajuda. Você…", [
    [-2, "Recuso."],
    [-1, "Ajudo, se eu ganhar algo com isso."],
    [1, "Ajudo, com um pé atrás."],
    [2, "Ajudo de coração."],
  ]),
  pergunta("b2", "bondade", "Para proteger os seus, você aceitaria prejudicar quem não tem culpa?", [
    [-2, "Sim, sem pensar duas vezes."],
    [-1, "Se não tivesse outro jeito."],
    [1, "Só em último caso, e me sentiria mal."],
    [2, "Nunca."],
  ]),
  pergunta("l1", "lideranca", "Quando ninguém sabe o que fazer, você…", [
    [-2, "Espero uma ordem."],
    [-1, "Sugiro algo para quem está à frente."],
    [1, "Proponho um plano."],
    [2, "Assumo o comando."],
  ]),
  pergunta("l2", "lideranca", "Ensinar os mais novos é…", [
    [-2, "Algo que eu evito."],
    [-1, "Algo que faço se pedirem."],
    [1, "Algo de que eu gosto."],
    [2, "Minha missão."],
  ]),
];

/** Perfil de cada personagem: [ousadia, social, coração, ordem, bondade, liderança], de -2 a 2 (ver perfil.ts). */
const PERFIS: Record<string, Perfil> = {
  wolverine: [2, -2, 0, -2, 1, 0],
  jean: [0, 1, 2, 0, 2, 0],
  ciclope: [0, 0, -2, 2, 1, 2],
  tempestade: [1, -1, -1, 0, 2, 2],
  vampira: [1, 1, 2, -2, 0, -1],
  noturno: [-1, 2, 1, 0, 2, -2],
  professor: [-1, 0, 0, 1, 2, 2],
  magneto: [2, -1, 1, 1, -2, 2],
};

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
  montar: (rand) => montarPerfil(XMEN_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularPerfil(escolhas, PERFIS);
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
