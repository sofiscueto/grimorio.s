/**
 * Teste "Qual animatrônico de FNAF você seria?" (Five Nights at Freddy's). Formato "categorias".
 * Perguntas originais sobre o jeito de ser (não precisa ter jogado): 16 perguntas × 4 opções, em tom de terror divertido.
 * São 8 personagens, e as combinações de cada pergunta foram montadas para que cada um apareça exatamente 8 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const FRE = "freddy", BON = "bonnie", CHI = "chica", FOX = "foxy", GOL = "golden", SPR = "springtrap", MAR = "marionete", BAB = "baby";

/** Medalhões em public/images/testes/fnaf/<key>.webp. Ao salvar um novo, acrescente aqui. */
const IMAGENS = new Set<string>(["baby", "bonnie", "chica", "foxy", "freddy", "golden", "marionete", "springtrap"]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/fnaf/${key}.webp` : undefined);
/** Recortes dos personagens (sem fundo) em public/images/testes/fnaf/personagens/<key>.webp. */
const PERSONAGENS = new Set<string>(["baby", "bonnie", "chica", "foxy", "freddy", "golden", "marionete", "springtrap"]);
const personagem = (key: string) => (PERSONAGENS.has(key) ? `/images/testes/fnaf/personagens/${key}.webp` : undefined);

const q = (id: string, text: string, ops: [string, string][]): Pergunta => ({
  id,
  text,
  options: ops.map(([k, label]) => ({ label, pesos: { [k]: 1 } })),
});

export const FNAF_CATEGORIAS: Categoria[] = [
  {
    key: FRE,
    imagem: imagem(FRE),
    personagem: personagem(FRE),
    name: "Freddy",
    sub: "O astro do palco que comanda o show",
    emoji: "",
    color: "#8b5a2b",
    description: "Você é a estrela do show: carismátic{a}, confiante e nascid{a} para liderar a banda. Todo mundo olha para você quando entra, e você sabe usar isso muito bem (de dia e de noite).",
  },
  {
    key: BON,
    imagem: imagem(BON),
    personagem: personagem(BON),
    name: "Bonnie",
    sub: "O guitarrista quieto e imprevisível",
    emoji: "",
    color: "#6a4fc8",
    description: "Você é criativ{a}, musical e meio misterios{a}. Fica na sua, tocando e observando, mas é sempre a primeira pessoa a sair do lugar quando ninguém está olhando.",
  },
  {
    key: CHI,
    imagem: imagem(CHI),
    personagem: personagem(CHI),
    name: "Chica",
    sub: "A anfitriã que só pensa em comer",
    emoji: "",
    color: "#e0b020",
    description: "Você é alegria, apetite e hospitalidade. Adora cozinhar, convidar todo mundo para comer e cuidar da festa, e é impossível ficar de mau humor perto de você (ou da sua pizza).",
  },
  {
    key: FOX,
    imagem: imagem(FOX),
    personagem: personagem(FOX),
    name: "Foxy",
    sub: "O pirata rápido que vive à parte",
    emoji: "",
    color: "#c0392b",
    description: "Você é aventura, velocidade e um pouco de rebeldia. Gosta de fazer as coisas do seu jeito, longe do grupo principal, e quando decide agir, ninguém te alcança.",
  },
  {
    key: GOL,
    imagem: imagem(GOL),
    personagem: personagem(GOL),
    name: "Golden Freddy",
    sub: "O mistério que aparece quando quer",
    emoji: "",
    color: "#c9a227",
    description: "Você é enigma puro: aparece do nada, some do nada e ninguém entende bem como você funciona. Fala pouco, observa muito e deixa uma impressão que ninguém esquece.",
  },
  {
    key: SPR,
    imagem: imagem(SPR),
    personagem: personagem(SPR),
    name: "Springtrap",
    sub: "O sobrevivente que sempre volta",
    emoji: "",
    color: "#7a8a3a",
    description: "Você é persistência: cai, levanta e volta mais forte, sempre. Tem um humor sombrio, gosta de coisas antigas e meio quebradas, e não existe porta trancada que te segure por muito tempo.",
  },
  {
    key: MAR,
    imagem: imagem(MAR),
    personagem: personagem(MAR),
    name: "Marionete",
    sub: "O protetor silencioso de quem precisa",
    emoji: "",
    color: "#3a3a4a",
    description: "Você é proteção silenciosa: cuida de quem precisa, dá presentes do nada e está sempre de olho em tudo. Precisa de um pouco de atenção (e de música) para ficar em paz, mas o seu coração é enorme.",
  },
  {
    key: BAB,
    imagem: imagem(BAB),
    personagem: personagem(BAB),
    name: "Circus Baby",
    sub: "A estrategista que sempre tem um plano",
    emoji: "",
    color: "#e05a7a",
    description: "Você é inteligência, charme e ambição. Sempre tem um plano, sabe convencer qualquer pessoa e quer muito mais do que o lugar onde te colocaram. Doce por fora, estrategista por dentro.",
  },
];

export const FNAF_PERGUNTAS: Pergunta[] = [
  q("festa", "Numa festa, onde você está?", [
    ["freddy", "No centro, puxando o parabéns e cuidando para tudo andar."],
    ["golden", "Ninguém sabe. Apareço na foto e ninguém lembra de ter me visto."],
    ["bonnie", "Perto do som, escolhendo a próxima música."],
    ["foxy", "Num canto isolado, com a turma que não se encaixa."],
  ]),
  q("presente", "Que presente você daria?", [
    ["bonnie", "Uma playlist feita especialmente para a pessoa."],
    ["baby", "Algo chamativo, que todo mundo vai notar."],
    ["foxy", "Uma aventura: um passeio que ela nunca faria por conta própria."],
    ["marionete", "Algo que a pessoa vai guardar para sempre."],
  ]),
  q("noite", "São três da manhã e você está acordad{a}. Por quê?", [
    ["bonnie", "Tocando algo baixinho, sem querer acordar ninguém."],
    ["springtrap", "Porque eu nunca durmo direito."],
    ["chica", "Porque bateu fome e eu fui cozinhar."],
    ["golden", "Ninguém sabe. Nem eu."],
  ]),
  q("plano", "Você precisa resolver um problema difícil. Qual é o seu plano?", [
    ["springtrap", "Paciência. Espero o momento certo, por quanto tempo for."],
    ["foxy", "Vou direto, rápido, antes que alguém me impeça."],
    ["baby", "Convenço alguém a fazer por mim, com muito charme."],
    ["chica", "Resolvo com cuidado e boa vontade."],
  ]),
  q("talento", "Qual é o seu talento?", [
    ["chica", "Cozinhar para muita gente e deixar todo mundo feliz."],
    ["marionete", "Perceber quando alguém está triste, mesmo de longe."],
    ["foxy", "Correr riscos sem pensar duas vezes."],
    ["springtrap", "Resistir. Sobrevivo a qualquer coisa."],
  ]),
  q("escola", "Como você era na escola?", [
    ["foxy", "Quem matava aula e tinha as melhores histórias."],
    ["bonnie", "Quem tocava algum instrumento e falava pouco."],
    ["springtrap", "Quem ninguém queria irritar."],
    ["freddy", "Representante de turma, claro."],
  ]),
  q("grupo", "No seu grupo, você é quem…", [
    ["foxy", "Vive afastad{a}, mas aparece quando precisam."],
    ["baby", "Quer sempre ser o centro das atenções."],
    ["golden", "É meio misterios{a} e ninguém conhece direito."],
    ["marionete", "Cuida dos mais novos sem eles perceberem."],
  ]),
  q("fds", "Como é o seu fim de semana?", [
    ["baby", "Num lugar cheio de luz, de cor e de gente olhando."],
    ["springtrap", "Num lugar abandonado, explorando."],
    ["bonnie", "Ensaiando com a banda."],
    ["golden", "Sumid{a}. Volto na segunda."],
  ]),
  q("medo", "Qual é o seu medo?", [
    ["golden", "Ser esquecid{a} de vez."],
    ["freddy", "Decepcionar quem conta comigo."],
    ["springtrap", "Ficar pres{a} num lugar para sempre."],
    ["baby", "Ser substituíd{a} por algo mais novo."],
  ]),
  q("raiva", "Quando você fica com raiva, você…", [
    ["chica", "Desconto na comida. Cozinho com força."],
    ["freddy", "Mantenho a pose em público, desabafo depois."],
    ["golden", "Desapareço por um tempo."],
    ["baby", "Sorrio e começo a planejar."],
  ]),
  q("defeito", "Qual é o seu defeito?", [
    ["springtrap", "Guardo rancor por décadas."],
    ["bonnie", "Fico de mau humor quando me tiram do meu espaço."],
    ["marionete", "Me preocupo demais com todo mundo."],
    ["freddy", "Quero agradar todo mundo."],
  ]),
  q("casa", "Como é a sua casa?", [
    ["golden", "Antiga, cheia de objetos que ninguém sabe de onde vieram."],
    ["chica", "Com uma cozinha enorme, sempre cheirando a comida."],
    ["marionete", "Cheia de presentes que eu guardo para os outros."],
    ["bonnie", "Com um canto só para os meus instrumentos."],
  ]),
  q("musica", "Qual música te representa?", [
    ["marionete", "Uma caixinha de música, triste e bonita."],
    ["chica", "Algo animado para cantar na cozinha."],
    ["baby", "Um som de circo, alegre e meio assustador."],
    ["bonnie", "Rock com um solo de guitarra bem longo."],
  ]),
  q("elogio", "Qual elogio te toca?", [
    ["marionete", "Você cuida de todo mundo, mesmo sem ninguém ver."],
    ["golden", "Você é um mistério fascinante."],
    ["freddy", "Você é a pessoa que mantém todo mundo unido."],
    ["foxy", "Você tem coragem de verdade."],
  ]),
  q("frase", "Qual destas frases é sua?", [
    ["baby", "Olha para mim."],
    ["foxy", "Ninguém me chama, mas eu vou assim mesmo."],
    ["freddy", "O show tem que continuar."],
    ["chica", "Já comeu?"],
  ]),
  q("trabalho", "Como você é no trabalho?", [
    ["freddy", "Quem coordena tudo e põe ordem."],
    ["marionete", "Quem cuida para ninguém se machucar."],
    ["chica", "Quem cuida da parte que alimenta todo mundo."],
    ["springtrap", "Quem fica até o fim do expediente, e além."],
  ]),
];

export const FNAF: TesteDef = {
  id: "fnaf",
  titulo: "FNAF",
  pergunta: "Qual animatrônico de FNAF você seria?",
  descricao: "Freddy, Bonnie, Chica, Foxy, Golden Freddy, Springtrap, Marionete ou Circus Baby: descubra quem da pizzaria tem o seu jeito.",
  emoji: "🐻",
  cor: "#8b5a2b",
  formato: "categorias",
  grupo: "universo",
  usaGenero: true,
  categorias: FNAF_CATEGORIAS,
  aviso: "Não tem relação com Scott Cawthon nem com a franquia Five Nights at Freddy's. Os personagens pertencem aos seus donos.",
  montar: (rand) => montarCategorias(FNAF_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularCategorias(escolhas, FNAF_CATEGORIAS.map((c) => c.key));
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
