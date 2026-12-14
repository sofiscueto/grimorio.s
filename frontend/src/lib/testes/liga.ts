/**
 * Teste "Qual herói da Liga da Justiça você seria?" (universo DC). Formato "categorias".
 * Perguntas originais sobre o jeito de ser (não precisa conhecer os filmes): 16 perguntas × 4 opções.
 * São 8 heróis, e as combinações de cada pergunta foram montadas para que cada um apareça exatamente 8 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const SUP = "superman", BAT = "batman", MAR = "maravilha", FLA = "flash", LAN = "lanterna", AQU = "aquaman", CIB = "ciborgue", CAC = "cacador";

/** Ilustrações já salvas em public/images/testes/liga/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>(["superman", "batman", "maravilha", "flash", "lanterna", "aquaman", "ciborgue", "cacador"]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/liga/${key}.webp` : undefined);
/** Recortes dos personagens em public/images/testes/liga/personagens/<key>.webp. */
const PERSONAGENS = new Set<string>(["superman", "batman", "maravilha", "flash", "lanterna", "aquaman", "ciborgue", "cacador"]);
const personagem = (key: string) => (PERSONAGENS.has(key) ? `/images/testes/liga/personagens/${key}.webp` : undefined);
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
  q("grupo", "Num trabalho em grupo, você é quem…", [
    ["superman", "Faz a sua parte e ainda ajuda quem ficou para trás, sem alarde."],
    ["flash", "Termina primeiro e depois fica fazendo piada enquanto espera."],
    ["batman", "Já tem um plano B, C e D, e não confia no plano dos outros."],
    ["maravilha", "Fala a verdade para o grupo, mesmo quando incomoda."],
  ]),
  q("dia-livre", "Um dia livre. Como ele é?", [
    ["maravilha", "Conhecendo um lugar e uma cultura que eu não conhecia."],
    ["cacador", "Observando as pessoas na rua e tentando entendê-las."],
    ["flash", "Chego atrasad{a} em tudo, mesmo acordando cedo."],
    ["ciborgue", "Jogando videogame e mexendo em algum aparelho."],
  ]),
  q("problema", "Um problema grande aparece. O que você faz?", [
    ["lanterna", "Me jogo de cabeça, confiando que vou dar um jeito."],
    ["cacador", "Observo em silêncio até entender o que está por trás."],
    ["aquaman", "Resolvo do meu jeito, sem pedir licença."],
    ["ciborgue", "Pesquiso tudo e procuro uma solução técnica."],
  ]),
  q("frase", "Qual destas frases é a sua cara?", [
    ["lanterna", "Medo? Não conheço."],
    ["cacador", "Às vezes me sinto de outro planeta."],
    ["aquaman", "Não pedi para ter esse papel, mas vou fazer direito."],
    ["ciborgue", "Ainda estou descobrindo quem eu sou."],
  ]),
  q("sexta", "Sexta à noite. Onde você está?", [
    ["superman", "Jantando na casa dos meus pais."],
    ["aquaman", "Num bar à beira-mar, rindo alto com estranhos."],
    ["batman", "Numa festa por obrigação, pensando em outra coisa."],
    ["lanterna", "Fazendo alguma coisa arriscada que eu não deveria."],
  ]),
  q("motiva", "O que te motiva?", [
    ["batman", "Garantir que ninguém passe pelo que eu passei."],
    ["cacador", "Encontrar um lugar onde eu pertença."],
    ["flash", "Consertar um erro do passado."],
    ["aquaman", "Proteger o lugar de onde eu vim."],
  ]),
  q("defeito", "Qual é o seu defeito?", [
    ["maravilha", "Às vezes sou diret{a} demais com quem não está preparado."],
    ["cacador", "Me isolo e acho que ninguém me entende."],
    ["flash", "Faço tudo rápido demais, até as decisões."],
    ["ciborgue", "Às vezes me sinto mais máquina do que gente."],
  ]),
  q("sonho", "Qual seria a sua vida ideal?", [
    ["maravilha", "Um mundo em que ninguém precise lutar."],
    ["cacador", "Uma família de novo, num lugar tranquilo."],
    ["flash", "Ter tempo para tudo, finalmente."],
    ["ciborgue", "Ser vist{a} pelo que eu sou, e não pelo que me falta."],
  ]),
  q("amigo", "Que tipo de amig{a} você é?", [
    ["superman", "Quem sempre aparece quando você liga."],
    ["ciborgue", "Quem resolve o seu problema com o computador e com a vida."],
    ["maravilha", "Quem te defende de todo mundo e depois te dá um sermão."],
    ["lanterna", "Quem te arrasta para as melhores histórias da sua vida."],
  ]),
  q("discussao", "No meio de uma discussão, você…", [
    ["superman", "Tento acalmar os ânimos e encontrar um meio-termo."],
    ["ciborgue", "Mostro os dados e deixo que eles falem."],
    ["maravilha", "Digo o que penso com firmeza e respeito."],
    ["lanterna", "Discuto até o fim, e quase sempre acho que ganhei."],
  ]),
  q("irrita", "O que mais te irrita?", [
    ["batman", "Gente despreparada."],
    ["cacador", "Gente que mente para quem ama."],
    ["flash", "Esperar. Qualquer fila."],
    ["aquaman", "Gente que não respeita a natureza."],
  ]),
  q("regras", "O que você pensa das regras?", [
    ["superman", "Sigo, porque acredito que elas existem por um bom motivo."],
    ["flash", "Sigo, mas às vezes corro na frente delas."],
    ["batman", "Sigo as minhas. São mais rígidas que as de vocês."],
    ["maravilha", "Respeito, mas a justiça vem antes de qualquer regra."],
  ]),
  q("critica", "Alguém te critica. Você…", [
    ["superman", "Agradeço com sinceridade e tento melhorar."],
    ["flash", "Faço uma piada para disfarçar que doeu."],
    ["batman", "Analiso se a pessoa tem razão. Raramente tem."],
    ["maravilha", "Escuto com atenção e respondo com honestidade."],
  ]),
  q("viagem", "Numa viagem, você é quem…", [
    ["superman", "Quer conhecer as cidadezinhas do interior."],
    ["aquaman", "Só quer saber de praia e mar aberto."],
    ["batman", "Planejou tudo, inclusive as rotas de fuga."],
    ["lanterna", "Quer pilotar, dirigir, saltar, voar."],
  ]),
  q("elogio", "Qual elogio te faz mais feliz?", [
    ["lanterna", "Você não tem medo de nada."],
    ["cacador", "Você entende as pessoas melhor do que elas mesmas."],
    ["aquaman", "Você nasceu para liderar."],
    ["ciborgue", "Você é muito mais do que imagina."],
  ]),
  q("medo", "Qual é o seu maior medo?", [
    ["superman", "Não estar lá na hora em que alguém precisar."],
    ["aquaman", "Não ser aceit{a} em nenhum dos lugares de onde vim."],
    ["batman", "Perder mais alguém."],
    ["lanterna", "Falhar quando todo mundo estava contando comigo."],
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
