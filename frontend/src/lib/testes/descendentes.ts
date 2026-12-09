/**
 * Teste "Qual descendente você seria?" (universo de Descendentes). Formato "categorias".
 * Perguntas originais: 12 perguntas × 6 opções, uma de cada personagem (cada um aparece 12 vezes).
 * Palavras que mudam com o gênero vêm marcadas como no Meio-Sangue ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const MAL = "mal", EVI = "evie", JAY = "jay", CAR = "carlos", BEN = "ben", UMA = "uma";

/** Ilustrações já salvas em public/images/testes/descendentes/<key>.png. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/descendentes/${key}.png` : undefined);

/** Uma opção para cada personagem, na ordem: Mal, Evie, Jay, Carlos, Ben, Uma. */
const seis = (id: string, text: string, ops: [string, string, string, string, string, string]): Pergunta => ({
  id,
  text,
  options: [MAL, EVI, JAY, CAR, BEN, UMA].map((k, i) => ({ label: ops[i], pesos: { [k]: 1 } })),
});

export const DESCENDENTES_CATEGORIAS: Categoria[] = [
  {
    key: MAL,
    imagem: imagem(MAL),
    name: "Mal",
    sub: "A filha da Malévola",
    emoji: "",
    color: "#8e3fbf",
    description: "Você tem um lado sombrio e um coração enorme, e vive descobrindo como os dois cabem juntos. Ousad{a}, criativ{a} e [protetora|protetor|protetore] dos seus, prefere escrever o próprio destino a seguir o que esperam de você.",
  },
  {
    key: EVI,
    imagem: imagem(EVI),
    name: "Evie",
    sub: "A filha da Rainha Má",
    emoji: "",
    color: "#2f6fd6",
    description: "Você tem estilo, inteligência e um talento enorme para fazer os outros brilharem. Por trás do espelho, aprendeu que vale muito mais do que a aparência, e quer que todo mundo descubra isso também.",
  },
  {
    key: JAY,
    imagem: imagem(JAY),
    name: "Jay",
    sub: "O filho de Jafar",
    emoji: "",
    color: "#c9302c",
    description: "Você é rápid{a}, espert{a} e atlétic{a}, com uma lábia que ninguém vence. Já foi de pegar o que não era seu; hoje usa a agilidade para jogar em time e defender a turma.",
  },
  {
    key: CAR,
    imagem: imagem(CAR),
    name: "Carlos",
    sub: "O filho da Cruella",
    emoji: "",
    color: "#3d3d3d",
    description: "Você é inteligente, engraçad{a} e um pouco medros{a}, mas sempre aparece quando precisam. Inventa, conserta, entende de tecnologia e tem um coração mole para bichos.",
  },
  {
    key: BEN,
    imagem: imagem(BEN),
    name: "Ben",
    sub: "O filho da Bela e da Fera",
    emoji: "",
    color: "#d4a017",
    description: "Você acredita em segundas chances. Gentil, just{a} e otimista, enxerga o melhor nas pessoas e tem coragem de mudar as regras quando elas são injustas.",
  },
  {
    key: UMA,
    imagem: imagem(UMA),
    name: "Uma",
    sub: "A filha da Úrsula",
    emoji: "",
    color: "#1fa59a",
    description: "Você é forte, determinad{a} e não aceita ficar em segundo plano. Líder nat{a}, lembra de cada promessa quebrada e luta com tudo pelo que acha justo para os seus.",
  },
];

export const DESCENDENTES_PERGUNTAS: Pergunta[] = [
  seis("talento", "Qual é o seu maior talento?", [
    "Desenhar e criar coisas do nada.",
    "Costurar, maquiar e montar um visual incrível.",
    "Esportes e reflexo rápido.",
    "Computadores e invenções.",
    "Conversar e resolver conflitos.",
    "Liderar e convencer uma multidão.",
  ]),
  seis("ilha", "Você acabou de chegar de um lugar difícil. O que mais estranha no mundo novo?", [
    "Ter que ser legal o tempo todo.",
    "Ninguém me julgar só pelo espelho.",
    "As coisas não precisarem ser roubadas.",
    "Os cachorros. Eu tinha medo deles, agora amo.",
    "Nada, eu sempre vivi aqui e quero receber bem quem chega.",
    "Ver gente que me esqueceu vivendo melhor que eu.",
  ]),
  seis("defeito", "Qual é o seu defeito, com toda a sinceridade?", [
    "Guardo tudo para mim até explodir.",
    "Me preocupo demais com o que vão achar.",
    "Às vezes ajo antes de pensar.",
    "Fico com medo e travo.",
    "Confio demais nas pessoas.",
    "Guardo rancor por muito tempo.",
  ]),
  seis("cor", "Qual cor tem mais a ver com você?", [
    "Roxo e verde.",
    "Azul e dourado.",
    "Vermelho e amarelo.",
    "Preto, branco e um toque de vermelho.",
    "Azul real e dourado.",
    "Verde-água e turquesa.",
  ]),
  seis("objeto", "Qual objeto mágico você levaria?", [
    "Um livro de feitiços.",
    "Um espelho mágico.",
    "Uma lâmpada antiga.",
    "Um controle remoto que desliga barreiras mágicas.",
    "Um anel de família.",
    "Uma concha que guarda a minha voz.",
  ]),
  seis("festa", "Numa festa do colégio, você…", [
    "Está no canto, pensando se deveria ter vindo.",
    "Fez a roupa de metade das pessoas.",
    "Está na quadra desafiando todo mundo.",
    "Montou o som e as luzes.",
    "Está cumprimentando todo mundo e garantindo que ninguém fique sozinho.",
    "Chegou com a sua turma e roubou a cena.",
  ]),
  seis("briga", "Alguém de fora da sua turma te desafia. O que você faz?", [
    "Aceito, e mostro do que sou capaz.",
    "Respondo com elegância e um sorriso.",
    "Aceito na hora, adoro competir.",
    "Tento resolver de um jeito esperto, sem briga.",
    "Proponho uma conversa antes de qualquer coisa.",
    "Aceito, e faço questão de ganhar com plateia.",
  ]),
  seis("sonho", "Qual é o seu maior sonho?", [
    "Ser eu mesm{a} sem ter que escolher entre dois mundos.",
    "Ter a minha própria marca de roupas.",
    "Ser a estrela do time e ganhar o campeonato.",
    "Ter uma casa tranquila com um cachorro.",
    "Fazer um reino onde todo mundo tenha uma chance.",
    "Que a minha gente seja finalmente ouvida.",
  ]),
  seis("amigo", "O que você mais valoriza num amigo?", [
    "Que me aceite com o lado claro e o escuro.",
    "Que me ache incrível sem eu precisar me arrumar.",
    "Que esteja comigo no jogo e fora dele.",
    "Que me proteja quando eu tiver medo.",
    "Que fale a verdade, mesmo quando dói.",
    "Que seja leal à turma acima de tudo.",
  ]),
  seis("medo", "Qual é o seu maior medo?", [
    "Virar exatamente o que esperam de mim.",
    "Não ser suficiente.",
    "Ser [pega|pego|pegue] no flagra.",
    "Cachorros. Ou melhor, ficar sozinh{a}.",
    "Decepcionar quem acredita em mim.",
    "Ser esquecid{a}.",
  ]),
  seis("feitico", "Se pudesse fazer um feitiço, seria para…", [
    "Mudar a cor do meu cabelo e de tudo em volta.",
    "Deixar todo mundo pronto para o baile.",
    "Correr mais rápido no jogo.",
    "Fazer um aparelho funcionar sozinho.",
    "Unir dois lados que vivem em guerra.",
    "Controlar as ondas do mar.",
  ]),
  seis("lugar", "Onde você mais gosta de ficar?", [
    "Num telhado, olhando a cidade de cima.",
    "No meu ateliê, cercad{a} de tecidos.",
    "No campo, treinando.",
    "No laboratório, mexendo em fios.",
    "No jardim do castelo, conversando.",
    "No cais, sentindo o cheiro do mar.",
  ]),
];

export const DESCENDENTES: TesteDef = {
  id: "descendentes",
  titulo: "Descendentes",
  pergunta: "Qual descendente você seria?",
  descricao: "Mal, Evie, Jay, Carlos, Ben ou Uma: descubra com quem você mais se parece entre os filhos dos heróis e dos vilões.",
  emoji: "",
  cor: "#8e3fbf",
  formato: "categorias",
  grupo: "universo",
  usaGenero: true,
  categorias: DESCENDENTES_CATEGORIAS,
  aviso: "Não tem relação com a Disney. Descendentes pertence aos seus donos.",
  montar: (rand) => montarCategorias(DESCENDENTES_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularCategorias(escolhas, DESCENDENTES_CATEGORIAS.map((c) => c.key));
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
