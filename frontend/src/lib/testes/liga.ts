/**
 * Teste "Qual herói da Liga da Justiça você seria?" (universo DC). Formato "categorias".
 * Perguntas originais sobre o jeito de ser (não precisa conhecer os filmes): 16 perguntas × 4 opções.
 * São 8 heróis, e as combinações de cada pergunta foram montadas para que cada um apareça exatamente 8 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const SUP = "superman", BAT = "batman", MAR = "maravilha", FLA = "flash", LAN = "lanterna", AQU = "aquaman", CIB = "ciborgue", CAC = "cacador";

/** Ilustrações já salvas em public/images/testes/liga/<key>.png. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>(["superman", "batman", "maravilha", "flash", "lanterna", "aquaman", "ciborgue", "cacador"]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/liga/${key}.png` : undefined);
/** Recortes dos personagens em public/images/testes/liga/personagens/<key>.png. */
const PERSONAGENS = new Set<string>(["superman", "batman", "maravilha", "flash", "lanterna", "aquaman", "ciborgue"]);
const personagem = (key: string) => (PERSONAGENS.has(key) ? `/images/testes/liga/personagens/${key}.png` : undefined);
/** Agachados ou de lado ficam pequenos no mesmo espaço: aumentam. */
const ESCALA: Record<string, number> = { flash: 1.4, maravilha: 1.3 };

const q = (id: string, text: string, ops: [string, string][]): Pergunta => ({
  id,
  text,
  options: ops.map(([k, label]) => ({ label, pesos: { [k]: 1 } })),
});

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

export const LIGA_PERGUNTAS: Pergunta[] = [
  q("grupo", "Num trabalho em grupo, você…", [
    [SUP, "Ajudo todo mundo e ainda faço a minha parte."],
    [BAT, "Já tenho o plano pronto antes da primeira reunião."],
    [MAR, "Uno o grupo e lembro o que importa."],
    [FLA, "Termino rápido e faço piada enquanto espero os outros."],
  ]),
  q("problema", "Seu jeito de resolver um problema é…", [
    [LAN, "Imaginar uma solução que ninguém pensou."],
    [AQU, "Ir direto, sem enrolação."],
    [CIB, "Pesquisar, testar e consertar."],
    [CAC, "Observar com calma antes de agir."],
  ]),
  q("sexta", "Numa sexta à noite livre, você…", [
    [SUP, "Janto com a família ou com os amigos mais antigos."],
    [BAT, "Fico em casa resolvendo alguma coisa sozinh{a}."],
    [LAN, "Saio para algum lugar novo e animado."],
    [AQU, "Vou para a praia ver o mar à noite."],
  ]),
  q("defeito", "Qual é o seu defeito, com toda a sinceridade?", [
    [MAR, "Às vezes sou sincer{a} demais."],
    [FLA, "Me atraso e me distraio fácil."],
    [CIB, "Me fecho quando me sinto diferente."],
    [CAC, "Demoro para me abrir com as pessoas."],
  ]),
  q("amigo", "Um amigo está passando por um momento difícil. Você…", [
    [SUP, "Fico do lado e lembro que tudo vai melhorar."],
    [MAR, "Digo a verdade com carinho e ajudo a enfrentar."],
    [LAN, "Levanto o moral com um plano ousado."],
    [CIB, "Resolvo o que dá para resolver na prática."],
  ]),
  q("irrita", "O que mais te irrita?", [
    [BAT, "Gente despreparada."],
    [FLA, "Esperar."],
    [AQU, "Burocracia e formalidade."],
    [CAC, "Gente que não respeita quem é diferente."],
  ]),
  q("critica", "Como você reage a uma crítica?", [
    [SUP, "Agradeço e tento melhorar."],
    [BAT, "Já tinha pensado nisso, mas não falo."],
    [MAR, "Escuto e respondo com sinceridade."],
    [FLA, "Faço uma piada e depois fico pensando."],
  ]),
  q("elogio", "O que as pessoas mais elogiam em você?", [
    [LAN, "A coragem."],
    [AQU, "O jeito descontraído."],
    [CIB, "A inteligência."],
    [CAC, "A calma."],
  ]),
  q("medo", "Qual é o seu maior medo?", [
    [SUP, "Não conseguir salvar quem eu amo."],
    [BAT, "Perder mais alguém."],
    [LAN, "Ficar paralisad{a} pelo medo."],
    [AQU, "Não ser aceit{a} em nenhum dos meus mundos."],
  ]),
  q("dia-livre", "Você ganhou um dia inteiro sem compromissos. O que faz?", [
    [MAR, "Visito alguém que precisa de companhia."],
    [FLA, "Faço vinte coisas diferentes, uma atrás da outra."],
    [CIB, "Mexo em computadores e jogo videogame."],
    [CAC, "Fico em casa com um livro e uma caixa de biscoitos."],
  ]),
  q("discussao", "Numa discussão, você…", [
    [SUP, "Tento acalmar e encontrar um meio-termo."],
    [MAR, "Defendo o que é certo, sem medo."],
    [LAN, "Não deixo ninguém me intimidar."],
    [CIB, "Mostro os dados e encerro o assunto."],
  ]),
  q("motiva", "O que te motiva a levantar da cama?", [
    [BAT, "Tem sempre algo para resolver."],
    [FLA, "Café e a vontade de ver o que o dia traz."],
    [AQU, "O sol e o mar lá fora."],
    [CAC, "As pessoas que me acolheram."],
  ]),
  q("regras", "Como você lida com regras?", [
    [SUP, "Respeito, porque elas protegem as pessoas."],
    [BAT, "Sigo as minhas próprias, que são mais rígidas."],
    [MAR, "Sigo a minha consciência acima de tudo."],
    [FLA, "Sigo, mas sempre chego no limite do horário."],
  ]),
  q("frase", "Qual frase combina com você?", [
    [LAN, "Se dá para imaginar, dá para fazer."],
    [AQU, "Eu não sigo a maré, eu sou a maré."],
    [CIB, "Sou mais do que as minhas partes."],
    [CAC, "Quem observa entende."],
  ]),
  q("viagem", "Numa viagem com amigos, você é quem…", [
    [SUP, "Carrega a mala de todo mundo."],
    [BAT, "Planejou cada minuto e tem um plano B."],
    [LAN, "Quer pilotar, dirigir ou pular de algum lugar."],
    [AQU, "Só quer saber se tem praia."],
  ]),
  q("sonho", "Qual é o seu maior sonho?", [
    [MAR, "Um mundo em paz, com mais compaixão."],
    [FLA, "Chegar a tempo, pelo menos uma vez."],
    [CIB, "Ser [aceita|aceito|aceite] do jeito que eu sou."],
    [CAC, "Encontrar um lugar que seja realmente a minha casa."],
  ]),
];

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
  montar: (rand) => montarCategorias(LIGA_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularCategorias(escolhas, LIGA_CATEGORIAS.map((c) => c.key));
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
