/**
 * Teste "Qual é a sua sombra psicológica?" Formato "categorias".
 * Perguntas originais: 12 perguntas × 4 opções, cada sombra aparece 8 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { montarCategorias, type Pergunta, type TesteDef } from "./comum";
import { calcularSimples, fabricaResultado, perguntaSimples as q } from "./simples";

const CRI = "critico", CON = "controlador", CAR = "carente", ORG = "orgulhoso", MED = "medroso", REB = "rebelde";

/** Ilustrações já salvas em public/images/testes/sombra/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>(["critico", "controlador", "carente", "orgulhoso", "medroso", "rebelde"]);
const sombra = fabricaResultado("sombra", IMAGENS);

export const SOMBRA_CATEGORIAS = [
  sombra(CRI, "O Crítico", "A voz que nunca acha bom o bastante", "#7a8a9a", "A sua sombra é o Crítico: uma voz interna exigente, que repara no que falta antes de ver o que já está ótimo, em você e nos outros. Ela nasceu da vontade de fazer tudo bem feito. Quando aparecer, experimente responder como responderia a um amigo: com carinho e um pouco de paciência."),
  sombra(CON, "O Controlador", "Se eu cuidar de tudo, nada dá errado", "#2f6fc0", "A sua sombra é o Controlador: quando a vida fica incerta, você tenta segurar todas as pontas, planejar cada detalhe e fazer do seu jeito. No fundo, é uma forma de se sentir segur{a}. Soltar um pouquinho, e ver que o mundo continua de pé, pode ser um alívio."),
  sombra(CAR, "O Carente", "Me vê, me escolhe, fica", "#e0708a", "A sua sombra é o Carente: a parte de você que precisa muito sentir que importa, que foi lembrad{a}, que não vai ser deixad{a} de lado. É um coração grande pedindo cuidado. Quanto mais você mesm{a} se der esse cuidado, mais leve fica pedir aos outros."),
  sombra(ORG, "O Orgulhoso", "Eu não preciso de ninguém", "#c9a227", "A sua sombra é o Orgulhoso: aquela parte que não quer dar o braço a torcer, que tem dificuldade de pedir ajuda ou de admitir um erro. Ela existe para proteger a sua força. E você é forte mesmo, forte o bastante para dizer \"errei\" e \"preciso de você\" de vez em quando."),
  sombra(MED, "O Medroso", "E se der tudo errado?", "#7a5cc8", "A sua sombra é o Medroso: a voz que imagina todos os cenários ruins antes de você tentar. Ela quer te proteger de se machucar. Agradeça o cuidado e dê um passinho mesmo assim: na maioria das vezes, o que acontece é muito mais gentil do que o que ela imaginou."),
  sombra(REB, "O Rebelde", "Ninguém manda em mim", "#d9481f", "A sua sombra é o Rebelde: quando alguém tenta te dizer o que fazer, alguma coisa em você quer fazer o contrário. Isso nasce de um amor enorme pela liberdade. Escolher quando vale a pena brigar, e quando é só teimosia, deixa essa força ainda mais bonita."),
];

/** Combinações de cada pergunta montadas para que cada sombra apareça exatamente 8 vezes. */
export const SOMBRA_PERGUNTAS: Pergunta[] = [
  q("irrita", "O que mais te irrita nos outros?", [
    [CAR, "Quando me ignoram."],
    [ORG, "Quando alguém se acha melhor do que eu."],
    [MED, "Quando me colocam num risco sem avisar."],
    [REB, "Quando alguém tenta mandar em mim."],
  ]),
  q("dia-ruim", "Num dia ruim, você…", [
    [CRI, "Encontro defeito em tudo, inclusive em mim."],
    [CON, "Quero que tudo saia exatamente do meu jeito."],
    [MED, "Fico imaginando tudo o que pode dar errado."],
    [REB, "Faço o contrário do que esperam de mim."],
  ]),
  q("admitir", "O que você tem mais dificuldade de admitir?", [
    [CRI, "Que às vezes julgo antes de entender."],
    [CON, "Que não consigo largar o controle."],
    [CAR, "Que preciso muito de atenção."],
    [ORG, "Que errei."],
  ]),
  q("grupo", "Num trabalho em grupo, o seu lado difícil aparece quando…", [
    [CON, "Alguém faz a parte dele de um jeito diferente do meu."],
    [ORG, "Ninguém reconhece a minha contribuição."],
    [MED, "Preciso apresentar na frente de todo mundo."],
    [REB, "Inventam regras que não fazem sentido."],
  ]),
  q("pensou", "Qual destas frases você já pensou e não disse?", [
    [CRI, "Eu faria muito melhor."],
    [CAR, "Por que ninguém me chamou?"],
    [ORG, "Eu não preciso de ninguém."],
    [REB, "Ninguém manda em mim."],
  ]),
  q("afasta", "Quando alguém que você ama se afasta um pouco…", [
    [CRI, "Começo a reparar em tudo o que essa pessoa faz de errado."],
    [CON, "Quero saber onde está, com quem e por quê."],
    [CAR, "Mando mensagem atrás de mensagem."],
    [MED, "Já imagino que vou ser deixad{a}."],
  ]),
  q("planos", "Mudaram os planos em cima da hora. Você…", [
    [CON, "Fico incomodad{a}: eu tinha tudo planejado."],
    [CAR, "Fico chatead{a} se não me avisaram primeiro."],
    [MED, "Fico ansios{a} com o que vem pela frente."],
    [REB, "Adoro: planos foram feitos para mudar."],
  ]),
  q("esconde", "O que você mais esconde?", [
    [CRI, "O quanto me cobro."],
    [CAR, "O quanto preciso que gostem de mim."],
    [ORG, "As minhas fraquezas."],
    [MED, "Os meus medos."],
  ]),
  q("conflito", "Num conflito, você tende a…", [
    [CRI, "Apontar os erros da outra pessoa."],
    [CON, "Querer decidir como vai ser resolvido."],
    [ORG, "Não dar o braço a torcer."],
    [REB, "Bater de frente com quem tem autoridade."],
  ]),
  q("vulneravel", "O que te deixa mais vulnerável?", [
    [CON, "Não saber o que vai acontecer."],
    [CAR, "Ficar sozinh{a}."],
    [ORG, "Precisar pedir ajuda."],
    [REB, "Alguém me dizendo o que fazer."],
  ]),
  q("elogio", "Quando você recebe um elogio…", [
    [CRI, "Penso logo no que ainda não está bom."],
    [CAR, "Fico feliz e queria ouvir mais."],
    [MED, "Tenho medo de não conseguir manter."],
    [REB, "Dou de ombros: não faço nada para agradar ninguém."],
  ]),
  q("pior", "Na sua cabeça, a pior coisa seria…", [
    [CRI, "Entregar algo malfeito."],
    [CON, "Perder o controle da situação."],
    [ORG, "Passar vergonha na frente dos outros."],
    [MED, "Arriscar e dar tudo errado."],
  ]),
];

export const SOMBRA: TesteDef = {
  id: "sombra",
  titulo: "Sombra psicológica",
  pergunta: "Qual é a sua sombra?",
  descricao: "O Crítico, o Controlador, o Carente, o Orgulhoso, o Medroso ou o Rebelde: conheça o lado que aparece quando você não está nos seus melhores dias.",
  emoji: "",
  cor: "#5a4a7a",
  formato: "categorias",
  grupo: "emocoes",
  usaGenero: true,
  categorias: SOMBRA_CATEGORIAS,
  aviso: "Teste só para diversão, não é diagnóstico. Inspirado na ideia de sombra de Carl Jung; os textos foram escritos para o site.",
  montar: (rand) => montarCategorias(SOMBRA_PERGUNTAS, rand),
  calcular: calcularSimples(SOMBRA_CATEGORIAS.map((c) => c.key)),
};
