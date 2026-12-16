/**
 * Teste "Qual é o seu estilo de apego?" Formato "escala".
 * Frases originais em primeira pessoa: 6 por estilo (uma invertida em cada), 24 no total.
 * Cada estilo ganha o próprio nível de 0 a 100% (ver escala-niveis.ts) e o resultado mostra os quatro.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { embaralhar, opcoesEscala, type Pergunta, type TesteDef } from "./comum";
import { calcularNiveis } from "./escala-niveis";
import { fabricaResultado } from "./simples";

const SEG = "seguro", ANS = "ansioso", EVI = "evitativo", DES = "desorganizado";
const KEYS = [SEG, ANS, EVI, DES];

/** Ilustrações já salvas em public/images/testes/apego/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([SEG, ANS, EVI, DES]);
const estilo = fabricaResultado("apego", IMAGENS);

export const APEGO_CATEGORIAS = [
  estilo(SEG, "Seguro", "Perto sem medo, longe sem aflição", "#3fa86a", "O seu estilo que mais aparece é o seguro. Você consegue se aproximar das pessoas sem medo de perder quem ama e também fica bem no seu próprio espaço. Pede ajuda quando precisa, fala do que sente e confia que um silêncio não quer dizer o fim. É um porto calmo para quem está por perto."),
  estilo(ANS, "Ansioso", "Coração que ama em voz alta", "#e0708a", "O seu estilo que mais aparece é o ansioso. Você ama com tudo e sente cada pequena distância como um alarme. Uma mensagem sem resposta pesa, e ouvir que está tudo bem faz muita diferença. Essa sensibilidade também é o que te faz tão [atenta|atento|atente] e [carinhosa|carinhoso|carinhose]: só lembre que você merece calma, não só confirmação."),
  estilo(EVI, "Evitativo", "Independência em primeiro lugar", "#4a8fe0", "O seu estilo que mais aparece é o evitativo. Você valoriza muito o seu espaço, prefere resolver as coisas [sozinha|sozinho|sozinhe] e às vezes dá um passo atrás quando tudo fica próximo demais. Não é falta de carinho: é o seu jeito de se proteger. Aos pouquinhos, deixar alguém chegar perto pode ser mais leve do que parece."),
  estilo(DES, "Desorganizado", "Entre a vontade de ficar e a de ir", "#8a6cb0", "O seu estilo que mais aparece é o desorganizado. Você quer muito estar perto das pessoas e, ao mesmo tempo, isso às vezes assusta. Os sentimentos mudam rápido e confiar pode ser difícil, mesmo com quem nunca te decepcionou. Isso fala de quanto você já sentiu, não de quem você é: com gente segura por perto, esse vai e vem vai se acalmando."),
];

const frase = (id: string, text: string, chave: string, sinal: 1 | -1 = 1): Pergunta => ({ id, text, options: opcoesEscala(chave, sinal) });

/** Itens com -1 são invertidos: concordar tira ponto do estilo. */
export const APEGO_FRASES: Pergunta[] = [
  frase("s1", "Acho fácil me aproximar das pessoas.", SEG),
  frase("s2", "Quando alguém de quem gosto demora para responder, não acho que fiz algo errado.", SEG),
  frase("s3", "Consigo pedir ajuda quando preciso.", SEG),
  frase("s4", "Me sinto bem tanto junto de quem amo quanto [sozinha|sozinho|sozinhe].", SEG),
  frase("s5", "Consigo falar do que sinto sem medo de afastar a pessoa.", SEG),
  frase("s6", "Espero que, cedo ou tarde, as pessoas me deixem na mão.", SEG, -1),
  frase("a1", "Fico pensando se as pessoas gostam de mim tanto quanto eu gosto delas.", ANS),
  frase("a2", "Uma mensagem sem resposta me deixa [inquieta|inquieto|inquiete].", ANS),
  frase("a3", "Preciso ouvir com frequência que está tudo bem entre nós.", ANS),
  frase("a4", "Tenho medo de ser [deixada|deixado|deixade] de lado.", ANS),
  frase("a5", "Quando alguém se afasta um pouco, já imagino o pior.", ANS),
  frase("a6", "Fico [tranquila|tranquilo|tranquile] mesmo passando dias sem notícias de quem amo.", ANS, -1),
  frase("e1", "Prefiro resolver as coisas [sozinha|sozinho|sozinhe] a depender de alguém.", EVI),
  frase("e2", "Quando uma relação fica muito próxima, sinto vontade de dar um passo atrás.", EVI),
  frase("e3", "Acho difícil falar dos meus sentimentos.", EVI),
  frase("e4", "Preciso muito do meu espaço, mesmo num relacionamento.", EVI),
  frase("e5", "Fico desconfortável quando alguém precisa demais de mim.", EVI),
  frase("e6", "Gosto de dividir tudo com as pessoas próximas.", EVI, -1),
  frase("d1", "Quero muito estar perto das pessoas, mas isso também me assusta.", DES),
  frase("d2", "Às vezes me aproximo e logo depois me afasto, sem saber bem por quê.", DES),
  frase("d3", "O que sinto pelas pessoas próximas muda muito de um dia para o outro.", DES),
  frase("d4", "Tenho dificuldade de confiar, mesmo em quem nunca me decepcionou.", DES),
  frase("d5", "Quando alguém se aproxima, fico entre a vontade de ficar e a de fugir.", DES),
  frase("d6", "Sei bem o que espero de uma relação, e isso não muda com o humor do dia.", DES, -1),
];

export const APEGO: TesteDef = {
  id: "apego",
  titulo: "Estilo de apego",
  pergunta: "Qual é o seu estilo de apego?",
  descricao: "Seguro, ansioso, evitativo ou desorganizado: veja quanto cada estilo aparece no seu jeito de se ligar às pessoas.",
  emoji: "",
  cor: "#d4689a",
  formato: "escala",
  grupo: "emocoes",
  usaGenero: true,
  categorias: APEGO_CATEGORIAS,
  aviso: "Teste só para diversão, não é diagnóstico. Inspirado na teoria do apego, com frases escritas para o site.",
  montar: (rand) => embaralhar(APEGO_FRASES, rand),
  calcular: (escolhas, gender) => ({ ...calcularNiveis(escolhas, KEYS, 6), ...(gender ? { extra: { genero: gender } } : {}) }),
};
