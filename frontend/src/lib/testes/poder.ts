/**
 * Teste "Qual seria o seu poder mágico?" Formato "categorias".
 * Perguntas originais: 12 perguntas × 4 opções, cada poder aparece 6 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { montarCategorias, type Pergunta, type TesteDef } from "./comum";
import { calcularSimples, fabricaResultado, perguntaSimples as q } from "./simples";

const TEL = "telepatia", TLP = "teletransporte", TEM = "tempo", CUR = "cura";
const INV = "invisibilidade", ELE = "elementos", ILU = "ilusao", PRE = "premonicao";

/** Ilustrações já salvas em public/images/testes/poder/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>(["telepatia", "teletransporte", "tempo", "cura", "invisibilidade", "elementos", "ilusao", "premonicao"]);
const poder = fabricaResultado("poder", IMAGENS);

export const PODER_CATEGORIAS = [
  poder(TEL, "Telepatia", "Ler mentes", "#7a5cc8", "O seu poder seria telepatia: você já entende as pessoas só de olhar, então nada mais natural do que ouvir o que pensam. Empátic{a} e perceptiv{a}, você sabe o que cada um precisa antes de pedirem."),
  poder(TLP, "Teletransporte", "Estar em qualquer lugar", "#2aa0c0", "O seu poder seria teletransporte: inquiet{a} e livre, você odeia esperar e quer estar em todos os lugares ao mesmo tempo. Com um estalo, você estaria na praia, em Paris e de volta para o jantar."),
  poder(TEM, "Controle do tempo", "Pausar, voltar, acelerar", "#c9a227", "O seu poder seria controlar o tempo: você planeja, pensa no futuro e às vezes queria só pausar um momento bom para sempre. Com esse dom, nenhum prazo e nenhum minuto feliz te escapariam."),
  poder(CUR, "Cura", "Mãos que curam", "#3fa86a", "O seu poder seria cura: você já cuida das pessoas sem precisar de magia. Com esse dom, fecharia feridas do corpo e da alma, e seria quem todo mundo procura quando dói."),
  poder(INV, "Invisibilidade", "Ver sem ser [vista|visto|viste]", "#9aa8b8", "O seu poder seria invisibilidade: [observadora|observador|observadore] e reservad{a}, você gosta de entender tudo antes de aparecer. Com esse dom, saberia todos os segredos e escolheria a hora certa de surgir."),
  poder(ELE, "Controle dos elementos", "Fogo, água, terra e ar", "#d9581f", "O seu poder seria controlar os elementos: intens{a}, forte e conectad{a} com a natureza, você tem uma energia que move as coisas. Com esse dom, mudaria o clima de qualquer lugar (literalmente)."),
  poder(ILU, "Ilusão", "Fazer ver o que não existe", "#d4689a", "O seu poder seria ilusão: criativ{a}, [brincalhona|brincalhão|brincalhone] e cheio de imaginação, você já cria mundos inteiros na cabeça. Com esse dom, faria todo mundo enxergar o que você inventasse."),
  poder(PRE, "Premonição", "Ver o que vem pela frente", "#4a5ab0", "O seu poder seria premonição: intuitiv{a} e precavid{a}, você sente quando algo vai acontecer. Com esse dom, veria o futuro em sonhos e avisaria os amigos antes de cada furada."),
];

/** Combinações de cada pergunta montadas para que cada poder apareça exatamente 6 vezes. */
export const PODER_PERGUNTAS: Pergunta[] = [
  q("primeiro", "Você acorda com um poder. O que faz primeiro?", [
    [TEL, "Descubro o que meu crush pensa de mim."],
    [TLP, "Tomo café da manhã em outro país."],
    [TEM, "Volto no tempo e corrijo aquele vexame."],
    [CUR, "Visito um hospital."],
  ]),
  q("trabalho", "Na escola ou no trabalho, o seu poder serviria para…", [
    [INV, "Ouvir as reuniões secretas."],
    [ELE, "Ligar o ar-condicionado sem pedir."],
    [ILU, "Fingir que estou presente enquanto durmo."],
    [PRE, "Saber as perguntas da prova."],
  ]),
  q("perigo", "Um perigo de verdade. Você…", [
    [TEL, "Descubro o plano do inimigo."],
    [TEM, "Paro o tempo e tiro todo mundo dali."],
    [INV, "Sumo e ataco de surpresa."],
    [ILU, "Engano o inimigo com um falso caminho."],
  ]),
  q("defeito", "O lado ruim do seu poder:", [
    [TLP, "Nunca consigo ficar num lugar só."],
    [CUR, "Sinto a dor de todo mundo."],
    [ELE, "Perco o controle quando fico com raiva."],
    [PRE, "Saber coisas que eu preferia não saber."],
  ]),
  q("amigos", "Os amigos te procurariam para…", [
    [TEL, "Saber o que alguém está pensando."],
    [TLP, "Buscar alguém do outro lado do mundo."],
    [INV, "Espiar uma festa."],
    [ELE, "Garantir sol no dia da praia."],
  ]),
  q("jeito", "O que te guia na hora do aperto?", [
    [TEM, "Planejamento."],
    [CUR, "Cuidado."],
    [ILU, "Imaginação."],
    [PRE, "Intuição."],
  ]),
  q("sonho", "Se um gênio te desse um desejo, qual seria?", [
    [TEL, "Entender o mundo sem precisar perguntar."],
    [CUR, "Que ninguém mais sofra."],
    [INV, "Passar despercebid{a} quando quiser."],
    [PRE, "Nunca mais ser [pega|pego|pegue] de surpresa."],
  ]),
  q("hobby", "O hobby que combina com você:", [
    [TLP, "Viajar."],
    [TEM, "Fotografar momentos."],
    [ELE, "Esportes ao ar livre."],
    [ILU, "Teatro ou desenho."],
  ]),
  q("vilao", "Se você fosse vilão, o seu plano seria…", [
    [TEL, "Controlar as mentes de todos."],
    [TLP, "Roubar sem nunca ser [pega|pego|pegue]."],
    [ILU, "Fazer todo mundo viver num mundo falso."],
    [PRE, "Ganhar todas as apostas."],
  ]),
  q("medo", "O seu medo:", [
    [TEM, "Perder tempo."],
    [CUR, "Não conseguir ajudar alguém."],
    [INV, "Ser [exposta|exposto|exposte]."],
    [ELE, "Ficar sem energia."],
  ]),
  q("frase", "O que você diria antes de usar o seu poder?", [
    [TEL, "\"Eu sei o que você está pensando.\""],
    [TEM, "\"Cada segundo importa.\""],
    [ELE, "\"Sou uma força da natureza.\""],
    [PRE, "\"Eu avisei.\""],
  ]),
  q("presente", "Com o seu poder, que presente daria a alguém?", [
    [TLP, "Uma viagem instantânea."],
    [CUR, "Saúde."],
    [INV, "Um segredo revelado."],
    [ILU, "Um sonho que parece real."],
  ]),
];

export const PODER: TesteDef = {
  id: "poder",
  titulo: "Poder mágico",
  pergunta: "Qual seria o seu poder mágico?",
  descricao: "Telepatia, teletransporte, controle do tempo, cura, invisibilidade, elementos, ilusão ou premonição: qual dom seria o seu?",
  emoji: "",
  cor: "#4a5ab0",
  formato: "categorias",
  grupo: "mistico",
  usaGenero: true,
  categorias: PODER_CATEGORIAS,
  aviso: "É só uma brincadeira; os textos foram escritos para o site.",
  montar: (rand) => montarCategorias(PODER_PERGUNTAS, rand),
  calcular: calcularSimples(PODER_CATEGORIAS.map((c) => c.key)),
};
