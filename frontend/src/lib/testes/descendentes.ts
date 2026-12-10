/**
 * Teste "Qual descendente você seria?" (universo de Descendentes). Formato "categorias".
 * Perguntas originais: 15 perguntas × 4 opções. São 10 personagens, e as combinações de cada pergunta
 * foram montadas para que cada um apareça exatamente 6 vezes.
 * Palavras que mudam com o gênero vêm marcadas como no Meio-Sangue ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const MAL = "mal", EVI = "evie", JAY = "jay", CAR = "carlos", BEN = "ben", UMA = "uma";
const HAR = "harry", AUD = "audrey", RED = "red", CHL = "chloe";

/** Ilustrações já salvas em public/images/testes/descendentes/<key>.png. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>(["mal", "evie", "jay", "carlos", "ben", "uma", "harry", "audrey", "red", "chloe"]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/descendentes/${key}.png` : undefined);
/** Recortes dos personagens (PNG sem fundo) em public/images/testes/descendentes/personagens/<key>.png. */
const PERSONAGENS = new Set<string>(["chloe", "uma", "ben", "evie"]);
const personagem = (key: string) => (PERSONAGENS.has(key) ? `/images/testes/descendentes/personagens/${key}.png` : undefined);

const q = (id: string, text: string, ops: [string, string][]): Pergunta => ({
  id,
  text,
  options: ops.map(([k, label]) => ({ label, pesos: { [k]: 1 } })),
});

export const DESCENDENTES_CATEGORIAS: Categoria[] = [
  {
    key: MAL,
    imagem: imagem(MAL),
    personagem: personagem(MAL),
    name: "Mal",
    sub: "A filha da Malévola",
    emoji: "",
    color: "#8e3fbf",
    description: "Você tem um lado sombrio e um coração enorme, e vive descobrindo como os dois cabem juntos. Ousad{a}, criativ{a} e [protetora|protetor|protetore] dos seus, prefere escrever o próprio destino a seguir o que esperam de você.",
  },
  {
    key: EVI,
    imagem: imagem(EVI),
    personagem: personagem(EVI),
    name: "Evie",
    sub: "A filha da Rainha Má",
    emoji: "",
    color: "#2f6fd6",
    description: "Você tem estilo, inteligência e um talento enorme para fazer os outros brilharem. Por trás do espelho, aprendeu que vale muito mais do que a aparência, e quer que todo mundo descubra isso também.",
  },
  {
    key: JAY,
    imagem: imagem(JAY),
    personagem: personagem(JAY),
    name: "Jay",
    sub: "O filho de Jafar",
    emoji: "",
    color: "#c9302c",
    description: "Você é rápid{a}, espert{a} e atlétic{a}, com uma lábia que ninguém vence. Já foi de pegar o que não era seu; hoje usa a agilidade para jogar em time e defender a turma.",
  },
  {
    key: CAR,
    imagem: imagem(CAR),
    personagem: personagem(CAR),
    name: "Carlos",
    sub: "O filho da Cruella",
    emoji: "",
    color: "#3d3d3d",
    description: "Você é inteligente, engraçad{a} e um pouco medros{a}, mas sempre aparece quando precisam. Inventa, conserta, entende de tecnologia e tem um coração mole para bichos.",
  },
  {
    key: BEN,
    imagem: imagem(BEN),
    personagem: personagem(BEN),
    name: "Ben",
    sub: "O filho da Bela e da Fera",
    emoji: "",
    color: "#d4a017",
    description: "Você acredita em segundas chances. Gentil, just{a} e otimista, enxerga o melhor nas pessoas e tem coragem de mudar as regras quando elas são injustas.",
  },
  {
    key: UMA,
    imagem: imagem(UMA),
    personagem: personagem(UMA),
    name: "Uma",
    sub: "A filha da Úrsula",
    emoji: "",
    color: "#1fa59a",
    description: "Você é forte, determinad{a} e não aceita ficar em segundo plano. Líder nat{a}, lembra de cada promessa quebrada e luta com tudo pelo que acha justo para os seus.",
  },
  {
    key: HAR,
    imagem: imagem(HAR),
    personagem: personagem(HAR),
    name: "Harry Hook",
    sub: "O filho do Capitão Gancho",
    emoji: "",
    color: "#9b2335",
    description: "Você é intens{a}, teatral e leal até o fim. Adora uma provocação, vive cada momento como se fosse uma batalha no convés e nunca abandona quem escolheu seguir.",
  },
  {
    key: AUD,
    imagem: imagem(AUD),
    personagem: personagem(AUD),
    name: "Audrey",
    sub: "A filha da Bela Adormecida",
    emoji: "",
    color: "#e07aa8",
    description: "Você é elegante, ambicios{a} e sabe o que quer. Cresceu ouvindo que tudo daria certo, e por isso sente demais quando as coisas fogem do plano. No fundo, só quer ser [reconhecida|reconhecido|reconhecide] pelo que é.",
  },
  {
    key: RED,
    imagem: imagem(RED),
    personagem: personagem(RED),
    name: "Red",
    sub: "A filha da Rainha de Copas",
    emoji: "",
    color: "#c8102e",
    description: "Você é rebeldia, coragem e um coração que não aceita injustiça. Desafia quem manda, não tem medo de fazer barulho e quer mudar o mundo, mesmo que precise voltar no tempo para isso.",
  },
  {
    key: CHL,
    imagem: imagem(CHL),
    personagem: personagem(CHL),
    name: "Chloe Charming",
    sub: "A filha da Cinderela",
    emoji: "",
    color: "#5b9bd5",
    description: "Você é otimista, curios{a} e chei{a} de vontade de viver uma grande aventura. Acredita no lado bom das pessoas, gosta de seguir um plano e tem coragem de mudar de ideia quando descobre a verdade.",
  },
];

export const DESCENDENTES_PERGUNTAS: Pergunta[] = [
  q("talento", "Qual é o seu maior talento?", [
    [EVI, "Costurar, maquiar e montar um visual incrível."],
    [BEN, "Conversar e resolver conflitos."],
    [UMA, "Liderar e convencer uma multidão."],
    [RED, "Enfrentar quem acha que manda em tudo."],
  ]),
  q("objeto", "Qual objeto mágico você levaria?", [
    [MAL, "Um livro de feitiços."],
    [JAY, "Uma lâmpada antiga."],
    [CAR, "Um controle remoto que desliga barreiras mágicas."],
    [HAR, "Um gancho de prata e um mapa do tesouro."],
  ]),
  q("sonho", "Qual é o seu maior sonho?", [
    [MAL, "Ser eu mesm{a} sem ter que escolher entre dois mundos."],
    [BEN, "Fazer um reino onde todo mundo tenha uma chance."],
    [AUD, "Ter o lugar que sempre me prometeram."],
    [CHL, "Viver uma grande aventura e salvar o dia."],
  ]),
  q("cor", "Qual cor tem mais a ver com você?", [
    [EVI, "Azul e dourado."],
    [JAY, "Vermelho e amarelo."],
    [RED, "Vermelho e preto, com corações."],
    [CHL, "Azul-claro e cor-de-rosa."],
  ]),
  q("defeito", "Qual é o seu defeito, com toda a sinceridade?", [
    [CAR, "Fico com medo e travo."],
    [UMA, "Guardo rancor por muito tempo."],
    [HAR, "Sou intens{a} e teatral demais."],
    [AUD, "Fico com ciúme quando não sou o centro das atenções."],
  ]),
  q("festa", "Numa festa do colégio, você…", [
    [EVI, "Fez a roupa de metade das pessoas."],
    [CAR, "Montou o som e as luzes."],
    [BEN, "Está cumprimentando todo mundo e garantindo que ninguém fique sozinho."],
    [AUD, "Espera ser [escolhida|escolhido|escolhide] para a realeza do baile."],
  ]),
  q("briga", "Alguém de fora da sua turma te desafia. O que você faz?", [
    [JAY, "Aceito na hora, adoro competir."],
    [UMA, "Aceito, e faço questão de ganhar com plateia."],
    [HAR, "Aceito com um sorriso e uma provocação."],
    [RED, "Já estou de pé antes de terminarem a frase."],
  ]),
  q("medo", "Qual é o seu maior medo?", [
    [MAL, "Virar exatamente o que esperam de mim."],
    [AUD, "Perder o lugar que achei que era meu."],
    [RED, "Ter que obedecer sem poder questionar."],
    [CHL, "Ficar de fora da aventura."],
  ]),
  q("lugar", "Onde você mais gosta de ficar?", [
    [MAL, "Num telhado, olhando a cidade de cima."],
    [JAY, "No campo, treinando."],
    [UMA, "No cais, sentindo o cheiro do mar."],
    [HAR, "No convés de um navio, com o vento no rosto."],
  ]),
  q("amigo", "O que você mais valoriza num amigo?", [
    [EVI, "Que me ache incrível sem eu precisar me arrumar."],
    [CAR, "Que me proteja quando eu tiver medo."],
    [BEN, "Que fale a verdade, mesmo quando dói."],
    [CHL, "Que embarque nos meus planos malucos."],
  ]),
  q("feitico", "Se pudesse fazer um feitiço, seria para…", [
    [MAL, "Mudar a cor do meu cabelo e de tudo em volta."],
    [JAY, "Correr mais rápido no jogo."],
    [AUD, "Fazer todo mundo me ver como eu mereço."],
    [CHL, "Voltar no tempo para consertar um erro."],
  ]),
  q("ilha", "Você acabou de chegar a um lugar novo. O que mais estranha?", [
    [EVI, "Ninguém me julgar só pelo espelho."],
    [BEN, "Nada: quero receber bem quem chega."],
    [HAR, "Ter regra para tudo."],
    [RED, "Todo mundo fingindo que está tudo bem."],
  ]),
  q("frase", "Qual frase combina com você?", [
    [MAL, "Ninguém escolhe o meu destino."],
    [CAR, "Calma, eu tenho um plano. Meio medroso, mas tenho."],
    [BEN, "Todo mundo merece uma segunda chance."],
    [UMA, "Quem manda aqui sou eu."],
  ]),
  q("livre", "Num dia livre, você…", [
    [JAY, "Treina na quadra até cansar."],
    [CAR, "Desmonta um aparelho para ver como funciona."],
    [HAR, "Procura encrenca no porto."],
    [CHL, "Lê sobre histórias e lendas do reino."],
  ]),
  q("elogio", "Que elogio você mais gosta de ouvir?", [
    [EVI, "\"Que estilo!\""],
    [UMA, "\"Ninguém tem a sua força.\""],
    [AUD, "\"Você é pura elegância.\""],
    [RED, "\"Você tem coragem de enfrentar quem manda.\""],
  ]),
];

export const DESCENDENTES: TesteDef = {
  id: "descendentes",
  titulo: "Descendentes",
  pergunta: "Qual descendente você seria?",
  descricao: "Mal, Evie, Jay, Carlos, Ben, Uma, Harry Hook, Audrey, Red ou Chloe Charming: descubra com quem você mais se parece entre os filhos dos heróis e dos vilões.",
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
