/**
 * Teste "Qual vilão de Gotham você seria?" (universo DC, o lado "do mal"). Formato "categorias".
 * Perguntas originais sobre o jeito de ser (não precisa conhecer os filmes): 16 perguntas × 4 opções.
 * São 8 vilões, e as combinações de cada pergunta foram montadas para que cada um apareça exatamente 8 vezes.
 * O tom é de brincadeira: cada vilão vira um traço de personalidade, nada de violência.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const COR = "coringa", ARL = "arlequina", HER = "hera", GAT = "gata", CHA = "charada", PIN = "pinguim", DUA = "duas-caras", ESP = "espantalho";

/** Ilustrações já salvas em public/images/testes/gotham/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>(["coringa", "arlequina", "hera", "gata", "charada", "pinguim", "duas-caras", "espantalho"]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/gotham/${key}.webp` : undefined);
/** Recortes dos personagens em public/images/testes/gotham/personagens/<key>.webp. */
const PERSONAGENS = new Set<string>(["coringa", "arlequina", "hera", "gata", "charada", "pinguim", "duas-caras", "espantalho"]);
const personagem = (key: string) => (PERSONAGENS.has(key) ? `/images/testes/gotham/personagens/${key}.webp` : undefined);
/** Agachados ficam pequenos no mesmo espaço: aumentam. */
const ESCALA: Record<string, number> = { gata: 1.35 };

const q = (id: string, text: string, ops: [string, string][]): Pergunta => ({
  id,
  text,
  options: ops.map(([k, label]) => ({ label, pesos: { [k]: 1 } })),
});

export const GOTHAM_CATEGORIAS: Categoria[] = [
  {
    key: COR,
    imagem: imagem(COR),
    personagem: personagem(COR),
    personagemEscala: ESCALA[COR],
    name: "Coringa",
    sub: "O caos que dá risada",
    emoji: "",
    color: "#7a3fbf",
    description: "Você é imprevisível, teatral e tem um humor que ninguém acompanha. Odeia rotina, ama uma plateia e transforma qualquer situação séria numa piada. Ninguém nunca sabe o que você vai fazer, nem você.",
  },
  {
    key: ARL,
    imagem: imagem(ARL),
    personagem: personagem(ARL),
    personagemEscala: ESCALA[ARL],
    name: "Arlequina",
    sub: "O caos com coração",
    emoji: "",
    color: "#d64585",
    description: "Você é colorid{a}, engraçad{a} e muito mais inteligente do que parece. Intens{a} em tudo, ama sem freio, ri de si mesm{a} e aprendeu que se libertar de quem te faz mal é o maior dos poderes.",
  },
  {
    key: HER,
    imagem: imagem(HER),
    personagem: personagem(HER),
    personagemEscala: ESCALA[HER],
    name: "Hera Venenosa",
    sub: "A natureza que se defende",
    emoji: "",
    color: "#2f9a4a",
    description: "Você é magnétic{a}, independente e [defensora|defensor|defensore] da natureza. Prefere plantas a muita gente, tem um charme que ninguém resiste e protege o que ama com unhas, dentes e espinhos.",
  },
  {
    key: GAT,
    imagem: imagem(GAT),
    personagem: personagem(GAT),
    personagemEscala: ESCALA[GAT],
    name: "Mulher-Gato",
    sub: "A ladra elegante de coração dividido",
    emoji: "",
    color: "#5a4a8a",
    description: "Você é elegância, independência e mistério. Ágil e espert{a}, segue as próprias regras, não gosta de dever nada a ninguém e, quando decide ajudar, ninguém faz melhor.",
  },
  {
    key: CHA,
    imagem: imagem(CHA),
    personagem: personagem(CHA),
    personagemEscala: ESCALA[CHA],
    name: "Charada",
    sub: "A mente que adora um enigma",
    emoji: "",
    color: "#3fa83a",
    description: "Você é a pessoa mais inteligente da sala, e gosta que saibam disso. Ama enigmas, quebra-cabeças e jogos de lógica, deixa pistas em tudo e se sente ótim{a} quando alguém finalmente entende o seu raciocínio.",
  },
  {
    key: PIN,
    imagem: imagem(PIN),
    personagem: personagem(PIN),
    personagemEscala: ESCALA[PIN],
    name: "Pinguim",
    sub: "O negociante que sempre sai ganhando",
    emoji: "",
    color: "#3d3d4a",
    description: "Você é ambição, estratégia e elegância à moda antiga. Sabe negociar como ninguém, conhece todo mundo que importa e nunca esquece quem duvidou de você. Começou por baixo e faz questão de chegar ao topo.",
  },
  {
    key: DUA,
    imagem: imagem(DUA),
    personagem: personagem(DUA),
    personagemEscala: ESCALA[DUA],
    name: "Duas-Caras",
    sub: "Dois lados de uma mesma moeda",
    emoji: "",
    color: "#8a6a3a",
    description: "Você tem dois lados bem fortes: um muito justo e outro muito intenso. Leva a justiça a sério, sofre para decidir e às vezes deixa a sorte escolher por você. Quem te conhece sabe que os dois lados são verdadeiros.",
  },
  {
    key: ESP,
    imagem: imagem(ESP),
    personagem: personagem(ESP),
    personagemEscala: ESCALA[ESP],
    name: "Espantalho",
    sub: "O estudioso dos medos",
    emoji: "",
    color: "#a0632b",
    description: "Você é calm{a}, [observadora|observador|observadore] e um pouco [assustadora|assustador|assustadore] sem querer. Entende o que as pessoas sentem antes delas, ama psicologia e histórias de terror e sabe exatamente o que tira cada um do sério.",
  },
];

export const GOTHAM_PERGUNTAS: Pergunta[] = [
  q("grupo", "Num trabalho em grupo, você é quem…", [
    ["coringa", "Muda o tema do trabalho na véspera só para ver a reação."],
    ["gata", "Faz a sua parte, pega o crédito e some."],
    ["arlequina", "Anima todo mundo e segue o líder até o fim."],
    ["hera", "Prefere fazer sozinh{a}. Gente atrapalha."],
  ]),
  q("dia-livre", "Um dia livre. O que você faz?", [
    ["hera", "Fico em casa cuidando das minhas coisas, longe de gente."],
    ["espantalho", "Leio sobre psicologia e o comportamento das pessoas."],
    ["gata", "Ando pela cidade e entro onde não deveria, só para ver."],
    ["duas-caras", "Não consigo decidir. Jogo uma moeda."],
  ]),
  q("problema", "Um problema aparece. Como você resolve?", [
    ["charada", "De um jeito tão engenhoso que todo mundo precisa saber que fui eu."],
    ["espantalho", "Descubro do que as pessoas envolvidas têm medo."],
    ["pinguim", "Faço um acordo com quem pode me ajudar, por um preço."],
    ["duas-caras", "Penso nos dois lados por tanto tempo que o problema muda."],
  ]),
  q("frase", "Qual destas frases é a sua cara?", [
    ["charada", "Se eu sou tão inteligente, por que ninguém percebe?"],
    ["espantalho", "Todo mundo tem um ponto fraco. É só procurar."],
    ["pinguim", "Me subestimaram a vida inteira. Erro deles."],
    ["duas-caras", "Tem dias em que eu mesm{a} não sei quem sou."],
  ]),
  q("sexta", "Sexta à noite. Onde você está?", [
    ["coringa", "Onde tem caos. Se não tem, eu levo."],
    ["pinguim", "Num restaurante elegante, fechando negócio."],
    ["arlequina", "Dançando em cima da mesa."],
    ["charada", "Num jogo de perguntas, ganhando de todo mundo."],
  ]),
  q("motiva", "O que te motiva?", [
    ["arlequina", "Ser amad{a} e me divertir no caminho."],
    ["espantalho", "Entender como a mente funciona."],
    ["gata", "Liberdade. Ninguém manda em mim."],
    ["pinguim", "Respeito, status, e um lugar à mesa."],
  ]),
  q("defeito", "Qual é o seu defeito?", [
    ["hera", "Gosto mais de plantas e bichos do que de gente."],
    ["espantalho", "Uso o que sei sobre as pessoas contra elas."],
    ["gata", "Não consigo resistir a algo que não é meu."],
    ["duas-caras", "Mudo de ideia de um minuto para o outro."],
  ]),
  q("sonho", "Qual seria a sua vida ideal?", [
    ["hera", "Um lugar isolado e cheio de verde, sem ninguém para me incomodar."],
    ["espantalho", "Ser reconhecid{a} como a maior autoridade no meu assunto."],
    ["gata", "Viajar o mundo sem dever nada a ninguém."],
    ["duas-caras", "Uma vida sem dilemas, finalmente em paz comigo."],
  ]),
  q("amigo", "Que tipo de amig{a} você é?", [
    ["coringa", "Imprevisível. Ninguém sabe o que esperar."],
    ["duas-caras", "Leal num dia, distante no outro."],
    ["hera", "Poucas amizades, mas defendo cada uma com unhas e dentes."],
    ["charada", "Quem sempre tem uma resposta, mesmo sem pergunta."],
  ]),
  q("discussao", "Numa discussão, você…", [
    ["coringa", "Rio na cara da pessoa, e isso a irrita mais ainda."],
    ["duas-caras", "Concordo, discordo, e concordo de novo."],
    ["hera", "Fico fri{a} e ataco com uma frase só."],
    ["charada", "Provo que tenho razão com três argumentos e uma pegadinha."],
  ]),
  q("irrita", "O que mais te irrita?", [
    ["arlequina", "Gente séria demais."],
    ["espantalho", "Gente que acha que não tem medo de nada."],
    ["gata", "Gente que tenta me prender."],
    ["pinguim", "Gente que ri de mim."],
  ]),
  q("regras", "O que você pensa das regras?", [
    ["coringa", "Regras? Que graça teria?"],
    ["gata", "Existem para serem contornadas com estilo."],
    ["arlequina", "Sigo as do meu grupo. As outras, não."],
    ["hera", "A natureza não segue as regras de ninguém."],
  ]),
  q("critica", "Alguém te critica. Você…", [
    ["coringa", "Acho hilário."],
    ["gata", "Dou um sorriso e esqueço em dois segundos."],
    ["arlequina", "Fico triste, depois faço algo bem exagerado."],
    ["hera", "Corto a pessoa da minha vida."],
  ]),
  q("viagem", "Numa viagem, você…", [
    ["coringa", "Não tem roteiro. A graça é o improviso."],
    ["pinguim", "Fica no hotel mais caro, com serviço de quarto."],
    ["arlequina", "Vai a todos os parques de diversão."],
    ["charada", "Faz todos os jogos de escape da cidade."],
  ]),
  q("elogio", "Qual elogio você mais gostaria de ouvir?", [
    ["charada", "Você é a pessoa mais inteligente que eu conheço."],
    ["espantalho", "Você entende as pessoas como ninguém."],
    ["pinguim", "Você chegou longe, contra todas as expectativas."],
    ["duas-caras", "Você é just{a}, mesmo nos dias difíceis."],
  ]),
  q("medo", "Qual é o seu maior medo?", [
    ["coringa", "Ficar entediad{a}."],
    ["pinguim", "Voltar a não ser ninguém."],
    ["arlequina", "Ser abandonad{a} por quem eu amo."],
    ["charada", "Que alguém seja mais esperto que eu."],
  ]),
];

export const GOTHAM: TesteDef = {
  id: "gotham",
  titulo: "DC: Vilões de Gotham",
  pergunta: "Qual vilão de Gotham você seria?",
  descricao: "Coringa, Arlequina, Hera Venenosa, Mulher-Gato, Charada, Pinguim, Duas-Caras ou Espantalho: descubra o seu lado \"do mal\" e compare com a turma.",
  emoji: "",
  cor: "#6a3fa0",
  formato: "categorias",
  grupo: "universo",
  usaGenero: true,
  categorias: GOTHAM_CATEGORIAS,
  aviso: "Não tem relação com a DC Comics nem com a Warner Bros. Os personagens pertencem aos seus donos.",
  montar: (rand) => montarCategorias(GOTHAM_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularCategorias(escolhas, GOTHAM_CATEGORIAS.map((c) => c.key));
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
