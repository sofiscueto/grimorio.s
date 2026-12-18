/**
 * Teste "Qual é o seu elemento espiritual?" Formato "categorias".
 * Perguntas originais: 12 perguntas × 5 opções, uma de cada elemento (cada um aparece 12 vezes).
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { montarCategorias, type Pergunta, type TesteDef } from "./comum";
import { calcularSimples, fabricaResultado, perguntaSimples as q } from "./simples";

const FOG = "fogo", AGU = "agua", TER = "terra", AR = "ar", ETE = "eter";

/** Ilustrações já salvas em public/images/testes/elemento/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([FOG, AGU, TER, AR, ETE]);
const elemento = fabricaResultado("elemento", IMAGENS);

export const ELEMENTO_CATEGORIAS = [
  elemento(FOG, "Fogo", "Paixão e ação", "#d9481f", "O seu elemento é fogo: paixão, coragem e ação. Você se acende rápido, inspira os outros e transforma tudo o que toca. Só lembre de não se queimar no caminho."),
  elemento(AGU, "Água", "Emoção e intuição", "#2a7ac0", "O seu elemento é água: emoção, intuição e adaptação. Você sente fundo, se molda às situações e tem uma força que parece calma, mas move montanhas com o tempo."),
  elemento(TER, "Terra", "Raiz e constância", "#7a6a3a", "O seu elemento é terra: estabilidade, paciência e cuidado. Você é raiz para quem está perto, constrói com calma e faz as coisas crescerem de verdade."),
  elemento(AR, "Ar", "Ideias e liberdade", "#9ac0d8", "O seu elemento é ar: ideias, curiosidade e liberdade. Você pensa rápido, conversa sobre tudo e não aguenta ficar [presa|preso|prese] num lugar só por muito tempo."),
  elemento(ETE, "Éter", "O espírito que une tudo", "#8a6cd0", "O seu elemento é éter, o quinto elemento: espírito, conexão e mistério. Você sente que tudo está ligado, busca sentido nas coisas e tem um pé neste mundo e outro em algum lugar além."),
];

export const ELEMENTO_PERGUNTAS: Pergunta[] = [
  q("energia", "Como é a sua energia?", [
    [FOG, "Intensa e contagiante."],
    [AGU, "Profunda e sensível."],
    [TER, "Calma e firme."],
    [AR, "Leve e inquieta."],
    [ETE, "Difícil de explicar: só sinto."],
  ]),
  q("lugar", "Onde você se recarrega?", [
    [FOG, "Perto de uma fogueira."],
    [AGU, "No mar ou numa cachoeira."],
    [TER, "Numa horta ou numa floresta."],
    [AR, "No alto de uma montanha, com vento no rosto."],
    [ETE, "Olhando as estrelas."],
  ]),
  q("decisao", "Duas opções boas e pouco tempo. Como você escolhe?", [
    [FOG, "No impulso."],
    [AGU, "Pelo que eu sinto."],
    [TER, "Com calma e segurança."],
    [AR, "Pensando em todas as possibilidades."],
    [ETE, "Esperando um sinal."],
  ]),
  q("amizade", "Que tipo de amig{a} você é?", [
    [FOG, "Quem levanta todo mundo."],
    [AGU, "Quem entende sem palavras."],
    [TER, "Quem está sempre ali."],
    [AR, "Quem traz ideia nova."],
    [ETE, "Quem fala do que ninguém fala."],
  ]),
  q("raiva", "Alguém passou dos limites com você. E agora?", [
    [FOG, "Explodo e logo passa."],
    [AGU, "Choro, e depois passa."],
    [TER, "Demoro, mas quando fico é para valer."],
    [AR, "Falo, falo, falo até esvaziar."],
    [ETE, "Me afasto e medito."],
  ]),
  q("hora", "Qual é a sua hora do dia?", [
    [FOG, "Meio-dia."],
    [AGU, "Fim de tarde, perto do mar."],
    [TER, "Manhã cedo."],
    [AR, "Qualquer hora com vento."],
    [ETE, "Madrugada."],
  ]),
  q("medo", "O que apagaria a sua luz?", [
    [FOG, "Uma vida morna."],
    [AGU, "Não ser compreendid{a}."],
    [TER, "Perder o chão."],
    [AR, "Ficar [presa|preso|prese]."],
    [ETE, "Uma vida sem sentido."],
  ]),
  q("talento", "O que você faz melhor do que quase todo mundo?", [
    [FOG, "Motivar."],
    [AGU, "Acolher."],
    [TER, "Construir."],
    [AR, "Comunicar."],
    [ETE, "Intuir."],
  ]),
  q("presente", "Um presente que tem a sua cara:", [
    [FOG, "Uma vela aromática."],
    [AGU, "Uma concha."],
    [TER, "Uma planta."],
    [AR, "Um móbile de vento."],
    [ETE, "Um cristal."],
  ]),
  q("lema", "Qual destas frases você levaria para a vida?", [
    [FOG, "\"Quem não arrisca, não petisca.\""],
    [AGU, "\"Água mole em pedra dura…\""],
    [TER, "\"Devagar se vai ao longe.\""],
    [AR, "\"O mundo é grande demais para ficar parad{a}.\""],
    [ETE, "\"Tudo está conectado.\""],
  ]),
  q("crise", "Numa crise, você é quem…", [
    [FOG, "Age primeiro."],
    [AGU, "Consola."],
    [TER, "Mantém a calma."],
    [AR, "Encontra uma saída criativa."],
    [ETE, "Diz que tudo vai fazer sentido depois."],
  ]),
  q("estacao", "Em que época do ano você se sente melhor?", [
    [FOG, "Verão."],
    [AGU, "Estação das chuvas."],
    [TER, "Outono."],
    [AR, "Primavera."],
    [ETE, "Inverno, com céu estrelado."],
  ]),
];

export const ELEMENTO: TesteDef = {
  id: "elemento",
  titulo: "Elemento espiritual",
  pergunta: "Qual é o seu elemento espiritual?",
  descricao: "Fogo, água, terra, ar ou éter: descubra qual dos cinco elementos move o seu espírito.",
  emoji: "",
  cor: "#8a6cd0",
  formato: "categorias",
  grupo: "mistico",
  usaGenero: true,
  categorias: ELEMENTO_CATEGORIAS,
  aviso: "Inspirado na ideia antiga dos cinco elementos; é só uma brincadeira.",
  montar: (rand) => montarCategorias(ELEMENTO_PERGUNTAS, rand),
  calcular: calcularSimples(ELEMENTO_CATEGORIAS.map((c) => c.key)),
};
