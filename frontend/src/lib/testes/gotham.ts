/**
 * Teste "Qual vilão de Gotham você seria?" (universo DC, o lado "do mal"). Formato "categorias".
 * Perguntas originais sobre o jeito de ser (não precisa conhecer os filmes): 16 perguntas × 4 opções.
 * São 8 vilões, e as combinações de cada pergunta foram montadas para que cada um apareça exatamente 8 vezes.
 * O tom é de brincadeira: cada vilão vira um traço de personalidade, nada de violência.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const COR = "coringa", ARL = "arlequina", HER = "hera", GAT = "gata", CHA = "charada", PIN = "pinguim", DUA = "duas-caras", ESP = "espantalho";

/** Ilustrações já salvas em public/images/testes/gotham/<key>.png. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>(["coringa", "arlequina", "hera", "gata", "charada", "pinguim", "duas-caras", "espantalho"]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/gotham/${key}.png` : undefined);
/** Recortes dos personagens em public/images/testes/gotham/personagens/<key>.png. */
const PERSONAGENS = new Set<string>(["coringa", "arlequina", "gata", "charada", "pinguim", "duas-caras", "espantalho"]);
const personagem = (key: string) => (PERSONAGENS.has(key) ? `/images/testes/gotham/personagens/${key}.png` : undefined);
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
  q("grupo", "Num trabalho em grupo, você…", [
    [COR, "Muda tudo na última hora, só para ver o que acontece."],
    [ARL, "Deixa tudo mais divertido e faz a apresentação."],
    [HER, "Faz só com quem você escolheu, o resto que se vire."],
    [GAT, "Some, mas aparece com a parte mais difícil pronta."],
  ]),
  q("problema", "Seu jeito de resolver um problema é…", [
    [CHA, "Transformar em um quebra-cabeça e resolver peça por peça."],
    [PIN, "Negociar até sair no lucro."],
    [DUA, "Pensar nos dois lados até cansar e, se precisar, tirar cara ou coroa."],
    [ESP, "Entender o que as pessoas estão sentindo e usar isso."],
  ]),
  q("sexta", "Numa sexta à noite livre, você…", [
    [COR, "Inventa um plano absurdo e convence todo mundo."],
    [ARL, "Vai para um parque de diversões ou para a pista de dança."],
    [CHA, "Joga um jogo de enigmas ou de investigação."],
    [PIN, "Vai a um jantar chique com gente importante."],
  ]),
  q("defeito", "Qual é o seu defeito, com toda a sinceridade?", [
    [HER, "Tenho pouca paciência com as pessoas."],
    [GAT, "Não gosto de me prender a ninguém."],
    [DUA, "Sou indecis{a} demais."],
    [ESP, "Gosto um pouco demais de assustar os outros."],
  ]),
  q("amigo", "Um amigo está passando por um momento difícil. Você…", [
    [COR, "Faço ele rir, nem que seja do jeito mais estranho."],
    [HER, "Levo uma planta e uma conversa longa."],
    [CHA, "Analiso o problema e entrego a solução."],
    [DUA, "Fico do lado dele, mas falo a verdade dos dois lados."],
  ]),
  q("irrita", "O que mais te irrita?", [
    [ARL, "Gente sem graça."],
    [GAT, "Gente que quer mandar em mim."],
    [PIN, "Ser subestimad{a}."],
    [ESP, "Gente que finge não ter medo de nada."],
  ]),
  q("critica", "Como você reage a uma crítica?", [
    [COR, "Rio na cara da crítica."],
    [ARL, "Fico chatead{a} cinco minutos e depois esqueço."],
    [HER, "Ignoro: quem é você para falar de mim?"],
    [GAT, "Respondo com um sorriso e sigo do meu jeito."],
  ]),
  q("elogio", "O que as pessoas mais elogiam em você?", [
    [CHA, "A inteligência."],
    [PIN, "O jeito de negociar."],
    [DUA, "O senso de justiça."],
    [ESP, "A capacidade de ler as pessoas."],
  ]),
  q("medo", "Qual é o seu maior medo?", [
    [COR, "Uma vida sem graça e previsível."],
    [ARL, "Ficar sozinh{a}."],
    [CHA, "Alguém mais inteligente que eu."],
    [PIN, "Voltar para o lugar de onde eu saí."],
  ]),
  q("dia-livre", "Você ganhou um dia inteiro sem compromissos. O que faz?", [
    [HER, "Cuido das minhas plantas e não falo com ninguém."],
    [GAT, "Passeio pela cidade à noite, olhando vitrines."],
    [DUA, "Não consigo decidir o que fazer, e o dia passa."],
    [ESP, "Maratono filmes de terror."],
  ]),
  q("discussao", "Numa discussão, você…", [
    [COR, "Desvio o assunto até ninguém lembrar do que era."],
    [HER, "Defendo o meu ponto sem ceder nem um milímetro."],
    [CHA, "Provo que tenho razão com lógica."],
    [DUA, "Concordo com os dois lados e não chego a lugar nenhum."],
  ]),
  q("motiva", "O que te motiva a levantar da cama?", [
    [ARL, "A chance de fazer alguma loucura."],
    [GAT, "A liberdade de fazer o que eu quiser."],
    [PIN, "Os meus negócios."],
    [ESP, "A curiosidade sobre o que as pessoas escondem."],
  ]),
  q("regras", "Como você lida com regras?", [
    [COR, "Regras? Que graça teria?"],
    [ARL, "Esqueço que existem."],
    [HER, "Só sigo as da natureza."],
    [GAT, "Sigo as minhas."],
  ]),
  q("frase", "Qual frase combina com você?", [
    [CHA, "Se você é tão esperto, me responda isto."],
    [PIN, "Ninguém me subestima duas vezes."],
    [DUA, "Tudo tem dois lados."],
    [ESP, "Do que você tem medo?"],
  ]),
  q("viagem", "Numa viagem com amigos, você é quem…", [
    [COR, "Muda o roteiro sem avisar ninguém."],
    [ARL, "Tira mil fotos e faz amizade com estranhos."],
    [CHA, "Escolheu um escape room para todo mundo."],
    [PIN, "Conseguiu o melhor hotel pelo menor preço."],
  ]),
  q("sonho", "Qual é o seu maior sonho?", [
    [HER, "Um mundo onde a natureza venceu."],
    [GAT, "Liberdade total, sem dever nada a ninguém."],
    [DUA, "Um mundo justo, de verdade."],
    [ESP, "Entender todos os medos do mundo."],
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
