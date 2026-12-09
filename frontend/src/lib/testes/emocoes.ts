/**
 * Teste "Qual emoção comanda a sua cabeça?" (universo de Divertidamente). Formato "categorias".
 * Perguntas originais: 12 perguntas × 4 opções. São 8 emoções, e as combinações de cada pergunta foram montadas
 * para que cada emoção apareça exatamente 6 vezes. Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const ALE = "alegria", TRI = "tristeza", RAI = "raiva", MED = "medo", NOJ = "nojinho", ANS = "ansiedade", INV = "inveja", TED = "tedio";

/** Ilustrações já salvas em public/images/testes/emocoes/<key>.png. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/emocoes/${key}.png` : undefined);

const q = (id: string, text: string, ops: [string, string][]): Pergunta => ({
  id,
  text,
  options: ops.map(([k, label]) => ({ label, pesos: { [k]: 1 } })),
});

export const EMOCOES_CATEGORIAS: Categoria[] = [
  {
    key: ALE,
    imagem: imagem(ALE),
    name: "Alegria",
    sub: "A luz que puxa todo mundo para cima",
    emoji: "",
    color: "#f5c518",
    description: "Você vê o lado bom de tudo e faz de tudo para que as pessoas sorriam. Otimista e chei{a} de energia, aprendeu que nem todo dia é feliz, e que tudo bem.",
  },
  {
    key: TRI,
    imagem: imagem(TRI),
    name: "Tristeza",
    sub: "A empatia que acolhe",
    emoji: "",
    color: "#4a7fd6",
    description: "Você sente fundo e entende a dor dos outros como ninguém. Sensível e [acolhedora|acolhedor|acolhedore], sabe ficar junto em silêncio, e é muitas vezes quem faz o grupo se sentir compreendido.",
  },
  {
    key: RAI,
    imagem: imagem(RAI),
    name: "Raiva",
    sub: "O senso de justiça em chamas",
    emoji: "",
    color: "#d63a2f",
    description: "Você não aguenta injustiça e fala o que pensa na hora. Intens{a} e diret{a}, defende quem ama e o que é certo, mas precisa contar até dez de vez em quando.",
  },
  {
    key: MED,
    imagem: imagem(MED),
    name: "Medo",
    sub: "O cuidado que protege",
    emoji: "",
    color: "#8e5bd6",
    description: "Você pensa no que pode dar errado para que nada dê. Cautelos{a} e prevenid{a}, lê os termos de uso, confere a porta duas vezes e mantém todo mundo em segurança.",
  },
  {
    key: NOJ,
    imagem: imagem(NOJ),
    name: "Nojinho",
    sub: "O bom gosto que filtra o mundo",
    emoji: "",
    color: "#4fbf6a",
    description: "Você tem padrões, e não tem vergonha deles. Sincer{a}, estilos{a} e de opinião forte, sabe o que presta e o que não presta, e protege você de micos, comidas estranhas e gente tóxica.",
  },
  {
    key: ANS,
    imagem: imagem(ANS),
    name: "Ansiedade",
    sub: "O plano para todos os futuros",
    emoji: "",
    color: "#f08a30",
    description: "Você está sempre um passo à frente, pensando em tudo que pode acontecer. Dedicad{a} e [trabalhadora|trabalhador|trabalhadore], quer dar o melhor de si, mas precisa lembrar de respirar e viver o agora.",
  },
  {
    key: INV,
    imagem: imagem(INV),
    name: "Inveja",
    sub: "A admiração que quer crescer",
    emoji: "",
    color: "#2fb5a8",
    description: "Você repara no que os outros têm de incrível e sonha alto. [Admiradora|Admirador|Admiradore] e ambicios{a}, transforma o \"queria ser assim\" em motivação, desde que não esqueça de admirar a si mesm{a}.",
  },
  {
    key: TED,
    imagem: imagem(TED),
    name: "Tédio",
    sub: "A calma que não se impressiona",
    emoji: "",
    color: "#5a4a8a",
    description: "Você é tranquil{a}, irônic{a} e difícil de impressionar. Economiza energia para o que vale a pena e, por trás do \"tanto faz\", guarda opiniões bem certeiras.",
  },
];

export const EMOCOES_PERGUNTAS: Pergunta[] = [
  q("acordar", "Qual é o primeiro pensamento quando você acorda?", [
    [ALE, "Que dia lindo, o que vamos fazer hoje?"],
    [TRI, "Queria ficar mais um pouco debaixo das cobertas."],
    [RAI, "Quem colocou o despertador tão cedo?"],
    [MED, "Será que esqueci alguma coisa importante?"],
  ]),
  q("festa", "Você chegou numa festa onde não conhece ninguém. Você…", [
    [NOJ, "Avalio a música, a comida e a roupa de todo mundo."],
    [ANS, "Penso em cinco jeitos de puxar conversa e não uso nenhum."],
    [INV, "Reparo em quem está fazendo mais sucesso e queria ser assim."],
    [TED, "Fico no celular até alguém interessante aparecer."],
  ]),
  q("prova", "Amanhã tem prova. Hoje à noite você…", [
    [ALE, "Estudo com música e muito lanche, vai dar tudo certo."],
    [TRI, "Fico desanimad{a} achando que não vou conseguir."],
    [NOJ, "Me recuso a estudar por aquele resumo malfeito."],
    [ANS, "Faço um cronograma, revejo tudo três vezes e não durmo."],
  ]),
  q("injustica", "Alguém leva o crédito pelo seu trabalho. Você…", [
    [RAI, "Falo na frente de todo mundo, na hora."],
    [MED, "Fico quiet{a} com medo de piorar as coisas."],
    [INV, "Fico remoendo por que as coisas sempre dão certo para os outros."],
    [TED, "Suspiro e penso: típico."],
  ]),
  q("comida", "Te oferecem uma comida que você nunca viu. Você…", [
    [ALE, "Provo na hora, adoro novidade."],
    [RAI, "Fico irritad{a} por não terem perguntado antes."],
    [NOJ, "Brócolis? Na pizza? Não, obrigad{a}."],
    [INV, "Experimento porque todo mundo está dizendo que é incrível."],
  ]),
  q("chuva", "Começou a chover no meio do passeio. Você…", [
    [TRI, "Fico olhando a chuva e pensando na vida."],
    [MED, "Corro antes que caia um raio."],
    [ANS, "Já tinha trazido guarda-chuva, capa e plano B."],
    [TED, "Tanto faz, eu nem queria tanto sair."],
  ]),
  q("filme", "Qual filme você escolhe numa sexta à noite?", [
    [ALE, "Uma comédia bem boba."],
    [TRI, "Um drama para chorar abraçad{a} na almofada."],
    [RAI, "Ação, com muita explosão."],
    [MED, "Nada de terror, por favor."],
  ]),
  q("mensagem", "Seu amigo visualizou e não respondeu. Você…", [
    [NOJ, "Visualizo as mensagens dele também. Simples."],
    [ANS, "Releio tudo o que mandei procurando onde errei."],
    [INV, "Vejo que ele está online respondendo outra pessoa."],
    [TED, "Nem percebi, na verdade."],
  ]),
  q("frase", "Qual frase você mais fala?", [
    [ALE, "Vai dar tudo certo!"],
    [TRI, "Tô meio pra baixo hoje."],
    [NOJ, "Credo."],
    [ANS, "E se…?"],
  ]),
  q("transito", "Você está [presa|preso|prese] num trânsito enorme. Você…", [
    [RAI, "Buzino e reclamo de cada motorista."],
    [MED, "Fico com medo de alguém bater no carro."],
    [INV, "Olho para a moto passando e queria estar nela."],
    [TED, "Encosto a cabeça na janela e espero."],
  ]),
  q("presente", "Você ganhou um presente que não gostou. Você…", [
    [ALE, "Agradeço com um abraço, o carinho é o que importa."],
    [RAI, "Fico chatead{a}, achei que me conheciam melhor."],
    [NOJ, "Minha cara entrega na hora."],
    [INV, "Fico pensando no presente melhor que a outra pessoa ganhou."],
  ]),
  q("futuro", "Quando pensa no futuro, você sente…", [
    [TRI, "Uma saudade antecipada do que vai passar."],
    [MED, "Um frio na barriga com tudo que pode dar errado."],
    [ANS, "Que preciso planejar cada passo desde já."],
    [TED, "Que o futuro pode esperar, eu tô de boa."],
  ]),
];

export const EMOCOES: TesteDef = {
  id: "emocoes",
  titulo: "Emoções",
  pergunta: "Qual emoção comanda a sua cabeça?",
  descricao: "Alegria, Tristeza, Raiva, Medo, Nojinho, Ansiedade, Inveja ou Tédio: descubra quem fica no painel de controle da sua mente.",
  emoji: "",
  cor: "#f5c518",
  formato: "categorias",
  grupo: "personalidade",
  usaGenero: true,
  categorias: EMOCOES_CATEGORIAS,
  aviso: "Não tem relação com a Disney nem com a Pixar. Divertidamente pertence aos seus donos.",
  montar: (rand) => montarCategorias(EMOCOES_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularCategorias(escolhas, EMOCOES_CATEGORIAS.map((c) => c.key));
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
