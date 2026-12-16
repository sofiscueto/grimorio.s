/**
 * Teste "Qual animatrônico de FNAF você seria?" (Five Nights at Freddy's). Formato "categorias".
 * São 8 personagens. Formato de perfil (ver perfil.ts): 12 perguntas sobre o jeito de quem responde, sem nada da história,
 * e o resultado é o personagem com o perfil mais parecido.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import type { Categoria, Pergunta, TesteDef } from "./comum";
import { calcularPerfil, montarPerfil, pergunta, type Perfil } from "./perfil";

const FRE = "freddy", BON = "bonnie", CHI = "chica", FOX = "foxy", GOL = "golden", SPR = "springtrap", MAR = "marionete", BAB = "baby";

/** Medalhões em public/images/testes/fnaf/<key>.webp. Ao salvar um novo, acrescente aqui. */
const IMAGENS = new Set<string>(["baby", "bonnie", "chica", "foxy", "freddy", "golden", "marionete", "springtrap"]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/fnaf/${key}.webp` : undefined);
/** Recortes dos personagens (sem fundo) em public/images/testes/fnaf/personagens/<key>.webp. */
const PERSONAGENS = new Set<string>(["baby", "bonnie", "chica", "foxy", "freddy", "golden", "marionete", "springtrap"]);
const personagem = (key: string) => (PERSONAGENS.has(key) ? `/images/testes/fnaf/personagens/${key}.webp` : undefined);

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

/** 12 perguntas sobre o jeito de quem responde, 2 por traço, sem nada da história. */
export const FNAF_PERGUNTAS: Pergunta[] = [
  pergunta("o1", "ousadia", "Você fica sozinh{a} num lugar escuro e grande à noite. Você…", [
    [-2, "Procuro a saída mais próxima."],
    [-1, "Fico parad{a} até alguém chegar."],
    [1, "Acendo a lanterna e dou uma volta."],
    [2, "Exploro cada canto."],
  ]),
  pergunta("o2", "ousadia", "Uma porta com uma placa \"proibida a entrada\". Você…", [
    [-2, "Respeito a placa."],
    [-1, "Fico curios{a}, mas não entro."],
    [1, "Espio pela fresta."],
    [2, "Entro."],
  ]),
  pergunta("s1", "social", "Numa festa de aniversário, você…", [
    [-2, "Fico longe da bagunça."],
    [-1, "Fico perto de quem conheço."],
    [1, "Brinco com todo mundo."],
    [2, "Sou quem anima a festa."],
  ]),
  pergunta("s2", "social", "Seu fim de semana ideal é…", [
    [-2, "Sozinh{a}, sem ver ninguém."],
    [-1, "Com uma pessoa só."],
    [1, "Com amigos."],
    [2, "Num lugar lotado."],
  ]),
  pergunta("c1", "coracao", "Alguém está triste perto de você. Você…", [
    [-2, "Não percebo, ou finjo não perceber."],
    [-1, "Pergunto se precisa de algo."],
    [1, "Fico do lado da pessoa."],
    [2, "Sinto junto, como se fosse comigo."],
  ]),
  pergunta("c2", "coracao", "Quando você decide, pesa mais…", [
    [-2, "O que é vantajoso."],
    [-1, "A lógica."],
    [1, "O que eu sinto."],
    [2, "O coração, sempre."],
  ]),
  pergunta("r1", "ordem", "Seu plano para uma noite longa é…", [
    [-2, "Nenhum."],
    [-1, "Ver como fica."],
    [1, "Ter uma ideia do que fazer."],
    [2, "Tudo cronometrado."],
  ]),
  pergunta("r2", "ordem", "Quando alguma coisa dá errado, você…", [
    [-2, "Reajo na hora, do jeito que der."],
    [-1, "Improviso."],
    [1, "Volto ao plano e ajusto."],
    [2, "Já tinha previsto e tenho a saída pronta."],
  ]),
  pergunta("b1", "bondade", "Você e outra pessoa estão presos, e só uma pode sair. Você…", [
    [-2, "Saio."],
    [-1, "Proponho sortear."],
    [1, "Deixo a pessoa decidir."],
    [2, "Deixo a pessoa sair."],
  ]),
  pergunta("b2", "bondade", "Uma criança está perdida. Você…", [
    [-2, "Não é problema meu."],
    [-1, "Aviso um segurança."],
    [1, "Fico com ela até acharem os pais."],
    [2, "Procuro os pais pessoalmente, até achar."],
  ]),
  pergunta("l1", "lideranca", "No grupo, você é quem…", [
    [-2, "Fica no fundo."],
    [-1, "Ajuda sem aparecer."],
    [1, "Dá as ideias."],
    [2, "Comanda o show."],
  ]),
  pergunta("l2", "lideranca", "Para você, estar no controle é…", [
    [-2, "Desconfortável."],
    [-1, "Algo que eu evito."],
    [1, "Bom, de vez em quando."],
    [2, "Essencial."],
  ]),
];

/** Perfil de cada personagem: [ousadia, social, coração, ordem, bondade, liderança], de -2 a 2 (ver perfil.ts). */
const PERFIS: Record<string, Perfil> = {
  freddy: [0, 2, 0, 1, 1, 2],
  bonnie: [1, -2, 1, -2, 0, -1],
  chica: [-1, 1, 1, 0, 2, 0],
  foxy: [2, -1, 0, -2, 0, 0],
  golden: [-1, -2, -1, -1, -1, -1],
  springtrap: [1, -2, -2, 2, -2, 0],
  marionete: [-1, -1, 2, 1, 2, 0],
  baby: [1, 1, -2, 2, -2, 2],
};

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
  montar: (rand) => montarPerfil(FNAF_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularPerfil(escolhas, PERFIS);
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
