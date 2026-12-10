/**
 * Teste "Qual é o seu arquétipo?", inspirado nos 12 arquétipos de Jung. Formato "categorias".
 * Perguntas originais sobre o jeito de ser: 18 perguntas × 4 opções.
 * São 12 arquétipos, e as combinações de cada pergunta foram montadas para que cada um apareça exatamente 6 vezes.
 * Palavras que mudam com o gênero vêm marcadas ({a}), ver genderize.
 */

import { calcularCategorias, montarCategorias, type Categoria, type Pergunta, type TesteDef } from "./comum";

const INO = "inocente", COM = "comum", HER = "heroi", CUI = "cuidador", EXP = "explorador", REB = "rebelde";
const AMA = "amante", CRI = "criador", BOB = "bobo", SAB = "sabio", MAG = "mago", GOV = "governante";

/** Ilustrações já salvas em public/images/testes/arquetipos/<key>.png. Ao salvar uma nova, acrescente aqui. */
const IMAGENS = new Set<string>([]);
const imagem = (key: string) => (IMAGENS.has(key) ? `/images/testes/arquetipos/${key}.png` : undefined);

const q = (id: string, text: string, ops: [string, string][]): Pergunta => ({
  id,
  text,
  options: ops.map(([k, label]) => ({ label, pesos: { [k]: 1 } })),
});

const arquetipo = (key: string, name: string, sub: string, color: string, description: string): Categoria => ({ key, name, sub, emoji: "", color, description, imagem: imagem(key) });

export const ARQUETIPOS_CATEGORIAS: Categoria[] = [
  arquetipo(INO, "Inocente", "A fé no lado bom da vida", "#f0c8d8", "Você acredita no lado bom das pessoas e da vida. Otimista e sincer{a}, busca a felicidade nas coisas simples e tem uma esperança que acalma todo mundo à sua volta."),
  arquetipo(COM, "Pessoa Comum", "O amigo de todo mundo", "#8a9a6a", "Você é pé no chão, simples e [acolhedora|acolhedor|acolhedore], do jeito mais bonito. Quer pertencer, trata todo mundo de igual para igual e faz qualquer pessoa se sentir em casa."),
  arquetipo(HER, "Herói", "A coragem de enfrentar o desafio", "#c0392b", "Você é coragem e determinação. Gosta de provar o próprio valor, enfrenta os desafios de frente e não descansa até proteger quem precisa."),
  arquetipo(CUI, "Cuidador", "O coração que acolhe", "#3fa86a", "Você vive para cuidar. Generos{a} e atent{a}, percebe do que os outros precisam e faz de tudo para que ninguém se sinta sozinho."),
  arquetipo(EXP, "Explorador", "A estrada sem fim", "#d9581f", "Você é liberdade e descoberta. Precisa de horizontes novos, odeia se sentir [presa|preso|prese] e encontra quem você é em cada viagem e aventura."),
  arquetipo(REB, "Rebelde", "A coragem de quebrar as regras", "#3d3d4a", "Você questiona tudo. Independente e [provocadora|provocador|provocadore], não aceita o que é injusto só porque sempre foi assim, e quer mudar o mundo do seu jeito."),
  arquetipo(AMA, "Amante", "Paixão por tudo que é belo", "#d4689a", "Você vive com intensidade. Apaixonad{a} por pessoas, por beleza e por momentos especiais, faz cada relação ser profunda e cada dia ter um pouco de encanto."),
  arquetipo(CRI, "Criador", "A imaginação que vira realidade", "#7a5cc8", "Você precisa criar. Imaginativ{a} e original, transforma ideias em coisas reais e se sente viv{a} de verdade quando está fazendo algo com as próprias mãos."),
  arquetipo(BOB, "Bobo da Corte", "A alegria que alivia tudo", "#e0a526", "Você é leveza e bom humor. Vive o presente, faz todo mundo rir e sabe que uma boa risada é capaz de resolver muita coisa."),
  arquetipo(SAB, "Sábio", "A busca pela verdade", "#2f6fc0", "Você quer entender o mundo. Curios{a} e reflexiv{a}, pensa antes de falar, estuda tudo e é a pessoa de quem todo mundo quer ouvir um conselho."),
  arquetipo(MAG, "Mago", "Transformar o impossível", "#5a3fa0", "Você acredita em transformação. Visionári{a} e intuitiv{a}, enxerga possibilidades onde ninguém vê e faz as coisas acontecerem como se fosse mágica."),
  arquetipo(GOV, "Governante", "Ordem, poder e responsabilidade", "#c9a227", "Você nasceu para organizar e liderar. Responsável e firme, gosta de ter tudo sob controle e cria estabilidade para quem está ao seu redor."),
];

export const ARQUETIPOS_PERGUNTAS: Pergunta[] = [
  q("grupo", "No grupo de amigos, você é quem…", [
    [COM, "Se dá bem com todo mundo."],
    [CUI, "Cuida de todos."],
    [CRI, "Tem as ideias mais originais."],
    [MAG, "Transforma os planos impossíveis em realidade."],
  ]),
  q("dia", "Como seria o seu dia perfeito?", [
    [INO, "Um piquenique tranquilo, com sol e risadas."],
    [EXP, "Uma trilha num lugar que eu nunca fui."],
    [REB, "Fazer exatamente o que ninguém espera."],
    [AMA, "Um jantar especial com quem eu amo."],
  ]),
  q("problema", "Diante de um grande problema, você…", [
    [HER, "Enfrenta de frente, sem medo."],
    [BOB, "Faz uma piada para aliviar o clima."],
    [SAB, "Estuda tudo antes de decidir."],
    [GOV, "Organiza todo mundo e assume o comando."],
  ]),
  q("defeito", "Qual é o seu defeito, com toda a sinceridade?", [
    [INO, "Sou ingênu{a} demais."],
    [CUI, "Esqueço de mim para cuidar dos outros."],
    [AMA, "Me apego demais."],
    [GOV, "Gosto de controlar tudo."],
  ]),
  q("medo", "Qual é o seu maior medo?", [
    [COM, "Ficar de fora."],
    [HER, "Ser frac{a}."],
    [CRI, "Ter uma vida sem graça e sem marca."],
    [SAB, "Ser [enganada|enganado|enganade]."],
  ]),
  q("ferias", "Nas férias, você…", [
    [EXP, "Viaja para longe, sem roteiro."],
    [REB, "Faz algo que ninguém da família aprovaria."],
    [BOB, "Inventa uma diversão por dia."],
    [MAG, "Aprende algo que muda a sua vida."],
  ]),
  q("presente", "Qual presente você daria?", [
    [AMA, "Algo bonito e cheio de significado."],
    [CRI, "Algo que eu mesm{a} fiz."],
    [MAG, "Uma experiência inesquecível."],
    [GOV, "Algo de qualidade, que dura a vida inteira."],
  ]),
  q("conselho", "Um amigo pede ajuda. Você…", [
    [INO, "Diz que tudo vai dar certo."],
    [COM, "Conta que já passou pela mesma coisa."],
    [BOB, "Faz ele rir primeiro."],
    [SAB, "Dá um conselho bem pensado."],
  ]),
  q("filme", "Qual tipo de filme você prefere?", [
    [HER, "Ação e aventura."],
    [CUI, "Uma história emocionante de família."],
    [EXP, "Uma jornada por lugares incríveis."],
    [REB, "Um filme sobre quem mudou as regras."],
  ]),
  q("elogio", "O que mais elogiam em você?", [
    [INO, "A pureza."],
    [COM, "A simpatia."],
    [AMA, "O charme."],
    [SAB, "A sabedoria."],
  ]),
  q("motiva", "O que te motiva?", [
    [HER, "Provar do que eu sou capaz."],
    [EXP, "Descobrir o que ainda não conheço."],
    [REB, "Mudar o que está errado."],
    [CRI, "Criar algo novo."],
  ]),
  q("frase", "Qual frase combina com você?", [
    [CUI, "Estou aqui por você."],
    [BOB, "A vida é curta demais para ser séria."],
    [MAG, "Tudo pode ser transformado."],
    [GOV, "Deixa que eu organizo."],
  ]),
  q("regras", "Como você lida com regras?", [
    [CUI, "Sigo se protegerem as pessoas."],
    [EXP, "Fujo delas sempre que posso."],
    [REB, "Quebro, se forem injustas."],
    [MAG, "Reinvento."],
  ]),
  q("festa", "Numa festa, você é quem…", [
    [COM, "Conversa com todo mundo."],
    [HER, "Defende quem estiver sendo [incomodada|incomodado|incomodade]."],
    [AMA, "Cria um clima especial."],
    [BOB, "Faz todo mundo dançar."],
  ]),
  q("sonho", "Qual é o seu maior sonho?", [
    [INO, "Ser feliz de verdade."],
    [CRI, "Deixar algo que eu criei para o mundo."],
    [SAB, "Entender o sentido de tudo."],
    [GOV, "Construir algo grande e duradouro."],
  ]),
  q("casa", "Como seria a sua casa?", [
    [INO, "Clara, com flores na janela."],
    [COM, "Simples e sempre aberta para os amigos."],
    [REB, "Diferente de tudo que já se viu."],
    [MAG, "Cheia de cristais, livros e mistérios."],
  ]),
  q("trabalho", "Qual trabalho combina com você?", [
    [CUI, "Algo em que eu cuide das pessoas."],
    [EXP, "Algo que me faça viajar."],
    [AMA, "Algo ligado à beleza e à arte."],
    [GOV, "Liderar uma equipe."],
  ]),
  q("legado", "Como você quer ser lembrad{a}?", [
    [HER, "Como alguém que teve coragem."],
    [CRI, "Como alguém que criou coisas lindas."],
    [BOB, "Como quem fazia todo mundo rir."],
    [SAB, "Como alguém que sabia o que dizer."],
  ]),
];

export const ARQUETIPOS: TesteDef = {
  id: "arquetipos",
  titulo: "Arquétipos de Jung",
  pergunta: "Qual é o seu arquétipo?",
  descricao: "Inocente, Pessoa Comum, Herói, Cuidador, Explorador, Rebelde, Amante, Criador, Bobo da Corte, Sábio, Mago ou Governante: descubra qual dos 12 arquétipos conta a sua história.",
  emoji: "",
  cor: "#8a6cb0",
  formato: "categorias",
  grupo: "personalidade",
  usaGenero: true,
  categorias: ARQUETIPOS_CATEGORIAS,
  aviso: "Não é um teste oficial nem psicológico; é uma versão feita para brincar, inspirada nos 12 arquétipos ligados a Carl Jung.",
  montar: (rand) => montarCategorias(ARQUETIPOS_PERGUNTAS, rand),
  calcular: (escolhas, gender) => {
    const { result, second, scores } = calcularCategorias(escolhas, ARQUETIPOS_CATEGORIAS.map((c) => c.key));
    return { result, second, scores, ...(gender ? { extra: { genero: gender } } : {}) };
  },
};
