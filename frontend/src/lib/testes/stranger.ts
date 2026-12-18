/**
 * Teste "Quem você seria em Stranger Things?". Formato "categorias".
 * São 25 personagens (os amigos, os mais velhos, as famílias e o laboratório).
 * Formato de perfil (ver perfil.ts): 18 perguntas sobre o jeito de quem responde, sem nada da história, e o resultado é o personagem
 * com o perfil mais parecido.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import type { Categoria, Pergunta, TesteDef } from "./comum";
import { calcularPerfil, montarPerfil, pergunta, type Perfil } from "./perfil";

const ONZ = "onze", MIK = "mike", DUS = "dustin", LUC = "lucas", WIL = "will", MAX = "max", STE = "steve", NAN = "nancy", ROB = "robin", EDD = "eddie";
const JON = "jonathan", JOY = "joyce", HOP = "hopper", MUR = "murray", ERI = "erica", BIL = "billy", KAR = "karen", BOB = "bob";
const ALE = "alexei", CHR = "chrissy", HOL = "holly", DER = "derek", BRE = "brenner", OWE = "owens", VEC = "vecna";

/** Medalhões em public/images/testes/stranger/<key>.webp. Ao salvar um novo, acrescente aqui. */
const IMAGENS = new Set<string>([
  "alexei", "billy", "bob", "brenner", "chrissy", "derek", "dustin", "eddie", "erica", "holly", "hopper", "jonathan", "joyce", "karen", "lucas", "max", "mike", "murray", "nancy", "onze", "owens", "robin", "steve", "vecna", "will",
]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/stranger/${key}.webp` : undefined);
/** Recortes dos personagens (sem fundo) em public/images/testes/stranger/personagens/<key>.webp. */
const PERSONAGENS = new Set<string>([
  "alexei", "billy", "bob", "brenner", "chrissy", "derek", "dustin", "eddie", "erica", "holly", "hopper", "jonathan", "joyce", "karen", "lucas", "max", "mike", "murray", "nancy", "onze", "owens", "robin", "steve", "vecna", "will",
]);
const personagem = (key: string) => (PERSONAGENS.has(key) ? `/images/testes/stranger/personagens/${key}.webp` : undefined);

const p = (key: string, name: string, sub: string, color: string, description: string): Categoria => ({
  key,
  name,
  sub,
  emoji: "",
  color,
  description,
  imagem: imagem(key),
  personagem: personagem(key),
});

export const STRANGER_CATEGORIAS: Categoria[] = [
  p(ONZ, "Onze", "Poucas palavras e uma força enorme", "#e0457b", "Você fala pouco, sente muito e tem uma força que nem você sabe o tamanho. Ainda está descobrindo o mundo do seu jeito, e quando alguém mexe com quem você ama, ninguém segura."),
  p(MIK, "Mike", "O coração que mantém o grupo junto", "#3d6fd1", "Você é o centro do grupo: organiza, chama todo mundo e não deixa ninguém para trás. Intens{a} e apaixonad{a}, defende os amigos com unhas e dentes, mesmo quando é teimos{a}."),
  p(DUS, "Dustin", "Curiosidade, ciência e muito carisma", "#e08a1e", "Você é curiosidade pura: quer entender como tudo funciona e ainda faz todo mundo rir no caminho. Otimista e sem vergonha de ser quem é, faz amizade até com quem ninguém esperava."),
  p(LUC, "Lucas", "O pé no chão que protege os amigos", "#3f9d5a", "Você é a voz da razão: desconfia do plano maluco, mas vai junto para proteger todo mundo. Prátic{a}, corajos{a} e leal, prefere a verdade dura a uma ilusão bonita."),
  p(WIL, "Will", "Sensível, artista e mais forte do que parece", "#7a5cc8", "Você é quiet{a}, sensível e chei{a} de imaginação. Sente as coisas antes de todo mundo e se expressa melhor desenhando do que falando, e já aguentou mais do que muita gente aguentaria."),
  p(MAX, "Max", "Independente, sarcástica e de coração guardado", "#d9482b", "Você é independente, dur{a} na queda e tem resposta afiada para tudo. Não gosta de mostrar quando está mal, mas quem conquista a sua confiança ganha alguém leal para a vida inteira."),
  p(STE, "Steve", "De popular a babá oficial do grupo", "#c9a227", "Você tem um coração bem maior do que a primeira impressão mostra. Aprendeu com os próprios erros, cuida dos mais novos como se fossem seus e encara qualquer perigo com o cabelo impecável."),
  p(NAN, "Nancy", "A investigadora que não larga a verdade", "#b5254f", "Você é determinação: quando quer descobrir alguma coisa, não para até chegar na verdade. Organizad{a}, corajos{a} e muito competente, não aceita que ninguém te subestime."),
  p(ROB, "Robin", "Fala sem parar e decifra qualquer código", "#2a9db0", "Você pensa rápido, fala mais rápido ainda e tem um humor que conquista qualquer um. Inteligente e autêntic{a}, decifra o que ninguém entende e é a amizade mais divertida que alguém pode ter."),
  p(EDD, "Eddie", "O excluído com orgulho e coração de ouro", "#4a4a5a", "Você não liga para o que a escola acha de você e acolhe todo mundo que se sente diferente. Barulhent{a}, dramátic{a} e generos{a}, descobre na hora certa que é bem mais corajos{a} do que pensava."),
  p(JON, "Jonathan", "O fotógrafo quieto que protege a família", "#5a7a9a", "Você é na sua, observa o mundo pela lente e não faz questão de fazer parte de grupinho. Por trás do jeito fechado existe alguém leal, sensível e capaz de tudo pela família."),
  p(JOY, "Joyce", "A mãe que nunca desiste", "#6b8a3a", "Você é aquela pessoa que todo mundo chama de exagerad{a} até perceber que tinha razão. Intuitiv{a}, incansável e [protetora|protetor|protetore], não desiste de quem ama nem quando o mundo inteiro manda parar."),
  p(HOP, "Hopper", "O xerife durão de coração mole", "#8a6a3a", "Você parece ranzinza, mal-humorad{a} e sem paciência, mas é só a casca. Por dentro existe alguém que protege quem ama com tudo o que tem, de preferência depois de um café."),
  p(MUR, "Murray", "O investigador que já sabia de tudo", "#7a5a2a", "Você desconfia da versão oficial de qualquer história e quase sempre está cert{a}. Diret{a} até demais, inteligente e chei{a} de manias, enxerga o que os outros preferem ignorar."),
  p(ERI, "Erica", "A caçula afiada que não trabalha de graça", "#c85a8a", "Você tem resposta para tudo e não aceita ser subestimad{a} por causa da idade. Espert{a}, prátic{a} e boa de negócio, ajuda sim, mas sempre deixa claro o que ganha com isso."),
  p(BIL, "Billy", "O rebelde com uma ferida antiga", "#8a2a2a", "Você chega chamando atenção e não tem medo de briga. Por trás da pose existe alguém que carrega muita coisa sozinh{a}, e que pode surpreender quando decide fazer o certo."),
  p(KAR, "Karen", "A mãe que sonha com mais", "#d9a23a", "Você cuida de todo mundo, mantém a casa de pé e raramente recebe um obrigado. Às vezes sonha com uma vida mais emocionante, mas quando alguém mexe com os seus, vira uma fera."),
  p(BOB, "Bob", "O super-herói de suéter", "#8a7a5a", "Você é gentileza e bom humor em pessoa. Nerd assumid{a}, adora um enigma, conserta qualquer coisa e, quando chega a hora, é bem mais corajos{a} do que todo mundo imaginava."),
  p(ALE, "Alexei", "O cientista que só queria uma raspadinha", "#d94a4a", "Você encontra alegria nas coisas simples: um doce, um parque de diversões, uma boa companhia. Inteligente e sem pose nenhuma, conquista as pessoas sem nem perceber."),
  p(CHR, "Chrissy", "A popular que esconde o que sente", "#3a8a5a", "Você é simpátic{a}, gentil com todo mundo e parece ter a vida perfeita. Por dentro guarda mais coisa do que mostra, e quem olha com atenção encontra alguém doce e sincer{a}."),
  p(HOL, "Holly", "A caçula que vive nas histórias", "#5a8ac8", "Você tem uma imaginação sem fim e enxerga magia onde ninguém vê. Parece pequen{a} perto de todo mundo, mas percebe tudo e é bem mais corajos{a} do que parece."),
  p(DER, "Derek", "O provocador que esconde um lado bom", "#4a6ac8", "Você adora provocar, fazer piada na hora errada e ver no que dá. Parece implicante, mas por trás da marra existe alguém que só quer um lugar no grupo."),
  p(BRE, "Brenner", "O homem que controla o laboratório", "#5a5a6a", "Você é estratégia e controle. Enxerga o potencial das pessoas antes delas mesmas, gosta de ter cada detalhe nas mãos e não costuma aceitar um não como resposta."),
  p(OWE, "Owens", "O médico que escolheu o lado certo", "#6a8aa8", "Você é prátic{a}, inteligente e tem um humor seco que alivia qualquer tensão. Já fez parte de coisas com as quais não concorda, mas sabe a hora de fazer o certo."),
  p(VEC, "Vecna", "A mente que quer mudar o mundo", "#6a2a3a", "Você enxerga a falsidade das pessoas de longe e não tem paciência para regras que não fazem sentido. Solitári{a}, brilhante e intens{a}, sonha com um mundo organizado do seu jeito."),
];

/** 18 perguntas sobre o jeito de quem responde, 3 por traço, sem nada da história. */
export const STRANGER_PERGUNTAS: Pergunta[] = [
  pergunta("o1", "ousadia", "Seus amigos querem pedalar até uma fábrica abandonada à noite. Você…", [
    [-2, "Fico em casa e peço para me ligarem quando voltarem."],
    [-1, "Vou, mas fico na bicicleta, pront{a} para fugir."],
    [1, "Vou e entro com uma lanterna."],
    [2, "Vou na frente."],
  ]),
  pergunta("o2", "ousadia", "Um adulto diz para você não se meter em algo estranho. Você…", [
    [-2, "Obedeço."],
    [-1, "Obedeço, mas fico curios{a}."],
    [1, "Investigo escondido, com cuidado."],
    [2, "Me meto na hora."],
  ]),
  pergunta("o3", "ousadia", "Num parque de diversões, você vai primeiro…", [
    [-2, "No carrossel."],
    [-1, "Na roda-gigante."],
    [1, "No carrinho bate-bate."],
    [2, "Na montanha-russa mais alta."],
  ]),
  pergunta("s1", "social", "Sábado à tarde. Você está…", [
    [-2, "Sozinh{a} no quarto, com fones."],
    [-1, "Na casa de um amigo, só os dois."],
    [1, "No fliperama com o grupo."],
    [2, "No shopping, encontrando gente o tempo todo."],
  ]),
  pergunta("s2", "social", "É noite de baile na escola. Você…", [
    [-2, "Não vou."],
    [-1, "Fico num canto com quem eu conheço."],
    [1, "Converso e danço um pouco."],
    [2, "Estou no meio da pista."],
  ]),
  pergunta("s3", "social", "Quanto tempo você aguenta sem falar com ninguém?", [
    [-2, "Dias, tranquil{a}."],
    [-1, "Um dia inteiro, de boa."],
    [1, "Algumas horas, no máximo."],
    [2, "Dez minutos."],
  ]),
  pergunta("c1", "coracao", "Um filme triste na TV. Você…", [
    [-2, "Troco de canal."],
    [-1, "Assisto sem me abalar."],
    [1, "Fico com um nó na garganta."],
    [2, "Choro do começo ao fim."],
  ]),
  pergunta("c2", "coracao", "Para decidir em quem confiar, você usa…", [
    [-2, "Provas."],
    [-1, "O que a pessoa já fez, mais do que o que sinto."],
    [1, "O que eu sinto, conferindo com os fatos."],
    [2, "A intuição, sempre."],
  ]),
  pergunta("c3", "coracao", "Quando algo te deixa feliz, as pessoas…", [
    [-2, "Nem percebem."],
    [-1, "Percebem um sorriso."],
    [1, "Percebem pela empolgação."],
    [2, "Ficam sabendo pelo bairro inteiro."],
  ]),
  pergunta("r1", "ordem", "Você vai montar uma campanha de RPG com os amigos. Você…", [
    [-2, "Invento tudo na hora."],
    [-1, "Tenho uma ideia geral e improviso."],
    [1, "Preparo a história e os mapas antes."],
    [2, "Tenho fichas, mapas e regras escritas para tudo."],
  ]),
  pergunta("r2", "ordem", "Sua mochila da escola é…", [
    [-2, "Um buraco negro."],
    [-1, "Bagunçada, mas sei onde está o que importa."],
    [1, "Arrumada."],
    [2, "Organizada por cor e matéria."],
  ]),
  pergunta("r3", "ordem", "Um plano para salvar o dia. Você prefere…", [
    [-2, "Ir sem plano e ver no que dá."],
    [-1, "Um plano simples, ajustando no caminho."],
    [1, "Um plano com algumas etapas."],
    [2, "Um plano detalhado, com rota de fuga."],
  ]),
  pergunta("b1", "bondade", "Um colega está sendo zoado no corredor. Você…", [
    [-2, "Não é problema meu."],
    [-1, "Fico com pena, mas não me meto."],
    [1, "Vou falar com ele depois."],
    [2, "Entro no meio e defendo."],
  ]),
  pergunta("b2", "bondade", "Você tem a última ficha do fliperama. Você…", [
    [-2, "Jogo eu."],
    [-1, "Jogo e deixo alguém assistir."],
    [1, "Jogamos em dupla."],
    [2, "Dou para quem ainda não jogou."],
  ]),
  pergunta("b3", "bondade", "Você erra e alguém leva a culpa. Você…", [
    [-2, "Fico quiet{a}. Sorte minha."],
    [-1, "Fico quiet{a}, mas me sinto mal."],
    [1, "Conto depois, em particular."],
    [2, "Assumo na hora, na frente de todo mundo."],
  ]),
  pergunta("l1", "lideranca", "Sábado com a turma. Quem escolhe o que fazer?", [
    [-2, "Os outros. Eu vou junto."],
    [-1, "Dou sugestões, mas não insisto."],
    [1, "Eu, mas pergunto o que acham."],
    [2, "Eu, e pronto."],
  ]),
  pergunta("l2", "lideranca", "Numa emergência, você…", [
    [-2, "Espero alguém dizer o que fazer."],
    [-1, "Ajudo quem tomou a frente."],
    [1, "Organizo quem está perto de mim."],
    [2, "Assumo o comando de tudo."],
  ]),
  pergunta("l3", "lideranca", "O que você acha de ser responsável por outras pessoas?", [
    [-2, "Prefiro não ser."],
    [-1, "Aceito se não tiver outro jeito."],
    [1, "Gosto, se for em dupla."],
    [2, "Nasci para isso."],
  ]),
];

/** Perfil de cada personagem: [ousadia, social, coração, ordem, bondade, liderança], de -2 a 2 (ver perfil.ts). */
const PERFIS: Record<string, Perfil> = {
  onze: [2, -2, 2, -1, 1, 0],
  mike: [1, 1, 2, 0, 1, 2],
  dustin: [1, 2, 1, -1, 1, 0],
  lucas: [-1, 0, -1, 1, 1, 0],
  will: [-1, -2, 2, 0, 1, -1],
  max: [1, -1, -1, -1, 0, 0],
  steve: [1, 1, 0, -1, 2, 0],
  nancy: [2, 0, -1, 2, 1, 1],
  robin: [0, 2, 0, -1, 1, -1],
  eddie: [1, 2, 1, -2, 1, 0],
  jonathan: [0, -2, 1, 0, 1, -1],
  joyce: [2, 0, 2, -1, 2, 1],
  hopper: [1, -1, 1, -1, 1, 2],
  murray: [0, -1, -2, 1, 0, 0],
  erica: [1, 1, -1, 1, -1, 1],
  billy: [2, 1, 1, -2, -2, 1],
  karen: [-1, 1, 2, 1, 1, -1],
  bob: [-1, 1, 1, 1, 2, -1],
  alexei: [-1, 1, 1, -1, 0, -2],
  chrissy: [-1, 2, 1, 1, 0, 0],
  holly: [0, -1, 2, -2, 1, -2],
  derek: [2, 1, -1, -2, -1, 0],
  brenner: [0, -1, -2, 2, -2, 2],
  owens: [0, 0, -1, 1, 2, 1],
  vecna: [1, -2, -2, 2, -2, 2],
};

export const STRANGER: TesteDef = {
  id: "stranger",
  titulo: "Stranger Things",
  pergunta: "Quem você seria em Stranger Things?",
  descricao: "Os amigos de Hawkins, os mais velhos, as famílias e até o laboratório: descubra com quem você mais se parece entre 25 personagens.",
  emoji: "",
  cor: "#d62f2f",
  formato: "categorias",
  grupo: "universo",
  usaGenero: true,
  categorias: STRANGER_CATEGORIAS,
  aviso: "Não tem relação com a Netflix nem com os criadores da série. Os personagens pertencem aos seus donos.",
  montar: (rand) => montarPerfil(STRANGER_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularPerfil(escolhas, PERFIS);
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
