/**
 * Teste "Qual animatrônico de FNAF você seria?" (Five Nights at Freddy's). Formato "categorias".
 * Perguntas originais sobre o jeito de ser (não precisa ter jogado): 16 perguntas × 4 opções, em tom de terror divertido.
 * São 8 personagens, e as combinações de cada pergunta foram montadas para que cada um apareça exatamente 8 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const FRE = "freddy", BON = "bonnie", CHI = "chica", FOX = "foxy", GOL = "golden", SPR = "springtrap", MAR = "marionete", BAB = "baby";

/** Ilustrações já salvas em public/images/testes/fnaf/<key>.png (desenhos próprios, não os oficiais). Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/fnaf/${key}.png` : undefined);

const q = (id: string, text: string, ops: [string, string][]): Pergunta => ({
  id,
  text,
  options: ops.map(([k, label]) => ({ label, pesos: { [k]: 1 } })),
});

export const FNAF_CATEGORIAS: Categoria[] = [
  {
    key: FRE,
    imagem: imagem(FRE),
    name: "Freddy",
    sub: "O astro do palco que comanda o show",
    emoji: "🎤",
    color: "#8b5a2b",
    description: "Você é a estrela do show: carismátic{a}, confiante e nascid{a} para liderar a banda. Todo mundo olha para você quando entra, e você sabe usar isso muito bem (de dia e de noite).",
  },
  {
    key: BON,
    imagem: imagem(BON),
    name: "Bonnie",
    sub: "O guitarrista quieto e imprevisível",
    emoji: "🎸",
    color: "#6a4fc8",
    description: "Você é criativ{a}, musical e meio misterios{a}. Fica na sua, tocando e observando, mas é sempre a primeira pessoa a sair do lugar quando ninguém está olhando.",
  },
  {
    key: CHI,
    imagem: imagem(CHI),
    name: "Chica",
    sub: "A anfitriã que só pensa em comer",
    emoji: "🍕",
    color: "#e0b020",
    description: "Você é alegria, apetite e hospitalidade. Adora cozinhar, convidar todo mundo para comer e cuidar da festa, e é impossível ficar de mau humor perto de você (ou da sua pizza).",
  },
  {
    key: FOX,
    imagem: imagem(FOX),
    name: "Foxy",
    sub: "O pirata rápido que vive à parte",
    emoji: "🏴‍☠️",
    color: "#c0392b",
    description: "Você é aventura, velocidade e um pouco de rebeldia. Gosta de fazer as coisas do seu jeito, longe do grupo principal, e quando decide agir, ninguém te alcança.",
  },
  {
    key: GOL,
    imagem: imagem(GOL),
    name: "Golden Freddy",
    sub: "O mistério que aparece quando quer",
    emoji: "✨",
    color: "#c9a227",
    description: "Você é enigma puro: aparece do nada, some do nada e ninguém entende bem como você funciona. Fala pouco, observa muito e deixa uma impressão que ninguém esquece.",
  },
  {
    key: SPR,
    imagem: imagem(SPR),
    name: "Springtrap",
    sub: "O sobrevivente que sempre volta",
    emoji: "🐰",
    color: "#7a8a3a",
    description: "Você é persistência: cai, levanta e volta mais forte, sempre. Tem um humor sombrio, gosta de coisas antigas e meio quebradas, e não existe porta trancada que te segure por muito tempo.",
  },
  {
    key: MAR,
    imagem: imagem(MAR),
    name: "Marionete",
    sub: "O protetor silencioso de quem precisa",
    emoji: "🎁",
    color: "#3a3a4a",
    description: "Você é proteção silenciosa: cuida de quem precisa, dá presentes do nada e está sempre de olho em tudo. Precisa de um pouco de atenção (e de música) para ficar em paz, mas o seu coração é enorme.",
  },
  {
    key: BAB,
    imagem: imagem(BAB),
    name: "Circus Baby",
    sub: "A estrategista que sempre tem um plano",
    emoji: "🎪",
    color: "#e05a7a",
    description: "Você é inteligência, charme e ambição. Sempre tem um plano, sabe convencer qualquer pessoa e quer muito mais do que o lugar onde te colocaram. Doce por fora, estrategista por dentro.",
  },
];

export const FNAF_PERGUNTAS: Pergunta[] = [
  q("festa", "Numa festa de aniversário, você é quem…", [
    [FRE, "Puxa o parabéns e comanda a festa."],
    [BON, "Cuida da música."],
    [FOX, "Inventa uma brincadeira de pirata."],
    [GOL, "Aparece só na foto e ninguém viu chegar."],
  ]),
  q("noite", "São três da manhã. Você está…", [
    [BON, "Andando pela casa sem fazer barulho."],
    [CHI, "Assaltando a geladeira."],
    [GOL, "Olhando pela janela, sem sono nenhum."],
    [SPR, "Mexendo em alguma coisa velha no porão."],
  ]),
  q("talento", "Seu talento é…", [
    [CHI, "Cozinhar para muita gente."],
    [FOX, "Correr mais rápido do que todo mundo."],
    [SPR, "Consertar (ou desmontar) qualquer coisa."],
    [MAR, "Perceber quem está precisando de ajuda."],
  ]),
  q("grupo", "No grupo de amigos, você…", [
    [FOX, "Vive meio à parte, mas aparece nas melhores horas."],
    [GOL, "É o mistério que ninguém desvenda."],
    [MAR, "Cuida de todo mundo de longe."],
    [BAB, "Tem sempre um plano para o rolê."],
  ]),
  q("medo", "O que te dá medo de verdade?", [
    [GOL, "Ser completamente compreendid{a}."],
    [SPR, "Ficar trancad{a} para sempre."],
    [BAB, "Perder o controle da situação."],
    [FRE, "Um palco vazio."],
  ]),
  q("defeito", "Seu defeito, sendo sincer{a}:", [
    [SPR, "Sou teimos{a} demais para desistir."],
    [MAR, "Fico ansios{a} se ninguém me dá atenção."],
    [FRE, "Gosto demais de ser o centro das atenções."],
    [BON, "Sumo sem avisar ninguém."],
  ]),
  q("musica", "Qual música é a sua cara?", [
    [MAR, "Uma caixinha de música tocando baixinho."],
    [BAB, "Uma música de circo, meio doce e meio estranha."],
    [BON, "Um rock com solo de guitarra."],
    [CHI, "Qualquer música que dê para cantar comendo."],
  ]),
  q("frase", "Qual frase combina com você?", [
    [BAB, "Eu sempre consigo o que quero."],
    [FRE, "O show tem que continuar."],
    [CHI, "Bora comer!"],
    [FOX, "Ninguém me prende nessa enseada."],
  ]),
  q("trabalho", "Seu emprego dos sonhos seria…", [
    [FRE, "[Cantora|Cantor|Cantore] famos{a}."],
    [CHI, "Don{a} de uma pizzaria."],
    [SPR, "[Restauradora|Restaurador|Restauradore] de coisas antigas."],
    [MAR, "[Cuidadora|Cuidador|Cuidadore] de crianças."],
  ]),
  q("presente", "Você daria de presente…", [
    [BON, "Uma playlist feita sob medida."],
    [FOX, "Um mapa do tesouro."],
    [MAR, "Uma caixa misteriosa com algo especial."],
    [BAB, "Um sorvete (e um favor em troca)."],
  ]),
  q("raiva", "Quando fica com raiva, você…", [
    [CHI, "Come para esquecer."],
    [GOL, "Some e reaparece quando quiser."],
    [BAB, "Sorri e planeja o próximo passo."],
    [FRE, "Ri alto e muda de assunto."],
  ]),
  q("escola", "Na escola, você era quem…", [
    [FOX, "Ficava de castigo por correr no corredor."],
    [SPR, "Sempre voltava depois de cada bronca."],
    [FRE, "Era representante da turma."],
    [BON, "Tocava na banda da escola."],
  ]),
  q("casa", "Seu quarto é…", [
    [GOL, "Escuro e cheio de coisas que ninguém entende."],
    [MAR, "Arrumadinho, com presentes guardados para os outros."],
    [BON, "Cheio de instrumentos e cabos."],
    [CHI, "Com uma cozinha particular, se possível."],
  ]),
  q("plano", "Seu jeito de resolver um problema:", [
    [SPR, "Tentar até dar certo, quantas vezes precisar."],
    [BAB, "Montar um plano e convencer todo mundo a seguir."],
    [CHI, "Juntar todo mundo em volta de uma mesa."],
    [FOX, "Ir direto, sem pensar muito."],
  ]),
  q("elogio", "O elogio que você mais ouve:", [
    [MAR, "Você sempre está lá quando eu preciso."],
    [FRE, "Você tem presença de palco."],
    [FOX, "Você é muito corajos{a}."],
    [GOL, "Você é muito misterios{a}."],
  ]),
  q("fds", "Seu fim de semana ideal:", [
    [BAB, "Ir ao circo e ver tudo dos bastidores."],
    [BON, "Ensaiar com a banda."],
    [GOL, "Ninguém sabe, nem eu."],
    [SPR, "Explorar um lugar abandonado."],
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
