/**
 * Teste "Qual descendente você seria?" (universo de Descendentes). Formato "categorias".
 * Perguntas originais: 15 perguntas × 4 opções. São 10 personagens, e as combinações de cada pergunta
 * foram montadas para que cada um apareça exatamente 6 vezes.
 * Palavras que mudam com o gênero vêm marcadas como no Meio-Sangue ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const MAL = "mal", EVI = "evie", JAY = "jay", CAR = "carlos", BEN = "ben", UMA = "uma";
const HAR = "harry", AUD = "audrey", RED = "red", CHL = "chloe";

/** Ilustrações já salvas em public/images/testes/descendentes/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>(["mal", "evie", "jay", "carlos", "ben", "uma", "harry", "audrey", "red", "chloe"]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/descendentes/${key}.webp` : undefined);
/** Recortes dos personagens (PNG sem fundo) em public/images/testes/descendentes/personagens/<key>.webp. */
const PERSONAGENS = new Set<string>(["chloe", "uma", "ben", "evie", "mal", "audrey", "harry", "carlos", "jay", "red"]);
const personagem = (key: string) => (PERSONAGENS.has(key) ? `/images/testes/descendentes/personagens/${key}.webp` : undefined);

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
  q("talento", "Do que você mais se orgulha em você?", [
    ["evie", "De ser subestimad{a} e provar todo dia que sou mais do que parece."],
    ["red", "De nunca ter me dobrado para ninguém."],
    ["ben", "De conseguir enxergar o melhor nas pessoas."],
    ["uma", "De ter construído tudo sem ajuda de ninguém."],
  ]),
  q("amigo", "Um amigo novo está com dificuldade de se enturmar. Você…", [
    ["evie", "Dou uma força no visual e na autoestima dele."],
    ["chloe", "Chamo para a próxima aventura do grupo, sem nem perguntar."],
    ["carlos", "Me identifico na hora e fico do lado dele."],
    ["ben", "Apresento para todo mundo e garanto que seja bem recebido."],
  ]),
  q("objeto", "Qual destes objetos você guardaria para sempre?", [
    ["mal", "Um caderno com tudo que eu desenhei quando ninguém me entendia."],
    ["harry", "Algo que uma pessoa muito importante me deu, e que eu exibo para todo mundo."],
    ["jay", "Uma medalha de uma competição que eu ganhei suando."],
    ["carlos", "Uma coisa que eu mesm{a} consertei e que ninguém achava que ia funcionar."],
  ]),
  q("livre", "Uma tarde livre, sem ninguém te cobrando nada. O que faz?", [
    ["jay", "Treino ou jogo alguma coisa até cansar."],
    ["chloe", "Vou para um lugar novo e vejo o que acontece."],
    ["carlos", "Fico mexendo em algum projeto meu, de fone, sem ver a hora."],
    ["harry", "Arrumo uma confusão divertida com os amigos."],
  ]),
  q("sonho", "O que você mais quer da vida?", [
    ["mal", "Ser aceit{a} sem precisar fingir ser outra pessoa."],
    ["chloe", "Viver coisas que ninguém da minha família viveu."],
    ["ben", "Deixar o lugar onde vivo mais justo do que encontrei."],
    ["audrey", "O reconhecimento que eu sempre achei que era meu."],
  ]),
  q("ilha", "Você cresceu num lugar difícil. O que levou de lá?", [
    ["evie", "Aprendi a me virar e a fazer muito com pouco."],
    ["red", "Raiva de quem manda. E vontade de mudar isso."],
    ["ben", "Nada disso. Cresci com tudo, e por isso me sinto em dívida."],
    ["harry", "Um jeito de sobreviver: barulho, pose e lealdade a quem me acolheu."],
  ]),
  q("cor", "Você entra numa festa. Qual é a sua vibe?", [
    ["evie", "Arrumad{a} com capricho, puxando conversa com todo mundo."],
    ["chloe", "Animad{a}, procurando quem topa fazer algo diferente depois."],
    ["jay", "Confiante, já conhecendo meio mundo."],
    ["red", "Desconfiad{a}, perto da saída, mas atent{a} a tudo."],
  ]),
  q("lugar", "Num grupo, qual é a sua posição natural?", [
    ["mal", "Líder relutante. Não pedi, mas assumo."],
    ["harry", "Braço direito fiel, e o mais barulhento."],
    ["jay", "Quem vai na frente quando precisa de força."],
    ["uma", "Quem manda. E todo mundo sabe disso."],
  ]),
  q("defeito", "Qual é o seu maior defeito?", [
    ["carlos", "Fico nervos{a} e travo nas horas erradas."],
    ["audrey", "Sinto inveja de quem recebe o que eu queria."],
    ["uma", "Guardo rancor por anos."],
    ["harry", "Ajo antes de pensar, e exagero."],
  ]),
  q("feitico", "Se pudesse mudar uma coisa em você num estalar de dedos, seria…", [
    ["mal", "Parar de achar que não mereço as coisas boas."],
    ["chloe", "Ter mais paciência para o que é devagar."],
    ["jay", "Parar de querer pegar o que não é meu."],
    ["audrey", "Parar de me comparar com os outros."],
  ]),
  q("festa", "Na organização de uma festa, qual parte você pega?", [
    ["evie", "As roupas e o visual de todo mundo."],
    ["audrey", "Garantir que tudo saia perfeito e na etiqueta."],
    ["carlos", "Som, luz e qualquer coisa que tenha fio."],
    ["ben", "Os convites, para não deixar ninguém de fora."],
  ]),
  q("frase", "Qual destas frases você diria?", [
    ["mal", "Eu não sou o que esperavam de mim, e tudo bem."],
    ["uma", "Quem me subestimou vai se arrepender."],
    ["carlos", "Tenho medo, mas vou assim mesmo."],
    ["ben", "Todo mundo merece uma segunda chance."],
  ]),
  q("briga", "Alguém mexe com um amigo seu. Você…", [
    ["jay", "Me coloco na frente. Quero ver repetir."],
    ["red", "Rebato com uma resposta que deixa a pessoa sem chão."],
    ["uma", "Não faço nada agora. Mas vou me lembrar."],
    ["harry", "Entro na briga rindo, antes de alguém me impedir."],
  ]),
  q("elogio", "Qual elogio te deixa mais feliz?", [
    ["evie", "Você é muito mais inteligente do que as pessoas imaginam."],
    ["red", "Você tem coragem de dizer o que ninguém diz."],
    ["uma", "Você é [uma líder|um líder|ume líder] de verdade."],
    ["audrey", "Você é impecável."],
  ]),
  q("medo", "Qual destes medos é o seu?", [
    ["mal", "Virar justamente quem eu jurei que nunca seria."],
    ["chloe", "Passar a vida inteira sem ter vivido nada marcante."],
    ["audrey", "Perder o meu lugar para alguém."],
    ["red", "Ser controlad{a} por alguém."],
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
