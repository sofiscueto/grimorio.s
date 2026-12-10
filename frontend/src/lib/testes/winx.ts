/**
 * Teste "Qual fada Winx você seria?" (universo do Clube das Winx). Formato "categorias".
 * Perguntas originais: 12 perguntas × 6 opções, uma de cada fada (cada fada aparece 12 vezes).
 * As opções falam de jeitos de agir do dia a dia, sem poderes nem marcas da série, para não entregar a fada.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const BLO = "bloom", STE = "stella", FLO = "flora", MUS = "musa", TEC = "tecna", AIS = "aisha";

/** Ilustrações já salvas em public/images/testes/winx/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([
  "aisha", "bloom", "flora", "musa", "stella", "tecna",
]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/winx/${key}.webp` : undefined);
/** Recortes dos personagens (sem fundo) em public/images/testes/winx/personagens/<key>.webp. */
const PERSONAGENS = new Set<string>(["aisha", "bloom", "flora", "musa", "stella", "tecna"]);
const personagem = (key: string) => (PERSONAGENS.has(key) ? `/images/testes/winx/personagens/${key}.webp` : undefined);

const q = (id: string, text: string, ops: [string, string][]): Pergunta => ({
  id,
  text,
  options: ops.map(([k, label]) => ({ label, pesos: { [k]: 1 } })),
});

export const WINX_CATEGORIAS: Categoria[] = [
  {
    key: BLO,
    imagem: imagem(BLO),
    personagem: personagem(BLO),
    name: "Bloom",
    sub: "A Chama do Dragão",
    emoji: "",
    color: "#e8553d",
    description: "Você tem um fogo por dentro que não apaga. Corajos{a}, de coração enorme e um pouco impulsiv{a}, é quem puxa o grupo para a frente quando alguém precisa de ajuda.",
  },
  {
    key: STE,
    imagem: imagem(STE),
    personagem: personagem(STE),
    name: "Stella",
    sub: "A fada do Sol e da Lua",
    emoji: "",
    color: "#e6b422",
    description: "Você brilha onde chega. Alegre, vaidos{a} no melhor sentido e muito leal, transforma qualquer dia comum num evento e defende os amigos com unhas (bem feitas) e dentes.",
  },
  {
    key: FLO,
    imagem: imagem(FLO),
    personagem: personagem(FLO),
    name: "Flora",
    sub: "A fada da Natureza",
    emoji: "",
    color: "#5fa84a",
    description: "Você é gentileza que acalma. Sensível, paciente e cuidados{a}, entende plantas, bichos e pessoas, e é quem todo mundo procura quando precisa de colo.",
  },
  {
    key: MUS,
    imagem: imagem(MUS),
    personagem: personagem(MUS),
    name: "Musa",
    sub: "A fada da Música",
    emoji: "",
    color: "#c0396b",
    description: "Você sente tudo em forma de música. Intens{a}, sincer{a} e de humor afiado, guarda muita emoção por dentro e se expressa melhor pela arte do que pelas palavras.",
  },
  {
    key: TEC,
    imagem: imagem(TEC),
    personagem: personagem(TEC),
    name: "Tecna",
    sub: "A fada da Tecnologia",
    emoji: "",
    color: "#7d5cc9",
    description: "Você resolve com lógica. Inteligente, organizad{a} e prátic{a}, tem sempre um plano, um dado e uma solução, mesmo quando as emoções confundem todo mundo.",
  },
  {
    key: AIS,
    imagem: imagem(AIS),
    personagem: personagem(AIS),
    name: "Aisha",
    sub: "A fada das Ondas",
    emoji: "",
    color: "#2a9d8f",
    description: "Você é energia, ritmo e independência. Esportiv{a} e determinad{a}, não gosta de regras sem sentido e se adapta a qualquer situação como a água que controla.",
  },
];

export const WINX_PERGUNTAS: Pergunta[] = [
  q("critica", "Você recebe uma crítica dura de alguém que respeita. O que passa pela sua cabeça?", [
    [BLO, "Vou provar que consigo, nem que precise tentar dez vezes."],
    [STE, "Fico chatead{a}, desabafo com alguém e no dia seguinte já passou."],
    [FLO, "Será que eu magoei alguém sem perceber?"],
    [MUS, "Não falo nada, mas fico remoendo por dias."],
    [TEC, "Separo o que faz sentido do que é exagero e ajusto o que der."],
    [AIS, "Escuto, mas no fim faço do meu jeito."],
  ]),
  q("grupo", "Num trabalho em grupo, qual parte sempre sobra para você?", [
    [BLO, "Decidir quando ninguém tem coragem de decidir."],
    [STE, "Deixar a apresentação bonita e o grupo animado."],
    [FLO, "Garantir que todo mundo foi ouvido."],
    [MUS, "Avisar quando a ideia está ruim, sem rodeio."],
    [TEC, "Dividir as tarefas e montar o cronograma."],
    [AIS, "Fazer a minha parte rápido, do meu jeito."],
  ]),
  q("sabado", "Sábado sem nenhum plano. O que você faz?", [
    [BLO, "Saio para conhecer algum lugar onde nunca fui."],
    [STE, "Chamo todo mundo e transformo o dia num programa."],
    [FLO, "Fico em casa, cuidando das minhas coisas sem pressa."],
    [MUS, "Fico no meu canto, sem querer muita conversa."],
    [TEC, "Resolvo aquela pendência que estava me incomodando."],
    [AIS, "Faço alguma coisa ao ar livre até cansar."],
  ]),
  q("segredo", "Uma amiga te conta um problema sério. Você…", [
    [BLO, "Já quer resolver, mesmo que ela não tenha pedido."],
    [STE, "Tenta animar ela antes de qualquer coisa."],
    [FLO, "Fica do lado e deixa ela falar o quanto precisar."],
    [MUS, "Diz com sinceridade o que acha, mesmo que doa."],
    [TEC, "Pensa nas opções e mostra as mais seguras."],
    [AIS, "Respeita o espaço dela e fica por perto."],
  ]),
  q("irrita", "O que mais te irrita numa pessoa?", [
    [BLO, "Ver alguém sendo injusto com quem não pode se defender."],
    [STE, "Gente que estraga o clima à toa."],
    [FLO, "Grosseria gratuita."],
    [MUS, "Falsidade."],
    [TEC, "Gente que fala sem pensar e sem argumento."],
    [AIS, "Alguém querendo mandar na minha vida."],
  ]),
  q("frase", "Qual frase você mais diria?", [
    [BLO, "Deixa comigo."],
    [STE, "Vai dar tudo certo, confia."],
    [FLO, "Calma, a gente conversa."],
    [MUS, "Não tô a fim de falar sobre isso agora."],
    [TEC, "Vamos por partes."],
    [AIS, "Ninguém me segura."],
  ]),
  q("folga", "Você ganhou uma semana de folga. Qual é o plano?", [
    [BLO, "Ir atrás de um mistério que sempre me intrigou."],
    [STE, "Viajar com os amigos para um lugar animado."],
    [FLO, "Um lugar tranquilo, longe de todo barulho."],
    [MUS, "Visitar alguém de quem eu sinto falta."],
    [TEC, "Aprender alguma coisa que eu queria há tempos."],
    [AIS, "Uma aventura com bastante adrenalina."],
  ]),
  q("choro", "Alguém começa a chorar perto de você. Como você reage?", [
    [BLO, "Pergunto quem fez isso e já quero tomar uma atitude."],
    [STE, "Abraço e tento arrancar um sorriso."],
    [FLO, "Fico com o coração apertado e acolho com calma."],
    [MUS, "Entendo de verdade, porque também sinto tudo muito forte."],
    [TEC, "Fico sem saber o que dizer, mas ofereço ajuda prática."],
    [AIS, "Fico por perto, sem forçar conversa."],
  ]),
  q("medo", "Qual destes medos é mais seu?", [
    [BLO, "Não conseguir proteger quem eu amo."],
    [STE, "Ficar sozinh{a} e ser [esquecida|esquecido|esquecide]."],
    [FLO, "Ser o motivo de uma briga."],
    [MUS, "Perder alguém importante."],
    [TEC, "Perder o controle do que eu sinto."],
    [AIS, "Viver uma vida que eu não escolhi."],
  ]),
  q("conflito", "Você discutiu com alguém que ama. Você…", [
    [BLO, "Fala na hora, de cabeça quente."],
    [STE, "Faz um drama, mas perdoa rápido."],
    [FLO, "Cede para a coisa não piorar."],
    [MUS, "Se fecha e fica dias sem tocar no assunto."],
    [TEC, "Espera esfriar e volta com argumentos."],
    [AIS, "Sai para dar uma volta e esfriar a cabeça sozinh{a}."],
  ]),
  q("elogio", "Qual elogio mais combina com você?", [
    [BLO, "\"Você não desiste de ninguém.\""],
    [STE, "\"Com você tudo fica mais divertido.\""],
    [FLO, "\"Você tem um jeito que acalma.\""],
    [MUS, "\"Você é de verdade.\""],
    [TEC, "\"Você sempre tem uma solução.\""],
    [AIS, "\"Você faz o próprio caminho.\""],
  ]),
  q("decisao", "Diante de uma decisão importante, você…", [
    [BLO, "Vai pelo instinto e depois vê no que dá."],
    [STE, "Pede opinião para todo mundo."],
    [FLO, "Pensa em como cada escolha vai afetar os outros."],
    [MUS, "Segue o que sente, mesmo que não seja o mais lógico."],
    [TEC, "Faz uma lista de prós e contras."],
    [AIS, "Escolhe o caminho que te deixa mais livre."],
  ]),
];

export const WINX: TesteDef = {
  id: "winx",
  titulo: "Winx",
  pergunta: "Qual fada Winx você seria?",
  descricao: "Bloom, Stella, Flora, Musa, Tecna ou Aisha: descubra qual fada de Alfea tem mais a ver com você.",
  emoji: "",
  cor: "#e85aa8",
  formato: "categorias",
  grupo: "universo",
  usaGenero: true,
  categorias: WINX_CATEGORIAS,
  aviso: "Não tem relação com a Rainbow nem com a Nickelodeon. O Clube das Winx pertence aos seus donos.",
  montar: (rand) => montarCategorias(WINX_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularCategorias(escolhas, WINX_CATEGORIAS.map((c) => c.key));
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
