/**
 * Teste "Qual Ursinho Carinhoso você seria?". Formato "categorias", equilibrado (ver equilibrado.ts).
 * 16 personagens; perguntas sobre o jeito de quem responde. Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import type { Categoria, TesteDef } from "./comum";
import { calcularEq, montarEq, perguntaEq } from "./equilibrado";

/** Medalhões em public/images/testes/ursinhos/<key>.webp e recortes (sem fundo) em .../personagens/<key>.webp. Ao salvar um novo, com as duas imagens, acrescente aqui. */
const IMAGENS = new Set<string>(["ternura", "animada", "zangadinho", "soneca", "amorosa", "boa-sorte", "desejos", "aniversario", "melhor-amigo", "campeao", "raio-de-sol", "compartilha", "harmonia", "fiel", "vovo", "coracao-gelado"]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/ursinhos/${key}.webp` : undefined);
const personagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/ursinhos/personagens/${key}.webp` : undefined);
const c = (key: string, name: string, sub: string, color: string, description: string): Categoria => ({ key, name, sub, emoji: "", color, description, imagem: imagem(key), personagem: personagem(key) });

export const URSINHOS_CATEGORIAS: Categoria[] = [
  c("ternura", "Ternura", "Quem cuida do que os outros sentem", "#c0603a", "Você enxerga o que as pessoas sentem e ajuda cada um a colocar o coração para fora. É quem escuta, acolhe e dá o primeiro abraço."),
  c("animada", "Animada", "Alegria que contagia", "#e86f9b", "Você é pura energia boa: anima o grupo, comemora as pequenas vitórias e acredita que dá para virar qualquer dia."),
  c("zangadinho", "Zangadinho", "Resmunga, mas ajuda", "#4a6fb5", "Você reclama de tudo, odeia exagero de animação e diz o que pensa. Mas, quando alguém precisa, é o primeiro a arregaçar as mangas."),
  c("soneca", "Soneca", "Calma de quem sabe descansar", "#3e7fa8", "Você leva a vida no seu ritmo, ama um cochilo e sabe que descansar também é cuidar de si. Tranquil{a}, acalma quem está por perto."),
  c("amorosa", "Amorosa", "Romântica de carteirinha", "#d64f8a", "Você acredita no amor em todas as formas: entre casais, amigos e família. Demonstra carinho sem vergonha nenhuma."),
  c("boa-sorte", "Boa Sorte", "Sorte é atitude", "#3f9e5a", "Você acredita que vai dar certo e, por isso, tenta de novo. Otimista e corajos{a}, transforma acaso em oportunidade."),
  c("desejos", "Desejos", "Sonha e faz sonhar", "#3fb0b8", "Você olha para as estrelas e enxerga possibilidades. Acredita nos próprios sonhos e ajuda os outros a acreditarem nos deles."),
  c("aniversario", "Aniversário", "Toda data merece festa", "#e0a92a", "Você ama comemorar e nunca esquece uma data. Organiza a festa, escolhe o bolo e faz cada pessoa se sentir especial."),
  c("melhor-amigo", "Melhor Amigo", "Amig{a} de todo mundo", "#8a5cc6", "Você une as pessoas: apresenta um ao outro, inclui quem está de fora e é aquel{a} amig{a} que todo mundo quer ter."),
  c("campeao", "Campeão", "Competição e garra", "#2f6fc0", "Você gosta de desafio, treina, se esforça e quer dar o máximo. E sabe torcer pelo time tanto quanto quer vencer."),
  c("raio-de-sol", "Raio de Sol", "O palhaço da turma", "#f0c419", "Você leva a vida na brincadeira: conta piada, inventa jogo e não deixa ninguém ficar triste por muito tempo."),
  c("compartilha", "Compartilha", "Dividir é o melhor", "#a066c9", "Você divide o lanche, empresta o casaco e acha que tudo fica melhor quando é de todo mundo. Generos{a} de coração."),
  c("harmonia", "Harmonia", "Paz, arte e diferença", "#9b6ad8", "Você acredita que cada um tem seu tom e que juntos todos soam melhor. Ama música, arte e paz no grupo."),
  c("fiel", "Ursa Fiel", "Protege quem precisa", "#e0567a", "Você é a pessoa em quem todo mundo confia: cuida dos mais novos, assume responsabilidades e não abandona ninguém."),
  c("vovo", "Vovó Ursinha", "Sabedoria com chá", "#c98a4a", "Você tem calma, bons conselhos e uma história para cada momento. As pessoas procuram você quando precisam de colo."),
  c("coracao-gelado", "Coração Gelado", "Plano em vez de sentimento", "#5a8fb0", "Você prefere a razão ao sentimento e adora um plano mirabolante. Ambicios{a} e determinad{a}, não desiste fácil, mesmo quando dá errado."),
];

export const URSINHOS_PERGUNTAS = [
  perguntaEq("dia-livre", "Dia livre. O que você faz?", [
    ["Durmo até tarde e ainda tiro uma soneca à tarde.", "soneca", "zangadinho"],
    ["Treino ou jogo alguma coisa.", "campeao", "coracao-gelado"],
    ["Invento um motivo para comemorar.", "aniversario", "harmonia"],
    ["Fico olhando o céu e fazendo planos.", "desejos", "amorosa"],
  ]),
  perguntaEq("amigo-triste", "Um amigo está triste. Você…", [
    ["Pergunto como ele se sente e escuto tudo.", "ternura", "vovo"],
    ["Conto piadas até ele rir.", "raio-de-sol", "boa-sorte"],
    ["Levo o meu doce favorito para ele.", "compartilha", "melhor-amigo"],
    ["Reclamo da situação junto, mas fico do lado dele até o fim.", "zangadinho", "soneca"],
  ]),
  perguntaEq("frase", "Qual destas frases é mais sua?", [
    ["\"Vai dar certo, sempre dá.\"", "boa-sorte", "animada"],
    ["\"Calma, tudo tem seu tempo.\"", "vovo", "harmonia"],
    ["\"Sentimento atrapalha; prefiro um bom plano.\"", "coracao-gelado", "zangadinho"],
    ["\"O amor resolve quase tudo.\"", "amorosa", "desejos"],
  ]),
  perguntaEq("festa", "Numa festa, você é quem…", [
    ["organizou tudo e escolheu o bolo.", "aniversario", "campeao"],
    ["puxa todo mundo para dançar.", "animada", "raio-de-sol"],
    ["apresenta as pessoas umas às outras.", "melhor-amigo", "compartilha"],
    ["escolhe as músicas.", "harmonia", "ternura"],
  ]),
  perguntaEq("irrita", "O que mais te irrita?", [
    ["Gente animada demais logo cedo.", "zangadinho", "soneca"],
    ["Quem abandona os outros no meio do caminho.", "fiel", "vovo"],
    ["Briga por coisa boba.", "harmonia", "melhor-amigo"],
    ["Perder sem ter dado o máximo.", "campeao", "coracao-gelado"],
  ]),
  perguntaEq("talento", "Seu talento escondido é…", [
    ["Fazer as pessoas acreditarem nos próprios sonhos.", "desejos", "animada"],
    ["Inventar planos complicados que quase sempre funcionam.", "coracao-gelado", "campeao"],
    ["Fazer o pouco que tenho render para todo mundo.", "compartilha", "soneca"],
    ["Entender o que os outros sentem sem eles falarem.", "ternura", "fiel"],
  ]),
  perguntaEq("grupo", "No grupo de amigos, você é…", [
    ["quem cuida dos mais novos.", "fiel", "ternura"],
    ["amig{a} de todo mundo.", "melhor-amigo", "harmonia"],
    ["quem dá os conselhos.", "vovo", "aniversario"],
    ["quem faz todo mundo rir.", "raio-de-sol", "boa-sorte"],
  ]),
  perguntaEq("lugar", "Escolha um lugar para morar.", [
    ["Uma casa nas nuvens, com cama macia.", "soneca", "zangadinho"],
    ["Um campo de trevos de quatro folhas.", "boa-sorte", "animada"],
    ["Um jardim cheio de flores em forma de coração.", "amorosa", "melhor-amigo"],
    ["Um castelo de gelo só meu.", "coracao-gelado", "campeao"],
  ]),
  perguntaEq("premio", "Você ganhou um prêmio. E agora?", [
    ["Divido com quem me ajudou.", "compartilha", "amorosa"],
    ["Já penso no próximo.", "campeao", "aniversario"],
    ["Comemoro pulando e gritando.", "animada", "raio-de-sol"],
    ["Agradeço às estrelas.", "desejos", "fiel"],
  ]),
  perguntaEq("errado", "Quando algo dá errado, você…", [
    ["Resmungo, mas conserto.", "zangadinho", "coracao-gelado"],
    ["Tento de novo, porque a sorte vira.", "boa-sorte", "raio-de-sol"],
    ["Assumo e protejo quem saiu prejudicado.", "fiel", "aniversario"],
    ["Durmo e penso nisso amanhã.", "soneca", "compartilha"],
  ]),
  perguntaEq("carinho", "Como você demonstra carinho?", [
    ["Com abraços e declarações.", "amorosa", "compartilha"],
    ["Lembrando de cada data especial.", "aniversario", "ternura"],
    ["Fazendo uma música ou um desenho.", "harmonia", "desejos"],
    ["Com comida feita em casa e boas histórias.", "vovo", "fiel"],
  ]),
  perguntaEq("poder", "Que poder do coração você teria?", [
    ["Curar mágoas.", "ternura", "vovo"],
    ["Espalhar alegria por onde passo.", "animada", "desejos"],
    ["Fazer amizade com qualquer pessoa.", "melhor-amigo", "amorosa"],
    ["Transformar qualquer dia num dia divertido.", "raio-de-sol", "boa-sorte"],
  ]),
];

const KEYS = URSINHOS_CATEGORIAS.map((x) => x.key);

export const URSINHOS: TesteDef = {
  id: "ursinhos",
  titulo: "Ursinhos Carinhosos",
  pergunta: "Qual Ursinho Carinhoso você seria?",
  descricao: "Ternura, Zangadinho, Soneca, Boa Sorte, Vovó Ursinha e até o Coração Gelado: descubra qual ursinho tem o seu jeito.",
  emoji: "",
  cor: "#e86f9b",
  formato: "categorias",
  grupo: "universo",
  usaGenero: true,
  categorias: URSINHOS_CATEGORIAS,
  aviso: "Não tem relação com os donos dos Ursinhos Carinhosos (Care Bears). Os personagens pertencem aos seus donos.",
  montar: (rand) => montarEq(URSINHOS_PERGUNTAS, rand),
  calcular: (escolhas, gender) => calcularEq(escolhas, KEYS, gender),
};
