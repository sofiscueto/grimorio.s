/**
 * Teste "Qual seria a sua facção?" (universo de Divergente). Formato "categorias".
 * Perguntas originais: 15 perguntas × 5 opções, uma de cada facção (cada facção aparece 15 vezes).
 * Regra extra: se o 1º e o 2º lugar ficarem com diferença de até 1 ponto, o resultado é "Divergente"
 * e as duas facções ficam guardadas em extra.entre.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const ABN = "abnegacao", AMI = "amizade", AUD = "audacia", FRA = "franqueza", ERU = "erudicao";

/** Uma opção para cada facção, na ordem: Abnegação, Amizade, Audácia, Franqueza, Erudição. */
const cinco = (id: string, text: string, [abn, ami, aud, fra, eru]: [string, string, string, string, string]): Pergunta => ({
  id,
  text,
  options: [
    { label: abn, pesos: { [ABN]: 1 } },
    { label: ami, pesos: { [AMI]: 1 } },
    { label: aud, pesos: { [AUD]: 1 } },
    { label: fra, pesos: { [FRA]: 1 } },
    { label: eru, pesos: { [ERU]: 1 } },
  ],
});

export const DIVERGENTE_CATEGORIAS: Categoria[] = [
  {
    key: ABN,
    imagem: "/images/testes/divergente/abnegacao.png",
    name: "Abnegação",
    sub: "Os altruístas",
    emoji: "🤲",
    color: "#9a8f80",
    description: "Você pensa nos outros antes de pensar em si. Simplicidade, generosidade e uma vontade genuína de servir, sem precisar de aplauso.",
  },
  {
    key: AMI,
    imagem: "/images/testes/divergente/amizade.png",
    name: "Amizade",
    sub: "Os pacíficos",
    emoji: "🌻",
    color: "#e0a526",
    description: "Você traz paz por onde passa. Acolhimento, alegria e o talento de fazer todo mundo se sentir em casa, mesmo em dias difíceis.",
  },
  {
    key: AUD,
    imagem: "/images/testes/divergente/audacia.png",
    name: "Audácia",
    sub: "Os corajosos",
    emoji: "🔥",
    color: "#e0482d",
    description: "Você encara o medo de frente. Adrenalina, ação e a coragem de pular primeiro, principalmente quando alguém precisa de proteção.",
  },
  {
    key: FRA,
    imagem: "/images/testes/divergente/franqueza.png",
    name: "Franqueza",
    sub: "Os honestos",
    emoji: "⚖️",
    color: "#6b7a8c",
    description: "Você diz a verdade, mesmo quando ela incomoda. Transparência, senso de justiça e nenhuma paciência para jogos e meias-palavras.",
  },
  {
    key: ERU,
    imagem: "/images/testes/divergente/erudicao.png",
    name: "Erudição",
    sub: "Os inteligentes",
    emoji: "📘",
    color: "#2f6fd8",
    description: "Você quer entender tudo. Curiosidade, lógica e estudo: para você, conhecimento é a melhor ferramenta para resolver qualquer problema.",
  },
];

export const DIVERGENTE_ESPECIAL: Categoria = {
  key: "divergente",
  imagem: "/images/testes/divergente/divergente.png",
  name: "Divergente",
  sub: "Não cabe numa facção só",
  emoji: "🧩",
  color: "#8e6cf0",
  description: "Duas facções empataram dentro de você, e isso é raro. Você pensa de mais de um jeito, não se deixa encaixar e enxerga saídas que os outros não veem.",
};

export const DIVERGENTE_PERGUNTAS: Pergunta[] = [
  cinco("compras", "Alguém deixa cair as compras no meio da rua. Você…", [
    "Paro na hora para ajudar a juntar tudo.",
    "Ajudo e já puxo conversa, rindo da situação.",
    "Corro atrás da laranja que rolou para o meio dos carros.",
    "Aviso que a sacola está rasgada e vai acontecer de novo.",
    "Penso qual seria o jeito mais esperto de carregar tudo aquilo.",
  ]),
  cinco("valor", "Qual valor é o mais importante para você?", [
    "Pensar nos outros antes de mim.",
    "Viver em paz com todo mundo.",
    "Ter coragem de agir.",
    "Dizer sempre a verdade.",
    "Entender como as coisas funcionam.",
  ]),
  cinco("grupo", "Num trabalho em grupo, você…", [
    "Faço a parte que ninguém quer fazer.",
    "Garanto que todo mundo se dê bem.",
    "Tomo a frente e assumo os riscos.",
    "Digo o que está ruim, mesmo que doa.",
    "Pesquiso tudo e monto o plano.",
  ]),
  cinco("sabado", "Qual seria o seu sábado ideal?", [
    "Ajudar num projeto voluntário.",
    "Um piquenique com os amigos no parque.",
    "Tirolesa, escalada ou qualquer coisa com adrenalina.",
    "Uma boa discussão sobre um assunto polêmico.",
    "Uma tarde inteira numa biblioteca ou museu.",
  ]),
  cinco("frase", "Qual frase mais combina com você?", [
    "\"O que eu posso fazer por você?\"",
    "\"Vamos resolver isso numa boa.\"",
    "\"Está com medo? Então vamos.\"",
    "\"Prefiro uma verdade dura a uma mentira gentil.\"",
    "\"Deixa eu pesquisar antes de responder.\"",
  ]),
  cinco("medo", "Qual é o seu maior medo?", [
    "Ser egoísta sem perceber.",
    "Ver as pessoas que eu amo brigando.",
    "Travar na hora em que mais precisarem de mim.",
    "Descobrir que mentiram para mim a vida inteira.",
    "Não entender o que está acontecendo.",
  ]),
  cinco("carteira", "Você acha uma carteira cheia de dinheiro. O que faz?", [
    "Devolvo e recuso qualquer recompensa.",
    "Devolvo e ainda convido a pessoa para um café.",
    "Saio atrás do dono pela cidade, nem que leve o dia todo.",
    "Devolvo e conto exatamente onde e como achei.",
    "Uso as pistas de dentro da carteira para descobrir quem é o dono.",
  ]),
  cinco("casa", "Onde você escolheria morar?", [
    "Numa casa simples, só com o necessário.",
    "Numa fazenda cheia de gente e de comida.",
    "No alto de um prédio, com vista para a cidade inteira.",
    "No centro, perto de tudo o que acontece.",
    "Numa casa com uma biblioteca enorme.",
  ]),
  cinco("injustica", "Como você reage a uma injustiça?", [
    "Ofereço ajuda a quem foi prejudicado.",
    "Tento conversar e acalmar os dois lados.",
    "Enfrento quem causou, na hora.",
    "Falo em voz alta para todo mundo saber.",
    "Junto provas antes de fazer qualquer coisa.",
  ]),
  cinco("elogio", "Qual elogio te deixaria mais feliz?", [
    "\"Você pensa em todo mundo.\"",
    "\"Perto de você tudo fica leve.\"",
    "\"Você não tem medo de nada.\"",
    "\"Você é a pessoa mais sincera que eu conheço.\"",
    "\"Você sabe de tudo!\"",
  ]),
  cinco("discussao", "Numa discussão, você…", [
    "Cedo para que a outra pessoa fique bem.",
    "Procuro um meio-termo que agrade a todos.",
    "Não recuo.",
    "Falo tudo o que penso, sem filtro.",
    "Uso fatos e argumentos.",
  ]),
  cinco("profissao", "Qual destes trabalhos você escolheria?", [
    "Ajudar famílias num abrigo.",
    "Plantar e colher alimentos para a cidade.",
    "Combater incêndios.",
    "Julgar casos num tribunal.",
    "Pesquisar curas num laboratório.",
  ]),
  cinco("hora", "Você ganhou uma hora livre. O que faz?", [
    "Ligo para alguém que está passando por um momento difícil.",
    "Toco violão e canto com quem estiver por perto.",
    "Vou correr ou praticar algum esporte radical.",
    "Escrevo o que penso sobre algo que me incomodou.",
    "Leio sobre um assunto novo.",
  ]),
  cinco("jamais", "O que você jamais faria?", [
    "Pegar o último pedaço sem oferecer a ninguém.",
    "Guardar rancor por muito tempo.",
    "Fugir de um desafio.",
    "Mentir para me livrar de uma enrascada.",
    "Dar opinião sobre algo que não estudei.",
  ]),
  cinco("objeto", "No teste de aptidão, cinco objetos estão numa mesa. Qual você pega?", [
    "Um cobertor, para dar a quem estiver com frio.",
    "Uma cesta de frutas para dividir.",
    "Uma faca afiada.",
    "Um espelho, que mostra as coisas como elas são.",
    "Um livro com a resposta para tudo.",
  ]),
];

export const DIVERGENTE: TesteDef = {
  id: "divergente",
  titulo: "Divergente",
  pergunta: "Qual seria a sua facção?",
  descricao: "Abnegação, Amizade, Audácia, Franqueza ou Erudição. E, se duas empatarem dentro de você, talvez você seja Divergente.",
  emoji: "🧩",
  cor: "#e0482d",
  formato: "categorias",
  grupo: "universo",
  categorias: DIVERGENTE_CATEGORIAS,
  especiais: [DIVERGENTE_ESPECIAL],
  aviso: "Não tem relação com Veronica Roth nem com a Lionsgate. Divergente pertence aos seus donos.",
  montar: (rand) => montarCategorias(DIVERGENTE_PERGUNTAS, rand),
  calcular: (escolhas) => {
    const { result, second, scores, pontos } = calcularCategorias(escolhas, DIVERGENTE_CATEGORIAS.map((c) => c.key));
    // 1º e 2º com diferença de até 1 ponto: Divergente, entre as duas facções
    if (pontos[result] - pontos[second] <= 1) return { result: DIVERGENTE_ESPECIAL.key, second: result, scores, extra: { entre: `${result},${second}` } };
    return { result, second, scores };
  },
};
