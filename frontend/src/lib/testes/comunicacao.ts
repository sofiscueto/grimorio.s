/**
 * Teste "Qual é o seu estilo de comunicação?" Formato "categorias".
 * Perguntas originais: 12 perguntas × 4 opções, uma de cada estilo (cada estilo aparece 12 vezes).
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { montarCategorias, type Pergunta, type TesteDef } from "./comum";
import { calcularSimples, fabricaResultado, perguntaSimples as q } from "./simples";

const ASS = "assertivo", PAS = "passivo", AGR = "agressivo", PAG = "passivoagressivo";

/** Ilustrações já salvas em public/images/testes/comunicacao/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>(["assertivo", "passivo", "agressivo", "passivoagressivo"]);
const estilo = fabricaResultado("comunicacao", IMAGENS);

export const COMUNICACAO_CATEGORIAS = [
  estilo(ASS, "Assertivo", "Claro, direto e gentil", "#3fa86a", "O seu estilo é assertivo: você diz o que pensa e o que precisa, sem atropelar ninguém e sem se apagar. Sabe dizer não com gentileza e ouvir o outro lado. É o estilo que mais ajuda as relações a ficarem saudáveis, e você já tem muito dele."),
  estilo(PAS, "Passivo", "Paz acima de tudo", "#8ab0d0", "O seu estilo é passivo: para não criar confusão, você muitas vezes guarda o que sente e cede. Isso mostra o quanto você se importa com o clima e com os outros. Só não esqueça que a sua vontade também conta, e que dizer o que precisa não estraga a paz."),
  estilo(AGR, "Agressivo", "Intensidade sem filtro", "#d9481f", "O seu estilo é agressivo: quando algo incomoda, você fala na hora e com força. Ninguém precisa adivinhar o que você sente, e isso tem valor. Baixar um pouco o volume, sem mudar a mensagem, faz as pessoas ouvirem ainda melhor o que você tem a dizer."),
  estilo(PAG, "Passivo-agressivo", "O recado vem nas entrelinhas", "#8a6cb0", "O seu estilo é passivo-agressivo: em vez de dizer de frente o que incomodou, o recado aparece numa indireta, num \"ok.\" seco ou numa ironia. Normalmente é medo de conflito com um pouco de mágoa junto. Experimentar falar direto, com calma, costuma resolver mais rápido e doer menos."),
];

export const COMUNICACAO_PERGUNTAS: Pergunta[] = [
  q("credito", "Alguém leva o crédito por uma ideia sua.", [
    [ASS, "Falo com calma: \"Essa ideia foi minha, queria deixar isso claro.\""],
    [PAS, "Deixo para lá, não vale a confusão."],
    [AGR, "Digo na frente de todo mundo que a ideia foi roubada."],
    [PAG, "Fico quiet{a}, mas solto umas indiretas o resto da semana."],
  ]),
  q("pedido", "O seu pedido no restaurante veio errado.", [
    [ASS, "Chamo o garçom e peço com educação para trocar."],
    [PAS, "Como assim mesmo, não quero incomodar."],
    [AGR, "Reclamo alto e peço para falar com o gerente."],
    [PAG, "Como, mas deixo uma avaliação bem azeda depois."],
  ]),
  q("atraso", "Um amigo sempre se atrasa.", [
    [ASS, "Digo que me incomoda e combinamos um horário que funcione."],
    [PAS, "Espero, como sempre, sem falar nada."],
    [AGR, "Dou uma bronca assim que ele chega."],
    [PAG, "Da próxima vez, chego mais atrasad{a} ainda, para ele ver como é."],
  ]),
  q("favor", "Te pedem um favor que você não quer fazer.", [
    [ASS, "Digo não com gentileza, sem inventar desculpa."],
    [PAS, "Digo sim e fico me arrependendo depois."],
    [AGR, "Respondo seco: \"Claro que não.\""],
    [PAG, "Digo sim e faço de qualquer jeito."],
  ]),
  q("grupo", "No grupo de mensagens, alguém discorda de você.", [
    [ASS, "Explico o meu ponto e pergunto o dele."],
    [PAS, "Apago o que escrevi."],
    [AGR, "Respondo em letras maiúsculas."],
    [PAG, "Mando só \"ok.\", com ponto final."],
  ]),
  q("chateado", "Quando você está chatead{a} com alguém…", [
    [ASS, "Falo direto com a pessoa assim que me acalmo."],
    [PAS, "Guardo para mim até passar."],
    [AGR, "Explodo na hora."],
    [PAG, "Fico mais fri{a}, mas digo que está tudo bem."],
  ]),
  q("interrompem", "Te interrompem enquanto você fala.", [
    [ASS, "\"Só um minuto, deixa eu terminar.\""],
    [PAS, "Paro e não volto mais ao assunto."],
    [AGR, "Falo mais alto até a pessoa parar."],
    [PAG, "Depois comento: \"Ah, achei que ninguém queria me ouvir.\""],
  ]),
  q("vizinho", "O vizinho faz barulho tarde da noite.", [
    [ASS, "Bato lá no dia seguinte e converso."],
    [PAS, "Coloco tampão no ouvido e aguento."],
    [AGR, "Bato na parede e grito na hora."],
    [PAG, "Deixo um bilhete anônimo bem irônico."],
  ]),
  q("jeito", "Como costumam descrever o seu jeito de falar?", [
    [ASS, "Direto, mas respeitoso."],
    [PAS, "Tranquilo até demais."],
    [AGR, "Intenso, às vezes demais."],
    [PAG, "Cheio de ironia."],
  ]),
  q("critica", "Alguém te faz uma crítica injusta.", [
    [ASS, "Escuto e explico com o que não concordo."],
    [PAS, "Peço desculpas mesmo sem achar que errei."],
    [AGR, "Devolvo a crítica na hora, em dobro."],
    [PAG, "Agradeço sorrindo e nunca mais esqueço."],
  ]),
  q("tarefas", "Na hora de dividir as tarefas da casa…", [
    [ASS, "Proponho uma divisão justa e converso se alguém não cumprir."],
    [PAS, "Acabo fazendo a parte de todo mundo."],
    [AGR, "Cobro alto quem não fez."],
    [PAG, "Deixo a louça do outro separada, bem à vista."],
  ]),
  q("frase", "Qual frase é a sua cara?", [
    [ASS, "\"Eu sinto, eu preciso, eu prefiro.\""],
    [PAS, "\"Tanto faz, você que sabe.\""],
    [AGR, "\"Do meu jeito ou nada.\""],
    [PAG, "\"Tudo bem… se é isso que você quer.\""],
  ]),
];

export const COMUNICACAO: TesteDef = {
  id: "comunicacao",
  titulo: "Estilo de comunicação",
  pergunta: "Qual é o seu estilo de comunicação?",
  descricao: "Assertivo, passivo, agressivo ou passivo-agressivo: descubra como você fala (e cala) quando algo te incomoda.",
  emoji: "",
  cor: "#3a9a8a",
  formato: "categorias",
  grupo: "emocoes",
  usaGenero: true,
  categorias: COMUNICACAO_CATEGORIAS,
  aviso: "Teste só para diversão, não é diagnóstico. Os quatro estilos de comunicação são um modelo conhecido; os textos foram escritos para o site.",
  montar: (rand) => montarCategorias(COMUNICACAO_PERGUNTAS, rand),
  calcular: calcularSimples(COMUNICACAO_CATEGORIAS.map((c) => c.key)),
};
