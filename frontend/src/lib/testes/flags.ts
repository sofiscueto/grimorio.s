/**
 * Teste "Qual é a sua red flag e a sua green flag?" Formato "categorias", com dois resultados (TesteDef.par).
 * Perguntas originais: 8 perguntas sobre red flags e 8 sobre green flags, 4 opções cada.
 * Cada flag aparece exatamente 4 vezes; cada lista é contada à parte (ver calcularPar).
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { montarCategorias, type Pergunta, type TesteDef } from "./comum";
import { calcularPar, fabricaResultado, perguntaSimples as q } from "./simples";

// red flags
const R_CON = "r-controle", R_SUM = "r-sumico", R_ORG = "r-orgulho", R_CIU = "r-ciume";
const R_IND = "r-indireta", R_PRO = "r-promessa", R_DRA = "r-drama", R_TEI = "r-teimosia";
// green flags
const G_LEA = "g-lealdade", G_ESC = "g-escuta", G_SIN = "g-sinceridade", G_PRE = "g-presenca";
const G_HUM = "g-humor", G_GEN = "g-generosidade", G_RES = "g-respeito", G_DET = "g-detalhes";

/** Ilustrações já salvas em public/images/testes/flags/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>(["r-controle", "r-sumico", "r-orgulho", "r-ciume", "r-indireta", "r-promessa", "r-drama", "r-teimosia", "g-lealdade", "g-escuta", "g-sinceridade", "g-presenca", "g-humor", "g-generosidade", "g-respeito", "g-detalhes"]);
const flag = fabricaResultado("flags", IMAGENS);

const VERMELHO = "#d9342b", VERDE = "#3fa86a";

export const FLAGS_RED = [
  flag(R_CON, "Controle demais", "Red flag", VERMELHO, "A sua red flag é querer controlar: os planos, o jeito dos outros, cada detalhe. É vontade de que tudo dê certo, mas pode sufocar quem está perto. Confiar um pouco mais deixa as relações mais leves (e você também)."),
  flag(R_SUM, "Some do nada", "Red flag", VERMELHO, "A sua red flag é sumir: quando fica pesado, você desaparece por uns dias, sem explicação. Às vezes você só precisa de um tempo, e tudo bem. Um \"preciso ficar na minha, mas está tudo bem\" já muda tudo para quem gosta de você."),
  flag(R_ORG, "Nunca pede desculpa", "Red flag", VERMELHO, "A sua red flag é o orgulho: explicar, justificar, mas pedir desculpa… difícil. Isso não te faz uma pessoa ruim, só alguém que se cobra muito. Um \"desculpa, errei\" sincero é um dos gestos mais fortes que existem."),
  flag(R_CIU, "Ciúme exagerado", "Red flag", VERMELHO, "A sua red flag é o ciúme: medo de perder quem ama, que às vezes aparece maior do que devia. É sinal de que você se importa muito. Falar do medo em vez de agir por ele faz uma diferença enorme."),
  flag(R_IND, "Indiretas", "Red flag", VERMELHO, "A sua red flag são as indiretas: em vez de falar direto, o recado vem numa frase postada, num \"nada\" que é tudo. Ninguém lê mentes, e você merece ser entendid{a} de primeira. Experimente o caminho direto, com carinho."),
  flag(R_PRO, "Promete e esquece", "Red flag", VERMELHO, "A sua red flag é prometer e não cumprir: você diz sim com toda a vontade do mundo e depois a vida atropela. Prometer um pouco menos, e cumprir tudo, deixa os seus amigos ainda mais seguros com você."),
  flag(R_DRA, "Drama em tudo", "Red flag", VERMELHO, "A sua red flag é o drama: você sente tudo em volume máximo, e às vezes uma conversa simples vira uma novela. A sua intensidade é linda; só vale respirar antes da cena do capítulo final."),
  flag(R_TEI, "Teimosia", "Red flag", VERMELHO, "A sua red flag é a teimosia: quando você decide que está cert{a}, ninguém te convence do contrário. Firmeza é ótimo; ouvir o outro até o fim, de vez em quando, é melhor ainda."),
];

export const FLAGS_GREEN = [
  flag(G_LEA, "Lealdade", "Green flag", VERDE, "A sua green flag é a lealdade: você não troca ninguém, defende os amigos mesmo quando eles não estão e guarda segredo até o fim. Quem tem você, tem para sempre."),
  flag(G_ESC, "Sabe ouvir", "Green flag", VERDE, "A sua green flag é saber ouvir: você escuta até o fim, sem julgar e sem pressa. Perto de você, as pessoas se sentem entendidas, e isso é raro de verdade."),
  flag(G_SIN, "Sinceridade", "Green flag", VERDE, "A sua green flag é a sinceridade: você fala a verdade, com carinho e sem joguinho. Com você, ninguém precisa adivinhar nada. Isso é o que faz uma relação ser segura."),
  flag(G_PRE, "Presença", "Green flag", VERDE, "A sua green flag é a presença: quando alguém precisa, você aparece. Aniversário, hospital, mudança, você está lá. Ser alguém com quem se pode contar é um presente enorme."),
  flag(G_HUM, "Bom humor", "Green flag", VERDE, "A sua green flag é o bom humor: você faz rir nos dias pesados e deixa tudo mais leve sem diminuir o que o outro sente. A sua risada é abrigo."),
  flag(G_GEN, "Generosidade", "Green flag", VERDE, "A sua green flag é a generosidade: você divide o que tem, empresta, paga o lanche de quem está sem grana. O seu coração é aberto, e as pessoas sentem isso."),
  flag(G_RES, "Respeita o espaço", "Green flag", VERDE, "A sua green flag é respeitar o espaço dos outros: você entende quando alguém precisa de um tempo e não leva para o lado pessoal. Liberdade com carinho é o tipo de amor mais bonito."),
  flag(G_DET, "Cuidado nos detalhes", "Green flag", VERDE, "A sua green flag é o cuidado nos detalhes: você lembra do que a pessoa falou meses atrás, do doce favorito, do dia da prova. Pequenos gestos que dizem \"eu presto atenção em você\"."),
];

/** As 8 perguntas de red flags e as 8 de green flags: cada flag aparece exatamente 4 vezes. */
export const FLAGS_PERGUNTAS: Pergunta[] = [
  q("r-dia-ruim", "Seja sincer{a}: num dia ruim, qual destes defeitos escapa?", [
    [R_CON, "Quero que tudo seja do meu jeito."],
    [R_SUM, "Desapareço e não respondo ninguém."],
    [R_ORG, "Não admito que errei."],
    [R_CIU, "Fico desconfiad{a} de quem está por perto."],
  ]),
  q("r-reclamacao", "Qual reclamação você já ouviu de alguém próximo?", [
    [R_IND, "\"Você fala tudo por indireta.\""],
    [R_PRO, "\"Você disse que vinha e não veio.\""],
    [R_DRA, "\"Você transforma tudo num drama.\""],
    [R_TEI, "\"Você nunca muda de ideia.\""],
  ]),
  q("r-incomoda", "Quando algo te incomoda numa relação, você…", [
    [R_CON, "Tento mudar o jeito da pessoa."],
    [R_ORG, "Espero ela vir pedir desculpa primeiro."],
    [R_IND, "Posto uma frase sobre isso nas redes."],
    [R_DRA, "Faço uma cena que todo mundo vê."],
  ]),
  q("r-amigos", "O seu ponto fraco com os amigos:", [
    [R_SUM, "Sumir por semanas sem explicação."],
    [R_CIU, "Ficar com ciúme quando saem sem mim."],
    [R_PRO, "Marcar e desmarcar."],
    [R_TEI, "Querer ganhar toda discussão."],
  ]),
  q("r-namoro", "Num namoro, qual escorregão é mais seu?", [
    [R_CON, "Querer saber de tudo: onde, com quem, a que horas."],
    [R_SUM, "Esfriar e sumir quando fica sério."],
    [R_IND, "Dizer \"nada\" quando é tudo."],
    [R_PRO, "Prometer mudar e esquecer."],
  ]),
  q("r-pensamento", "Qual destes pensamentos já passou pela sua cabeça?", [
    [R_ORG, "\"Eu não vou ser quem fala primeiro.\""],
    [R_CIU, "\"Por que ela está conversando tanto com aquela pessoa?\""],
    [R_DRA, "\"Ninguém sofre como eu.\""],
    [R_TEI, "\"Eu sei que estou cert{a}, não importa o que digam.\""],
  ]),
  q("r-grupo", "Num trabalho em grupo, o seu lado difícil:", [
    [R_CON, "Refazer a parte dos outros do meu jeito."],
    [R_CIU, "Me incomodar quando elogiam outra pessoa."],
    [R_IND, "Reclamar no grupo paralelo em vez de falar direto."],
    [R_TEI, "Não aceitar a ideia de mais ninguém."],
  ]),
  q("r-chateado", "Um amigo te liga chateado com você. Você…", [
    [R_SUM, "Deixo tocar e respondo dias depois."],
    [R_ORG, "Digo que ele está exagerando."],
    [R_PRO, "Prometo compensar e acabo não compensando."],
    [R_DRA, "Fico mais abalad{a} do que ele."],
  ]),
  q("g-elogio", "O que os seus amigos mais elogiam em você?", [
    [G_LEA, "Que eu nunca troco ninguém."],
    [G_ESC, "Que eu sei ouvir."],
    [G_SIN, "Que eu falo a verdade, com carinho."],
    [G_PRE, "Que eu apareço quando precisam."],
  ]),
  q("g-cuidar", "O seu jeito de cuidar de alguém:", [
    [G_HUM, "Faço rir quando tudo está pesado."],
    [G_GEN, "Divido o que tenho sem pensar duas vezes."],
    [G_RES, "Dou espaço quando a pessoa precisa."],
    [G_DET, "Lembro do que ela me contou meses atrás."],
  ]),
  q("g-namoro", "Num namoro, o que você traz de melhor?", [
    [G_LEA, "Fidelidade de verdade."],
    [G_SIN, "Conversas honestas."],
    [G_HUM, "Leveza e risada."],
    [G_RES, "Liberdade para cada um ser quem é."],
  ]),
  q("g-dificil", "Um amigo está num momento difícil. Você…", [
    [G_ESC, "Escuto sem interromper."],
    [G_PRE, "Vou até a casa dele."],
    [G_GEN, "Levo comida e empresto o que ele precisar."],
    [G_DET, "Mando aquela música que ele ama."],
  ]),
  q("g-conhecid", "No seu grupo, você é conhecid{a} por…", [
    [G_LEA, "Defender os amigos mesmo quando não estão."],
    [G_ESC, "Ouvir sem julgar."],
    [G_HUM, "Ter a risada mais alta."],
    [G_GEN, "Pagar o lanche de quem está sem grana."],
  ]),
  q("g-nunca", "O que você nunca deixa de fazer?", [
    [G_SIN, "Dizer quando algo está errado."],
    [G_PRE, "Ir aos aniversários."],
    [G_RES, "Perguntar antes de invadir o espaço de alguém."],
    [G_DET, "Mandar mensagem no dia da prova de um amigo."],
  ]),
  q("g-gesto", "Qual gesto do dia a dia é a sua cara?", [
    [G_LEA, "Guardar um segredo até o fim."],
    [G_PRE, "Responder rápido quem precisa."],
    [G_HUM, "Mandar um meme para alegrar alguém."],
    [G_DET, "Levar o doce favorito de alguém sem motivo."],
  ]),
  q("g-discorda", "Quando alguém discorda de você…", [
    [G_ESC, "Ouço até o fim antes de responder."],
    [G_SIN, "Digo o que penso, sem jogos."],
    [G_GEN, "Cedo, se for mais importante para o outro."],
    [G_RES, "Respeito: cada um tem o seu jeito."],
  ]),
];

const RED_KEYS = FLAGS_RED.map((c) => c.key), GREEN_KEYS = FLAGS_GREEN.map((c) => c.key);

export const FLAGS: TesteDef = {
  id: "flags",
  titulo: "Red flag e green flag",
  pergunta: "Qual é a sua red flag e a sua green flag?",
  descricao: "Todo mundo tem uma de cada: descubra o seu defeito mais clássico e a qualidade que faz qualquer pessoa querer ficar.",
  emoji: "",
  cor: "#d9342b",
  formato: "categorias",
  grupo: "emocoes",
  usaGenero: true,
  categorias: [...FLAGS_RED, ...FLAGS_GREEN],
  par: { rotulos: ["Sua red flag", "Sua green flag"], grupos: [RED_KEYS, GREEN_KEYS] },
  aviso: "Teste só para diversão, não é diagnóstico. Os textos foram escritos para o site.",
  montar: (rand) => montarCategorias(FLAGS_PERGUNTAS, rand),
  calcular: calcularPar(RED_KEYS, GREEN_KEYS),
};
