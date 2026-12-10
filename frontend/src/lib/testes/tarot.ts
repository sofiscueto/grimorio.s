/**
 * Teste "Qual carta do Tarot combina com você?". Formato "categorias".
 * Perguntas originais sobre o jeito de ser (não precisa saber nada de Tarot): 22 perguntas × 4 opções.
 * São os 22 Arcanos Maiores, e as combinações de cada pergunta foram montadas para que cada carta apareça exatamente 4 vezes.
 * As mesmas cartas (e imagens) são usadas pelo Arcano de nascimento (lib/mistico/arcano.ts).
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const LOU = "louco", MAG = "mago", SAC = "sacerdotisa", IMP = "imperatriz", IMR = "imperador", HIE = "hierofante";
const ENA = "enamorados", CAR = "carro", FOR = "forca", ERE = "eremita", ROD = "roda", JUS = "justica";
const ENF = "enforcado", MOR = "morte", TEM = "temperanca", DIA = "diabo", TOR = "torre", EST = "estrela";
const LUA = "lua", SOL = "sol", JUL = "julgamento", MUN = "mundo";

/** Ilustrações já salvas em public/images/testes/tarot/<key>.png (desenhos próprios). Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/tarot/${key}.png` : undefined);

const ROMANOS = ["0", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX", "XXI"];

const carta = (numero: number, key: string, name: string, sub: string, emoji: string, color: string, description: string): Categoria => ({
  key,
  name,
  sub,
  emoji,
  color,
  description,
  sigla: ROMANOS[numero],
  imagem: imagem(key),
});

const q = (id: string, text: string, ops: [string, string][]): Pergunta => ({
  id,
  text,
  options: ops.map(([k, label]) => ({ label, pesos: { [k]: 1 } })),
});

/** Os 22 Arcanos Maiores, na ordem do baralho (0 = O Louco … 21 = O Mundo). */
export const ARCANOS: Categoria[] = [
  carta(0, LOU, "O Louco", "Novos começos e liberdade", "🎒", "#e0a526", "Você é o salto no escuro com um sorriso no rosto. Espontâne{a}, curios{a} e livre, prefere viver a aventura a esperar o plano perfeito, e começa de novo quantas vezes for preciso."),
  carta(1, MAG, "O Mago", "Talento para fazer acontecer", "🪄", "#d9482b", "Você tem as ferramentas e sabe usá-las. Comunicativ{a}, habilidos{a} e cheio de iniciativa, transforma ideia em realidade e convence qualquer um de que dá para fazer."),
  carta(2, SAC, "A Sacerdotisa", "Intuição e sabedoria silenciosa", "🌙", "#3a5fa0", "Você sabe das coisas antes de alguém contar. Intuitiv{a}, reservad{a} e profund{a}, guarda segredos como ninguém e confia no que sente por dentro."),
  carta(3, IMP, "A Imperatriz", "Cuidado, beleza e abundância", "🌾", "#4f9a3a", "Você faz tudo florescer ao seu redor: pessoas, plantas, projetos. Criativ{a}, [acolhedora|acolhedor|acolhedore] e generos{a}, ama o conforto, a beleza e cuidar de quem está perto."),
  carta(4, IMR, "O Imperador", "Estrutura, liderança e proteção", "🏛️", "#a03a2a", "Você é estrutura e firmeza: organiza, decide e protege. Gosta de regras claras e de ter o controle, e quem está sob o seu cuidado sabe que pode dormir tranquil{a}."),
  carta(5, HIE, "O Hierofante", "Tradição, valores e conselho", "🔑", "#8a6a2a", "Você valoriza as raízes, as tradições e o que se aprende com quem veio antes. É a pessoa que dá conselhos sábios, ensina com paciência e mantém o grupo unido por valores."),
  carta(6, ENA, "Os Enamorados", "Escolhas do coração", "💞", "#e0608a", "Você vive pelas conexões. Escolhe com o coração, valoriza a harmonia nas relações e sabe que as decisões mais importantes da vida dizem respeito a quem você ama e a quem você é."),
  carta(7, CAR, "O Carro", "Foco e determinação", "🏇", "#2f7fc0", "Você é movimento e força de vontade. Quando coloca um objetivo na cabeça, segue em frente sem desviar, e transforma qualquer obstáculo em combustível."),
  carta(8, FOR, "A Força", "Coragem gentil", "🦁", "#e08a1e", "Sua força não está em gritar, e sim em ter calma. Corajos{a} e paciente, domina as próprias emoções e consegue acalmar até as situações mais selvagens com gentileza."),
  carta(9, ERE, "O Eremita", "Busca interior e sabedoria", "🏮", "#5a6b8a", "Você precisa de silêncio para pensar e encontra respostas dentro de si. Reflexiv{a} e sábi{a}, prefere poucas conversas profundas a muitas superficiais, e ilumina o caminho de quem te procura."),
  carta(10, ROD, "A Roda da Fortuna", "Ciclos, sorte e mudança", "🎡", "#7a5cc8", "Você entende que a vida gira e se adapta a cada volta. Otimista e flexível, aproveita as oportunidades que aparecem e sabe que depois de uma fase ruim vem uma boa."),
  carta(11, JUS, "A Justiça", "Verdade e equilíbrio", "⚖️", "#2f8f8a", "Você é honestidade e senso de justiça. Pesa os dois lados antes de decidir, não suporta injustiça e assume as consequências do que faz, sempre buscando o que é certo."),
  carta(12, ENF, "O Enforcado", "Outro ponto de vista", "🙃", "#3a8fb0", "Você enxerga o mundo de um ângulo que ninguém pensou. Paciente, sabe esperar, abrir mão do controle e mudar de perspectiva, e é assim que encontra as respostas mais criativas."),
  carta(13, MOR, "A Morte", "Transformação e recomeço", "🦋", "#3a3a4a", "Calma: essa carta não fala de fim, e sim de transformação. Você sabe encerrar ciclos, deixar para trás o que não serve mais e renascer mais forte depois de cada mudança."),
  carta(14, TEM, "A Temperança", "Calma e equilíbrio", "🏺", "#4fa0b0", "Você é equilíbrio: mistura razão e emoção, trabalho e descanso, e sempre encontra o meio-termo. Calm{a} e paciente, acalma qualquer ambiente só de estar presente."),
  carta(15, DIA, "O Diabo", "Intensidade e desejo", "🔥", "#8b1a2b", "Você é intensidade, charme e vontade de viver tudo. Ama os prazeres da vida, se entrega de corpo e alma ao que gosta e está sempre aprendendo a não deixar nada te prender."),
  carta(16, TOR, "A Torre", "A mudança que liberta", "⚡", "#c0392b", "Você é a verdade que chega sem pedir licença. Não tem medo de derrubar o que está errado para construir de novo, e cada reviravolta na sua vida te deixou mais livre."),
  carta(17, EST, "A Estrela", "Esperança e inspiração", "⭐", "#5a9ae0", "Você é esperança: mesmo depois das tempestades, continua acreditando. Inspira os outros, cura com palavras gentis e enxerga um futuro bonito onde ninguém mais vê."),
  carta(18, LUA, "A Lua", "Imaginação e mistério", "🌕", "#6a5cb0", "Você vive entre o sonho e a realidade. Imaginativ{a}, sensível e misterios{a}, sente tudo com profundidade e tem um mundo interior cheio de símbolos que pouca gente conhece."),
  carta(19, SOL, "O Sol", "Alegria e brilho", "☀️", "#e0b020", "Você é luz, alegria e sinceridade. Ilumina qualquer lugar onde chega, celebra as pequenas vitórias e tem um otimismo que contagia todo mundo."),
  carta(20, JUL, "O Julgamento", "Despertar e segunda chance", "📯", "#a0522d", "Você sabe ouvir o chamado para mudar. Reflete sobre o passado, aprende com ele e acredita em segundas chances, para você e para os outros."),
  carta(21, MUN, "O Mundo", "Realização e completude", "🌍", "#3f9d6a", "Você é a sensação de missão cumprida. Gosta de fechar ciclos com chave de ouro, de viajar, de conhecer culturas e de sentir que faz parte de algo maior."),
];

export const TAROT_PERGUNTAS: Pergunta[] = [
  q("plano", "Quando surge uma oportunidade inesperada, você…", [
    [LOU, "Aceita na hora e descobre o resto no caminho."],
    [IMP, "Pensa se ela vai fazer bem a você e a quem você ama."],
    [FOR, "Respira fundo e encara com calma."],
    [ENF, "Espera um pouco para ver de outro ângulo."],
  ]),
  q("trabalho", "Num trabalho em grupo, você…", [
    [MAG, "Tem a ideia e mostra como fazer."],
    [IMR, "Organiza as tarefas e cobra os prazos."],
    [ERE, "Prefere fazer a sua parte sozinh{a}, em silêncio."],
    [MOR, "Propõe jogar tudo fora e começar de novo."],
  ]),
  q("conselho", "Um amigo pede um conselho. Você…", [
    [SAC, "Diz o que a sua intuição está mandando."],
    [HIE, "Lembra do que já deu certo antes."],
    [ROD, "Diz que essa fase vai passar."],
    [TEM, "Ajuda a encontrar o meio-termo."],
  ]),
  q("casa", "Sua casa ideal é…", [
    [IMP, "Cheia de plantas, comida boa e gente."],
    [ENA, "Um cantinho para dividir com quem você ama."],
    [JUS, "Organizada, com tudo no seu lugar."],
    [DIA, "Luxuosa, com tudo de que você gosta."],
  ]),
  q("obstaculo", "Diante de um obstáculo, você…", [
    [IMR, "Monta uma estratégia."],
    [CAR, "Passa por cima com pura força de vontade."],
    [ENF, "Para, espera e procura outro caminho."],
    [TOR, "Derruba tudo e reconstrói."],
  ]),
  q("crenca", "O que te faz seguir em frente?", [
    [HIE, "Os valores que aprendi em casa."],
    [FOR, "A coragem que eu sei que tenho."],
    [MOR, "Saber que tudo se transforma."],
    [EST, "A esperança de que vai melhorar."],
  ]),
  q("amor", "No amor, você…", [
    [ENA, "Segue o coração, sempre."],
    [ERE, "Precisa de alguém que respeite o seu espaço."],
    [TEM, "Busca equilíbrio e calma."],
    [LUA, "Se apaixona pelo mistério da pessoa."],
  ]),
  q("objetivo", "Quando quer muito uma coisa, você…", [
    [CAR, "Vai atrás sem desviar o foco."],
    [ROD, "Confia que a hora certa vai chegar."],
    [DIA, "Quer agora e por inteiro."],
    [SOL, "Já comemora antes de conseguir."],
  ]),
  q("injustica", "Você vê uma injustiça acontecendo. Você…", [
    [FOR, "Interfere com calma, mas com firmeza."],
    [JUS, "Não descansa até ver tudo corrigido."],
    [TOR, "Explode e fala tudo o que pensa."],
    [JUL, "Chama a pessoa para refletir sobre o que fez."],
  ]),
  q("sozinho", "Um dia inteiro sozinh{a} seria…", [
    [ERE, "Perfeito: tempo para pensar."],
    [ENF, "Ótimo para ver a vida por outro ângulo."],
    [EST, "Uma chance de sonhar com o futuro."],
    [MUN, "Uma viagem a um lugar novo."],
  ]),
  q("mudanca", "Como você encara mudanças?", [
    [ROD, "Faz parte da vida, é só se adaptar."],
    [MOR, "Adoro: é hora de renascer."],
    [LUA, "Com um pouco de medo e muita imaginação."],
    [LOU, "Como uma aventura."],
  ]),
  q("decisao", "Na hora de decidir, você…", [
    [JUS, "Pesa os prós e os contras com cuidado."],
    [TEM, "Procura um jeito de agradar a todos."],
    [SOL, "Escolhe o que te deixa mais feliz."],
    [MAG, "Confia no que sabe fazer."],
  ]),
  q("segredo", "Com segredos, você…", [
    [ENF, "Guarda até entender o que fazer com eles."],
    [DIA, "Adora saber, mas não promete guardar."],
    [JUL, "Acha que a verdade sempre aparece um dia."],
    [SAC, "Guarda para sempre, sem contar a ninguém."],
  ]),
  q("crise", "Depois de uma fase difícil, você…", [
    [MOR, "Volta outra pessoa, mais forte."],
    [TOR, "Agradece por ter caído o que precisava cair."],
    [MUN, "Sente que fechou um ciclo inteiro."],
    [IMP, "Se cuida e cuida de quem ficou do lado."],
  ]),
  q("festa", "Numa festa, você é quem…", [
    [TEM, "Conversa com todo mundo e mantém a paz."],
    [EST, "Inspira todo mundo com os seus planos."],
    [LOU, "Topa qualquer ideia maluca."],
    [IMR, "Organizou a festa inteira."],
  ]),
  q("defeito", "Seu defeito, sendo sincer{a}:", [
    [DIA, "Exagero em tudo que gosto."],
    [LUA, "Me perco nos meus próprios pensamentos."],
    [MAG, "Às vezes prometo mais do que posso."],
    [HIE, "Sou apegad{a} demais ao jeito de sempre."],
  ]),
  q("verdade", "Sobre falar a verdade, você…", [
    [TOR, "Fala na lata, mesmo que doa."],
    [SOL, "É transparente: todo mundo sabe o que você sente."],
    [SAC, "Prefere sentir a verdade do que dizê-la."],
    [ENA, "Fala com o coração, com cuidado."],
  ]),
  q("futuro", "Quando pensa no futuro, você…", [
    [EST, "Sente esperança."],
    [JUL, "Pensa em quem você quer se tornar."],
    [IMP, "Imagina a família e a casa que quer ter."],
    [CAR, "Já tem um plano de cinco anos."],
  ]),
  q("noite", "Uma noite perfeita é…", [
    [LUA, "Olhando a lua e pensando na vida."],
    [MUN, "Num lugar novo, do outro lado do mundo."],
    [IMR, "Em casa, com tudo sob controle."],
    [FOR, "Ao ar livre, perto de uma fogueira."],
  ]),
  q("energia", "Como as pessoas te descrevem?", [
    [SOL, "Radiante."],
    [LOU, "Livre."],
    [HIE, "Sábi{a}."],
    [ERE, "Profund{a}."],
  ]),
  q("chamado", "Você sente que a sua missão é…", [
    [JUL, "Ajudar as pessoas a recomeçar."],
    [MAG, "Criar coisas novas."],
    [ENA, "Amar e ser amad{a}."],
    [ROD, "Aproveitar cada fase da vida."],
  ]),
  q("conquista", "Uma grande conquista para você seria…", [
    [MUN, "Conhecer o mundo inteiro."],
    [SAC, "Entender os mistérios da vida."],
    [CAR, "Chegar em primeiro lugar."],
    [JUS, "Ser lembrad{a} como alguém just{a}."],
  ]),
];

export const TAROT: TesteDef = {
  id: "tarot",
  titulo: "Carta do Tarot",
  pergunta: "Qual carta do Tarot combina com você?",
  descricao: "Os 22 Arcanos Maiores, de O Louco a O Mundo: descubra qual carta tem o seu jeito de ser.",
  emoji: "🃏",
  cor: "#7a5cc8",
  formato: "categorias",
  grupo: "mistico",
  usaGenero: true,
  categorias: ARCANOS,
  aviso: "O Tarot é usado aqui como brincadeira e autoconhecimento, não como previsão. As cartas e textos do site foram escritos e desenhados para ele.",
  montar: (rand) => montarCategorias(TAROT_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularCategorias(escolhas, ARCANOS.map((c) => c.key));
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
