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

/** Ilustrações já salvas em public/images/testes/tarot/<key>.webp (desenhos próprios). Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([LOU, MAG, SAC, IMP, IMR, HIE, ENA, CAR, FOR, ERE, ROD, JUS, ENF, MOR, TEM, DIA, TOR, EST, LUA, SOL, JUL, MUN]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/tarot/${key}.webp` : undefined);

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
  carta(0, LOU, "O Louco", "Novos começos e liberdade", "", "#e0a526", "Você é o salto no escuro com um sorriso no rosto. Espontâne{a}, curios{a} e livre, prefere viver a aventura a esperar o plano perfeito, e começa de novo quantas vezes for preciso."),
  carta(1, MAG, "O Mago", "Talento para fazer acontecer", "", "#d9482b", "Você tem as ferramentas e sabe usá-las. Comunicativ{a}, habilidos{a} e cheio de iniciativa, transforma ideia em realidade e convence qualquer um de que dá para fazer."),
  carta(2, SAC, "A Sacerdotisa", "Intuição e sabedoria silenciosa", "", "#3a5fa0", "Você sabe das coisas antes de alguém contar. Intuitiv{a}, reservad{a} e profund{a}, guarda segredos como ninguém e confia no que sente por dentro."),
  carta(3, IMP, "A Imperatriz", "Cuidado, beleza e abundância", "", "#4f9a3a", "Você faz tudo florescer ao seu redor: pessoas, plantas, projetos. Criativ{a}, [acolhedora|acolhedor|acolhedore] e generos{a}, ama o conforto, a beleza e cuidar de quem está perto."),
  carta(4, IMR, "O Imperador", "Estrutura, liderança e proteção", "", "#a03a2a", "Você é estrutura e firmeza: organiza, decide e protege. Gosta de regras claras e de ter o controle, e quem está sob o seu cuidado sabe que pode dormir tranquil{a}."),
  carta(5, HIE, "O Hierofante", "Tradição, valores e conselho", "", "#8a6a2a", "Você valoriza as raízes, as tradições e o que se aprende com quem veio antes. É a pessoa que dá conselhos sábios, ensina com paciência e mantém o grupo unido por valores."),
  carta(6, ENA, "Os Enamorados", "Escolhas do coração", "", "#e0608a", "Você vive pelas conexões. Escolhe com o coração, valoriza a harmonia nas relações e sabe que as decisões mais importantes da vida dizem respeito a quem você ama e a quem você é."),
  carta(7, CAR, "O Carro", "Foco e determinação", "", "#2f7fc0", "Você é movimento e força de vontade. Quando coloca um objetivo na cabeça, segue em frente sem desviar, e transforma qualquer obstáculo em combustível."),
  carta(8, FOR, "A Força", "Coragem gentil", "", "#e08a1e", "Sua força não está em gritar, e sim em ter calma. Corajos{a} e paciente, domina as próprias emoções e consegue acalmar até as situações mais selvagens com gentileza."),
  carta(9, ERE, "O Eremita", "Busca interior e sabedoria", "", "#5a6b8a", "Você precisa de silêncio para pensar e encontra respostas dentro de si. Reflexiv{a} e sábi{a}, prefere poucas conversas profundas a muitas superficiais, e ilumina o caminho de quem te procura."),
  carta(10, ROD, "A Roda da Fortuna", "Ciclos, sorte e mudança", "", "#7a5cc8", "Você entende que a vida gira e se adapta a cada volta. Otimista e flexível, aproveita as oportunidades que aparecem e sabe que depois de uma fase ruim vem uma boa."),
  carta(11, JUS, "A Justiça", "Verdade e equilíbrio", "", "#2f8f8a", "Você é honestidade e senso de justiça. Pesa os dois lados antes de decidir, não suporta injustiça e assume as consequências do que faz, sempre buscando o que é certo."),
  carta(12, ENF, "O Enforcado", "Outro ponto de vista", "", "#3a8fb0", "Você enxerga o mundo de um ângulo que ninguém pensou. Paciente, sabe esperar, abrir mão do controle e mudar de perspectiva, e é assim que encontra as respostas mais criativas."),
  carta(13, MOR, "A Morte", "Transformação e recomeço", "", "#3a3a4a", "Calma: essa carta não fala de fim, e sim de transformação. Você sabe encerrar ciclos, deixar para trás o que não serve mais e renascer mais forte depois de cada mudança."),
  carta(14, TEM, "A Temperança", "Calma e equilíbrio", "", "#4fa0b0", "Você é equilíbrio: mistura razão e emoção, trabalho e descanso, e sempre encontra o meio-termo. Calm{a} e paciente, acalma qualquer ambiente só de estar presente."),
  carta(15, DIA, "O Diabo", "Intensidade e desejo", "", "#8b1a2b", "Você é intensidade, charme e vontade de viver tudo. Ama os prazeres da vida, se entrega de corpo e alma ao que gosta e está sempre aprendendo a não deixar nada te prender."),
  carta(16, TOR, "A Torre", "A mudança que liberta", "", "#c0392b", "Você é a verdade que chega sem pedir licença. Não tem medo de derrubar o que está errado para construir de novo, e cada reviravolta na sua vida te deixou mais livre."),
  carta(17, EST, "A Estrela", "Esperança e inspiração", "", "#5a9ae0", "Você é esperança: mesmo depois das tempestades, continua acreditando. Inspira os outros, cura com palavras gentis e enxerga um futuro bonito onde ninguém mais vê."),
  carta(18, LUA, "A Lua", "Imaginação e mistério", "", "#6a5cb0", "Você vive entre o sonho e a realidade. Imaginativ{a}, sensível e misterios{a}, sente tudo com profundidade e tem um mundo interior cheio de símbolos que pouca gente conhece."),
  carta(19, SOL, "O Sol", "Alegria e brilho", "", "#e0b020", "Você é luz, alegria e sinceridade. Ilumina qualquer lugar onde chega, celebra as pequenas vitórias e tem um otimismo que contagia todo mundo."),
  carta(20, JUL, "O Julgamento", "Despertar e segunda chance", "", "#a0522d", "Você sabe ouvir o chamado para mudar. Reflete sobre o passado, aprende com ele e acredita em segundas chances, para você e para os outros."),
  carta(21, MUN, "O Mundo", "Realização e completude", "", "#3f9d6a", "Você é a sensação de missão cumprida. Gosta de fechar ciclos com chave de ouro, de viajar, de conhecer culturas e de sentir que faz parte de algo maior."),
];

export const TAROT_PERGUNTAS: Pergunta[] = [
  q("plano", "Um plano seu deu errado. O que você faz?", [
    ["louco", "Rio e invento outro na hora. Plano é superestimado."],
    ["enforcado", "Paro tudo e espero. Às vezes olhar de outro ângulo resolve."],
    ["imperatriz", "Cuido de mim primeiro, com comida boa e descanso, depois penso."],
    ["forca", "Respiro, tenho paciência comigo e tento de novo, com calma."],
  ]),
  q("futuro", "Quando pensa nos próximos anos, o que sente?", [
    ["estrela", "Esperança. Mesmo depois do que passei, acho que vem coisa boa."],
    ["carro", "Pressa. Tenho metas e quero chegar lá."],
    ["julgamento", "Que está chegando a hora de virar outra pessoa."],
    ["imperatriz", "Vontade de construir uma vida farta e bonita."],
  ]),
  q("trabalho", "Como você trabalha melhor?", [
    ["mago", "Com poucas ferramentas e muita criatividade."],
    ["morte", "Acabando com o que não funciona e começando do zero."],
    ["imperador", "Com regras claras, metas e uma hierarquia que funcione."],
    ["eremita", "Sozinh{a}, em silêncio, no meu tempo."],
  ]),
  q("crise", "Uma grande crise chega na sua vida. Como você atravessa?", [
    ["morte", "Aceito que algo terminou. Dói, mas abre espaço."],
    ["imperatriz", "Me cerco de quem amo e de coisas que me fazem bem."],
    ["torre", "Desmorono de uma vez, e depois reconstruo diferente."],
    ["mundo", "Sei que é só mais um ciclo e que vou fechar ele também."],
  ]),
  q("conselho", "Que conselho você costuma dar?", [
    ["sacerdotisa", "Escuta o que o seu instinto está dizendo."],
    ["temperanca", "Nem tanto ao céu, nem tanto à terra."],
    ["hierofante", "Pergunta para quem já passou por isso."],
    ["roda", "Tudo muda. Espera a maré virar."],
  ]),
  q("conquista", "Depois de uma grande conquista, você…", [
    ["mundo", "Sinto que fechei um capítulo e quero viajar."],
    ["justica", "Sinto que colhi exatamente o que plantei."],
    ["sacerdotisa", "Guardo a alegria só para mim."],
    ["carro", "Comemoro rápido e já miro a próxima."],
  ]),
  q("casa", "Como é a sua casa?", [
    ["imperatriz", "Cheia de plantas, comida e conforto."],
    ["diabo", "Cheia de coisas de que eu não consigo me desfazer."],
    ["enamorados", "Pensada para dividir com alguém."],
    ["justica", "Organizada, cada coisa no seu lugar."],
  ]),
  q("defeito", "Do que os outros mais reclamam em você?", [
    ["diabo", "Me apego demais a prazeres e a pessoas."],
    ["hierofante", "Sou tradicional demais e resisto ao novo."],
    ["lua", "Imagino coisas e me assusto com elas."],
    ["mago", "Sei convencer as pessoas até demais."],
  ]),
  q("obstaculo", "Um obstáculo enorme aparece no caminho. Você…", [
    ["imperador", "Organizo um plano e sigo à risca."],
    ["torre", "Derrubo tudo e começo de novo."],
    ["carro", "Passo por cima com pura força de vontade."],
    ["enforcado", "Espero. Talvez o obstáculo seja o recado."],
  ]),
  q("energia", "Onde está a sua energia num dia comum?", [
    ["sol", "Lá no alto. Acordo animad{a} sem motivo."],
    ["eremita", "Para dentro. Preciso de silêncio para recarregar."],
    ["louco", "Por todo lado. Faço o que der vontade."],
    ["hierofante", "Na rotina. Ela me dá segurança."],
  ]),
  q("crenca", "No que você acredita?", [
    ["hierofante", "Nas tradições que vieram antes de mim."],
    ["estrela", "Que as coisas melhoram."],
    ["forca", "Que gentileza vence brutalidade."],
    ["morte", "Que tudo precisa acabar para recomeçar."],
  ]),
  q("segredo", "Você tem um segredo. Qual tipo?", [
    ["enforcado", "Uma escolha que fiz e que ninguém entendeu."],
    ["sacerdotisa", "Sei coisas que ninguém sabe que eu sei."],
    ["diabo", "Um vício que eu escondo."],
    ["julgamento", "Um arrependimento que ainda vou consertar."],
  ]),
  q("amor", "Como você é no amor?", [
    ["enamorados", "Apaixonad{a}, mas sempre diante de uma escolha difícil."],
    ["lua", "Confus{a}. Nunca sei bem o que é real."],
    ["eremita", "Precisando de espaço, mesmo amando."],
    ["temperanca", "Equilibrad{a}. Dou e recebo na medida."],
  ]),
  q("festa", "Sexta à noite, festa na casa de alguém. Você…", [
    ["temperanca", "Bebo pouco, converso com todo mundo e vou embora no horário."],
    ["imperador", "Organizei, e está tudo saindo como planejado."],
    ["estrela", "Inspiro as pessoas com uma conversa sobre sonhos."],
    ["louco", "Cheguei sem convite e fui embora com dez amigos novos."],
  ]),
  q("objetivo", "Qual é o seu grande objetivo?", [
    ["carro", "Vencer."],
    ["sol", "Ser feliz, simples assim."],
    ["roda", "Aproveitar a sorte quando ela vier."],
    ["diabo", "Ter tudo o que eu quero."],
  ]),
  q("verdade", "Uma verdade dura vem à tona. Você…", [
    ["torre", "Deixo tudo cair. Era melhor mesmo."],
    ["enamorados", "Penso em como isso afeta quem eu amo."],
    ["sol", "Prefiro saber. A luz faz bem."],
    ["sacerdotisa", "Já sabia. Só estava esperando."],
  ]),
  q("injustica", "Você presencia uma injustiça. O que faz?", [
    ["forca", "Enfrento com calma, sem perder a ternura."],
    ["julgamento", "Chamo a pessoa para responder pelo que fez."],
    ["justica", "Procuro a regra e garanto que seja cumprida."],
    ["torre", "Exponho tudo, mesmo que derrube alguém."],
  ]),
  q("noite", "O que você faz à noite, quando todo mundo dorme?", [
    ["lua", "Sonho acordad{a}, com mil pensamentos estranhos."],
    ["forca", "Cuido de quem precisa, com paciência."],
    ["mundo", "Planejo a próxima viagem."],
    ["imperador", "Reviso as tarefas do dia seguinte."],
  ]),
  q("sozinho", "Quando está sozinh{a}, você…", [
    ["eremita", "Fico em paz. Gosto da minha companhia."],
    ["mundo", "Me sinto inteir{a}."],
    ["enforcado", "Repenso a vida de cabeça para baixo."],
    ["estrela", "Faço planos e desejos."],
  ]),
  q("chamado", "Você sente que precisa mudar de vida. O que faz?", [
    ["julgamento", "Atendo ao chamado, sem olhar para trás."],
    ["roda", "Deixo o destino mostrar o caminho."],
    ["mago", "Uso tudo o que tenho para fazer acontecer."],
    ["enamorados", "Escolho com o coração."],
  ]),
  q("mudanca", "Como você lida com mudanças?", [
    ["roda", "A vida gira. Eu giro junto."],
    ["louco", "Adoro. Quanto mais, melhor."],
    ["morte", "Aceito, mesmo quando dói."],
    ["lua", "Fico insegur{a} sem saber o que vem."],
  ]),
  q("decisao", "Uma decisão difícil. Como você decide?", [
    ["justica", "Pesando os prós e contras com honestidade."],
    ["mago", "Confiando nas minhas habilidades."],
    ["temperanca", "Buscando o meio-termo."],
    ["sol", "Escolhendo o que me deixa mais feliz."],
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
