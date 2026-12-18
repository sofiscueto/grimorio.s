/**
 * Teste "Qual é a cor da sua essência?" Formato "categorias".
 * Perguntas originais: 12 perguntas × 4 opções, cada cor aparece 6 vezes (o branco entra como 5ª opção em 6 perguntas).
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { montarCategorias, type Pergunta, type TesteDef } from "./comum";
import { calcularSimples, fabricaResultado, perguntaSimples as q } from "./simples";

const VER = "vermelho", LAR = "laranja", AMA = "amarelo", VRD = "verde", AZU = "azul", ROX = "roxo", ROS = "rosa", PRE = "preto", BRA = "branco";

/** Ilustrações já salvas em public/images/testes/cor/<key>.webp. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>(["vermelho", "laranja", "amarelo", "verde", "azul", "roxo", "rosa", "preto", "branco"]);
const cor = fabricaResultado("cor", IMAGENS);

export const COR_CATEGORIAS = [
  cor(VER, "Vermelho", "Paixão e coragem", "#d42a2a", "A cor da sua essência é vermelho: intensidade, coragem e paixão. Você sente tudo com força, vai atrás do que quer e não passa despercebid{a} em lugar nenhum."),
  cor(LAR, "Laranja", "Entusiasmo e criatividade", "#f07a20", "A cor da sua essência é laranja: entusiasmo, criatividade e calor humano. Você tem ideias o tempo todo, adora gente por perto e transforma qualquer encontro num evento."),
  cor(AMA, "Amarelo", "Alegria e luz", "#f0c020", "A cor da sua essência é amarelo: alegria, otimismo e curiosidade. Você é luz por natureza, faz todo mundo sorrir e enxerga possibilidade onde os outros veem problema."),
  cor(VRD, "Verde", "Equilíbrio e crescimento", "#3a9a4a", "A cor da sua essência é verde: equilíbrio, generosidade e crescimento. Você acalma, cuida e faz as coisas florescerem em volta, das plantas às amizades."),
  cor(AZU, "Azul", "Calma e profundidade", "#2a6ad0", "A cor da sua essência é azul: calma, confiança e profundidade. Você é a pessoa serena do grupo, pensa antes de falar e é um porto seguro para quem está perto."),
  cor(ROX, "Roxo", "Mistério e imaginação", "#7a3ab0", "A cor da sua essência é roxo: imaginação, intuição e um toque de mistério. Você é original, sensível ao que ninguém vê e tem um mundo inteiro dentro da cabeça."),
  cor(ROS, "Rosa", "Ternura e afeto", "#e870a0", "A cor da sua essência é rosa: ternura, afeto e romantismo. Você é doce sem ser frágil, ama cuidar das pessoas e acredita que gentileza muda o mundo."),
  cor(PRE, "Preto", "Elegância e força", "#1a1a20", "A cor da sua essência é preto: elegância, força e mistério. Você é reservad{a}, sabe o que quer e não precisa de barulho para impor presença. Quem te conhece de verdade sabe a profundidade que existe aí."),
  cor(BRA, "Branco", "Paz e clareza", "#e8e4dc", "A cor da sua essência é branco: paz, clareza e recomeço. Você é transparente, gosta das coisas simples e bem resolvidas e traz leveza para qualquer ambiente. Perto de você, até o caos parece organizar."),
];

/** Combinações de cada pergunta montadas para que cada cor apareça exatamente 6 vezes. */
export const COR_PERGUNTAS: Pergunta[] = [
  q("entrada", "Como você entra numa festa?", [
    [VER, "Chegando com tudo, todo mundo nota."],
    [LAR, "Abraçando todo mundo."],
    [AMA, "Rindo de alguma coisa que aconteceu no caminho."],
    [VRD, "Tranquil{a}, procurando quem eu conheço."],
  ]),
  q("presente", "Um presente que te ganha:", [
    [AZU, "Um livro escolhido com cuidado."],
    [ROX, "Algo místico, como um baralho de tarot."],
    [ROS, "Uma carta cheia de carinho."],
    [PRE, "Algo elegante e atemporal."],
    [BRA, "Um caderno em branco, cheio de possibilidades."],
  ]),
  q("dia-ruim", "Nada deu certo hoje. O que você faz?", [
    [VER, "Ponho para fora na hora."],
    [AMA, "Procuro qualquer motivo para rir."],
    [AZU, "Fico em silêncio até entender."],
    [ROS, "Busco colo."],
    [BRA, "Arrumo a casa para arrumar a cabeça."],
  ]),
  q("viagem", "Que viagem você faria?", [
    [LAR, "Um festival de música."],
    [VRD, "Uma trilha numa floresta."],
    [ROX, "Uma cidade cheia de lendas."],
    [PRE, "Uma capital charmosa, à noite."],
    [BRA, "Uma praia deserta e silenciosa."],
  ]),
  q("talento", "O seu talento:", [
    [VER, "Coragem."],
    [LAR, "Criatividade."],
    [AZU, "Paciência."],
    [ROX, "Intuição."],
  ]),
  q("casa", "Você vai decorar uma casa do zero. Como ela fica?", [
    [AMA, "Cheia de luz e janelas grandes."],
    [VRD, "Cheia de plantas."],
    [ROS, "Fofa, com almofadas por todo lado."],
    [PRE, "Minimalista e sofisticada."],
    [BRA, "Clarinha, arejada e sempre em ordem."],
  ]),
  q("amor", "No amor, você é…", [
    [VER, "Paixão de cinema."],
    [VRD, "Parceria e cuidado."],
    [AZU, "Lealdade calma."],
    [PRE, "Intens{a}, mas discret{a}."],
  ]),
  q("musica", "Que música combina com você?", [
    [LAR, "Algo animado para dançar."],
    [AMA, "Pop alegre."],
    [ROX, "Algo etéreo e diferente."],
    [ROS, "Uma balada romântica."],
  ]),
  q("frase", "Qual frase você estamparia numa camiseta?", [
    [VER, "\"Vai com medo mesmo.\""],
    [LAR, "\"Bora inventar alguma coisa?\""],
    [ROS, "\"Gentileza gera gentileza.\""],
    [PRE, "\"Menos é mais.\""],
  ]),
  q("hora", "Qual hora do dia é a sua?", [
    [AMA, "Meio-dia, sol a pino."],
    [VRD, "Manhã cedinho."],
    [AZU, "Fim de tarde."],
    [ROX, "Meia-noite."],
    [BRA, "O amanhecer."],
  ]),
  q("roupa", "A peça favorita do seu armário:", [
    [VER, "Algo que chama atenção."],
    [AMA, "Algo com estampa divertida."],
    [ROX, "Algo vintage e diferente."],
    [PRE, "Um casaco preto perfeito."],
  ]),
  q("grupo", "O que você traz para o grupo?", [
    [LAR, "Energia."],
    [VRD, "Equilíbrio."],
    [AZU, "Calma."],
    [ROS, "Carinho."],
    [BRA, "Paz."],
  ]),
];

export const COR: TesteDef = {
  id: "cor",
  titulo: "Cor da sua essência",
  pergunta: "Qual é a cor da sua essência?",
  descricao: "Vermelho, laranja, amarelo, verde, azul, roxo, rosa, preto ou branco: descubra qual cor combina com quem você é por dentro.",
  emoji: "",
  cor: "#7a3ab0",
  formato: "categorias",
  grupo: "estetica",
  usaGenero: true,
  categorias: COR_CATEGORIAS,
  aviso: "É só uma brincadeira; os textos foram escritos para o site.",
  montar: (rand) => montarCategorias(COR_PERGUNTAS, rand),
  calcular: calcularSimples(COR_CATEGORIAS.map((c) => c.key)),
};
