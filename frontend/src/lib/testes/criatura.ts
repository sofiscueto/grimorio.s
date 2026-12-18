/**
 * Teste "Qual criatura sobrenatural você seria?" Formato "categorias".
 * Perguntas originais: 12 perguntas × 4 opções, cada criatura aparece 6 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { montarCategorias, type Pergunta, type TesteDef } from "./comum";
import { calcularSimples, fabricaResultado, perguntaSimples as q } from "./simples";

const VAM = "vampiro", LOB = "lobisomem", BRU = "bruxa", FAN = "fantasma", FAD = "fada", SER = "sereia", DEM = "demonio", ANJ = "anjo";

/** Ilustrações já salvas em public/images/testes/criatura/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>(["vampiro", "lobisomem", "bruxa", "fantasma", "fada", "sereia", "demonio", "anjo"]);
const criatura = fabricaResultado("criatura", IMAGENS);

export const CRIATURA_CATEGORIAS = [
  criatura(VAM, "Vampiro", "Elegância eterna", "#8b1a2b", "Você seria vampiro: elegante, misterios{a} e com um charme que atravessa séculos. Ama a noite, as coisas antigas e bonitas, e guarda os seus sentimentos a sete chaves, até alguém especial aparecer."),
  criatura(LOB, "Lobisomem", "Lealdade selvagem", "#7a5a3a", "Você seria lobisomem: leal, intens{a} e [protetora|protetor|protetore] da sua matilha. Tem um lado selvagem que aparece quando mexem com quem você ama, e um coração quente que não abandona ninguém."),
  criatura(BRU, "Bruxa", "Magia nas próprias mãos", "#5a2a8a", "Você seria bruxa: sábi{a}, independente e conectad{a} com a natureza e a intuição. Faz as coisas acontecerem do seu jeito, com ervas, velas e muita força de vontade."),
  criatura(FAN, "Fantasma", "Presença que fica", "#a0b0c0", "Você seria fantasma: nostálgic{a}, [observadora|observador|observadore] e profund{a}. Percebe o que ninguém percebe, guarda histórias antigas e tem uma presença suave que todo mundo sente, mesmo quando você está quiet{a}."),
  criatura(FAD, "Fada", "Brilho travesso", "#7ac08a", "Você seria fada: leve, criativ{a} e um pouquinho travess{a}. Ama a natureza, as coisas pequenas e delicadas, e espalha encanto (e algumas confusões) por onde voa."),
  criatura(SER, "Sereia", "Encanto do fundo do mar", "#2a8aa0", "Você seria sereia: [encantadora|encantador|encantadore], livre e de emoções profundas como o oceano. A sua voz e o seu olhar atraem as pessoas, e ninguém consegue te prender por muito tempo."),
  criatura(DEM, "Demônio", "Caos charmoso", "#b0201a", "Você seria demônio (dos charmosos): ousad{a}, [provocadora|provocador|provocadore] e cheio de atitude. Adora quebrar regras, fazer propostas irrecusáveis e mostrar que o perigo também pode ser divertido."),
  criatura(ANJ, "Anjo", "Luz que protege", "#e0c870", "Você seria anjo: bondos{a}, [protetora|protetor|protetore] e cheio de luz. Cuida das pessoas sem que elas percebam, acredita no bem e aparece exatamente quando alguém mais precisa."),
];

/** Combinações de cada pergunta montadas para que cada criatura apareça exatamente 6 vezes. */
export const CRIATURA_PERGUNTAS: Pergunta[] = [
  q("noite", "Uma noite de lua cheia. O que você faz?", [
    [VAM, "Vou a um baile antigo, de roupa escura."],
    [LOB, "Corro pela floresta com os amigos."],
    [BRU, "Acendo velas e faço um ritual."],
    [FAN, "Caminho por uma casa abandonada."],
  ]),
  q("casa", "Onde você moraria?", [
    [FAD, "Num jardim escondido."],
    [SER, "Numa caverna no fundo do mar."],
    [DEM, "Numa cobertura cheia de luzes vermelhas."],
    [ANJ, "Num lugar alto, perto das nuvens."],
  ]),
  q("defeito", "O que você avisaria a quem fosse morar com você?", [
    [VAM, "Sou orgulhos{a} e um pouco fri{a}."],
    [BRU, "Guardo rancor (e tenho receita para isso)."],
    [FAD, "Faço travessuras demais."],
    [DEM, "Adoro provocar."],
  ]),
  q("amigo", "Que tipo de amigo você é?", [
    [LOB, "Leal até o fim."],
    [FAN, "Aquele que lembra de tudo."],
    [SER, "Encantador, mas difícil de segurar."],
    [ANJ, "Protetor e sempre presente."],
  ]),
  q("medo", "Qual seria a pior maldição para você?", [
    [VAM, "Ficar sozinh{a} para sempre."],
    [LOB, "Perder o controle."],
    [FAD, "Um mundo sem magia."],
    [SER, "Ficar [presa|preso|prese]."],
  ]),
  q("talento", "O seu talento escondido:", [
    [BRU, "Sei fazer chás que curam qualquer coisa."],
    [FAN, "Percebo quando alguém está triste."],
    [DEM, "Convenço qualquer pessoa de qualquer coisa."],
    [ANJ, "Acalmo qualquer ambiente."],
  ]),
  q("roupa", "Qual visual é o seu?", [
    [VAM, "Veludo, renda e tons escuros."],
    [FAN, "Branco, leve e antigo."],
    [FAD, "Cores claras e flores no cabelo."],
    [ANJ, "Tudo claro e dourado."],
  ]),
  q("conflito", "Alguém mexeu com quem você ama.", [
    [LOB, "Viro bicho."],
    [BRU, "A pessoa vai se arrepender (de um jeito misterioso)."],
    [SER, "Atraio a pessoa para longe e deixo ela [perdida|perdido|perdide]."],
    [DEM, "Faço uma proposta que ela não vai conseguir recusar."],
  ]),
  q("lema", "O que estaria escrito no seu brasão?", [
    [VAM, "\"A eternidade é muito tempo para ter pressa.\""],
    [LOB, "\"A matilha vem primeiro.\""],
    [DEM, "\"Regras foram feitas para serem quebradas.\""],
    [ANJ, "\"Sempre existe luz.\""],
  ]),
  q("hora", "Qual é a sua hora?", [
    [BRU, "Meia-noite."],
    [FAN, "Três da manhã."],
    [FAD, "Amanhecer."],
    [SER, "Pôr do sol no mar."],
  ]),
  q("presente", "Que objeto especial você deixaria com alguém que ama?", [
    [VAM, "Uma joia antiga de família."],
    [BRU, "Um amuleto feito por mim."],
    [SER, "Uma pérola."],
    [ANJ, "Uma pena branca, para dar sorte."],
  ]),
  q("festa", "Numa festa, você é…", [
    [LOB, "Quem protege os amigos."],
    [FAN, "Quem ninguém viu chegar."],
    [FAD, "Quem espalha glitter."],
    [DEM, "Quem começa a confusão."],
  ]),
];

export const CRIATURA: TesteDef = {
  id: "criatura",
  titulo: "Criatura sobrenatural",
  pergunta: "Qual criatura sobrenatural você seria?",
  descricao: "Vampiro, lobisomem, bruxa, fantasma, fada, sereia, demônio ou anjo: descubra qual criatura da noite mora em você.",
  emoji: "",
  cor: "#5a2a8a",
  formato: "categorias",
  grupo: "mistico",
  usaGenero: true,
  categorias: CRIATURA_CATEGORIAS,
  aviso: "Inspirado em lendas de vários povos; é só uma brincadeira.",
  montar: (rand) => montarCategorias(CRIATURA_PERGUNTAS, rand),
  calcular: calcularSimples(CRIATURA_CATEGORIAS.map((c) => c.key)),
};
