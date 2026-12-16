/**
 * Teste "Qual herói da Liga da Justiça você seria?" (universo DC). Formato "categorias".
 * São 8 heróis. Formato de perfil (ver perfil.ts): 12 perguntas sobre o jeito de quem responde, sem nada da história,
 * e o resultado é o personagem com o perfil mais parecido.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import type { Categoria, Pergunta, TesteDef } from "./comum";
import { calcularPerfil, montarPerfil, pergunta, type Perfil } from "./perfil";

const SUP = "superman", BAT = "batman", MAR = "maravilha", FLA = "flash", LAN = "lanterna", AQU = "aquaman", CIB = "ciborgue", CAC = "cacador";

/** Ilustrações já salvas em public/images/testes/liga/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>(["superman", "batman", "maravilha", "flash", "lanterna", "aquaman", "ciborgue", "cacador"]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/liga/${key}.webp` : undefined);
/** Recortes dos personagens em public/images/testes/liga/personagens/<key>.webp. */
const PERSONAGENS = new Set<string>(["superman", "batman", "maravilha", "flash", "lanterna", "aquaman", "ciborgue", "cacador"]);
const personagem = (key: string) => (PERSONAGENS.has(key) ? `/images/testes/liga/personagens/${key}.webp` : undefined);
/** Agachados ou de lado ficam pequenos no mesmo espaço: aumentam. */
const ESCALA: Record<string, number> = { flash: 1.4, maravilha: 1.3 };

export const LIGA_CATEGORIAS: Categoria[] = [
  {
    key: SUP,
    imagem: imagem(SUP),
    personagem: personagem(SUP),
    personagemEscala: ESCALA[SUP],
    name: "Superman",
    sub: "A esperança em pessoa",
    emoji: "",
    color: "#2f5fd6",
    description: "Você é bondade, força e esperança. Gentil e humilde apesar de tudo que consegue fazer, acredita no melhor das pessoas e inspira todo mundo a ser um pouco melhor.",
  },
  {
    key: BAT,
    imagem: imagem(BAT),
    personagem: personagem(BAT),
    personagemEscala: ESCALA[BAT],
    name: "Batman",
    sub: "O cavaleiro das trevas",
    emoji: "",
    color: "#3d3d4a",
    description: "Você é estratégia, disciplina e determinação. Reservad{a} e [observadora|observador|observadore], planeja tudo com antecedência e transformou a própria dor numa promessa de proteger os outros.",
  },
  {
    key: MAR,
    imagem: imagem(MAR),
    personagem: personagem(MAR),
    personagemEscala: ESCALA[MAR],
    name: "Mulher-Maravilha",
    sub: "A guerreira da verdade e da compaixão",
    emoji: "",
    color: "#c9302c",
    description: "Você é coragem, justiça e compaixão. [Guerreira|Guerreiro|Guerreire] de coração aberto, luta pelo que é certo, fala a verdade e acredita que o amor é a maior força que existe.",
  },
  {
    key: FLA,
    imagem: imagem(FLA),
    personagem: personagem(FLA),
    personagemEscala: ESCALA[FLA],
    name: "Flash",
    sub: "O mais rápido do mundo",
    emoji: "",
    color: "#e0a526",
    description: "Você é rapidez, bom humor e coração leve. Inquiet{a} e espirituos{a}, pensa e age rápido, sempre chega em cima da hora e faz o time rir mesmo nos piores momentos.",
  },
  {
    key: LAN,
    imagem: imagem(LAN),
    personagem: personagem(LAN),
    personagemEscala: ESCALA[LAN],
    name: "Lanterna Verde",
    sub: "A força de vontade que vira luz",
    emoji: "",
    color: "#2fa34f",
    description: "Você é imaginação e força de vontade. [Destemida|Destemido|Destemide] e um pouco [convencida|convencido|convencide], transforma o que imagina em realidade e não deixa o medo decidir por você.",
  },
  {
    key: AQU,
    imagem: imagem(AQU),
    personagem: personagem(AQU),
    personagemEscala: ESCALA[AQU],
    name: "Aquaman",
    sub: "O rei entre dois mundos",
    emoji: "",
    color: "#1fa59a",
    description: "Você é força, liberdade e um pé em cada mundo. Descontraíd{a} e leal, ama o mar, não gosta de regras demais e descobriu que pertencer a dois lugares também é uma força.",
  },
  {
    key: CIB,
    imagem: imagem(CIB),
    personagem: personagem(CIB),
    personagemEscala: ESCALA[CIB],
    name: "Ciborgue",
    sub: "Metade máquina, inteiro coração",
    emoji: "",
    color: "#8a95a8",
    description: "Você é tecnologia, resiliência e conexão. Já se sentiu diferente de todo mundo e transformou isso em força: entende de máquinas, conecta as pessoas e prova todo dia que é muito mais do que as suas partes.",
  },
  {
    key: CAC,
    imagem: imagem(CAC),
    personagem: personagem(CAC),
    personagemEscala: ESCALA[CAC],
    name: "Caçador de Marte",
    sub: "O coração que veio de longe",
    emoji: "",
    color: "#3a9a5a",
    description: "Você é empatia, calma e sabedoria. [Observadora|Observador|Observadore] e reservad{a}, entende as pessoas melhor do que elas mesmas, se sente meio de outro planeta às vezes e encontrou nos amigos a sua casa.",
  },
];

/** 12 perguntas sobre o jeito de quem responde, 2 por traço, sem nada da história. */
export const LIGA_PERGUNTAS: Pergunta[] = [
  pergunta("o1", "ousadia", "Você recebe um convite para algo que nunca fez. Você…", [
    [-2, "Recuso. Prefiro o que conheço."],
    [-1, "Peço tempo para pensar."],
    [1, "Aceito, com um pouco de medo."],
    [2, "Aceito antes de terminarem de explicar."],
  ]),
  pergunta("o2", "ousadia", "Num lugar alto, com uma vista incrível na beirada. Você…", [
    [-2, "Fico longe da beirada."],
    [-1, "Olho de longe."],
    [1, "Chego perto, segurando em algo."],
    [2, "Sento com as pernas para fora."],
  ]),
  pergunta("s1", "social", "Depois do trabalho, você…", [
    [-2, "Vou direto para casa, sozinh{a}."],
    [-1, "Encontro uma pessoa."],
    [1, "Saio com o grupo."],
    [2, "Saio com o grupo e conheço mais gente."],
  ]),
  pergunta("s2", "social", "Falar em público é…", [
    [-2, "Meu pior pesadelo."],
    [-1, "Algo que eu faço se precisar."],
    [1, "Tranquilo."],
    [2, "Um prazer."],
  ]),
  pergunta("c1", "coracao", "Numa decisão difícil, você ouve…", [
    [-2, "A lógica."],
    [-1, "Mais a lógica."],
    [1, "Mais o coração."],
    [2, "O coração."],
  ]),
  pergunta("c2", "coracao", "Uma notícia triste de um desconhecido. Você…", [
    [-2, "Não me afeta."],
    [-1, "Sinto, mas sigo o dia."],
    [1, "Fico pensando nisso por horas."],
    [2, "Fico mal como se fosse comigo."],
  ]),
  pergunta("r1", "ordem", "Uma viagem em grupo. Você…", [
    [-2, "Decido tudo na hora."],
    [-1, "Vejo o básico antes."],
    [1, "Monto um roteiro."],
    [2, "Tenho roteiro, reservas e plano de emergência."],
  ]),
  pergunta("r2", "ordem", "Sua mesa de trabalho é…", [
    [-2, "Uma bagunça."],
    [-1, "Meio bagunçada."],
    [1, "Arrumada."],
    [2, "Impecável."],
  ]),
  pergunta("b1", "bondade", "Você encontra uma carteira cheia de dinheiro. Você…", [
    [-2, "Fico com ela."],
    [-1, "Fico com o dinheiro e devolvo os documentos."],
    [1, "Devolvo tudo."],
    [2, "Devolvo tudo e ainda levo até a casa da pessoa."],
  ]),
  pergunta("b2", "bondade", "Seu tempo livre é…", [
    [-2, "Só meu."],
    [-1, "Meu, com algumas exceções."],
    [1, "Parte dele vai para ajudar alguém."],
    [2, "Quase todo para os outros."],
  ]),
  pergunta("l1", "lideranca", "Numa crise, você…", [
    [-2, "Sigo as instruções."],
    [-1, "Ajudo quem está coordenando."],
    [1, "Organizo uma parte."],
    [2, "Assumo tudo."],
  ]),
  pergunta("l2", "lideranca", "Ser [a chefe|o chefe|e chefe] é…", [
    [-2, "Uma coisa que eu nunca quero."],
    [-1, "Algo que aceito se precisar."],
    [1, "Algo que gosto, dividindo com alguém."],
    [2, "Natural para mim."],
  ]),
];

/** Perfil de cada personagem: [ousadia, social, coração, ordem, bondade, liderança], de -2 a 2 (ver perfil.ts). */
const PERFIS: Record<string, Perfil> = {
  superman: [0, 2, 1, 1, 2, 1],
  batman: [1, -2, -2, 2, 1, 2],
  maravilha: [2, 0, 0, 1, 2, 1],
  flash: [2, 2, 1, -2, 1, -1],
  lanterna: [2, 1, 0, -2, 0, 1],
  aquaman: [2, 1, 1, -1, 0, 2],
  ciborgue: [-1, -1, -2, 2, 0, -2],
  cacador: [-1, -2, 1, 0, 2, 0],
};

export const LIGA: TesteDef = {
  id: "liga",
  titulo: "DC: Liga da Justiça",
  pergunta: "Qual herói da Liga da Justiça você seria?",
  descricao: "Superman, Batman, Mulher-Maravilha, Flash, Lanterna Verde, Aquaman, Ciborgue ou Caçador de Marte: descubra quem você seria na Liga.",
  emoji: "",
  cor: "#0476f2",
  formato: "categorias",
  grupo: "universo",
  usaGenero: true,
  categorias: LIGA_CATEGORIAS,
  aviso: "Não tem relação com a DC Comics nem com a Warner Bros. Os personagens pertencem aos seus donos.",
  montar: (rand) => montarPerfil(LIGA_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularPerfil(escolhas, PERFIS);
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
