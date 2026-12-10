/**
 * Teste "Qual seria a sua facção?" (universo de Divergente). Formato "categorias".
 * Perguntas originais: 15 perguntas × 5 opções, uma de cada facção (cada facção aparece 15 vezes).
 * Regra extra: se o 1º e o 2º lugar ficarem com diferença de até 1 ponto, o resultado é "Divergente"
 * e as duas facções ficam guardadas em extra.entre.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const ABN = "abnegacao", AMI = "amizade", AUD = "audacia", FRA = "franqueza", ERU = "erudicao";

const q = (id: string, text: string, ops: [string, string][]): Pergunta => ({
  id,
  text,
  options: ops.map(([k, label]) => ({ label, pesos: { [k]: 1 } })),
});

export const DIVERGENTE_CATEGORIAS: Categoria[] = [
  {
    key: ABN,
    imagem: "/images/testes/divergente/abnegacao.webp",
    name: "Abnegação",
    sub: "Os altruístas",
    emoji: "🤲",
    color: "#9a8f80",
    description: "Você pensa nos outros antes de pensar em si. Simplicidade, generosidade e uma vontade genuína de servir, sem precisar de aplauso.",
  },
  {
    key: AMI,
    imagem: "/images/testes/divergente/amizade.webp",
    name: "Amizade",
    sub: "Os pacíficos",
    emoji: "🌻",
    color: "#e0a526",
    description: "Você traz paz por onde passa. Acolhimento, alegria e o talento de fazer todo mundo se sentir em casa, mesmo em dias difíceis.",
  },
  {
    key: AUD,
    imagem: "/images/testes/divergente/audacia.webp",
    name: "Audácia",
    sub: "Os corajosos",
    emoji: "🔥",
    color: "#e0482d",
    description: "Você encara o medo de frente. Adrenalina, ação e a coragem de pular primeiro, principalmente quando alguém precisa de proteção.",
  },
  {
    key: FRA,
    imagem: "/images/testes/divergente/franqueza.webp",
    name: "Franqueza",
    sub: "Os honestos",
    emoji: "⚖️",
    color: "#6b7a8c",
    description: "Você diz a verdade, mesmo quando ela incomoda. Transparência, senso de justiça e nenhuma paciência para jogos e meias-palavras.",
  },
  {
    key: ERU,
    imagem: "/images/testes/divergente/erudicao.webp",
    name: "Erudição",
    sub: "Os inteligentes",
    emoji: "📘",
    color: "#2f6fd8",
    description: "Você quer entender tudo. Curiosidade, lógica e estudo: para você, conhecimento é a melhor ferramenta para resolver qualquer problema.",
  },
];

export const DIVERGENTE_ESPECIAL: Categoria = {
  key: "divergente",
  imagem: "/images/testes/divergente/divergente.webp",
  name: "Divergente",
  sub: "Não cabe numa facção só",
  emoji: "🧩",
  color: "#8e6cf0",
  description: "Duas facções empataram dentro de você, e isso é raro. Você pensa de mais de um jeito, não se deixa encaixar e enxerga saídas que os outros não veem.",
};

export const DIVERGENTE_PERGUNTAS: Pergunta[] = [
  q("compras", "Você está na fila do mercado com pressa. A pessoa de trás tem só um item.", [
    ["abnegacao", "Deixo passar na frente sem pensar duas vezes."],
    ["franqueza", "Digo que estou com pressa também e explico o porquê."],
    ["amizade", "Puxo conversa, e no fim a gente decide junto quem vai."],
    ["erudicao", "Olho as outras filas e calculo qual anda mais rápido."],
    ["audacia", "Troco de fila na hora e torço para dar certo."],
  ]),
  q("elogio", "Qual elogio mais combina com você?", [
    ["abnegacao", "Você sempre pensa nos outros primeiro."],
    ["franqueza", "Com você eu sei que vou ouvir a verdade."],
    ["amizade", "Do seu lado é impossível brigar."],
    ["erudicao", "Você sabe explicar qualquer coisa."],
    ["audacia", "Você não tem medo de nada."],
  ]),
  q("valor", "Se tivesse que escolher uma coisa para ensinar a uma criança, seria…", [
    ["abnegacao", "Dividir o que tem, mesmo quando tem pouco."],
    ["franqueza", "Nunca mentir, nem para se livrar de bronca."],
    ["amizade", "Fazer as pazes antes de ir dormir."],
    ["erudicao", "Perguntar por que antes de aceitar uma resposta."],
    ["audacia", "Tentar mesmo com medo de cair."],
  ]),
  q("jamais", "Qual destas coisas você nunca faria?", [
    ["abnegacao", "Comprar algo caro só para me exibir."],
    ["franqueza", "Fingir que gostei de um presente."],
    ["amizade", "Cortar relações com alguém por causa de uma briga."],
    ["erudicao", "Dar opinião sobre um assunto que não estudei."],
    ["audacia", "Deixar de fazer algo só porque os outros acham perigoso."],
  ]),
  q("grupo", "O grupo precisa escolher um líder. Você…", [
    ["abnegacao", "Indico outra pessoa. Prefiro servir a mandar."],
    ["franqueza", "Digo claramente quem eu acho que não deveria ser."],
    ["amizade", "Proponho que a gente decida tudo junto, sem líder."],
    ["erudicao", "Sugiro escolher quem mais entende do assunto."],
    ["audacia", "Me ofereço. Alguém tem que ir na frente."],
  ]),
  q("profissao", "Qual trabalho você aceitaria mesmo ganhando pouco?", [
    ["abnegacao", "Um que ajude quem mais precisa."],
    ["franqueza", "Um em que eu possa dizer o que penso sem sofrer punição."],
    ["amizade", "Um com uma equipe que parece família."],
    ["erudicao", "Um em que eu aprenda algo novo todo dia."],
    ["audacia", "Um que tenha adrenalina e risco."],
  ]),
  q("sabado", "O que você faria num sábado sem planos?", [
    ["abnegacao", "Ajudaria alguém da família com alguma tarefa."],
    ["franqueza", "Finalmente teria aquela conversa difícil que estou adiando."],
    ["amizade", "Chamaria todo mundo para cozinhar junto."],
    ["erudicao", "Leria sobre um assunto que me chamou a atenção na semana."],
    ["audacia", "Iria para um lugar que nunca fui, sem pesquisar nada antes."],
  ]),
  q("injustica", "Você vê alguém sendo tratado injustamente por um chefe. Você…", [
    ["abnegacao", "Ofereço ajuda à pessoa depois, em particular."],
    ["franqueza", "Digo ao chefe, na frente de todos, que aquilo não foi certo."],
    ["amizade", "Tento acalmar os dois antes que piore."],
    ["erudicao", "Anoto o que aconteceu e procuro a regra que foi violada."],
    ["audacia", "Me meto na hora, mesmo sabendo que posso sobrar para mim."],
  ]),
  q("frase", "Qual destas frases você diria com mais convicção?", [
    ["abnegacao", "Não é sobre mim."],
    ["franqueza", "Prefiro uma verdade que dói a uma mentira que conforta."],
    ["amizade", "Ninguém precisa perder para alguém ganhar."],
    ["erudicao", "Me mostra a fonte."],
    ["audacia", "O pior que pode acontecer é dar errado."],
  ]),
  q("discussao", "No meio de uma discussão, você percebe que não tem razão. O que faz?", [
    ["abnegacao", "Peço desculpas e já deixo a outra pessoa à vontade."],
    ["franqueza", "Admito na hora, com todas as letras."],
    ["amizade", "Mudo de assunto com uma piada e seguimos amigos."],
    ["erudicao", "Pergunto onde a pessoa aprendeu aquilo. Quero entender o meu erro."],
    ["audacia", "Admito, e já proponho outra aposta."],
  ]),
  q("medo", "Qual destes pesadelos te parece o pior?", [
    ["abnegacao", "Que lembrem de mim como alguém egoísta."],
    ["franqueza", "Descobrir que passei a vida acreditando numa mentira."],
    ["amizade", "Perder todo mundo depois de uma briga."],
    ["erudicao", "Esquecer tudo o que aprendi."],
    ["audacia", "Ficar num lugar fechado, sem poder me mexer."],
  ]),
  q("hora", "Num dia de folga, o que te faz perder a noção do tempo?", [
    ["abnegacao", "Cuidar de alguém ou de alguma coisa."],
    ["franqueza", "Um debate bom, de igual para igual."],
    ["amizade", "Conversar com gente querida sem olhar o relógio."],
    ["erudicao", "Um assunto novo que puxa outro e mais outro."],
    ["audacia", "Algo físico que me desafie."],
  ]),
  q("carteira", "Você acha uma carteira cheia de dinheiro na rua.", [
    ["abnegacao", "Devolvo e não aceito recompensa."],
    ["franqueza", "Levo direto numa delegacia e conto tudo como foi."],
    ["amizade", "Procuro o dono pelas redes e acabo virando amigo dele."],
    ["erudicao", "Investigo os documentos até descobrir quem é."],
    ["audacia", "Vou atrás do dono pessoalmente, onde quer que ele esteja."],
  ]),
  q("objeto", "Qual objeto você levaria para uma ilha deserta?", [
    ["abnegacao", "Um kit de primeiros socorros, para quem precisar."],
    ["franqueza", "Um diário, para registrar tudo sem filtro."],
    ["amizade", "Sementes, para plantar e dividir a colheita."],
    ["erudicao", "Um livro grande sobre como sobreviver."],
    ["audacia", "Uma faca, e o resto eu me viro."],
  ]),
  q("casa", "Como seria a sua casa?", [
    ["abnegacao", "Simples, só com o necessário."],
    ["franqueza", "Sem portas fechadas. Nada a esconder."],
    ["amizade", "Com uma mesa grande e sempre um prato a mais."],
    ["erudicao", "Com uma estante do chão ao teto."],
    ["audacia", "Num lugar alto, com uma vista de dar vertigem."],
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
